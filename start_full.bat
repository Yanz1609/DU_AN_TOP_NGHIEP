@echo off
cd /d "%~dp0"
set DRIVEGUARD_SAVE_EVIDENCE=1
".venv\Scripts\python.exe" app.py
pause
