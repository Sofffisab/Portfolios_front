#!/usr/bin/env bash
set -e
ROOT="$(pwd)"
rm -rf dist && mkdir -p dist
for app in sofi nacho; do
  (cd "$app" && npm install --no-audit --no-fund && npx expo export --platform web --output-dir "$ROOT/dist/$app")
done
cp landing/* dist/
