# Assets

Models, signs, music and sound are made in code for this game. Ground, bark, leaf and sky photographs are CC0 scans from Poly Haven, and the lettering uses two open fonts; both are listed in [ATTRIBUTION.md](ATTRIBUTION.md).

| Asset | How it is made | Licence |
|---|---|---|
| Terrain, road, land use | Pipeline output from Copernicus DEM and OpenStreetMap (see ATTRIBUTION.md) | As ATTRIBUTION.md |
| Signs and painted details | Canvas code in `src/world/textures.ts`, shader code in `src/world/facade.ts` | Original, this project |
| Ground, road, bark, roofs, plaster, leaves, skies | Photographed scans, packed into `public/art/` | Poly Haven, CC0 1.0 |
| Fonts | `public/fonts/` | Barlow Condensed and Kanit, SIL OFL 1.1 |
| Big Buddha, vehicles, animals, rider | Sculpted in code (`tools/sculpt/`, painted in `src/models/`), modelled by eye from reference photos | Original, this project |
| Shop signage | Original lookalike colours and words; no real logos | Original, this project |
| Music: "Chalong Sunset" (Afro house, 122 BPM), "Nakkerd Hill" (UK drill, 142 BPM) | Synthesised live with Web Audio in `src/audio/music.ts`, no samples | Original, this project |
| Ride sounds (wind, tyres, freewheel, landings) | Web Audio noise and oscillators in `src/audio/sfx.ts` | Original, this project |

Reference photos used only to model by eye are listed in `reference/REFERENCES.md`; none are shipped.
