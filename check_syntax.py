import ast
from pathlib import Path

root = Path(__file__).resolve().parent
errors = []

for path in sorted(root.glob("*.py")):
    try:
        source = path.read_text(encoding="utf-8-sig")
        ast.parse(source, filename=str(path))
        print(f"[OK] {path.name}")
    except (SyntaxError, UnicodeError, OSError) as exc:
        errors.append(path.name)
        print(f"[ERROR] {path.name}: {exc}")

if errors:
    raise SystemExit("Python syntax validation failed.")

print("All root Python files passed syntax validation.")
