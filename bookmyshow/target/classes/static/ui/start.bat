@echo off
echo ============================================
echo   BookMyShow Frontend Launcher
echo ============================================
echo.

REM Try Python http.server first
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo Starting with Python HTTP server on port 3000...
    echo Open: http://localhost:3000
    echo.
    echo Press Ctrl+C to stop.
    python -m http.server 3000
    goto :end
)

REM Try Python3
python3 --version >nul 2>&1
if %errorlevel% == 0 (
    echo Starting with Python3 HTTP server on port 3000...
    echo Open: http://localhost:3000
    echo.
    python3 -m http.server 3000
    goto :end
)

REM Try Node live-server
npx live-server --port=3000 --no-browser >nul 2>&1
if %errorlevel% == 0 (
    echo Starting with live-server on port 3000...
    echo Open: http://localhost:3000
    npx live-server --port=3000
    goto :end
)

REM Fallback: just open the file directly
echo No server found. Opening index.html directly in browser...
echo NOTE: Some features may not work without a local server.
start index.html

:end
