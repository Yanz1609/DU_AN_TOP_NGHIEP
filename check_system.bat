@echo off
cd /d "%~dp0"

echo ===== DRIVEGUARD AI SYSTEM CHECK =====

if not exist ".venv\Scripts\python.exe" goto failed

echo [1/4] Checking dependencies...
".venv\Scripts\python.exe" -m pip check
if errorlevel 1 goto failed

echo [2/4] Checking project structure...
".venv\Scripts\python.exe" check_project.py
if errorlevel 1 goto failed

echo [3/4] Checking Python syntax...
".venv\Scripts\python.exe" check_syntax.py
if errorlevel 1 goto failed

echo [4/4] Checking database...
".venv\Scripts\python.exe" check_database.py
if errorlevel 1 goto failed

echo ALL CHECKS PASSED.
exit /b 0

:failed
echo SYSTEM CHECK FAILED.
exit /b 1
