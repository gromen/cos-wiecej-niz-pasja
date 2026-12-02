/**
 * Home page – tiny runtime. Everything visual is CSS; JS only handles
 *  1. `.is-in` flag for the time-based fallbacks (browsers without scroll-driven animations),
 *  2. pausing marquees while off-screen or on user request (WCAG 2.2.2 toggle),
 *  3. scroll-velocity reaction of the marquees,
 *  4. „Sezony”: prev/next arrows + index chips, scroll spy, keyboard-focus centring,
 *  5. shared-element morph: only the clicked shirt carries its view-transition-name,
 *  6. the 0 → total counter, written per frame from a CSS scroll-timeline probe (Safari).
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

const initReveal = (): void => {
  const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 },
  );
  targets.forEach((target) => observer.observe(target));
};

const initMarquees = (): void => {
  const bands = [...document.querySelectorAll<HTMLElement>('[data-marquee]')];
  if (bands.length === 0) return;

  // CSS drops the animation under reduced motion and creates a fresh one when motion is allowed
  // again, so the Animation objects are re-read on every preference change.
  const collect = (): { band: HTMLElement; animation: Animation }[] =>
    reduceMotion.matches
      ? []
      : bands.flatMap((band) => {
          const animation = band.querySelector('.track')?.getAnimations()[0];
          return animation ? [{ band, animation }] : [];
        });

  let marquees = collect();
  const visible = new Set<Element>();
  let userPaused = false;

  // Single source of truth for play state: on screen AND not paused by the user.
  const sync = (): void => {
    marquees.forEach(({ band, animation }) => {
      if (!userPaused && visible.has(band)) animation.play();
      else animation.pause();
    });
  };

  const visibility = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      sync();
    },
    { rootMargin: '120px 0px' },
  );

  bands.forEach((band) => visibility.observe(band));

  // Speed up while scrolling down, slow down while scrolling up; ease back to 1x at rest.
  // One time base (performance.now) for both the scroll handler and the frame loop – mixing it
  // with the rAF timestamp (which can predate the scroll event) produced negative deltas → spikes.
  let lastY = window.scrollY;
  let lastTime = performance.now();
  let boost = 0;
  let rate = 1;
  let frame = 0;

  const setRate = (next: number): void => {
    if (Math.abs(next - rate) < 0.005) return;
    rate = next;
    marquees.forEach(({ animation }) => animation.updatePlaybackRate(rate));
  };

  const stop = (): void => {
    frame = 0;
    boost = 0;
    if (rate !== 1) {
      rate = 1;
      marquees.forEach(({ animation }) => animation.updatePlaybackRate(1));
    }
  };

  const tick = (): void => {
    if (userPaused) {
      stop();
      return;
    }

    const now = performance.now();
    const y = window.scrollY;
    const velocity = (y - lastY) / Math.max(now - lastTime, 1); // px/ms, signed
    lastY = y;
    lastTime = now;

    boost += (clamp(velocity * 1.5, -0.7, 3) - boost) * 0.12;
    setRate(1 + boost);

    if (Math.abs(boost) > 0.01 || Math.abs(velocity) > 0.01) frame = requestAnimationFrame(tick);
    else stop();
  };

  window.addEventListener(
    'scroll',
    () => {
      if (frame || userPaused || marquees.length === 0) return;
      lastY = window.scrollY;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    },
    { passive: true },
  );

  // WCAG 2.2.2 pause/play toggle – only shown when the marquees actually move.
  const toggle = document.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
  const showToggle = (): void => {
    if (toggle) toggle.hidden = marquees.length === 0;
  };

  // Reduced-motion preference flipped at runtime: stop the boost loop, re-read the animations.
  reduceMotion.addEventListener('change', () => {
    if (frame) cancelAnimationFrame(frame);
    stop();
    marquees = collect();
    sync();
    showToggle();
  });

  showToggle();
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    toggle.setAttribute('aria-pressed', String(userPaused));
    if (userPaused && frame) {
      cancelAnimationFrame(frame);
      stop();
    }
    sync();
  });
};

/**
 * The strip is the only thing that moves: page scroll never drives it. Touch swipes it natively;
 * with a mouse/trackpad CSS makes it overflow-x: hidden, so the arrows and chips are the way to move
 * it (scrollTo() still works on a hidden overflow). Chips scroll the strip only – a plain anchor
 * would also jump the page.
 */
