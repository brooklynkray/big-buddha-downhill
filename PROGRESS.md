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
- Version: the RELEASE file is shown on screen as V<n>. Before `npm run deploy`, add a `## V<n+1> (date)` entry to CHANGELOG.md (deploy refuses without it); deploy raises RELEASE, tags v<n>, and makes the GitHub Release from that entry. Tell players which V<n> has a fix.
- Screenshot: `node tools/shot.mjs "http://localhost:5173/?<params>" shots/x.png 4000` (headless Chromium, real GPU).
- Reference photos: `python3 -I tools/commons.py <outdir> "cat:<Category>"` (Commons is rate limited; it waits 2 s per file).

## Graphics levels (V11)
- One table, `src/core/detail.ts`: ultra, high, smooth, sharp, low. Never test for a level elsewhere; add a column. `?q=<level>` forces one, `?set=density:1,ao:0` overrides single settings for measuring.
- PCs offer ultra/high/smooth/low, touch offers smooth/sharp/low. First visit goes by the chip name; "Find my best level" (`trial` in main.ts) builds and times each level, best first, reloading between them.
- `adapt` in main.ts protects 60 frames a second: busy processor lowers `detail.ease` (distances), busy graphics chip lowers `sharp` (pixels), and a cut that does not help is undone.
- `settle.ts` freezes everything still. Anything that moves must be added to the scene after `buildWorld`.
- Measure with `tools/smooth.mjs phone|ipad|pc <level> <metres>` (real time ride, `SLOW=2` is about a recent phone, `GPU=nvidia`), `tools/calls.mjs`, `tools/profile.mjs`, `tools/ablate.mjs`, `tools/besttest.mjs <out>`.
- `tools/live.mjs ultra <secs> <metres>` rides in a real window on the NVIDIA card and closes itself if the card or desktop is in trouble. Full Chromium Vulkan (`MODE=vkall`) cannot start the game there, so it and `play-ultra.sh` use OpenGL.
- None of this has been timed on a real phone, only on pretend ones.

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
- [x] M3 landmark blockout (all LANDMARKS.md entries placed from OSM positions; `src/world/landmarks.ts`)
- [x] M4 visual pass: Big Buddha model, car park with tuk tuks, stalls, OSM buildings, power lines, vegetation, warm hazy sky
- [x] M5 five rivals, collisions (poles, rails, buildings, riders), barging, shortcut chute at the hairpin, kickers
- [x] M6 procedural music (Afro house + UK drill, N/M keys), ride sounds, cicadas, title/pause/results menus, gamepad, credits
- [x] M7 `npm run build` static site in dist/ verified in `vite preview`; `npm run play`. Not published anywhere: hosting needs Brooklyn's OK.

## Tools
- `node tools/landmarks.mjs [filter]` screenshots every landmark camera into shots/lm_*.png (`?view=<kind|index>`).
- `node tools/ride.mjs` runs solo, shortcut and rivals autopilot races (expect about 5:33, 5:23, field 5:25 to 5:35).
- URL params: `?s=<metres>` start mid-route, `?shot` freeze, `?fly` fly camera, `?menu` title, `?view=` landmark camera, `?q=low`.

## Feedback round 1 (Brooklyn played it, 2026-12-18)
- Steering was inverted: fixed. Touch controls for iPad/phone: done (tools/touchtest.mjs). Trees looked European and the town weak:
  reworked against Commons reference photos (see commit "Visual pass from reference photos"). `?cam=x,y,z,tx,ty,tz` frames comparison shots.

## Real roadside places (2026-12-18)
- Pipeline exports `pois`: every OSM place within 48 m of the route, by category (pipeline/src/bbd_pipeline/world.py `poi_category`). 68 found.
- src/world/pois.ts: a place mapped inside a building signs that building with its real type; the rest get a stall, shop, bar, viewpoint deck, zipline tower, mural wall or shelter at their mapped spot. Footprints are collision polygons.
- Signs: real names for independent places, generic for chains, no logos. "Arch" at 156 m is skipped: nothing says what it looks like.
- Brown direction signs at 950/2450/3950/5520 m with true distances.
- Web research: no source for a gate at the Chao Fa West turn-off; MMA GUY Cafe found online in Chalong (maybe inside Phuket Fight Club), not on the route in OSM, so not placed.
- Controls: forward pedals then auto-tucks above 30 km/h; touch analog stick (up rides, down brakes).
- Touch input uses plain touch events on iOS (pointer capture may leave the stick dead on iPhones, reported 2026-12-18); pointer events elsewhere. A thumb landing near the stick still grabs it. Touch ids can be negative in iOS Safari (iPhone and iPad): never use -1 as "no finger" (it left the stick dead, fixed d7052c8).

## Life on the road, coconuts (V5, 2026-12-19)
- src/world/people.ts (Crowd) + src/models/person.ts: ~660 instanced people, one draw call per outfit; limbs swing in the vertex shader (aWalk = phase, stride; >1.5 = running). Each person loops waypoints; shop stops are hidden (inside). Nobody may stand on the road surface. Brooklyn asked for walkers and joggers anywhere on the hill, not only by buildings.
- src/game/traffic.ts: uphill cars/pickups/tuk tuks/scooters at lateral +2.25/+2.9 (drive on the left), downhill scooters at -2.7, climbing cyclists. Vehicles brake, hoot and pull to the edge for bikes; rivals use `traffic.avoid` (checks their real lateral, not only their line). Collisions via `traffic.resolve`.
- src/game/coconuts.ts: ~275 coconuts; collected by the player only; best count in localStorage `bbd-coconuts`. Brooklyn first suggested Chang/Singha bottles; declined (real brands, beer, kids play it) and they chose coconuts.
- `node tools/ride.mjs` now also reports coconuts and traffic impacts. Expect solo ~5:20 to 5:50, field ~5:25 to 5:50 (traffic is random).
- tools/touchtest.mjs sometimes fails with "Unable to capture screenshot" at iPad size (headless capture flake, also seen as passing on rerun); fps unchanged.

