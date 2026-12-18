# Assets

Everything in the game is generated in code. No third-party images, models, fonts or audio files are shipped.

| Asset | How it is made | Licence |
|---|---|---|
| Terrain, road, land use | Pipeline output from Copernicus DEM and OpenStreetMap (see ATTRIBUTION.md) | As ATTRIBUTION.md |
| Textures (asphalt, marble, walls, roofs, signs, leaves) | Procedural canvas code in `src/world/textures.ts` | Original, this project |
| Big Buddha, vehicles, animals, rider | Low-poly geometry in code (`src/models/`), modelled by eye from reference photos | Original, this project |
| Shop signage | Original lookalike colours and words; no real logos | Original, this project |
| Music: "Chalong Sunset" (Afro house, 122 BPM), "Nakkerd Hill" (UK drill, 142 BPM) | Synthesised live with Web Audio in `src/audio/music.ts`, no samples | Original, this project |
| Ride sounds (wind, tyres, freewheel, landings) | Web Audio noise and oscillators in `src/audio/sfx.ts` | Original, this project |

Reference photos used only to model by eye are listed in `reference/REFERENCES.md`; none are shipped.
