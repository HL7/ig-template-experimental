#!/bin/sh
# Compiles the Sass sources in sass/ to the stylesheets the template ships:
#   content/assets/css/just-the-docs-default.css (light) and just-the-docs-dark.css.
# Run it after every change in sass/, and commit the .css files with the change.
# The template ships CSS, not Sass, so Jekyll compiles nothing while it builds an IG.
# Uses Dart Sass (sass-embedded) from the hl7fhir/ig-publisher-base image, the same compiler as Jekyll.
set -e
here="$(cd "$(dirname "$0")" && (pwd -W 2>/dev/null || pwd))"
# Git Bash on Windows: no path conversion of the container paths (/tpl)
export MSYS_NO_PATHCONV=1
docker run --rm --entrypoint ruby -v "$here:/tpl" -w /tpl hl7fhir/ig-publisher-base:latest -e '
  require "sass-embedded"
  %w[default dark].each do |theme|
    css = Sass.compile("sass/just-the-docs-#{theme}.scss", load_paths: ["sass"], style: :expanded,
      silence_deprecations: %w[import global-builtin color-functions slash-div]).css
    File.write("content/assets/css/just-the-docs-#{theme}.css", css + "\n")
    puts "content/assets/css/just-the-docs-#{theme}.css"
  end
'
