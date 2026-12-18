import json

import numpy as np
import pytest
import rasterio

from bbd_pipeline import export, fetch_osm
from bbd_pipeline.config import OUT
from bbd_pipeline.fetch_dem import dem_path, srtm_sample
from bbd_pipeline.route import haversine


# ---------- bounding box
def test_bbox_contains_start_and_finish(route, bbox):
    s, w, n, e = bbox
    for lat, lon in (route["latlon"][0], route["latlon"][-1]):
        assert s < lat < n and w < lon < e


def test_route_extent_is_sensible(route):
    lats = [p[0] for p in route["latlon"]]; lons = [p[1] for p in route["latlon"]]
    ew = haversine(lats[0], min(lons), lats[0], max(lons))
    ns = haversine(min(lats), lons[0], max(lats), lons[0])
    assert 1500 < ew < 6000, ew
    assert 300 < ns < 3000, ns


def test_near_grid_covers_route_with_margin(exported):
    lay = exported["terrain"]["layers"]["near"]
    xs = [p[0] for p in exported["route"]["points"]]; zs = [p[2] for p in exported["route"]["points"]]
    x1 = lay["x0"] + (lay["nx"] - 1) * lay["cell"]; z1 = lay["z0"] + (lay["nz"] - 1) * lay["cell"]
    assert lay["x0"] < min(xs) - 300 and x1 > max(xs) + 300
    assert lay["z0"] < min(zs) - 300 and z1 > max(zs) + 300


# ---------- route continuity
def test_route_is_one_connected_chain(route):
    assert len(route["nodes"]) == len(set(route["nodes"])), "route revisits a node"
    gaps = [haversine(*a, *b) for a, b in zip(route["latlon"], route["latlon"][1:])]
    assert max(gaps) < 150, f"gap of {max(gaps):.0f} m between OSM nodes"
    assert min(gaps) > 0


def test_route_length_matches_published_figure(route):
    # Guides describe the climb from Chao Fa West Road to the top as "roughly 6 km".
    assert 4500 < route["length_m"] < 7000


def test_exported_route_is_dense_and_monotonic(exported):
    pts = exported["route"]["points"]
    s = np.array([p[3] for p in pts])
    assert np.all(np.diff(s) > 0)
    step = np.hypot(np.diff([p[0] for p in pts]), np.diff([p[2] for p in pts]))
    assert step.max() <= 2.05


def test_route_has_no_sharp_reversals(exported):
    pts = np.array([[p[0], p[2]] for p in exported["route"]["points"]])
    d = np.diff(pts[::5], axis=0)
    ang = np.arctan2(d[:, 1], d[:, 0])
    turn = np.abs((np.diff(ang) + np.pi) % (2 * np.pi) - np.pi)
    assert turn.max() < np.radians(120)


# ---------- elevation
def test_drop_matches_independent_srtm(route):
    with rasterio.open(dem_path(*route["latlon"][0])) as ds:
        cop = [v[0] for v in ds.sample([(lo, la) for la, lo in route["latlon"]])]
    try:
        srtm = srtm_sample(route["latlon"])
    except Exception as exc:  # network down: say so rather than pass silently
        pytest.skip(f"SRTM reference unavailable: {exc}")
    cop_drop = cop[0] - cop[-1]; srtm_drop = srtm[0] - srtm[-1]
    assert cop_drop > 200
    assert abs(cop_drop - srtm_drop) < 0.15 * srtm_drop, (cop_drop, srtm_drop)
    # whole profiles agree on average (DSM vs SRTM differ by canopy, a few metres)
    assert np.mean(np.abs(np.array(cop) - np.array(srtm))) < 20


def test_smoothed_road_keeps_the_real_drop(exported, route):
    pts = exported["route"]["points"]
    with rasterio.open(dem_path(*route["latlon"][0])) as ds:
        cop = [v[0] for v in ds.sample([(lo, la) for la, lo in (route["latlon"][0], route["latlon"][-1])])]
    drop = pts[0][1] - pts[-1][1]
    assert abs(drop - (cop[0] - cop[1])) < 25


def test_road_has_no_impossible_steps(exported):
    pts = exported["route"]["points"]
    y = np.array([p[1] for p in pts]); s = np.array([p[3] for p in pts])
    grade = np.abs(np.diff(y) / np.diff(s))
    assert grade.max() < 0.35, grade.max()  # 35 %: steep Phuket roads are ~25 %


# ---------- export
def test_height_roundtrip():
    h = np.random.default_rng(1).uniform(-10, 500, size=(7, 11)).astype(np.float32)
    back = export.decode_heights(export.encode_heights(h), 11, 7)
    assert np.max(np.abs(back - h)) <= export.H_SCALE / 2 + 1e-4


def test_exported_heightmaps_match_their_metadata(exported):
    for name, lay in exported["terrain"]["layers"].items():
        b = (OUT / lay["file"]).read_bytes()
        assert len(b) == lay["nx"] * lay["nz"] * 2, name


def test_landmarks_are_found_from_osm(exported):
    kinds = {l["kind"] for l in exported["world"]["landmarks"]}
    for k in ("parking", "big_buddha", "elephant", "tiger", "atv", "seven_eleven", "big_c"):
        assert k in kinds, k


# ---------- validation refuses bad data
def test_osm_validation_rejects_bad_answers():
    with pytest.raises(ValueError):
        fetch_osm.validate({})
    with pytest.raises(ValueError):
        fetch_osm.validate({"elements": []})
    with pytest.raises(ValueError):
        fetch_osm.validate({"elements": [{"type": "node", "id": 1, "lat": 51.5, "lon": 0.0}]})
