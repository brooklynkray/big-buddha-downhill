# PROGRESS

Living handover file. A new session should read this first, then `git log --oneline`.

## Working rules (from Brooklyn, 2026-12-18)
- Build the whole game without stopping at milestones or asking for choices; one short summary at the very end.
- Top priority: **visual look**. It must look like the real road from Big Buddha down to Chalong.
- Reference photos first; screenshot the game (headless) at the start line and each landmark, compare, fix.
- Never use Google Maps/Earth/Street View or YouTube downloads. Only ship photos whose licence allows it, logged in ATTRIBUTION.md.
- British English, no em dashes. Never fabricate data, positions or licences. Commit after each working step.

## How to run
- Data: `cd pipeline && uv run python -m bbd_pipeline all` (downloads once into data/raw, writes public/data). Tests: `uv run pytest`.
- Game: `npm run dev` (port 5173). Tests: `npm test`. Types: `npm run typecheck`.
- Screenshot: `node tools/shot.mjs "http://localhost:5173/?<params>" shots/x.png 4000` (headless Chromium, real GPU).
- Reference photos: `python3 -I tools/commons.py <outdir> "cat:<Category>"` (Commons is rate limited; it waits 2 s per file).

## Decisions made
| Decision | Choice | Why |
|---|---|---|
| Pipeline language | Python + uv (Python 3.12 pinned) | rasterio/pyproj wheels, no system GDAL |
| Data format | raw Uint16 LE heightmaps + JSON | browsers decode PNG to 8 bits |
| Elevation | Copernicus GLO-30 (AWS), SRTM as test cross-check | agree within 2 m on the drop (360.8 vs 362.7 m) |
| Route | car park -> Soi Yot Sane 1 -> Chao Fa West Rd -> Mini Big C | found by OSM names; 5.84 km |
| Physics | custom arcade physics on the heightmap, road from the spline | predictable, fun, easy AI, no WASM |
| Frame | x east, z south, y up, metres, origin at start line | matches three.js |

## Status
- [x] M1 data pipeline + terrain viewer (fly camera)
- [x] M2 rideable bike, chase camera, timer, finish (autopilot: `node tools/ride.mjs`)
- [ ] M3 landmark blockout
- [ ] M4 visual pass (Big Buddha first)
- [ ] M5 rivals, collisions, shortcuts
- [ ] M6 audio, menus, results, controller
- [ ] M7 build + hosting

## Known issues / next steps
- Mapillary needs a token; KartaView unreachable. Street-level checks of landmarks still to do.
- Commons rate limited after ~60 files; retry later for tuk tuks, shop fronts, elephant camps.
