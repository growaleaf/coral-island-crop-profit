# Coral Island Crop Profit Calculator

Static page. Shows every crop's growing area, season, growth days, regrow interval, seed cost, base sell value, profit per harvest and profit per day. Filter by season, search by name, or sort by any column. A planner below lets you pick a season, a plot count and days available to see total profit per crop for that run.

## Data

Parsed from `../source_bloxodes.html` (bloxodes.com/wiki/coral-island/crops, page states "Updated on November 11, 2026", fetched 2026-12-02) via `../parse.py` into `../parsed.json`, then converted into `data.js` by `../gen_data.py`.

89 crops covered by the source: 74 land crops, 15 underwater (ocean) crops. All parsed, no anomalies, no missing fields. Per-season counts (a crop counts once per season it grows in, so these don't sum to 89): Spring 39, Summer 42, Fall 45, Winter 25. Ocean crops are mostly year-round (all four seasons); land crops are single- or dual-season.

Base sell value only &mdash; quality-grade bonuses (Bronze/Silver/Gold/Osmium, per the source's own FAQ) are not modeled. Profit per harvest is base sell value minus seed cost. Profit per day divides that by growth days, counting only the first harvest &mdash; it understates regrow crops, which keep earning without buying a new seed. The planner computes a season total instead: single-harvest crops are replanted (new seed cost) every time they fit in the days available; regrow crops are bought once and regrow on the interval the source states.

## Files

- `index.html` &mdash; the page
- `data.js` &mdash; the 89 crops' data plus the shared `computeHarvests` planner function (also usable from Node via `module.exports`)
- `test.js` &mdash; known-answer tests, run with `node test.js`

## Caveat

Single source, game version unstated. Seed cost and base sell value may change with in-game shop updates or selling location. Verify in game before committing real playtime.