const initSeasons = (): void => {
  const root = document.querySelector<HTMLElement>('[data-seasons]');
  const strip = root?.querySelector<HTMLElement>('[data-strip]');
  if (!root || !strip) return;

  const stops = [...root.querySelectorAll<HTMLElement>('[data-stop]')];
  const links = [...root.querySelectorAll<HTMLAnchorElement>('[data-stop-link]')];
  const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-step]')];
  const behavior = (): ScrollBehavior => (reduceMotion.matches ? 'auto' : 'smooth');

  // Stop a smooth jump is heading to (-1 = none): quick repeated arrow clicks add up from it, and the
  // spy keeps its chip highlighted instead of flickering through the stops passed on the way.
  let pending = -1;

  const show = (index: number, smooth: boolean): void => {
    const stop = stops[index];
    if (!stop) return;
    // Stops snap to the centre (the strip is their offsetParent, so offsetLeft is in scroll coordinates).
    const left = stop.offsetLeft + stop.offsetWidth / 2 - strip.clientWidth / 2;
    // An instant move (resize, keyboard focus) supersedes a running jump.
    pending = smooth ? index : -1;
    if (Math.abs(strip.scrollLeft - left) < 1) {
      pending = -1;
      return;
    }
    strip.scrollTo({ left, behavior: smooth ? behavior() : 'instant' });
  };

  // Centre a chip in its own scrolling row (not scrollIntoView – that could move the page too).
  const revealChip = (index: number, smooth: boolean): void => {
    const link = links[index];
    const row = link?.closest('ol');
    if (!link || !row) return;
    row.scrollTo({
      left: link.offsetLeft + link.offsetWidth / 2 - row.clientWidth / 2,
      behavior: smooth ? behavior() : 'instant',
    });
  };

  // Scroll spy: highlight the chip of the stop currently in the centre.
  let activeIndex = -1;
  const setActive = (index: number): void => {
    if (index === activeIndex) return;
    // The first highlight (load, bfcache return) jumps there; later ones glide.
    revealChip(index, activeIndex >= 0);
    activeIndex = index;
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    steps.forEach((step) => {
      const to = index + Number(step.dataset.step);
      step.setAttribute('aria-disabled', String(to < 0 || to >= stops.length));
    });
  };

  const currentIndex = (): number => {
    const centre = strip.getBoundingClientRect().left + strip.clientWidth / 2;
    let best = 0;
    let bestDistance = Infinity;
    stops.forEach((stop, i) => {
      const rect = stop.getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - centre);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    return best;
  };

  let spyFrame = 0;
  const spy = (): void => {
    if (spyFrame) return;
    spyFrame = requestAnimationFrame(() => {
      spyFrame = 0;
      const range = strip.scrollWidth - strip.clientWidth;
      // Desktop stage progress bar (CSS reads it; harmless elsewhere).
      root.style.setProperty('--progress', String(range > 0 ? clamp(strip.scrollLeft / range, 0, 1) : 0));
      const index = currentIndex();
      if (pending === index) pending = -1;
      setActive(pending >= 0 ? pending : index);
    });
  };

  strip.addEventListener('scroll', spy, { passive: true });
  strip.addEventListener(
    'scrollend',
    () => {
      pending = -1;
      spy();
    },
    { passive: true },
  );
  // A swipe takes over from a running jump.
  strip.addEventListener(
    'touchstart',
    () => {
      pending = -1;
    },
    { passive: true },
  );
  // A width change alters --stop-w: keep the active stop centred. Height changes (late fonts/images
  // in the strip layout) are ignored – they'd cut a running smooth jump short.
  let lastWidth = -1;
  new ResizeObserver(([entry]) => {
    const width = entry?.contentRect.width ?? 0;
    if (width === lastWidth) return;
    lastWidth = width;
    if (activeIndex >= 0) {
      show(activeIndex, false);
      revealChip(activeIndex, false);
    }
    spy();
  }).observe(strip);

  links.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const index = Number(link.dataset.stopLink);
      setActive(index);
      strip.scrollIntoView({ block: 'nearest', behavior: behavior() });
      show(index, true);
    });
  });

  // Prev/next arrows: from the stop a running jump is heading to, so quick repeated clicks add up.
  steps.forEach((step) => {
    step.addEventListener('click', () => {
      if (step.getAttribute('aria-disabled') === 'true') return;
      const from = pending >= 0 ? pending : activeIndex < 0 ? currentIndex() : activeIndex;
      const index = clamp(from + Number(step.dataset.step), 0, stops.length - 1);
      setActive(index);
      show(index, true);
    });
  });

  // Keyboard only: a mouse click on a card link must not yank the strip around.
  root.addEventListener('focusin', (event) => {
    const target = event.target as Element;
    if (!target.matches(':focus-visible')) return;
    const stop = target.closest<HTMLElement>('[data-stop]');
    if (stop) show(stops.indexOf(stop), false);
  });

  // Back/forward cache restore: stale state.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    pending = -1;
    activeIndex = -1;
    spy();
  });

  // The chips are wired up – show them (CSS hides them without JS). Before the first highlight:
  // a hidden chip row can't be scrolled.
  root.dataset.ready = '';

  // Arriving with a season's #hash: the browser may have scrolled the (hidden-overflow) strip to it
  // or not – centre it explicitly.
  const hashed = stops.findIndex((stop) => `#${stop.id}` === location.hash);
  if (hashed >= 0) {
    setActive(hashed);
    show(hashed, false);
  }
  spy();
};

