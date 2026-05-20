#!/bin/bash
# Quick Start Guide for ContactSphere Pro

echo "🚀 ContactSphere Pro - Setup Guide"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm run start   (starts both servers)"
echo "2. Or run separately:"
echo "   - npm run server   (JSON Server on port 3001)"
echo "   - npm run dev      (Vite on port 5174)"
echo ""
echo "3. Open http://localhost:5174 in your browser"
echo ""
echo "Happy coding! 🎨"
