# Big Buddha Downhill

An arcade downhill mountain-bike race down the real road from the **Big Buddha in Phuket, Thailand, to Chalong**: 5.8 km and about 360 m of drop, against five rivals.

**▶ Play it here: https://brooklynkray.github.io/big-buddha-downhill/**

> **This is a rough first version.** The road, the hills and the landmark positions all come from real map and elevation data. Most of the buildings and shops, though, are generic stand-ins: the signs are placeholder Thai shop types, not the real businesses on the road. The plan is to make it properly local, so that people from Chalong ride it and recognise their own street. Ideas and photos are welcome (see [Help make it real](#help-make-it-real)).

## How to play on an iPad or phone

1. Open **https://brooklynkray.github.io/big-buddha-downhill/** in Safari (iPhone or iPad) or Chrome (Android).
2. Optional but best: tap **Share**, then **Add to Home Screen**. The game then opens full screen from its own icon, like an app.
3. **Turn the device sideways.**
4. Tap **Ride**. On the menu you can also tap Mode, Music and Graphics to change them.
5. Buttons on screen:
   - **◀ ▶** (left thumb): steer
   - **PEDAL** (big green, right thumb): pedal. You can slide your thumb across to **BRAKE**.
   - **TUCK**: crouch for more speed on straights
   - **BARGE**: shove a rider next to you
   - **❚❚** (top): pause

Tips:
- Tap the screen once to start the music; phones keep sound off until you touch the page.
- Phones and tablets start on **Low detail** so it runs smoothly. A newer iPad can try **High detail** under Graphics.
- The first load downloads about 2 MB, so give it a few seconds on mobile data.

## How to play on a laptop or computer

Open **https://brooklynkray.github.io/big-buddha-downhill/** in Chrome, Edge, Firefox, Brave or Safari, then press **Enter** on **Ride**.

| Action | Keyboard | Controller |
|---|---|---|
| Steer | A / D or ← → | Left stick |
| Pedal | W or ↑ | RT or Ⓐ |
| Brake | S or ↓ | LT or Ⓑ |
| Tuck (faster) | Shift | Bumpers |
| Barge | Space | Ⓧ |
| Pause | Esc | Start |
| Restart | R | Back |
| Next music track / music on-off | N / M | |

Tips:
- Look for the wooden **SHORTCUT** sign at the big hairpin about 850 m down, and hit the wooden kickers for air. Land straight for a speed boost.
- If it stutters, choose **Graphics: Low detail** in the menu and reload the page.

## What's real and what isn't (yet)

| Real | Not real yet |
|---|---|
| The road itself, its bends and its gradient (OpenStreetMap + Copernicus elevation data) | Most shop fronts and signs: generic placeholders |
| Where the landmarks are: Big Buddha car park, elephant camps, Tiger Park, ATV places, rabbit cafe, cafes, 7-Eleven and Mini Big C spots | What those places look like close up: lookalike blockouts, original signs, no real logos |
| Building footprints from OpenStreetMap | Building detail, colours and signage of individual buildings |
| The Big Buddha's pose, emblem and setting, modelled from photos | Fine detail of the statue's face and robe |

## Help make it real

The goal is a street the locals recognise: the real cafes, the MMA guy's coffee shop, the little shops along Chao Fa West Road. The most useful help:
- **Photos you took yourself** of shop fronts along the route (Soi Yot Sane 1 and Chao Fa West Road), happy to share under a free licence.
- **Names and rough positions** of shops and places that should be in the game.

Open an issue on this repository with photos or notes. Only photos you own or that have a free licence can be used, and every one is credited.

## Run it yourself (developers)

Needs Node.js 20 or newer.

```bash
npm ci
npm run play      # builds and opens http://localhost:4173
npm run dev       # development server on http://localhost:5173
npm test          # game tests
```

Rebuild the map data (optional, needs Python and [uv](https://docs.astral.sh/uv/)): `cd pipeline && uv run python -m bbd_pipeline all`, tests with `uv run pytest`.

Publish to GitHub Pages: `npm run deploy` (builds, then pushes `dist/` to the `gh-pages` branch).

Made with Three.js, Vite and TypeScript. Everything visual and audio (models, textures, two music tracks, sound) is made in code; see ASSETS.md.

## Credits and licences

- Road, buildings and landmark positions: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, available under the Open Database Licence.
- Terrain: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.
- Reference photos were used only to model by eye and are not included; see reference/REFERENCES.md.
- Shop signs are original lookalikes. This game is not affiliated with any business, temple or attraction shown.
