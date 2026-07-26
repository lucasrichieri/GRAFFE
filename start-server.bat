@echo off
echo =======================================================
echo   GRAFFE WEBSITE - SERVIDOR DE PRE-VISUALIZACAO
echo =======================================================
echo.
echo Iniciando servidor HTTP local na porta 8000...
echo O seu navegador padrao sera aberto em http://localhost:8000
echo.
echo Pressione Ctrl+C para encerrar o servidor.
echo.
start "" http://localhost:8000
python -m http.server 8000
