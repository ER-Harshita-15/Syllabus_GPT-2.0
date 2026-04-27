@echo off
REM HyDE RAG Frontend - Windows Setup Script
REM This script will set up and start the frontend automatically

title HyDE RAG Frontend Setup

echo.
echo ========================================
echo   HyDE RAG Frontend - Quick Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please download and install Node.js from:
    echo https://nodejs.org
    echo.
    echo After installing Node.js, run this script again.
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version

echo ✓ npm found:
npm --version

echo.
echo ========================================
echo   Step 1: Navigate to frontend folder
echo ========================================
cd frontend

if errorlevel 1 (
    echo ERROR: Could not find frontend folder!
    echo Please run this script from the project root directory.
    pause
    exit /b 1
)

echo ✓ In frontend directory

echo.
echo ========================================
echo   Step 2: Installing dependencies
echo ========================================
echo This may take a few moments...
echo.

call npm install

if errorlevel 1 (
    echo ERROR: Failed to install dependencies!
    echo Please check your internet connection and try again.
    pause
    exit /b 1
)

echo.
echo ✓ Dependencies installed successfully!

echo.
echo ========================================
echo   Step 3: Starting development server
echo ========================================
echo.
echo Frontend will start at: http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.
pause

call npm run dev

pause
