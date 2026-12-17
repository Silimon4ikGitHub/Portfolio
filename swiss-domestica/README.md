# Swiss Domestica — Phase 3 clickable prototype (Concept D)

Static IT/DE catalogue + quote-request flow. Dark night-showroom UI from Phase 1–2.

**No backend, no payment, no real email.**

## Open

```bash
cd swiss-domestica
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/

## Owner-editable content

| Content | File |
| --- | --- |
| Homepage hero, news, featured/offers | `data/home-content.js` |
| Products & demo CHF prices | `data/products.js` |
| UI strings IT/DE | `data/i18n.js` |

## Route to verify

Home → Catalogo → Lavastoviglie → filter width 45 → product → add to cart → IT→DE → change qty → Offerte anfragen → form → demo confirmation.
