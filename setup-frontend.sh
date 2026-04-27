#!/bin/bash

# HyDE RAG Frontend - macOS/Linux Setup Script
# This script will set up and start the frontend automatically

echo ""
echo "========================================"
echo "  HyDE RAG Frontend - Quick Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo ""
    echo "Please download and install Node.js from:"
    echo "https://nodejs.org"
    echo ""
    echo "Or use Homebrew (macOS):"
    echo "brew install node"
    echo ""
    exit 1
fi

echo "✓ Node.js found:"
node --version

echo "✓ npm found:"
npm --version

echo ""
echo "========================================"
echo "  Step 1: Navigate to frontend folder"
echo "========================================"

cd frontend || {
    echo "ERROR: Could not find frontend folder!"
    echo "Please run this script from the project root directory."
    exit 1
}

echo "✓ In frontend directory"

echo ""
echo "========================================"
echo "  Step 2: Installing dependencies"
echo "========================================"
echo "This may take a few moments..."
echo ""

npm install || {
    echo "ERROR: Failed to install dependencies!"
    echo "Please check your internet connection and try again."
    exit 1
}

echo ""
echo "✓ Dependencies installed successfully!"

echo ""
echo "========================================"
echo "  Step 3: Starting development server"
echo "========================================"
echo ""
echo "Frontend will start at: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
