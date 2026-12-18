"""Shared settings for the pipeline. Paths are relative to the repo root."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
RAW = ROOT / "data" / "raw"
OUT = ROOT / "public" / "data"
REPORTS = ROOT / "pipeline" / "reports"

# Search area: deliberately generous box around Nakkerd Hill (Big Buddha) and Chalong.
# Only used to limit the download; the route itself is found from OSM tags.
# (south, west, north, east) in WGS84 degrees.
BBOX = (7.80, 98.28, 7.87, 98.37)

# UTM zone 47N covers 96E to 102E, which includes Phuket (about 98.3E).
UTM_EPSG = 32647

USER_AGENT = "BigBuddhaDownhill-pipeline/0.1 (offline game data build; one-off download)"
