# Attribution

Every data source and third-party asset used in Big Buddha Downhill, with its licence.
Licences were checked on the date shown. Re-check before any public release.

## Elevation: Copernicus DEM GLO-30 (checked 2026-12-18)

- Source: Copernicus DEM GLO-30 Public, from the AWS Open Data bucket `copernicus-dem-30m` (no account needed).
  Registry: https://registry.opendata.aws/copernicus-dem/
- Licence: Copernicus WorldDEM-30 licence, free for the general public.
  Text: https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf
- We **modify** the data (reproject, resample, smooth, carve the road), so Article 6(b) applies. Required notice:

  > produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved

- Required liability sentence (Article 6(c)):

  > The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.

- Article 6(d): we must not suggest that Copernicus, ESA or the EU endorse this game.

## Map data: OpenStreetMap (checked 2026-12-18)

- Source: OpenStreetMap, fetched once through the Overpass API (https://overpass-api.de). The pipeline sends a descriptive user agent, caches the result in `data/raw/` and never queries at runtime.
- Licence: Open Database License (ODbL) 1.0, https://www.openstreetmap.org/copyright
- Required notice: **© OpenStreetMap contributors**, with a link to https://www.openstreetmap.org/copyright
- The road shape, buildings and points of interest in `public/data/` are a Produced Work derived from OSM.

## Reference imagery

Photos looked at as modelling reference only are listed in `reference/REFERENCES.md`. None are shipped in the game unless listed in the next section.

## Imagery shipped in the game (checked 2026-12-23)

All from Poly Haven (https://polyhaven.com), licence CC0 1.0 (public domain, https://polyhaven.com/license). No credit is required; we give it anyway. Each was resized, packed or recoloured for the game (`public/art/`).

- Skies: kloofendal_48d_partly_cloudy_puresky, wasteland_clouds_puresky, belfast_sunset_puresky
- Leaves, rendered from the plant models: pachira_aquatica_01, calathea_orbifolia_01, anthurium_botany_01, fern_02, nettle_plant, grass_medium_01, weed_plant_02, periwinkle_plant, island_tree_01
- Surfaces: forest_leaves_03, leafy_grass, red_dirt_mud_01, concrete_floor_worn_001, brown_mud_leaves_01, asphalt_pit_lane, white_plaster_02, clay_roof_tiles_02, worn_corrugated_iron, reed_roof_03, palm_tree_bark, bark_brown_02, weathered_brown_planks, rock_wall_09

## Fonts shipped in the game (checked 2026-12-23)

- Barlow Condensed and Kanit (Thai letters), SIL Open Font Licence 1.1. Licence texts: `public/fonts/OFL-Barlow.txt` and `public/fonts/OFL-Kanit.txt`.

## Shouting voices

`public/audio/shouts*.mp3` are synthetic: no real person said these lines. They were made offline with [Chatterbox](https://github.com/resemble-ai/chatterbox) (Resemble AI, MIT licence), steered by short samples from the [Piper](https://github.com/rhasspy/piper) voice `en_GB-vctk-medium`, which was trained on the CSTR VCTK Corpus (University of Edinburgh, https://datashare.ed.ac.uk/handle/10283/3443), licence CC BY 4.0. The recordings were trimmed, compressed and joined for the game.
