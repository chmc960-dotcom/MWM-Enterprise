@echo off
setlocal
set APPDIR=%~dp0
set FILE=%APPDIR%MWM.html
start msedge --app="file:///%FILE:\=/%" --window-size=1920,1080
