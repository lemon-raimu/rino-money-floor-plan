@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo.
echo ===============================================
echo   Rino式「お金の間取り帳」を起動します
echo ===============================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [!] Node.js が見つかりません。
  echo     https://nodejs.org/ja から「LTS」版を入れてから、もう一度ダブルクリックしてください。
  echo.
  pause
  exit /b 1
)

for /f "tokens=1 delims=." %%v in ('node -p "process.versions.node"') do set NODE_MAJOR=%%v
if %NODE_MAJOR% LSS 20 (
  echo [!] Node.js が古いようです（今: v%NODE_MAJOR%）。
  echo     https://nodejs.org/ja から「LTS」版を入れ直してください。
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [1/2] 初回の準備をしています（数分かかります）...
  call npm install
  if errorlevel 1 (
    echo [!] 準備に失敗しました。インターネット接続を確認して、もう一度お試しください。
    pause
    exit /b 1
  )
) else (
  echo [1/2] 準備済みです。
)

echo [2/2] アプリを起動します。ブラウザが自動で開きます。
echo       終わるときは、この黒い画面を閉じてください。
echo.
start "" cmd /c "timeout /t 6 >nul & start http://localhost:3000"
call npm run dev
pause
