#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
public=../.wrangler/public
mkdir -p ../.wrangler
stage=$(mktemp -d ../.wrangler/public.XXXXXXXX)
trap 'rm -rf "$stage"' EXIT
mkdir -p "$stage/cases"
for page in ./*.html; do
  [ "$page" = "./portfolio-single.html" ] || cp "$page" "$stage/"
done
cp _headers favicon.ico "$stage/"
cp -R assets dist "$stage/"
cp cases/*.html "$stage/cases/"
# HTML entries load classic scripts and stylesheets directly from these paths.
find src -type f \( -name '*.js' -o -name '*.css' \) -exec sh -c '
  dest=$1
  shift
  for file do
    mkdir -p "$dest/${file%/*}"
    cp "$file" "$dest/$file"
  done
' sh "$stage" {} +
find "$stage" -name .DS_Store -delete
rm -rf "$public"
mv "$stage" "$public"
