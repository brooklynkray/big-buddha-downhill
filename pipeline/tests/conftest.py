import json

import pytest

from bbd_pipeline.config import BBOX, OUT, RAW


@pytest.fixture(scope="session")
def osm():
    p = RAW / "osm.json"
    if not p.exists():
        pytest.skip("run `uv run python -m bbd_pipeline all` first (downloads data)")
    return json.loads(p.read_text())


@pytest.fixture(scope="session")
def route(osm):
    from bbd_pipeline.route import build_route
    return build_route(osm)


@pytest.fixture(scope="session")
def exported():
    if not (OUT / "terrain.json").exists():
        pytest.skip("no exported data yet")
    return {n: json.loads((OUT / f"{n}.json").read_text()) for n in ("terrain", "route", "world")}


@pytest.fixture(scope="session")
def bbox():
    return BBOX
