# Landmarks

Positions come from OpenStreetMap (matched by name, never typed in) and are measured along the exported route
(`s` = metres from the start line). "Street-checked" means confirmed against street-level imagery, which we have
not been able to do yet (Mapillary needs a token; KartaView unreachable). Re-run `uv run python -m bbd_pipeline all`
to refresh; the pipeline writes the live list to `pipeline/reports/summary.json`.

| Landmark | Verified | Source | Distance down route | Notes |
|---|---|---|---|---|
| Big Buddha car park (start) | Yes (OSM + aerial photo) | OSM way 488247775 "Big Buddha Parking"; Commons aerial photo | 0 m | Car park is on the statue's west side. |
| Big Buddha statue | Yes (OSM + photos) | OSM way 242673270; many Commons photos | beside start, ~65 m off road | Faces ESE over Chalong Bay. |
| Cafe next to the car park | Partly | OSM "Nak-Kerd Seaview cafe" is ~840 m down; no cafe tagged at the car park itself | 0 m (assumed) | Brooklyn's memory; stalls with green roofs are visible in aerial photos. |
| Thai Gallery and Coffee Bar (**rabbit cafe**) | Probable | OSM node 4101064989; visitor listings mention rabbits | upper loop (see summary.json) | Not street-checked. |
| Elephant farm | OSM only | OSM node 11037598105 | ~1760 m | |
| Million Chili Cafe | OSM only | OSM node 11031718522 | ~2290 m | |
| Elephant Feeding | OSM only | OSM node 11031718523 | ~2300 m | |
| Baan Phu Du Lay Cafe | OSM + web | OSM node 11031718527; phuket101.net says it is on Soi Yot Sane 1, halfway up, terrace over Chalong Bay | ~3030 m | |
| Elephant bathing | OSM only | OSM node 10973826441 | ~3480 m (130 m off road) | |
| Tiger Park Big Buddha (**tiger sanctuary**) | OSM + web | OSM node 5511343724; ticket sites give 82/2 Moo 10 Soi Yot Sane 1 | ~4020 m | |
| ATV adventure (**ATV place**) | OSM only | OSM node 11021489083 | ~4630 m | |
| ATV / Buggy to Big Buddha + Elephant | OSM only | OSM nodes 11021489082, 11021489081 | ~4880 m | |
| 7-Eleven (several) | OSM only | OSM brand tags | ~5430 m, ~5590 m, finish | Original lookalike signage only. |
| Mini Big C (**Big C**, finish) | OSM only | OSM node 10310470814 | finish (~5840 m) | Original lookalike signage only. |
| Small local shops | OSM buildings | 1600+ OSM building footprints near the route | last ~800 m | |
