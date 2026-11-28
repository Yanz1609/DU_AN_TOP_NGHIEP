# DriveGuard AI - Database

## Database technology

The project uses SQLite for local data storage.

## Main components

- database.py: Database operations.
- drowsiness.db: Local SQLite database.
- evidence_reports.py: Evidence and reporting integration.

## Data management

- Store alert records locally.
- Protect driver images and GPS information.
- Keep database files outside version control.

## Database validation

Run:

    python check_database.py

Expected result: SQLite integrity check returns ok.

## Privacy

Do not publish production databases or personal driver data.
