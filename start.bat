@echo off
cd /d "%~dp0"
echo.
echo C++ Lernapp wird gestartet...
echo Oeffne im Browser:  http://localhost:8321
echo (Zum Beenden dieses Fenster schliessen oder Strg+C druecken)
echo.
start http://localhost:8321
python -m http.server 8321
