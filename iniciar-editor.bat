@echo off
set PATH=C:\Users\USUARIO\tools\node;%PATH%
cd /d "%~dp0"
start "" http://localhost:4321/keystatic
npm run dev
