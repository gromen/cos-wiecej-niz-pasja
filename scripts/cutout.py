"""
Shirt photo pipeline (runs locally, nothing leaves the machine).

  photos/raw/<igPost>/1.(webp|jpg)  – front, as posted on Instagram
  photos/raw/<igPost>/2.(webp|jpg)  – back

→ src/assets/shirts/<igPost>/front.webp, back.webp   (transparent cut-out, hanger removed,
                                                       normalised to a 5:6 canvas)
→ src/assets/shirts/<igPost>/original-1.*, original-2.*  (untouched originals)

The camera watermark and other per-photo flaws are fixed in the cut-out only (see below);
the raw photos and the originals are never modified.

Usage:  .venv-photos/bin/python scripts/cutout.py [post ...]
Model:  rembg "birefnet-general-lite" (downloaded once to ~/.rembg/models).
"""

import shutil
import sys
from pathlib import Path

import numpy as np
from numpy.lib.stride_tricks import sliding_window_view
from PIL import Image, ImageDraw
from rembg import new_session, remove
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "photos" / "raw"
OUT = ROOT / "src" / "assets" / "shirts"

CANVAS = (1000, 1200)  # 5:6, matches the SVG placeholder box
FILL_W = 0.9  # shirt width as a share of canvas width
FILL_H = 0.92  # …but never taller than this share of canvas height
HOOK_RATIO = 0.2  # top rows narrower than this share of the widest row are the hanger hook
ALPHA_CUT = 24  # alpha below this counts as background when measuring
# Astro re-encodes the cut-outs for delivery, so the quality stays high; alpha is lossless.
WEBP = {"quality": 92, "alpha_quality": 100, "method": 6}

# Per-photo fixes, keyed by (post, side), so that other photos keep their output.
HOOK_RATIOS = {
    # The tall collar is narrower than HOOK_RATIO and would be sliced off with the hook.
    ("94", "front"): 0.1,
    ("94", "back"): 0.1,
    # Same, milder: only the tips of the collar were cut flat.
    ("12", "front"): 0.13,
    ("23", "front"): 0.15,
}
# The model drops parts of the shirt, leaving enclosed holes. Each (x, y) point in source photo
# pixels marks a hole to restore from the photo; no points = just the biggest hole.
FILL_HOLES = {
    ("12", "front"): ((530, 160),),  # inside of the shirt seen through the neckline
    ("23", "front"): ((580, 230),),  # same, below the hanger bar
    ("33", "front"): ((540, 180), (370, 290)),  # neckline + chest/shoulder left of the collar
    ("86", "front"): (),  # inside of the shirt seen through the V-neck
}

# "REDMI NOTE 9 PRO / ... QUAD CAMERA" stamped by the phone into the bottom-left corner.
# Photos in one group carry the same stamp on the same pixels, so its shape is whatever is
# white in all of them: (stamp box, area to copy texture from, mask growth, photos).
WATERMARKS = (
    # "AI QUAD CAMERA", 1080 px square (the area skips the white side bar).
    ((160, 998, 404, 1055), (136, 878, 464, 1080), 4, (("1", "front"), ("1", "back"))),
    # "AI QUAD CAMERA", 1440x1800.
    (
        (55, 1710, 515, 1800),
        (0, 1590, 575, 1800),
        5,
        (("3", "back"), ("5", "front"), ("5", "back")),
    ),
    # "64MP QUAD CAMERA", 1440x1800.
    (
        (55, 1710, 515, 1800),
        (0, 1590, 575, 1800),
        5,
        (("3", "front"), ("4", "front"), ("4", "back"), ("6", "front"), ("6", "back")),
    ),
)
# Where the stamp hides an intricate hem, trace the wall below it ((x, y), source photo pixels):
# wall and shirt are then inpainted separately, so neither bleeds into the other.
WALL_BELOW_HEM = {
    ("6", "front"): (
        (347, 1722), (360, 1721), (380, 1726), (395, 1732), (410, 1741), (430, 1754),
        (455, 1761), (482, 1767), (500, 1772), (520, 1771), (560, 1766), (560, 1799),
        (300, 1799), (300, 1778), (325, 1773), (335, 1765), (340, 1755), (343, 1745),
    ),
}
WATERMARK_WHITE = 200  # every channel of the stamp is brighter than this
PATCH = 9  # side of the square copied at each inpainting step
SIDES = {"front": 1, "back": 2}  # photo number of each side


