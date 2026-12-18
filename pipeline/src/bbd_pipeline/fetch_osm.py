"""Download OSM data for the area once via the Overpass API and validate it."""
from __future__ import annotations

import hashlib
import json
import time

import requests

from .config import BBOX, RAW, USER_AGENT

OVERPASS_URL = "https://overpass-api.de/api/interpreter"
OSM_FILE = RAW / "osm.json"


def build_query(bbox=BBOX) -> str:
    s, w, n, e = bbox
    b = f"({s},{w},{n},{e})"
    return f"""
[out:json][timeout:120];
(
  way["highway"]{b};
  way["building"]{b};
  way["landuse"]{b};
  way["natural"]{b};
  way["leisure"]{b};
  way["amenity"]{b};
  way["tourism"]{b};
  way["shop"]{b};
  way["power"]{b};
  way["waterway"]{b};
  node["amenity"]{b};
  node["tourism"]{b};
  node["shop"]{b};
  node["historic"]{b};
  node["natural"="peak"]{b};
  node["power"]{b};
  node["barrier"]{b};
  node["highway"~"traffic_signals|crossing|stop|give_way"]{b};
  relation["tourism"]{b};
  relation["landuse"]{b};
);
out body geom;
"""


def validate(data: dict, bbox=BBOX) -> None:
    """Refuse data that doesn't look like an Overpass answer for our box."""
    if not isinstance(data, dict) or "elements" not in data:
        raise ValueError("Overpass answer has no 'elements'")
    els = data["elements"]
    if not els:
        raise ValueError("Overpass answer is empty")
    s, w, n, e = bbox
    pad = 0.25  # long ways (rivers, land use) that cross the edge can reach well outside
    highways = 0
    for el in els:
        if el.get("type") not in ("node", "way", "relation"):
            raise ValueError(f"unexpected element type {el.get('type')!r}")
        if not isinstance(el.get("id"), int):
            raise ValueError("element without integer id")
        pts = []
        if el["type"] == "node":
            pts = [(el["lat"], el["lon"])]
        elif el["type"] == "way":
            pts = [(p["lat"], p["lon"]) for p in el.get("geometry", []) if p]
            if "highway" in el.get("tags", {}):
                highways += 1
        for lat, lon in pts:
            if not (isinstance(lat, (int, float)) and isinstance(lon, (int, float))):
                raise ValueError("non-numeric coordinate")
            if not (s - pad <= lat <= n + pad and w - pad <= lon <= e + pad):
                raise ValueError(f"coordinate {lat},{lon} far outside the box")
    if highways < 50:
        raise ValueError(f"only {highways} highway ways: area looks wrong")


def fetch(force: bool = False) -> dict:
    RAW.mkdir(parents=True, exist_ok=True)
    if OSM_FILE.exists() and not force:
        data = json.loads(OSM_FILE.read_text())
        validate(data)
        return data
    for attempt in range(3):
        r = requests.post(OVERPASS_URL, data={"data": build_query()},
                          headers={"User-Agent": USER_AGENT}, timeout=180)
        if r.status_code == 429 or r.status_code >= 500:
            time.sleep(30 * (attempt + 1))
            continue
        r.raise_for_status()
        break
    else:
        raise RuntimeError("Overpass kept refusing; try again later")
    tmp = RAW / "osm.json.part"
    tmp.write_bytes(r.content)
    data = json.loads(r.content)
    validate(data)
    tmp.replace(OSM_FILE)
    (RAW / "osm.json.sha256").write_text(hashlib.sha256(r.content).hexdigest() + "  osm.json\n")
    return data


if __name__ == "__main__":
    d = fetch()
    print(len(d["elements"]), "elements; osm base", d.get("osm3s", {}).get("timestamp_osm_base"))
