from pathlib import Path

root = Path(__file__).resolve().parent

required_files = [
    "app.py",
    "main.py",
    "camera_stream.py",
    "database.py",
    "evidence_reports.py",
    "location_bridge.py",
    "requirements.txt",
    "README.md",
]

required_dirs = [
    "static",
    "templates",
    "models",
]

missing = []

for name in required_files:
    exists = (root / name).is_file()
    print(f"[{'OK' if exists else 'MISSING'}] {name}")
    if not exists:
        missing.append(name)

for name in required_dirs:
    exists = (root / name).is_dir()
    print(f"[{'OK' if exists else 'MISSING'}] {name}/")
    if not exists:
        missing.append(name)

if missing:
    raise SystemExit("Project validation failed.")

print("Project structure validation completed.")
