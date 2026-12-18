"""Turn the DEM + route into game terrain (metres, UTM 47N, local origin at the start line).

Local frame used everywhere in exported data:
  x = east  (metres from the start line)
  z = south (metres from the start line, so north is -z, matching three.js with y up)
  y = height above sea level (metres)
"""
from __future__ import annotations

import numpy as np
import rasterio
from pyproj import Transformer
from rasterio.warp import Resampling, reproject
from rasterio.transform import from_origin
from scipy.ndimage import gaussian_filter, gaussian_filter1d, minimum_filter1d
from scipy.spatial import cKDTree

from .config import UTM_EPSG

TO_UTM = Transformer.from_crs(4326, UTM_EPSG, always_xy=True)

ROAD_HALF_WIDTH = 4.0      # Soi Yot Sane 1 is tagged 2 lanes; about 7-8 m of tarmac
SHOULDER = 3.0             # flat verge either side
BLEND = 30.0               # distance over which the cut/fill blends into natural ground
STEP = 2.0                 # densified route spacing (m)


def to_local(lat, lon, origin):
    e, n = TO_UTM.transform(np.asarray(lon), np.asarray(lat))
    return np.asarray(e) - origin[0], origin[1] - np.asarray(n)


def densify(x, z, step=STEP):
    seg = np.hypot(np.diff(x), np.diff(z))
    d = np.concatenate([[0], np.cumsum(seg)])
    s = np.arange(0, d[-1], step)
    if d[-1] - s[-1] < step * 0.25:
        s[-1] = d[-1]          # avoid a near-zero final step
    else:
        s = np.append(s, d[-1])
    return np.interp(s, d, x), np.interp(s, d, z), s


def warp_grid(dem_path, origin, x0, z0, nx, nz, cell):
    """Resample the DEM onto a local grid. Row 0 is the north edge (smallest z)."""
    dst = np.zeros((nz, nx), dtype=np.float32)
    transform = from_origin(origin[0] + x0, origin[1] - z0, cell, cell)
    with rasterio.open(dem_path) as ds:
        reproject(source=rasterio.band(ds, 1), destination=dst, dst_transform=transform,
                  dst_crs=f"EPSG:{UTM_EPSG}", resampling=Resampling.cubic, dst_nodata=0)
    return dst


def road_profile(raw_heights, step=STEP):
    """Raw DSM samples along the road -> smooth road surface.

    1. rolling minimum over ~40 m removes tree canopy / roof spikes (DSM, not bare earth)
    2. gaussian smoothing over ~30 m removes the 30 m grid staircase
    """
    h = minimum_filter1d(raw_heights, size=max(3, int(40 / step)), mode="nearest")
    return gaussian_filter1d(h, sigma=30 / step, mode="nearest")


def build(dem_path, route_latlon, margin=450.0, cell=5.0, far_margin=3500.0, far_cell=30.0):
    lat = np.array([p[0] for p in route_latlon]); lon = np.array([p[1] for p in route_latlon])
    e, n = TO_UTM.transform(lon, lat)
    origin = (float(e[0]), float(n[0]))
    x, z = np.array(e) - origin[0], origin[1] - np.array(n)
    rx, rz, rs = densify(x, z)
    # OSM stores the road as straight segments; round the corners (sigma 6 m keeps hairpins tight)
    rx = gaussian_filter1d(rx, sigma=3, mode="nearest"); rz = gaussian_filter1d(rz, sigma=3, mode="nearest")
    rx, rz, rs = densify(rx, rz)

    def grid_bounds(m, c):
        x0 = np.floor((rx.min() - m) / c) * c; x1 = np.ceil((rx.max() + m) / c) * c
        z0 = np.floor((rz.min() - m) / c) * c; z1 = np.ceil((rz.max() + m) / c) * c
        return x0, z0, int((x1 - x0) / c) + 1, int((z1 - z0) / c) + 1

    # --- near terrain
    x0, z0, nx, nz = grid_bounds(margin, cell)
    near = warp_grid(dem_path, origin, x0, z0, nx, nz, cell)
    # light smoothing of the DSM: knocks down single-tree spikes
    near = gaussian_filter(near, sigma=1.0)

    # road heights from the near grid
    gi = (rx - x0) / cell; gj = (rz - z0) / cell
    from scipy.ndimage import map_coordinates
    raw = map_coordinates(near, [gj, gi], order=1, mode="nearest")
    ry = road_profile(raw)

    # carve the road into the terrain
    gx, gz = np.meshgrid(x0 + np.arange(nx) * cell, z0 + np.arange(nz) * cell)
    tree = cKDTree(np.c_[rx, rz])
    dist, idx = tree.query(np.c_[gx.ravel(), gz.ravel()], distance_upper_bound=ROAD_HALF_WIDTH + SHOULDER + BLEND)
    dist = dist.reshape(gx.shape); idx = idx.reshape(gx.shape)
    inside = np.isfinite(dist)
    road_h = np.zeros_like(near)
    road_h[inside] = ry[idx[inside]] - 0.05  # terrain sits just under the road ribbon
    flat = ROAD_HALF_WIDTH + SHOULDER
    t = np.clip((dist - flat) / BLEND, 0, 1)
    t = t * t * (3 - 2 * t)
    w = np.where(inside, 1 - t, 0.0)
    near = (near * (1 - w) + road_h * w).astype(np.float32)

    # --- far terrain (views of Chalong Bay, Kata hills)
    fx0, fz0, fnx, fnz = grid_bounds(far_margin, far_cell)
    far = warp_grid(dem_path, origin, fx0, fz0, fnx, fnz, far_cell)

    return {
        "origin_utm": origin,
        "route": {"x": rx, "z": rz, "y": ry, "y_raw": raw, "s": rs},
        "near": {"x0": x0, "z0": z0, "nx": nx, "nz": nz, "cell": cell, "h": near},
        "far": {"x0": fx0, "z0": fz0, "nx": fnx, "nz": fnz, "cell": far_cell, "h": far},
    }
