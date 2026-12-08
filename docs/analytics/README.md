# Analityka – GA4 przez Google Tag Manager

Strona ładuje GTM **dopiero po zgodzie** (Consent Mode v2, tryb podstawowy). Bez zgody nie ma
żadnego zapytania do Google. Kod: `src/lib/analytics.ts` (ustawienia), `src/components/site/Analytics.astro`
(snippet w `<head>`, API zgody, śledzenie kliknięć), `src/components/site/ConsentBanner.astro` (baner),
`src/components/collection/collection.ts` (filtry i wyszukiwarka kolekcji).

## Uruchomienie

1. W GA4 utwórz usługę i strumień danych WWW dla `coswiecejnizpasja.pl` → skopiuj identyfikator `G-…`.
   W ustawieniach przechowywania danych ustaw **14 miesięcy** (zgodnie z polityką prywatności).
2. W GTM utwórz kontener WWW → *Administracja → Importuj kontener* → plik `gtm-container.json`,
   obszar roboczy *Istniejący*, opcja **Scal → Zmień nazwy tagów, reguł i zmiennych powodujących konflikt**.
3. W zmiennej **GA4 Measurement ID** wpisz swój identyfikator `G-…` (zamiast `G-XXXXXXXXXX`), opublikuj kontener.
4. W `src/lib/analytics.ts` wpisz `GTM_ID = 'GTM-XXXXXXX'`, zbuduj i wdroż stronę.
5. Uzupełnij dane administratora w `src/i18n/privacy.ts` (TODO przy `plController` / `enController`).

Snippet działa tylko na `coswiecejnizpasja.pl` i `www.coswiecejnizpasja.pl` – lokalnie, w podglądach
i na `*.workers.dev` nie wysyła nic, a baner się nie pokazuje. Do stylowania banera w `astro dev`:
`/?consent-preview`.

## Plan zdarzeń

Strona wysyła zdarzenia przez `window.cwnpTrack()` tylko przy zgodzie (bez kolejkowania sprzed zgody).
`page_view` wysyła sam Google tag przy każdym wczytaniu strony (nawigacja jest wielostronicowa).

| Zdarzenie | Kiedy | Parametry | Kluczowe |
| --- | --- | --- | --- |
| `page_view` | każde wczytanie strony (automatycznie) | – | nie |
| `social_click` | klik w link do Instagrama / Facebooka | `platform` (`instagram` / `facebook`), `link_location`, `link_url` | **tak** |
| `contact_click` | klik w link `mailto:` | `method` (`email`), `link_location` | **tak** |
| `language_switch` | klik w przełącznik języka | `language_from`, `language_to`, `link_location` | nie |
| `select_content` | klik w link do strony koszulki | `content_type` (`shirt`), `content_id` (id koszulki), `link_location` | nie |
| `collection_filter` | zmiana filtrów / sortowania kolekcji (1 s po ostatniej zmianie, bez stanu wczytanego z URL) | `filter_query` (np. `era=2000s&kind=home`, `(none)` po wyczyszczeniu), `results_count` | nie |
| `search` | wyszukiwanie w kolekcji (1,5 s po ostatnim znaku, min. 2 znaki, inna fraza niż poprzednio) | `search_term` | nie |

`link_location` to wartość najbliższego `[data-ga-area]` (`header`, `menu`, `footer`, `home_featured`,
`home_about`, `home_follow`, `collection_results`, `shirt_neighbours`, `shirt_originals`, `privacy`,
`consent`), a gdy go brak – `header` / `footer` / id sekcji / `main`.

Zdarzenia kluczowe (*Administracja → Wyświetlanie danych → Zdarzenia kluczowe*): `contact_click`
i `social_click` – pojawią się na liście po pierwszym wystąpieniu, można je też dodać ręcznie.

## Wymiary niestandardowe do zarejestrowania

*Administracja → Definicje niestandardowe → Utwórz wymiar niestandardowy*, zakres **Zdarzenie**:

| Nazwa wymiaru | Parametr zdarzenia |
| --- | --- |
| Platforma | `platform` |
| Miejsce linku | `link_location` |
| ID koszulki | `content_id` |
| Filtry kolekcji | `filter_query` |
| Język docelowy | `language_to` |
| Metoda kontaktu | `method` |

`search_term` GA4 obsługuje sam (raporty wyszukiwania w witrynie). `results_count` można dodać jako
dane niestandardowe (metrykę), jeśli będzie potrzebne.

## Debugowanie

- Otwórz stronę z `?debug_analytics=1` (np. `https://coswiecejnizpasja.pl/?debug_analytics=1`) i zaakceptuj
  cookies. Flaga zostaje w `sessionStorage` do końca sesji karty: snippet wpycha do dataLayer
  `{ debug_mode: true }`, Google tag przekazuje to do GA4, a zdarzenia widać w *Administracja → DebugView*.
- `?debug_analytics=0` wyłącza flagę.
- Kod wysyła tylko `debug_mode: true`; bez flagi zmienna `DLV - debug_mode` jest pusta i parametr nie trafia do GA4
  (sprawdzisz to w żądaniu `/g/collect`: `_dbg=1` pojawia się tylko z flagą).
- Tryb podglądu GTM (Tag Assistant) działa na produkcji – CSP w `public/_headers` dopuszcza hosty Google
  z ich przewodnika CSP. Pamiętaj, że bez zgody na banerze GTM się nie wczyta.
- Cofnięcie zgody („Ustawienia cookies” → „Odrzucam”) usuwa cookies `_ga*`, `_gid`, `_gat*` i przeładowuje
  stronę, jeśli GTM był już wczytany.
