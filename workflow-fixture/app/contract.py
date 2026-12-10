"""Shared validation for row exports."""

from collections.abc import Mapping
from math import isfinite


def normalize(rows):
    """Return independent dictionaries for valid rows, preserving their order."""
    try:
        iterator = iter(rows)
    except TypeError as exc:
        raise ValueError("rows must be iterable") from exc

    normalized = []
    for row in iterator:
        if not isinstance(row, Mapping) or set(row) != {"id", "amount"}:
            raise ValueError("each row must contain exactly id and amount")
        identifier, amount = row["id"], row["amount"]
        if not isinstance(identifier, str) or not identifier:
            raise ValueError("id must be a nonempty string")
        if (isinstance(amount, bool) or not isinstance(amount, (int, float))
                or (isinstance(amount, float) and not isfinite(amount))):
            raise ValueError("amount must be a finite int or float, excluding bool")
        normalized.append({"id": identifier, "amount": amount})
    return normalized
