#!/bin/sh
# Copies the template into the local FHIR package cache as fhir.experimental.template#dev,
# so that an IG can use it with: template = fhir.experimental.template#dev
# The cache gets the repository's layout: package/package.json, and the template's folders
# (and config.json, if there is one) next to package/.
set -e
src="$(cd "$(dirname "$0")" && pwd)"
dest="$HOME/.fhir/packages/fhir.experimental.template#dev"
rm -rf "$dest"
mkdir -p "$dest/package"
cp "$src/package/package.json" "$dest/package/"
[ -f "$src/config.json" ] && cp "$src/config.json" "$dest/"
for d in config content data includes layouts liquid scripts translations; do
  [ -d "$src/$d" ] && cp -R "$src/$d" "$dest/$d"
done
find "$dest" -name '.index.*' -delete
echo "Installed in $dest"
