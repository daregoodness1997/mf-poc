#!/usr/bin/env bash
# dev.sh — Builds all remotes then starts everything.
# Usage:  bash dev.sh      (or: chmod +x dev.sh && ./dev.sh)

set -e

# Raise the open-file-descriptor limit to avoid EMFILE errors from webpack watchers
ulimit -n 65536

echo "📦  Installing dependencies..."
npm install

echo ""
echo "🔨  Building remotes (in dependency order)..."
npm run build:utils
npm run build:auth
npm run build:components
npm run build:dashboard
npm run build:charts
npm run build:sales
npm run build:vue-components
npm run build:ng-components

echo ""
echo "🚀  Starting remotes + shell..."
echo "   :3000  Shell    (React host)"
echo "   :3001  Auth     (React remote)"
echo "   :3002  Dashboard (Vue remote)"
echo "   :3003  Components (React remote)"
echo "   :3004  Charts   (Angular remote)"
echo "   :3005  Shared Utils (TS remote)"
echo "   :3006  Sales    (React remote)"
echo "   :3007  Vue Components (Vue remote)"
echo "   :3008  Angular Components (Angular remote)"
echo ""
npm run start
