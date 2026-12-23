#!/usr/bin/env bash
# Put a build into the gh-pages checkout: main at the root, dev under staging/.
# Usage: assemble-pages.sh <dist> <pages checkout> <main|dev>
set -euo pipefail
dist=$1 pages=$2 branch=$3

if [ "$branch" = main ]; then
  find "$pages" -mindepth 1 -maxdepth 1 ! -name .git ! -name staging -exec rm -rf {} +
  cp -r "$dist"/. "$pages"/
else
  rm -rf "$pages/staging"
  mkdir -p "$pages/staging"
  cp -r "$dist"/. "$pages/staging/"
  # Until main has been deployed once, send the root to staging.
  if [ ! -e "$pages/index.html" ]; then
    echo '<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=staging/"><title>Herakliv Learning</title><a href="staging/">Herakliv Learning</a>' > "$pages/index.html"
  fi
fi
touch "$pages/.nojekyll"
