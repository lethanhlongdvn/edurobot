@echo off
cd /d "%~dp0"
echo Dang khoi dong server EduRobot tai http://localhost:8085 ...
start "" "http://localhost:8085"
python -m http.server 8085
pause
