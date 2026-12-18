# Big Buddha Downhill

An original arcade downhill mountain-bike racer on the real road from the Big Buddha car park in Phuket down to Chalong (5.84 km, about 360 m of drop). Built with Three.js, Vite and TypeScript. Terrain comes from Copernicus elevation data and the road, buildings and landmarks from OpenStreetMap.

## Play
- `npm ci` then `npm run play` builds the game and opens it at http://localhost:4173.
- Or `npm run dev` for the development server on http://localhost:5173.

Controls: steer A/D or arrows, pedal W, brake S, tuck Shift, barge Space, pause Esc, restart R, next music track N, music on/off M. A gamepad works too (left stick, RT/LT, bumpers to tuck, X to barge, Start to pause).

## Play on a phone or iPad
On-screen buttons appear automatically on touch screens: ◀ ▶ on the left, PEDAL, BRAKE, TUCK and BARGE on the right, pause at the top. Hold the device sideways. Tip: in Safari use Share, then Add to Home Screen, for a full-screen game.
To try it from a tablet on the same Wi-Fi as this computer: `npm run play:lan`, then open the "Network" address it prints on the tablet. (A VPN on this computer can block local network access.)

## Host it
`npm run build` writes a fully static site to `dist/` (about 2 MB, relative paths), so it can be uploaded to any static host as it is. It makes no network calls at run time.

## Rebuild the data
`cd pipeline && uv run python -m bbd_pipeline all` downloads OSM and Copernicus data once into `data/raw/`, validates it, and writes `public/data/`. Tests: `uv run pytest` (pipeline) and `npm test` (game).

## Licences and credits
See ATTRIBUTION.md (data) and ASSETS.md (everything else is original and generated in code). Shop signs are original lookalikes, not real logos.
