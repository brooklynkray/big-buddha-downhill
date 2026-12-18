"""Find the race route in the OSM road graph: Big Buddha car park -> Soi Yot Sane 1 -> Chao Fa West Road.

Start and finish are found from OSM tags, never from typed-in coordinates:
  * start  = the road node nearest the way tagged amenity=parking + name "Big Buddha Parking"
  * finish = the node where Soi Yot Sane 1 meets Chao Fa West Road (Chaofah Tawantok Road)
"""
from __future__ import annotations

import math

import networkx as nx

DRIVABLE = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential",
            "service", "living_street", "primary_link", "secondary_link", "tertiary_link", "track"}

ROUTE_ROAD = "Soi Yot Sane 1"
FINISH_ROAD = "Chaofah Tawantok Road"
START_PARKING = "Big Buddha Parking"


def haversine(lat1, lon1, lat2, lon2) -> float:
    r = 6371008.8
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp, dl = p2 - p1, math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.asin(math.sqrt(a))


def name_en(tags: dict) -> str:
    return tags.get("name:en") or tags.get("name") or ""


def road_graph(osm: dict) -> tuple[nx.Graph, dict[int, tuple[float, float]]]:
    g = nx.Graph()
    pos: dict[int, tuple[float, float]] = {}
    for el in osm["elements"]:
        if el["type"] != "way" or el.get("tags", {}).get("highway") not in DRIVABLE:
            continue
        nodes, geom = el.get("nodes", []), el.get("geometry", [])
        if len(nodes) != len(geom):
            continue
        for nid, p in zip(nodes, geom):
            if p:
                pos[nid] = (p["lat"], p["lon"])
        for a, b in zip(nodes, nodes[1:]):
            if a in pos and b in pos:
                g.add_edge(a, b, length=haversine(*pos[a], *pos[b]), way=el["id"])
    return g, pos


def find_start_finish(osm: dict, g: nx.Graph, pos: dict) -> tuple[int, int, dict]:
    parking = [el for el in osm["elements"] if el.get("tags", {}).get("amenity") == "parking"
               and name_en(el["tags"]) == START_PARKING]
    if len(parking) != 1:
        raise ValueError(f"expected one '{START_PARKING}', found {len(parking)}")
    pg = parking[0]["geometry"]
    plat = sum(p["lat"] for p in pg) / len(pg)
    plon = sum(p["lon"] for p in pg) / len(pg)

    route_nodes, finish_nodes = set(), set()
    for el in osm["elements"]:
        if el["type"] != "way":
            continue
        n = name_en(el.get("tags", {}))
        if n == ROUTE_ROAD:
            route_nodes.update(el["nodes"])
        elif n == FINISH_ROAD:
            finish_nodes.update(el["nodes"])
    if not route_nodes:
        raise ValueError(f"no way named {ROUTE_ROAD}")
    junction = route_nodes & finish_nodes
    if len(junction) != 1:
        raise ValueError(f"expected one {ROUTE_ROAD}/{FINISH_ROAD} junction, found {len(junction)}")
    finish = junction.pop()
    start = min((n for n in g.nodes if haversine(plat, plon, *pos[n]) < 250),
                key=lambda n: haversine(plat, plon, *pos[n]))
    return start, finish, {"parking_centre": (plat, plon)}


FINISH_SHOP_NAMES = ("Mini Big C", "Big C Mini", "Mini BigC", "BigC mini")
FINISH_SHOP_MAX_M = 800  # only accept a Big C this close to the junction


def finish_on_main_road(osm: dict, g: nx.Graph, pos: dict, junction: int) -> int | None:
    """Road node on Chao Fa West Road nearest the Big C closest to the junction."""
    jl = pos[junction]
    shops = []
    for el in osm["elements"]:
        t = el.get("tags", {})
        if name_en(t) not in FINISH_SHOP_NAMES:
            continue
        if el["type"] == "node":
            c = (el["lat"], el["lon"])
        else:
            gg = [p for p in el.get("geometry", []) if p]
            c = (sum(p["lat"] for p in gg) / len(gg), sum(p["lon"] for p in gg) / len(gg))
        d = haversine(*jl, *c)
        if d < FINISH_SHOP_MAX_M:
            shops.append((d, c, el["id"]))
    if not shops:
        return None
    _, c, _ = min(shops)
    main_nodes = set()
    for el in osm["elements"]:
        if el["type"] == "way" and name_en(el.get("tags", {})) == FINISH_ROAD:
            main_nodes.update(n for n in el["nodes"] if n in g)
    return min(main_nodes, key=lambda n: haversine(*c, *pos[n]))


def build_route(osm: dict) -> dict:
    g, pos = road_graph(osm)
    start, junction, info = find_start_finish(osm, g, pos)
    path = nx.shortest_path(g, start, junction, weight="length")
    finish = finish_on_main_road(osm, g, pos, junction)
    info["junction_node"] = junction
    if finish is not None and finish != junction:
        tail = nx.shortest_path(g, junction, finish, weight="length")
        path = path + tail[1:]
    else:
        finish = junction
    pts = [pos[n] for n in path]
    dist = [0.0]
    for a, b in zip(pts, pts[1:]):
        dist.append(dist[-1] + haversine(*a, *b))
    ways = []
    for a, b in zip(path, path[1:]):
        w = g.edges[a, b]["way"]
        if not ways or ways[-1] != w:
            ways.append(w)
    return {"nodes": path, "latlon": pts, "dist": dist, "length_m": dist[-1],
            "ways": ways, "start_node": start, "finish_node": finish, **info}
