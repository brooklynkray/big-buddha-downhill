"""Write the game data: heightmaps (raw Uint16 LE), terrain.json, route.json, world.json."""
from __future__ import annotations

import json

import numpy as np

from .config import OUT

H_MIN = -30.0      # metres; anything lower is clamped (sea floor is irrelevant)
H_SCALE = 0.01     # 1 cm per step -> range -30 m .. 625 m


def encode_heights(h: np.ndarray) -> bytes:
    q = np.clip(np.round((h - H_MIN) / H_SCALE), 0, 65535).astype("<u2")
    return q.tobytes()


def decode_heights(b: bytes, nx: int, nz: int) -> np.ndarray:
    return np.frombuffer(b, dtype="<u2").reshape(nz, nx).astype(np.float32) * H_SCALE + H_MIN


def write(result: dict, world: dict, out=OUT):
    out.mkdir(parents=True, exist_ok=True)
    meta = {"frame": "x east, z south, y up; metres; origin at start line",
            "origin_utm_epsg32647": result["origin_utm"],
            "height_encoding": {"type": "uint16le", "min": H_MIN, "scale": H_SCALE},
            "layers": {}}
    for name in ("near", "far"):
        g = result[name]
        (out / f"height_{name}.bin").write_bytes(encode_heights(g["h"]))
        meta["layers"][name] = {"file": f"height_{name}.bin", "x0": g["x0"], "z0": g["z0"],
                                "nx": g["nx"], "nz": g["nz"], "cell": g["cell"]}
    (out / "terrain.json").write_text(json.dumps(meta, indent=1))
    r = result["route"]
    route = {"width": 8.0, "length": float(r["s"][-1]),
             "points": [[round(float(a), 2), round(float(b), 2), round(float(c), 2), round(float(s), 1)]
                        for a, b, c, s in zip(r["x"], r["y"], r["z"], r["s"])]}
    (out / "route.json").write_text(json.dumps(route, separators=(",", ":")))
    (out / "world.json").write_text(json.dumps(world, separators=(",", ":")))
