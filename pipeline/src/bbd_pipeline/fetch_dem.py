"""Download the Copernicus DEM GLO-30 tile covering the route (public AWS bucket, no key) and validate it."""
from __future__ import annotations

import hashlib
import math

import rasterio
import requests

from .config import RAW, USER_AGENT

BUCKET = "https://copernicus-dem-30m.s3.amazonaws.com"


def tile_name(lat: float, lon: float) -> str:
    la, lo = math.floor(lat), math.floor(lon)
    ns = f"{'N' if la >= 0 else 'S'}{abs(la):02d}_00"
    ew = f"{'E' if lo >= 0 else 'W'}{abs(lo):03d}_00"
    return f"Copernicus_DSM_COG_10_{ns}_{ew}_DEM"


def dem_path(lat: float, lon: float):
    return RAW / f"{tile_name(lat, lon)}.tif"


def validate(path, route_latlon) -> None:
    with rasterio.open(path) as ds:
        if ds.crs is None or ds.crs.to_epsg() != 4326:
            raise ValueError(f"unexpected CRS {ds.crs}")
        b = ds.bounds
        for lat, lon in route_latlon:
            if not (b.left <= lon <= b.right and b.bottom <= lat <= b.top):
                raise ValueError("route point outside DEM tile")
        vals = [v[0] for v in ds.sample([(lon, lat) for lat, lon in route_latlon])]
    if any(v is None or not (-50 <= v <= 1500) for v in vals):
        raise ValueError("DEM heights outside a sane range for Phuket")


def fetch(route_latlon) -> str:
    lat, lon = route_latlon[0]
    path = dem_path(lat, lon)
    if not path.exists():
        name = tile_name(lat, lon)
        url = f"{BUCKET}/{name}/{name}.tif"
        r = requests.get(url, headers={"User-Agent": USER_AGENT}, timeout=300)
        r.raise_for_status()
        tmp = path.with_suffix(".part")
        tmp.write_bytes(r.content)
        validate(tmp, route_latlon)
        tmp.replace(path)
        (RAW / f"{name}.tif.sha256").write_text(hashlib.sha256(r.content).hexdigest() + f"  {name}.tif\n")
    validate(path, route_latlon)
    return str(path)


# --- independent reference: SRTM (NASA, public domain) via the AWS terrain tiles bucket, used only by tests
SRTM_URL = "https://s3.amazonaws.com/elevation-tiles-prod/skadi/{ns}/{ns}{ew}.hgt.gz"


def srtm_sample(points_latlon):
    """Heights from SRTM1 (1 arc-second) at the given points. Downloads the tile once."""
    import gzip

    import numpy as np
    lat, lon = points_latlon[0]
    la, lo = math.floor(lat), math.floor(lon)
    ns = f"{'N' if la >= 0 else 'S'}{abs(la):02d}"; ew = f"{'E' if lo >= 0 else 'W'}{abs(lo):03d}"
    path = RAW / f"srtm_{ns}{ew}.hgt.gz"
    if not path.exists():
        r = requests.get(SRTM_URL.format(ns=ns, ew=ew), headers={"User-Agent": USER_AGENT}, timeout=300)
        r.raise_for_status()
        path.write_bytes(r.content)
    raw = gzip.decompress(path.read_bytes())
    n = int(round(math.sqrt(len(raw) // 2)))
    grid = np.frombuffer(raw, dtype=">i2").reshape(n, n).astype(float)
    out = []
    for la_, lo_ in points_latlon:
        row = (la + 1 - la_) * (n - 1); col = (lo_ - lo) * (n - 1)
        r0, c0 = int(row), int(col); fr, fc = row - r0, col - c0
        v = (grid[r0, c0] * (1 - fr) * (1 - fc) + grid[r0 + 1, c0] * fr * (1 - fc)
             + grid[r0, c0 + 1] * (1 - fr) * fc + grid[r0 + 1, c0 + 1] * fr * fc)
        out.append(v)
    return out
