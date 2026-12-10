"""JSON text export for validated rows."""

import json

from .contract import normalize


def export(rows):
    """Return a JSON array containing the validated rows in input order."""
    return json.dumps(normalize(rows), allow_nan=False)
