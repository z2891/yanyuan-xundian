@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 20+ is required for the local server.
  echo Open index.html for offline search and the online assistant link.
  pause
  exit /b 1
)
set "PUBLIC_ORIGIN="
set "COURSE_BIND="
set "PORT=8765"
node course.mjs
if errorlevel 1 pause
