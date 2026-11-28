@echo off
cd /d "%~dp0"
set DRIVEGUARD_SAVE_EVIDENCE=0
".venv\Scripts\python.exe" app.py
pause