def exemplar_fill(img: np.ndarray, hole: np.ndarray, area: np.ndarray) -> np.ndarray:
    """Fill the part of `hole` within `area` with patches from the rest of it, edges first.

    A compact version of Criminisi's exemplar-based inpainting: unlike smooth interpolation
    it keeps the fabric mesh, the stripes and a sharp hem.
    """
    r = PATCH // 2
    a = np.pad(img.astype(np.float32), ((r, r), (r, r), (0, 0)), "reflect")
    todo = np.pad(hole & area, r)
    inside = np.pad(area, r)
    usable = sliding_window_view(inside & ~todo, (PATCH, PATCH)).all((2, 3))
    sy, sx = np.nonzero(usable)
    patches = sliding_window_view(a, (PATCH, PATCH), axis=(0, 1))[sy, sx]
    source = patches.transpose(0, 2, 3, 1).reshape(len(sy), -1)  # a copy: `a` changes below
    confidence = (~todo).astype(np.float32)
    while todo.any():
        known = inside & ~todo
        ys, xs = np.nonzero(todo & ndimage.binary_dilation(known))
        trust = ndimage.uniform_filter(confidence * ~todo, PATCH)[ys, xs]
        valid = ndimage.binary_erosion(known)
        gy, gx = (np.where(valid, g, 0) for g in np.gradient(a.mean(2)))
        ny, nx = np.gradient(ndimage.gaussian_filter(todo.astype(np.float32), 1.5))
        edges = np.empty(len(ys))  # how strongly a known edge runs into the hole
        for k, (y, x) in enumerate(zip(ys, xs)):
            wy = gy[y - r : y + r + 1, x - r : x + r + 1]
            wx = gx[y - r : y + r + 1, x - r : x + r + 1]
            j = np.argmax(wy * wy + wx * wx)
            norm = np.hypot(ny[y, x], nx[y, x]) + 1e-6
            edges[k] = abs(wy.flat[j] * nx[y, x] - wx.flat[j] * ny[y, x]) / norm / 255
        k = np.argmax(trust * (edges + 0.01))
        y, x = ys[k], xs[k]
        window = (slice(y - r, y + r + 1), slice(x - r, x + r + 1))
        have = np.repeat(known[window].ravel(), 3)
        distance = ((source[:, have] - a[window].reshape(-1)[have]) ** 2).mean(1)
        distance += 0.05 * np.hypot(sy + r - y, sx + r - x)  # prefer nearby texture
        best = source[np.argmin(distance)].reshape(PATCH, PATCH, 3)
        new = todo[window].copy()
        a[window][new] = best[new]
        confidence[window][new] = trust[k]
        todo[window][new] = False
    return np.clip(a[r:-r, r:-r] + 0.5, 0, 255).astype(np.uint8)


def remove_watermark(photo: Image.Image, post: str, side: str) -> Image.Image:
    """Paint over the camera stamp; photos without one are returned as they are."""
    group = next((g for g in WATERMARKS if (post, side) in g[3]), None)
    if not group:
        return photo
    box, (x0, y0, x1, y1), grow, members = group
    crops = []
    for other, other_side in members:
        src = source(RAW / other, SIDES[other_side])
        crops.append(np.asarray(Image.open(src).convert("RGB").crop(box)).min(axis=2))
    mask = np.zeros((photo.height, photo.width), bool)
    mask[box[1] : box[3], box[0] : box[2]] = np.min(crops, axis=0) > WATERMARK_WHITE
    # Grow over the anti-aliasing and the dark sharpening halo around the letters.
    mask = ndimage.binary_dilation(mask, np.ones((3, 3)), iterations=grow)
    wall = Image.new("1", photo.size, 0)
    if (post, side) in WALL_BELOW_HEM:
        ImageDraw.Draw(wall).polygon(WALL_BELOW_HEM[post, side], fill=1)
    wall = np.asarray(wall)
    arr = np.array(photo)
    for area in (~wall, wall):
        if (mask & area).any():
            crop = arr[y0:y1, x0:x1]
            arr[y0:y1, x0:x1] = exemplar_fill(crop, mask[y0:y1, x0:x1], area[y0:y1, x0:x1])
    return Image.fromarray(arr)


