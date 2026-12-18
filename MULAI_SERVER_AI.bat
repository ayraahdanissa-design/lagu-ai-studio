@echo off
setlocal
title Lagu AI Studio - ACE-Step Server

echo ==========================================
echo   LAGU AI STUDIO - MENJALANKAN MESIN AI
echo ==========================================
echo.
echo Script ini harus diletakkan di folder utama ACE-Step 1.5
echo (folder yang berisi pyproject.toml).
echo.

if not exist "%~dp0pyproject.toml" (
  echo [GAGAL] Folder ACE-Step 1.5 tidak ditemukan.
  echo Pindahkan file ini ke folder utama ACE-Step 1.5,
  echo lalu klik dua kali lagi.
  echo.
  pause
  exit /b 1
)

where uv >nul 2>nul
if errorlevel 1 (
  echo [GAGAL] Perintah uv tidak ditemukan di Windows.
  echo Pastikan uv sudah terpasang dan bisa digunakan.
  echo.
  pause
  exit /b 1
)

echo Memulai server API pada komputer ini...
echo Alamat lokal: http://127.0.0.1:8001
echo Dokumentasi API: http://127.0.0.1:8001/docs
echo.
echo Biarkan jendela ini tetap terbuka selama server digunakan.
echo Untuk menghentikan server, tekan Ctrl+C.
echo.

cd /d "%~dp0"
uv run acestep-api --host 127.0.0.1 --port 8001
echo.
echo Server sudah berhenti atau gagal dijalankan.
pause
