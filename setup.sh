#!/bin/bash

echo "🍽️  Restaurant Guide Setup"
echo "=========================="
echo ""

# Check Node version
echo "✓ Node version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install
echo ""

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..
echo ""

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..
echo ""

# Setup backend .env if not exists
if [ ! -f backend/.env ]; then
    echo "⚙️  Creating backend/.env from .env.example..."
    cp backend/.env.example backend/.env
    echo ""
fi

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Configure your office location in backend/.env (optional)"
echo "  2. Initialize the database: cd backend && npm run db:init && npm run db:seed && cd .."
echo "  3. Start the app: npm run dev:manual"
echo ""
