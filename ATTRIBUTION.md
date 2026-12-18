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

## Imagery shipped in the game

None yet.