def fill_holes(img: Image.Image, original: Image.Image, points: tuple = ()) -> Image.Image:
    """Restore enclosed holes from the photo: those under `points`, otherwise the biggest one."""
    solid = np.asarray(img.getchannel("A")) > ALPHA_CUT
    labels, count = ndimage.label(ndimage.binary_fill_holes(solid) & ~solid)
    if points:
        wanted = [labels[y, x] for x, y in points]
        if 0 in wanted:
            raise ValueError(f"no hole under one of the points {points}")
    elif count == 0:
        return img
    else:
        wanted = [np.bincount(labels.ravel())[1:].argmax() + 1]
    hole = ndimage.binary_dilation(np.isin(labels, wanted), iterations=2)  # cover the soft edge
    arr = np.asarray(img).copy()
    arr[hole, :3] = np.asarray(original)[hole]
    arr[hole, 3] = 255
    return Image.fromarray(arr)


def remove_hanger(img: Image.Image, hook_ratio: float = HOOK_RATIO) -> Image.Image:
    """Drop the hanger hook sticking out above the collar (thin rows at the top)."""
    alpha = np.asarray(img.getchannel("A"))
    widths = (alpha > ALPHA_CUT).sum(axis=1)
    if widths.max() == 0:
        return img
    threshold = widths.max() * hook_ratio
    first_body_row = int(np.argmax(widths > threshold))
    if first_body_row == 0:
        return img
    arr = np.asarray(img).copy()
    arr[:first_body_row, :, 3] = 0
    return Image.fromarray(arr)


def normalise(img: Image.Image) -> Image.Image:
    """Trim to the shirt, scale to a common size and centre it on a 5:6 transparent canvas."""
    bbox = img.getchannel("A").point(lambda a: 255 if a > ALPHA_CUT else 0).getbbox()
    if bbox:
        img = img.crop(bbox)
    scale = min(CANVAS[0] * FILL_W / img.width, CANVAS[1] * FILL_H / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", CANVAS, (0, 0, 0, 0))
    # No mask: using the image as its own mask would darken and thin the soft edge.
    canvas.paste(img, ((CANVAS[0] - img.width) // 2, (CANVAS[1] - img.height) // 2))
    return canvas


def source(folder: Path, index: int) -> Path | None:
    return next((p for p in sorted(folder.glob(f"{index}.*"))), None)


def main() -> None:
    posts = sys.argv[1:] or sorted(p.name for p in RAW.iterdir() if p.is_dir())
    session = new_session("birefnet-general-lite")
    for post in posts:
        folder = RAW / post
        target = OUT / post
        target.mkdir(parents=True, exist_ok=True)
        for index, side in ((1, "front"), (2, "back")):
            src = source(folder, index)
            if not src:
                print(f"#{post}: brak {index}.*")
                continue
            shutil.copyfile(src, target / f"original-{index}{src.suffix}")
            photo = remove_watermark(Image.open(src).convert("RGB"), post, side)
            cut = remove(photo, session=session, post_process_mask=True).convert("RGBA")
            if (post, side) in FILL_HOLES:
                cut = fill_holes(cut, photo, FILL_HOLES[post, side])
            cut = remove_hanger(cut, HOOK_RATIOS.get((post, side), HOOK_RATIO))
            normalise(cut).save(target / f"{side}.webp", **WEBP)
            print(f"#{post}: {side} ✓")


if __name__ == "__main__":
    main()
