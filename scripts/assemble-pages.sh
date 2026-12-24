#!/usr/bin/env bash
# Replace everything in the gh-pages checkout with a fresh build.
# Usage: assemble-pages.sh <dist> <pages checkout>
set -euo pipefail
dist=$1 pages=$2

find "$pages" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r "$dist"/. "$pages"/
touch "$pages/.nojekyll"
