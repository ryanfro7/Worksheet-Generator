#!/usr/bin/env bash
# Reinstall node_modules for WSL users on a /mnt/* (DrvFs) checkout.
#
# npm's tarball extraction is unreliable writing directly to a Windows drive
# mounted through WSL2's DrvFs - it silently truncates some files (seen with
# jsdom's lib/api.js losing its first 70 lines, causing a SyntaxError at test
# time). Installing into a native ext4 directory and symlinking node_modules
# into place avoids it. Only needed if this repo lives under /mnt/*; a normal
# `npm install` is fine on native Linux or macOS.
set -euo pipefail

cd "$(dirname "$0")/.."
PROJECT_DIR="$(pwd)"
NATIVE_DIR="$HOME/.local-node-modules/kke-worksheet-generator"

rm -rf node_modules package-lock.json
rm -rf "$NATIVE_DIR"
mkdir -p "$NATIVE_DIR"
cp package.json "$NATIVE_DIR/"

cd "$NATIVE_DIR"
npm install

cp package-lock.json "$PROJECT_DIR/package-lock.json"
cd "$PROJECT_DIR"
ln -s "$NATIVE_DIR/node_modules" node_modules

echo "Installed into $NATIVE_DIR and symlinked into $PROJECT_DIR/node_modules"
