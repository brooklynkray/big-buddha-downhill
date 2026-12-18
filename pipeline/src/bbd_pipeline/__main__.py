"""Run the whole pipeline: python -m bbd_pipeline all"""
import json
import sys

from .config import RAW, REPORTS
from . import fetch_osm, fetch_dem, terrain, world, export
from .route import build_route


def main(argv):
    force = "--refetch" in argv
    osm = fetch_osm.fetch(force=force)
    r = build_route(osm)
    dem = fetch_dem.fetch(r["latlon"])
    res = terrain.build(dem, r["latlon"])
    w = world.build_world(osm, res)
    w["route_meta"] = {"osm_ways": r["ways"], "start_node": r["start_node"],
                       "finish_node": r["finish_node"], "junction_node": r["junction_node"],
                       "start_latlon": r["latlon"][0], "finish_latlon": r["latlon"][-1]}
    export.write(res, w)
    ry = res["route"]["y"]
    summary = {"route_length_m": float(res["route"]["s"][-1]), "start_h": float(ry[0]),
               "finish_h": float(ry[-1]), "drop_m": float(ry[0] - ry[-1]),
               "near_grid": [res["near"]["nx"], res["near"]["nz"]], "far_grid": [res["far"]["nx"], res["far"]["nz"]],
               "landmarks": [(l["kind"], l["name"], l["s"], l["offset"]) for l in w["landmarks"]],
               "pois": [(q["cat"], q["name"], q["s"], q["offset"]) for q in w["pois"]], "buildings": len(w["buildings"]), "landuse": len(w["landuse"]),
               "roads": len(w["roads"]), "power": len(w["power"])}
    REPORTS.mkdir(exist_ok=True)
    (REPORTS / "summary.json").write_text(json.dumps(summary, indent=1))
    print(json.dumps(summary, indent=1))


if __name__ == "__main__":
    main(sys.argv[1:])
