@echo off
echo ========================================
echo GitHub Code Push Script
echo Repository: siamzsa/45wy45saver
echo ========================================
echo.

cd /d "%~dp0"

echo Checking Git installation...
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo.
    echo Please install Git from: https://git-scm.com/download/win
    echo Then run this script again.
    pause
    exit /b 1
)

echo Git is installed!
echo.

echo Initializing Git repository...
git init

echo.
echo Adding all files...
git add .

echo.
echo Committing changes...
git commit -m "License Management System - Complete Project"

echo.
echo Adding remote repository...
git remote remove origin 2>nul
git remote add origin https://github.com/siamzsa/45wy45saver.git

echo.
echo Pushing to GitHub...
echo.
echo NOTE: You will be asked for GitHub username and password/token
echo.

git branch -M main
git push -u origin main

echo.
echo ========================================
if errorlevel 1 (
    echo ERROR: Push failed!
    echo.
    echo Possible reasons:
    echo 1. Wrong username/password
    echo 2. Need Personal Access Token instead of password
    echo 3. Network issue
    echo.
    echo Solution: Use Personal Access Token
    echo GitHub -^> Settings -^> Developer settings -^> Personal access tokens
) else (
    echo SUCCESS: Code pushed to GitHub!
    echo.
    echo Repository: https://github.com/siamzsa/45wy45saver
    echo.
    echo Next steps:
    echo 1. Go to Railway.app
    echo 2. Deploy from GitHub
    echo 3. Deploy admin panel to Netlify
)

echo ========================================
pause

