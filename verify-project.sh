#!/bin/bash

# ========================================
# Project Verification Script
# ========================================
# This script verifies that all necessary files are present
# and the project structure is correct

echo "🔍 React Learning Project - Verification Script"
echo "================================================"
echo ""

# Color codes for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Counters
PASSED=0
FAILED=0

# Function to check file existence
check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✓${NC} $1"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1 (MISSING)"
        ((FAILED++))
    fi
}

# Function to check directory existence
check_dir() {
    if [ -d "$1" ]; then
        echo -e "${GREEN}✓${NC} $1/"
        ((PASSED++))
    else
        echo -e "${RED}✗${NC} $1/ (MISSING)"
        ((FAILED++))
    fi
}

echo "📁 Checking Project Structure..."
echo "================================"

# Root files
echo ""
echo "Root Configuration Files:"
check_file "package.json"
check_file "vite.config.js"
check_file "tailwind.config.js"
check_file "postcss.config.js"
check_file "index.html"

# Documentation
echo ""
echo "Documentation Files:"
check_file "README.md"
check_file "GETTING_STARTED.md"
check_file "QUICK_REFERENCE.md"
check_file "SUMMARY.md"
check_file "COMPONENT_HIERARCHY.md"

# Source directories
echo ""
echo "Source Directories:"
check_dir "src"
check_dir "src/components"
check_dir "src/components/common"
check_dir "src/components/Dashboard"
check_dir "src/components/Users"
check_dir "src/components/Tasks"
check_dir "src/components/Settings"
check_dir "src/context"
check_dir "src/hooks"
check_dir "src/services"

# Core source files
echo ""
echo "Core Application Files:"
check_file "src/main.jsx"
check_file "src/App.jsx"
check_file "src/index.css"

# Service layer
echo ""
echo "Service Layer:"
check_file "src/services/api.js"

# Context
echo ""
echo "Context (Global State):"
check_file "src/context/AuthContext.jsx"

# Hooks
echo ""
echo "Custom Hooks:"
check_file "src/hooks/useFetch.js"

# Components
echo ""
echo "Common Components:"
check_file "src/components/common/Layout.jsx"
check_file "src/components/common/Login.jsx"

echo ""
echo "Dashboard Components:"
check_file "src/components/Dashboard/Dashboard.jsx"

echo ""
echo "User Components:"
check_file "src/components/Users/UserList.jsx"
check_file "src/components/Users/UserForm.jsx"

echo ""
echo "Task Components:"
check_file "src/components/Tasks/TaskList.jsx"
check_file "src/components/Tasks/TaskForm.jsx"

echo ""
echo "Settings Components:"
check_file "src/components/Settings/Settings.jsx"

# Summary
echo ""
echo "================================================"
echo "Verification Summary:"
echo "================================================"
echo -e "${GREEN}Passed: $PASSED${NC}"
echo -e "${RED}Failed: $FAILED${NC}"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ All files present! Project structure is correct.${NC}"
    echo ""
    echo "🚀 Next Steps:"
    echo "  1. Run: npm install"
    echo "  2. Run: npm run dev"
    echo "  3. Open: http://localhost:5173"
    echo ""
    echo "📚 Start Learning:"
    echo "  • Read GETTING_STARTED.md for the learning path"
    echo "  • Check QUICK_REFERENCE.md for React concepts"
    echo "  • View COMPONENT_HIERARCHY.md for architecture overview"
    echo ""
    exit 0
else
    echo -e "${RED}✗ Some files are missing. Please ensure all files are created.${NC}"
    echo ""
    exit 1
fi
