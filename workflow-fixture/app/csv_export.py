"""CSV serialization for validated export rows."""

import csv
from io import StringIO

from app.contract import normalize


def export(rows):
    """Return CSV text with an id,amount header, including for empty input."""
    normalized = normalize(rows)
    output = StringIO(newline="")
    writer = csv.writer(output)
    writer.writerow(["id", "amount"])
    writer.writerows((row["id"], row["amount"]) for row in normalized)
    return output.getvalue()
