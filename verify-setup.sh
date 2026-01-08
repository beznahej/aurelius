#!/bin/bash
# Aurelius Development Quick Start Script

echo "╔════════════════════════════════════════════════════════╗"
echo "║     🎉  Aurelius Project Setup Verification  🎉       ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

# Check if in project root
if [ ! -f "package.json" ]; then
    echo "❌ Error: Not in Aurelius project root"
    exit 1
fi

echo "✅ Project root verified"
echo ""

# Check workspaces
echo "📦 Checking workspaces..."
if [ -d "backend" ] && [ -d "frontend" ] && [ -d "shared" ]; then
    echo "✅ All workspaces found (backend, frontend, shared)"
else
    echo "❌ Missing workspaces"
    exit 1
fi
echo ""

# Check documentation
echo "📚 Checking documentation..."
docs_found=0
for doc in README.md SETUP_COMPLETE.md PROJECT_SUMMARY.md PROJECT_CHECKLIST.md; do
    if [ -f "$doc" ]; then
        echo "✅ $doc"
        ((docs_found++))
    fi
done
echo "   Found $docs_found documentation files"
echo ""

# Check source files
echo "📄 Checking source files..."
backend_files=$(find backend/src -name "*.ts" 2>/dev/null | wc -l)
frontend_files=$(find frontend/src -name "*.tsx" 2>/dev/null | wc -l)
shared_files=$(find shared/src -name "*.ts" 2>/dev/null | wc -l)

echo "   Backend: $backend_files TypeScript files"
echo "   Frontend: $frontend_files React files"
echo "   Shared: $shared_files files"
echo ""

# Check git
echo "🔀 Checking git..."
if [ -d ".git" ]; then
    commits=$(git log --oneline 2>/dev/null | wc -l)
    echo "✅ Git repository initialized"
    echo "   Commits: $commits"
else
    echo "⚠️  Git not initialized"
fi
echo ""

# Check VS Code settings
echo "⚙️  Checking VS Code configuration..."
if [ -d ".vscode" ] && [ -f ".vscode/settings.json" ]; then
    echo "✅ VS Code settings configured"
else
    echo "⚠️  VS Code settings not found"
fi
echo ""

echo "╔════════════════════════════════════════════════════════╗"
echo "║              ✨ Setup Complete! ✨                    ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""
echo "🚀 Next steps:"
echo "   1. npm install              - Install dependencies"
echo "   2. Setup .env files         - Configure environment"
echo "   3. npm run dev              - Start development"
echo ""
echo "📖 Learn more:"
echo "   - README.md                 - Project overview"
echo "   - docs/GETTING_STARTED.md   - Installation guide"
echo "   - docs/DEVELOPMENT.md       - Development guide"
echo "   - docs/ARCHITECTURE.md      - Architecture details"
echo ""
echo "Happy coding! 🎉"
