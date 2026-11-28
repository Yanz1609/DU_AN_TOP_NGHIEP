import sqlite3
from pathlib import Path

db_path = Path(__file__).resolve().parent / "drowsiness.db"

if not db_path.exists():
    raise SystemExit("Database not found.")

with sqlite3.connect(db_path.as_uri() + "?mode=ro", uri=True) as conn:
    result = conn.execute("PRAGMA integrity_check").fetchall()

    print("Database:", db_path.name)
    print("Integrity:", result)

    tables = conn.execute(
        "SELECT name FROM sqlite_master WHERE type='table'"
    ).fetchall()

    print("Tables:")
    for table in tables:
        print("-", table[0])

    if result != [("ok",)]:
        raise SystemExit("Database integrity check failed.")

    print("Database validation completed.")
