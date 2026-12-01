@echo off
setlocal
cd /d "%~dp0"
title WMK Steel Warriors - Servidor local
set "PORT=8080"
if not "%~1"=="" set "PORT=%~1"
if not exist "index.html" (
    echo ERRO: index.html nao encontrado. Extraia o ZIP completo.
    pause
    exit /b 1
)
set "PY="
py -3 -c "import sys" >nul 2>&1
if not errorlevel 1 set "PY=py -3"
if not defined PY (
    python -c "import sys; sys.exit(0 if sys.version_info.major == 3 else 1)" >nul 2>&1
    if not errorlevel 1 set "PY=python"
)
if not defined PY (
    echo ERRO: Python 3 nao encontrado.
    echo Instale Python 3 e habilite Add Python to PATH.
    echo https://www.python.org/downloads/windows/
    pause
    exit /b 1
)
echo.
echo WMK STEEL WARRIORS - SERVIDOR DE TESTES
echo Pasta: %CD%
echo Endereco: http://127.0.0.1:%PORT%/
echo Para encerrar, pressione Ctrl+C.
echo.
%PY% -c "import http.server,socketserver,sys,webbrowser,threading; p=int(sys.argv[1]); s= http.server.ThreadingHTTPServer(('127.0.0.1',p),http.server.SimpleHTTPRequestHandler); print('Servidor ativo na porta',p,flush=True); threading.Timer(0.5,lambda:webbrowser.open('http://127.0.0.1:'+str(p)+'/')).start(); s.serve_forever()" "%PORT%"
if errorlevel 1 (
    echo.
    echo Nao foi possivel iniciar ou o servidor foi interrompido.
    echo Se a porta estiver ocupada, execute: iniciar-servidor.bat 8081
    pause
)
endlocal
