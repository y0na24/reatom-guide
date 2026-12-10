"""Export the same validated rows in both supported formats."""

from .contract import normalize
from .csv_export import export as export_csv
from .json_export import export as export_json


def export_all(rows):
    """Return JSON and CSV text, consuming the source rows only once."""
    normalized = normalize(rows)
    return {"json": export_json(normalized), "csv": export_csv(normalized)}
