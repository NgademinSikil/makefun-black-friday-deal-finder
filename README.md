# DealScout — Real Black Friday Deals, Checked Today

[![Competition](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/NgademinSikil/makefun-black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/NgademinSikil/makefun-black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Entry for the [Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01) — a static deal-finder site of real Black Friday 2026 deals.

## What it is

DealScout lists **33 real Black Friday deals** from Amazon, Best Buy, Walmart and Target, each with its product, store, store link, sale price, usual price, discount and the time its price was checked (28 Nov 2026, 00:30 WITA) — plus an honest verdict on whether it is really a deal: a **new low**, a **strong deal**, or a **routine sale**, with the evidence in a note under the price.

- Working search, plus filters by category, store and discount, and sorting (best deals / biggest discount / lowest price / biggest saving).
- 8 new lows, biggest discount 64% off, $5,726 of total savings across the 33 deals.
- Responsive layout for desktop and phone; no network loads — every script, style and deal lives in `app/`.
- Prices move during Black Friday week, so each card says when its price was checked and where it was read; the price on the store page is the one that counts.

## Run it

```sh
node serve.ts          # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, copied from the kit unchanged).

## Files

- `app/index.html` — the page
- `app/data.js` — the 33 deals
- `app/app.js` — search, filter and sort logic
- `app/styles.css` — the design
- `screenshots/` — real renders of the site
- `SOURCES.md` — the private research log: each deal's source and check time

## License

MIT — see [LICENSE](LICENSE).

---

Built for the make.fun Black Friday bounty. If you enter too: https://make.fun/r/ds1567x3
