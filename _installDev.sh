#!/bin/sh
# Copies package/ into the local FHIR package cache as fhir.experimental.template#dev,
# so that an IG can use it with: template = fhir.experimental.template#dev
set -e
dest="$HOME/.fhir/packages/fhir.experimental.template#dev"
rm -rf "$dest"
mkdir -p "$dest"
cp -R "$(dirname "$0")/package" "$dest/package"
find "$dest" -name '.index.*' -delete
echo "Installed in $dest"
