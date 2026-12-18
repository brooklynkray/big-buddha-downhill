"""Extract scenery from OSM near the route: buildings, landmarks, land use, side roads, power lines."""
from __future__ import annotations

import numpy as np
from scipy.spatial import cKDTree

from .terrain import to_local

# Landmarks the game cares about, matched by OSM name (English or Thai), never by coordinates.
LANDMARK_RULES = [
    ("big_buddha", ("Phuket Big Buddha",), ("way",)),
    ("parking", ("Big Buddha Parking",), ("way",)),
    ("elephant", ("Elephant farm", "Elephant Feeding", "Elephant bathing", "Elephant"), ("node",)),
    ("tiger", ("Tiger Park Big Buddha",), ("node", "way")),
    ("atv", ("ATV adventure", "ATV / Buggy to Big Buddha"), ("node",)),
    ("cafe", ("Million Chili Cafe", "Baan Phu Du Lay Cafe", "Nak-Kerd Seaview cafe"), ("node", "way")),
    ("rabbit_cafe", ("Thai gallery and coffee bar",), ("node", "way")),
    ("seven_eleven", ("7-Eleven",), ("node", "way")),
    ("big_c", ("Mini Big C", "Mini BigC", "Big C Mini"), ("node", "way")),
]
NEAR_ROUTE_M = 220.0
POI_NEAR_M = 48.0

# Every other mapped roadside place becomes a "poi" the game draws by category. Mapped from OSM tags only.
POI_SKIP = {"waste_basket", "waste_disposal", "toilets", "vending_machine", "bench", "parking", "motorcycle_parking",
            "bicycle_parking", "recycling", "drinking_water", "atm", "telephone", "post_box"}


def poi_category(t: dict) -> str | None:
    a, sh, tour = t.get("amenity"), t.get("shop"), t.get("tourism")
    if tour == "viewpoint": return "viewpoint"
    if tour == "artwork": return "artwork"
    if tour in ("guest_house", "hostel", "hotel", "apartment"): return "rooms"
    if t.get("sport") == "climbing_adventure": return "zipline"
    if a in POI_SKIP: return None
    if a == "shelter": return "shelter"
    if a == "bar" or a == "pub": return "bar"
    if a == "cafe": return "cafe"
    if a in ("restaurant", "fast_food", "food_court"): return "food"
    if a == "pharmacy": return "pharmacy"
    if a == "bureau_de_change": return "exchange"
    if sh in ("convenience", "supermarket"): return "mart"
    if sh in ("art", "antiques", "gallery"): return "art"
    if sh == "laundry": return "laundry"
    if sh in ("beauty", "hairdresser", "cosmetics", "massage"): return "beauty"
    if sh in ("tailor", "clothes", "shoes"): return "clothes"
    if sh == "tattoo": return "tattoo"
    if sh == "pet": return "pet"
    if sh in ("motorcycle_repair", "motorcycle", "car_repair"): return "motorbike"
    if sh in ("doityourself", "hardware", "trade"): return "hardware"
    if sh == "ticket": return "ticket"
    if sh == "travel_agency": return "tours"
    if a: return None
    if sh: return "shop"
    if t.get("name", "").lower().startswith("bus to"): return "bus"
    return None


def _name(t):
    return t.get("name:en") or t.get("name") or ""


def _centroid(el):
    if el["type"] == "node":
        return el["lat"], el["lon"]
    g = [p for p in el.get("geometry", []) if p]
    if not g:
        return None
    return sum(p["lat"] for p in g) / len(g), sum(p["lon"] for p in g) / len(g)


def _poly(el, origin):
    g = [p for p in el.get("geometry", []) if p]
    if len(g) < 3:
        return None
    x, z = to_local([p["lat"] for p in g], [p["lon"] for p in g], origin)
    return np.c_[x, z]


