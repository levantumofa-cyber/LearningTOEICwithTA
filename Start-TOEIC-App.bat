@echo off
title TOEIC Sprint 14 — Local App Server
cd /d "%~dp0"

echo ========================================================
echo   TOEIC Sprint 14 — Dang khoi dong ung dung cuc bo...
echo ========================================================

if not exist "dist\index.html" (
  echo Chua co ban build dist/. Dang dong goi lan dau...
  call npm.cmd run build
  if errorlevel 1 (
    echo Build that bai. Nhan phim bat ky de dong...
    pause >nul
    exit /b 1
  )
)

echo Mo trinh duyet tai http://127.0.0.1:4173/ ...
start "" http://127.0.0.1:4173/

echo Ung dung dang chay (de cua so nay mo trong khi hoc, dong de tat).
call npm.cmd run preview -- --port 4173 --host 127.0.0.1
