#!/usr/bin/env bash
# Crea NookHarvest-Windows.zip da Linux/macOS senza Wine:
# scarica Electron per Windows e ci mette dentro la cartella app/.
set -euo pipefail
cd "$(dirname "$0")/.."
VER=$(node -p "require('electron/package.json').version")
ZIP=$(node -e "require('@electron/get').downloadArtifact({version:'$VER',platform:'win32',arch:'x64',artifactName:'electron'}).then(p=>console.log(p))")
rm -rf dist/NookHarvest && mkdir -p dist/NookHarvest
unzip -q "$ZIP" -d dist/NookHarvest
cd dist/NookHarvest
mv electron.exe NookHarvest.exe
rm -f resources/default_app.asar
mkdir -p resources/app/app
cp ../../package.json resources/app/
cp ../../app/index.html ../../app/main.js ../../app/icon.png resources/app/app/
(cd locales && ls | grep -v -e '^it.pak$' -e '^en-US.pak$' | xargs rm -f)
cp ../../scripts/LEGGIMI.txt .
cd ..
rm -f NookHarvest-Windows.zip
zip -qr -9 NookHarvest-Windows.zip NookHarvest
echo "Creato dist/NookHarvest-Windows.zip"
