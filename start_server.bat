@echo off
chcp 65001 > nul
title 달맞이 골목 카페 로컬 웹 서버
echo ========================================================
echo   달맞이 골목 카페 로컬 웹 서버 실행 중...
echo   브라우저 주소: http://localhost:8080/
echo   종료하려면 이 창을 닫거나 Ctrl+C를 누르세요.
echo ========================================================

start "" "http://localhost:8080/"

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
