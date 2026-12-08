#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
public=../.wrangler/public
rm -rf "$public"
mkdir -p "$public/cases" "$public/src/jogg" "$public/src/lanyard"
for page in ./*.html; do
  # The self-contained offline download exceeds the per-asset size limit.
  [ "$page" = "./portfolio-single.html" ] || cp "$page" "$public/"
done
cp _headers favicon.ico ./*.css ./*.js "$public/"
cp -R assets dist "$public/"
cp cases/*.html "$public/cases/"
cp src/jogg/*.js "$public/src/jogg/"
cp src/lanyard/*.js "$public/src/lanyard/"
find "$public" -name .DS_Store -delete