/**
 * The same shirt can appear several times on the page (rail, timeline, featured). Duplicate
 * view-transition-names abort the transition, so the name lives only on the clicked one – whose
 * position is remembered in the history entry for the way back (inline script in index.astro:
 * rail and featured shirts have no static name for the detail page to morph into).
 */
const initMorph = (): void => {
  const rename = (el: HTMLElement, name: string): void => {
    el.dataset.vtOrig ??= el.style.viewTransitionName;
    el.style.viewTransitionName = name;
  };

  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[data-shirt-link]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const visual =
      link.querySelector<HTMLElement>('[data-vt]') ??
      link.closest('article')?.querySelector<HTMLElement>('[data-vt]');
    const name = visual?.dataset.vt;
    if (!visual || !name) return;
    document.querySelectorAll<HTMLElement>(`[data-vt="${CSS.escape(name)}"]`).forEach((el) => {
      rename(el, el === visual ? name : 'none');
    });
    const homeVt = [...document.querySelectorAll('[data-vt]')].indexOf(visual);
    history.replaceState({ ...history.state, homeVt }, '');
  });

  // Leaving: shirts out of sight (most of the timeline) stay out of the snapshot – they would be
  // captured for nothing, or fly in from off-screen.
  window.addEventListener('pageswap', (event) => {
    if (!(event as Event & { viewTransition?: object | null }).viewTransition) return;
    const outOfSight = [...document.querySelectorAll<HTMLElement>('[data-vt]')].filter((el) => {
      const { top, right, bottom, left } = el.getBoundingClientRect();
      return bottom <= 0 || top >= window.innerHeight || right <= 0 || left >= window.innerWidth;
    });
    outOfSight.forEach((el) => rename(el, 'none'));
  });

  // Back/forward cache restore: put the markup's names back so the detail → home morph has its target again.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    document.querySelectorAll<HTMLElement>('[data-vt-orig]').forEach((el) => {
      el.style.viewTransitionName = el.dataset.vtOrig ?? '';
      delete el.dataset.vtOrig;
    });
  });
};

/**
 * Counter 0 → total, scrubbed by scroll. CSS owns the timeline and range (a `count-probe`
 * animation on `.fig`); JS reads its progress and writes the integer, because Safari animates
 * the registered integer `--n` discretely – it would jump from 0 straight to the total.
 * Runs in every browser with view timelines (no UA sniffing), so all of them count the same way.
 */
const initCounter = (): void => {
  const root = document.querySelector<HTMLElement>('[data-counter]');
  const fig = root?.querySelector<HTMLElement>('.fig');
  if (!root || !fig || !CSS.supports('animation-timeline: view()')) return;

  const target = Number(getComputedStyle(fig).getPropertyValue('--target')) || 0;
  let probe: Animation | undefined;
  let frame = 0;

  const update = (): void => {
    frame = 0;
    const progress = probe?.effect?.getComputedTiming().progress;
    if (progress == null) return;
    fig.style.setProperty('--n', String(Math.round(progress * target)));
  };
  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  const enable = (): void => {
    if (reduceMotion.matches) {
      // CSS shows the final number without motion; drop the JS-driven value.
      delete root.dataset.jsCount;
      fig.style.removeProperty('--n');
      probe = undefined;
      return;
    }
    root.dataset.jsCount = '';
    probe = fig.getAnimations().find((a) => (a as CSSAnimation).animationName === 'count-probe');
    if (!probe) {
      // No probe (CSS not applied as expected): fall back to the pure-CSS path.
      delete root.dataset.jsCount;
      return;
    }
    update();
  };

  enable();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  reduceMotion.addEventListener('change', enable);
  // Back/forward cache restore: no scroll event fires, so re-read the progress once.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) schedule();
  });
};

initReveal();
initCounter();
initSeasons();
initMorph();
initMarquees();
