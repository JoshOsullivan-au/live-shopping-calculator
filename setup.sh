#!/bin/bash

# Live Shopping Calculator - Quick Setup Script
# Optimized for Mac Studio with Apple Silicon

set -e

echo "🚀 Setting up Live Shopping Calculator..."

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Installing via Homebrew..."
    brew install node
fi

echo "📦 Node version: $(node -v)"

# Install dependencies with parallelization (Mac Studio has plenty of cores)
echo "📦 Installing dependencies..."
npm install --prefer-offline --no-audit

# Add shadcn/ui components if not already present (CLI writes to src/components/ui per components.json)
if [ ! -d "src/components/ui" ]; then
    echo "🎨 Setting up shadcn/ui..."
    if [ ! -f "components.json" ]; then
        npx shadcn@latest init -d -y
    fi
    npx shadcn@latest add accordion slider card badge tooltip button select dropdown-menu -y
fi

# Setup Git hooks
echo "🪝 Setting up Git hooks..."
npx husky install
npx husky add .husky/pre-commit "npx lint-staged"

# Link Vercel project (interactive)
echo ""
echo "🔗 Link to Vercel? (requires Vercel CLI login)"
read -p "Link now? (y/n): " link_vercel

if [ "$link_vercel" = "y" ]; then
    npm install -g vercel
    vercel link
    echo "✅ Vercel linked!"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Open in Cursor: cursor ."
echo "  2. Run dev server: npm run dev --turbo"
echo "  3. Build app using Cursor AI with .cursor/prompts/build-calculator.md"
echo ""
echo "⚡ Mac Studio optimized: Using --turbo for fast dev builds"
