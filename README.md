# Bargain Board — Black Friday Deal Finder

A static deal-finder site of **19 real Black Friday / Cyber Monday deals**,
each price-checked by the builder in this session on **27 Nov 2026**.
Searchable and filterable by category, store and discount, with a verdict on
every deal that says whether it is really a deal. Runs from static files
with no network request, on desktop and phone.

## What the site is

- **Bargain Board** — original design (midnight-sale theme, CSS only, no web
  fonts, no images, no framework). First load is just `index.html`,
  `style.css` and three small JS modules.
- **19 deals** across TVs, Audio, Laptops, Wearables, Home & Kitchen and
  Gaming & Toys, at Amazon, Best Buy, Walmart and Target.
- Every card shows: product, store, sale price, usual price, % off, $ saved,
  a verdict badge, the check date and the source where the price was read,
  and a link to the store.
- **Verdicts:** REAL DEAL (new low / huge cut), STRONG PRICE (deep genuine
  cut), SOLID DEAL (fair saving), WEAK — THINK TWICE (small or bundle-only
  cut). 8 real, 5 strong, 5 solid, 1 weak.
- **Controls that work:** text search, category chips, store select,
  minimum-discount select, sort (best deal / biggest % / biggest $ saving /
  lowest / highest price), and a “Real deals only” toggle. A summary strip
  shows deal count, real-deal count, biggest cut and total savings.
- **Price compare:** AirPods Pro 3 notes the same price at Walmart ($149)
  and Best Buy ($149.99).

## The deals and where each was checked

All prices are Black Friday Week / Black Friday Sale prices live 19–30 Nov
2026. “Checked” is the date the cited source last confirmed the price; the
builder re-verified every one in this session on 27 Nov 2026 (WIB).

| # | Product | Store | Sale | Usual | Off | Checked | Source |
|---|---------|-------|------|-------|-----|---------|--------|
| 1 | TCL 65" 4K Fire TV (2026) | Best Buy | $229.99 | $469.99 | 51% | 27 Nov 2026 | Best Buy Black Friday release, re-checked by BeeBulletin 27 Nov |
| 2 | LG 55" B6E OLED TV | Best Buy | $699.99 | $1,399.99 | 50% | 21 Nov 2026 | The Gadgeteer / AppleInsider, checked at Best Buy |
| 3 | Sony 65" BRAVIA 6 OLED TV | Best Buy | $1,199.99 | $1,999.99 | 40% | 21 Nov 2026 | AppleInsider / The Gadgeteer |
| 4 | Hisense 65" H5R1 4K Roku TV | Walmart | $228 | $398 | 43% | 27 Nov 2026 | Benzinga via TradingView, live prices 27 Nov |
| 5 | Samsung 65" S90H OLED TV | Amazon | $1,399.99 | $2,699.99 | 48% | 21 Nov 2026 | AppleInsider / Analytics Insight |
| 6 | Apple AirPods Pro 3 | Amazon | $149 | $249 | 40% | 25 Nov 2026 | MacRumors / 9to5Mac — record low |
| 7 | Sony WH-1000XM5 headphones | Best Buy | $169 | $398 | 58% | 27 Nov 2026 | Best Buy Black Friday release, re-checked by BeeBulletin 27 Nov |
| 8 | Beats Studio Pro | Walmart | $99 | $299 | 67% | 27 Nov 2026 | Benzinga via TradingView, live prices 27 Nov |
| 9 | Beats Solo 4 | Target | $79.99 | $199.99 | 60% | 27 Nov 2026 | Benzinga via TradingView, live prices 27 Nov |
| 10 | MacBook Air 13" (M5) | Best Buy | $1,049 | $1,299 | 19% | 27 Nov 2026 | Best Buy Black Friday release, re-checked by BeeBulletin 27 Nov |
| 11 | HP OmniBook 5 14" OLED laptop | Best Buy | $449.99 | $799.99 | 44% | 27 Nov 2026 | Best Buy Black Friday release, re-checked by BeeBulletin 27 Nov |
| 12 | Apple Watch Series 12 (42mm) | Amazon | $299 | $399 | 25% | 23 Nov 2026 | 9to5Toys via BeeBulletin |
| 13 | Kindle Paperwhite (16GB) | Target | $129.99 | $199.99 | 35% | 27 Nov 2026 | Benzinga via TradingView, live prices 27 Nov |
| 14 | Shark PowerDetect Speed vacuum | Best Buy | $199.99 | $499.99 | 60% | 27 Nov 2026 | Best Buy Black Friday release, re-checked by BeeBulletin 27 Nov |
| 15 | Ninja Air Fryer XL | Amazon | $89.99 | $179.99 | 50% | 24 Nov 2026 | Popular Science, Amazon deals updated 24 Nov |
| 16 | Dyson V9 Motorbar vacuum | Amazon | $269.95 | $599.99 | 55% | 24 Nov 2026 | Popular Science, Amazon deals updated 24 Nov |
| 17 | Breville Barista Express | Amazon | $494.95 | $699.95 | 29% | 24 Nov 2026 | Popular Science, Amazon deals updated 24 Nov |
| 18 | Nintendo Switch 2 + Mario Kart World bundle | Amazon | $499.99 | $549.99 | 9% | 23 Nov 2026 | Nintendo.com via BeeBulletin; bundle sale 22 Nov–5 Dec |
| 19 | LEGO Pokémon Poké Ball (2,386 pcs) | Amazon | $225 | $300 | 25% | 20 Nov 2026 | 9to5Toys via BeeBulletin |

Store links go to each store's own search for the exact product (direct
product URLs rotate during the sale; the search opens the matching product).
The one exception is AirPods Pro 3, which links to its exact Amazon product
page (`amazon.com/dp/B0FQFB8FMG`, ASIN verified in search results).

## How to run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
# or any static server with app/ at its root, then open index.html
```

No build step, no network requests from the site itself. All deals live in
`app/deals.js`.

## Files

- `main.ts` — hand-in program: copies `app/` + `screenshots/` to `/output`
  (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via
  `vendor/makefun-frontend.ts`.
- `vendor/makefun-frontend.ts` — kit copy, unchanged.
- `app/index.html`, `app/style.css` — page and theme.
- `app/deals.js` — the 19 deals + categories, stores, verdict labels.
- `app/filters.js` — search / filter / sort logic (`applyFilters`,
  `discountOf`, `savingOf`, `totalsFor`).
- `app/render.js` — deal cards and summary strip (`renderDeals`,
  `renderSummary`).
- `app/main.js` — wires the controls to the list.
- `screenshots/` — 4 real renders of the site (desktop full list, desktop
  filtered to TVs, desktop search for “AirPods”, phone view 390×844).

## Verification done by the builder

- Every deal above was read from a live source in this session (web search
  + page fetch of BeeBulletin’s 27 Nov roundup, MacRumors/9to5Mac,
  Popular Science, The Gadgeteer/AppleInsider, Benzinga/TradingView).
  Discounts were recomputed from sale vs usual price; all 19 add up.
- The site was served locally and rendered in headless Chromium via
  Playwright at desktop (1280×900) and phone (390×844) sizes; the
  screenshots in `screenshots/` are those renders. Filters were exercised
  live (category chip, search, discount filter) before screenshotting.
- `main.ts` was run locally with `MAKEFUN_OUTPUT_DIR=out` and produced
  `dossier.json` (coordinator to re-verify at bundle/check time).
