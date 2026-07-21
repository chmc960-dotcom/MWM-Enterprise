@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo MWM Web App Server
echo ============================================
where py >nul 2>nul
if %errorlevel%==0 (
  py server.py
) else (
  where python >nul 2>nul
  if %errorlevel%==0 (
    python server.py
  ) else (
    echo [ERROR] 找不到 Python，請安裝 Python 3 或直接開 MWM_standalone.html
    pause
  )
)
