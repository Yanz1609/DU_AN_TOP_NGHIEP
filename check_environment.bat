@echo off
cd /d "%~dp0"

if not exist ".venv\Scripts\python.exe" (
    echo Python virtual environment not found.
    pause
    exit /b 1
)

echo Checking Python version...
".venv\Scripts\python.exe" --version

echo Checking dependencies...
".venv\Scripts\python.exe" -m pip check

pause
