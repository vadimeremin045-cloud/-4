@echo off
setlocal EnableExtensions
cd /d "%~dp0"

REM This file is ASCII-only on purpose, so Windows CMD will not break because of Russian text encoding.

echo Starting Telegram bot...
echo.

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 goto NODE_MISSING

REM Check npm
where npm >nul 2>nul
if errorlevel 1 goto NPM_MISSING

goto NODE_OK

:NODE_MISSING
echo Node.js was not found.
echo Trying to install Node.js LTS with winget...
echo.
where winget >nul 2>nul
if errorlevel 1 goto OPEN_NODE_SITE

winget install OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
if errorlevel 1 goto OPEN_NODE_SITE

set "PATH=%ProgramFiles%\nodejs;%PATH%"
where node >nul 2>nul
if errorlevel 1 goto RESTART_NEEDED
where npm >nul 2>nul
if errorlevel 1 goto RESTART_NEEDED
goto NODE_OK

:OPEN_NODE_SITE
echo Automatic installation failed or winget is not available.
echo The Node.js website will open now.
echo Install the LTS version, close this window, then run run.bat again.
echo.
start "" "https://nodejs.org/"
pause
exit /b 1

:RESTART_NEEDED
echo Node.js may have been installed, but CMD cannot see it yet.
echo Close this window and run run.bat again.
echo If it still does not work, restart the computer and run run.bat again.
echo.
pause
exit /b 1

:NPM_MISSING
echo npm was not found.
echo Reinstall Node.js LTS from the official website.
echo The Node.js website will open now.
echo.
start "" "https://nodejs.org/"
pause
exit /b 1

:NODE_OK
echo Node.js version:
node -v
echo npm version:
npm -v
echo.

REM Install project dependencies if needed
if not exist "node_modules" goto INSTALL_DEPS
goto ASK_TOKEN

:INSTALL_DEPS
echo Installing project dependencies...
call npm install
if errorlevel 1 goto NPM_INSTALL_FAILED
echo.
goto ASK_TOKEN

:NPM_INSTALL_FAILED
echo npm install failed.
echo Check your Internet connection and try again.
echo.
pause
exit /b 1

:ASK_TOKEN
if not "%TELEGRAM_BOT_TOKEN%"=="" goto START_BOT
echo Enter your Telegram bot token.
echo Do not upload the token to a public GitHub repository.
set /p "TELEGRAM_BOT_TOKEN=Token: "
echo.
if "%TELEGRAM_BOT_TOKEN%"=="" goto TOKEN_EMPTY
goto START_BOT

:TOKEN_EMPTY
echo Token is empty. Bot cannot be started.
echo.
pause
exit /b 1

:START_BOT
echo Starting bot...
echo To stop the bot, press Ctrl+C.
echo.
call npm start

echo.
pause
exit /b 0