def build_world(osm: dict, result: dict) -> dict:
    origin = result["origin_utm"]
    r = result["route"]
    tree = cKDTree(np.c_[r["x"], r["z"]])
    near = result["near"]
    xmin, zmin = near["x0"], near["z0"]
    xmax, zmax = xmin + (near["nx"] - 1) * near["cell"], zmin + (near["nz"] - 1) * near["cell"]

    def route_pos(x, z):
        d, i = tree.query([x, z])
        # which side: sign of cross product of road direction and offset
        j = min(i + 1, len(r["x"]) - 1); k = max(j - 1, 0)
        dx, dz = r["x"][j] - r["x"][k], r["z"][j] - r["z"][k]
        side = np.sign(dx * (z - r["z"][i]) - dz * (x - r["x"][i]))
        return float(d), float(r["s"][i]), int(side)

    def in_near(x, z):
        return xmin <= x <= xmax and zmin <= z <= zmax

    landmarks, buildings, landuse, roads, power, pois = [], [], [], [], [], []
    for el in osm["elements"]:
        t = el.get("tags", {})
        nm = _name(t)
        # landmarks
        for kind, names, types in LANDMARK_RULES:
            if el["type"] in types and (nm in names or t.get("name") in names or t.get("brand") in names):
                c = _centroid(el)
                if not c:
                    continue
                x, z = to_local(c[0], c[1], origin)
                d, s, side = route_pos(float(x), float(z))
                limit = 600.0 if kind == "big_buddha" else NEAR_ROUTE_M
                if d <= limit:
                    item = {"kind": kind, "name": nm, "osm": f"{el['type']}/{el['id']}",
                            "x": round(float(x), 1), "z": round(float(z), 1),
                            "s": round(s, 1), "offset": round(d, 1), "side": side}
                    p = _poly(el, origin) if el["type"] == "way" else None
                    if p is not None:
                        item["poly"] = np.round(p, 1).tolist()
                    landmarks.append(item)
        # roadside places by category (landmarks are removed from this list below)
        cat = poi_category(t) if not t.get("highway") else None
        if cat:
            c = _centroid(el)
            if c:
                x, z = to_local(c[0], c[1], origin)
                d, s_, side = route_pos(float(x), float(z))
                if d <= POI_NEAR_M:
                    pois.append({"cat": cat, "name": nm or None, "osm": f"{el['type']}/{el['id']}",
                                 "cuisine": t.get("cuisine"), "x": round(float(x), 1), "z": round(float(z), 1),
                                 "s": round(s_, 1), "offset": round(d, 1), "side": side})
        if el["type"] != "way":
            continue
        p = _poly(el, origin)
        if "building" in t and p is not None:
            cx, cz = p.mean(axis=0)
            if not in_near(cx, cz):
                continue
            d, s, side = route_pos(cx, cz)
            if d > 400:
                continue
            lv = t.get("building:levels")
            try:
                lv = float(lv) if lv else None
            except ValueError:
                lv = None
            buildings.append({"poly": np.round(p, 1).tolist(), "levels": lv, "type": t.get("building"),
                              "name": nm or None, "shop": t.get("shop"), "amenity": t.get("amenity"),
                              "d": round(d, 1)})
        elif (t.get("landuse") or t.get("natural") or t.get("leisure")) and p is not None and "building" not in t:
            kind = t.get("landuse") or t.get("natural") or t.get("leisure")
            cx, cz = p.mean(axis=0)
            if tree.query([cx, cz])[0] < 2500:
                landuse.append({"kind": kind, "poly": np.round(p, 1).tolist()})
        elif "highway" in t and el.get("geometry"):
            g = [q for q in el["geometry"] if q]
            x, z = to_local([q["lat"] for q in g], [q["lon"] for q in g], origin)
            if not any(in_near(a, b) for a, b in zip(x, z)):
                continue
            roads.append({"kind": t["highway"], "name": nm or None, "lanes": t.get("lanes"),
                          "pts": np.round(np.c_[x, z], 1).tolist()})
        elif t.get("power") in ("line", "minor_line") and el.get("geometry"):
            g = [q for q in el["geometry"] if q]
            x, z = to_local([q["lat"] for q in g], [q["lon"] for q in g], origin)
            power.append({"kind": t["power"], "pts": np.round(np.c_[x, z], 1).tolist()})

    # one marker per real place: keep the nearest-to-route instance of each name
    seen = {}
    for lm in landmarks:
        key = (lm["kind"], lm["name"])
        if key not in seen or lm["offset"] < seen[key]["offset"]:
            seen[key] = lm
    landmarks = sorted(seen.values(), key=lambda a: a["s"])
    taken = {lm["osm"] for lm in landmarks}
    pois = sorted((q for q in pois if q["osm"] not in taken), key=lambda a: a["s"])
    return {"landmarks": landmarks, "pois": pois, "buildings": buildings, "landuse": landuse, "roads": roads, "power": power}
