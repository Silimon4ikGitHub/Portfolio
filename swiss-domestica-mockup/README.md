# Swiss Domestica — clickable HTML mockup

Static bilingual (IT/DE) demo catalogue for Swiss Domestica. No backend, no build step.

## Open locally

```bash
cd swiss-domestica-mockup
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765/

## What the owner edits

| Content | File |
| --- | --- |
| Homepage hero, news, offers, featured product IDs (IT + DE) | `data/home-content.js` |
| Catalogue products | `data/products.js` |
| UI strings (IT/DE) | `data/i18n.js` |

All editable homepage blocks live in **one commented file**: `data/home-content.js`.

## Pages

- `index.html` — home
- `catalogo.html` — catalogue + filters
- `prodotto.html?id=…` — product detail
- `carrello.html` — cart + quote request form + demo confirmation

Language and cart persist in `localStorage`. Prices are **demo only** (banner on every page).

## Tests

```bash
npx playwright test tests/route.spec.js
```

## Docs

- `OPEN_QUESTIONS.md` — company fact conflicts
- `SOURCES.md` — product source URLs
