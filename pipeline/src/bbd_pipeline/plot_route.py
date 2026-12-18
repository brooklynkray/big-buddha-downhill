"""Draw the route over the OSM roads with candidate landmarks, for a human check."""
import json

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

from .config import RAW, REPORTS
from .route import build_route


def main():
    osm = json.loads((RAW / "osm.json").read_text())
    r = build_route(osm)
    lats = [p[0] for p in r["latlon"]]; lons = [p[1] for p in r["latlon"]]
    pad = 0.006
    fig, ax = plt.subplots(figsize=(14, 8), dpi=110)
    for el in osm["elements"]:
        t = el.get("tags", {})
        if el["type"] == "way" and "highway" in t and el.get("geometry"):
            g = [p for p in el["geometry"] if p]
            ax.plot([p["lon"] for p in g], [p["lat"] for p in g], color="#bbb", lw=0.6, zorder=1)
        if el["type"] == "way" and "building" in t and el.get("geometry"):
            g = [p for p in el["geometry"] if p]
            ax.fill([p["lon"] for p in g], [p["lat"] for p in g], color="#e8c9a0", lw=0, zorder=1)
    ax.plot(lons, lats, color="#d62728", lw=2.5, zorder=3, label=f"route {r['length_m']:.0f} m")
    ax.scatter([lons[0]], [lats[0]], s=90, color="green", zorder=4, label="start")
    ax.scatter([lons[-1]], [lats[-1]], s=90, color="black", zorder=4, label="finish")
    for el in osm["elements"]:
        t = el.get("tags", {})
        n = t.get("name:en") or t.get("name") or ""
        if el["type"] != "node" or not n:
            continue
        if not (min(lons) - pad < el["lon"] < max(lons) + pad and min(lats) - pad < el["lat"] < max(lats) + pad):
            continue
        if any(k in n.lower() for k in ("elephant", "tiger", "atv", "rabbit", "big c", "bigc", "7-eleven", "buddha", "cafe")):
            ax.scatter([el["lon"]], [el["lat"]], s=12, color="#1f77b4", zorder=5)
            ax.annotate(n[:28], (el["lon"], el["lat"]), fontsize=6, zorder=6)
    ax.set_xlim(min(lons) - pad, max(lons) + pad); ax.set_ylim(min(lats) - pad, max(lats) + pad)
    ax.set_aspect(1 / 0.9907)  # cos(7.83 deg)
    ax.legend(loc="lower right"); ax.set_title("Big Buddha -> Chalong route (OSM, (c) OpenStreetMap contributors)")
    REPORTS.mkdir(exist_ok=True)
    fig.savefig(REPORTS / "route.png", bbox_inches="tight")


if __name__ == "__main__":
    main()