## Online leaderboard (V6, 2026-12-19)
- Supabase project `big-buddha-downhill` (ref qnuhbyeaptvkfywvfyww, Singapore, free plan) in org "Big Buddha Downhill", made with Brooklyn's approval. DB password only in `.env.supabase` (git-ignored). CLI: `npx supabase ...` (logged in as Brooklyn; it asks for consent before changes).
- Schema and all checks: supabase/migrations/20261219000000_leaderboard.sql. Change it with a new migration, then `npx supabase db push --remote`. Table `scores` is closed (RLS, no policies); only `submit_score` and `get_leaderboard` (security definer) are callable by anon.
- Delete a cheat: `npx supabase db query --remote "delete from public.scores where name = '...'"` or the dashboard table editor.
- Client: src/game/leaderboard.ts, config src/leaderboard.config.ts (publishable key, public). Runs post only from a full ride (no `?s=`), with 11 splits at every 500 m.
- Free plan: the project can pause after about a week with no activity; restore it from the dashboard.
- Tested the SQL in a throwaway local Postgres (scratchpad) with a mock REST server before going live.
- Next idea (not started): ghost racing against the top riders' recorded runs, built on this.

## Known issues / next steps
- Only one real hairpin exists, so there is one shortcut (858 to 1154 m). More could come from OSM side sois that rejoin the route.
- Landmark buildings are lookalike blockouts placed at OSM positions; none has been checked against street-level photos yet.
- The car park cafe is not in OSM; its spot is an estimate. The Big Buddha platform height (375 m) is an estimate (the DSM includes the statue).
- Low graphics only lowers resolution and turns shadows off; vegetation density is not yet scaled for Iris Xe.
- Mapillary needs a token; KartaView unreachable. Street-level checks of landmarks still to do.
- Commons rate limited after ~60 files; retry later for tuk tuks, shop fronts, elephant camps.

## The V9 rebuild (2026-12-23)
- Brooklyn found V8 "trashy and Roblox" and wanted a high quality look; they approved the new screenshots before release. Keep to this standard.
- Look: `src/world/art.ts` (scans), `sky.ts` (light and haze per time of day, written into three's fog chunk BEFORE any material compiles, so a change of light reloads the page), `terrain.ts`, `road.ts`, `foliage.ts` + `vegetation.ts`, `facade.ts` (walls, windows and see-through shops in the shader), `core/post.ts`.
- Models are sculpted offline as distance functions: `tools/sculpt/*.ts`, built with `tools/sculpt/all.sh [names]` into `public/art/models.bin/.json`, painted at run time by `src/models/sculpt.ts`.
- Cost: `vegetation.ts` has full, far and speck versions of each tree, plus a simple copy that only casts shadows. `bundle.ts` merges still, plain coloured meshes. Touch devices get smaller shadow maps, 2x smoothing and fewer plants (`TOUCH` in sky.ts): about 175 MB of graphics memory against 280 MB on a laptop.
- Riding: `game/bike.ts` (`arcade` is on for a person and off for the autopilot, so ride.mjs stays comparable with V8), `style.ts`, `fx.ts`, `chasecam.ts`, `hud.ts`.
- Checks: set `PORT` for another dev server. `play.mjs` (real key presses), `finish.mjs` (results; blocks the leaderboard), `ride.mjs`, `touchtest.mjs`, `landmarks.mjs` (`PART=0/2` shares the work, `FROM=n`), `cost.mjs`, `memory.mjs`, `weigh.mjs`, `shots.mjs`. A blank canvas or 0 draw calls in a test usually means the NVIDIA card is out of memory: run on Intel (`GPU=intel`), two at a time.

## V10: street fight (23 December 2026)
- Brooklyn asked for a much bigger pack, punching and kicking riders off, a shout button, no sinking wheels and a better road. Swearing is his idea, but children play this too, so it is a menu setting that starts switched off. Keep it that way.
- **Wheels:** physics still rides on `world.height`. What you see is `world.top(x, z, hint)`: road crown and shoulders (`roadTop` in road.ts), shortcut ribbon, car park slab (`slab` in landmarks.ts), or the ground. `updateModel` puts both wheels on it. `HeightGrid.sample` uses the same triangles as the drawn terrain. Check with `node tools/fight.mjs <out>`: it casts rays at 3,000 spots. Expect about 5 off, all at wooden ramps, which it does not count as ground.
- **Fighting:** `src/game/fight.ts` (balance `guts`, swings, grudges, falls), poses in `models/rider.ts` (`punch`, `kick`, `flinch`, `fist`, `fall`), effects in `brawl` in main.ts. After a fall you are safe for 3.5 s, and only one rival at a time swings at the player.
- **Banter:** `src/game/banter.ts` holds the lines, bubbles and balance bars. Voices are one mp3 with a json of start and length per line, `p|r` (player or rival), `m|f`, then the line. The rude file is only downloaded when the setting is on.
- **Pack:** `PACK` in main.ts, `?pack=n` to override. Riders further than 32 m drop small parts and most shadows; riders out of view are not drawn.
- `solids` in landmarks.ts: stalls, parked cars, café and arch are obstacles.

- Making voices: `tools/shouts/` (`lines.py` the words, `ref.py` the four voice samples, `gen.py` speaks them, slow on a processor at about 20 s a line, `join.py <raw> public/audio` trims and joins). Keep the words in step with `banter.ts`.
