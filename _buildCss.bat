@ECHO OFF
REM Compiles the Sass sources in sass\ to the stylesheets the template ships:
REM   content\assets\css\just-the-docs-default.css (light) and just-the-docs-dark.css.
REM Run it after every change in sass\, and commit the .css files with the change.
REM The template ships CSS, not Sass, so Jekyll compiles nothing while it builds an IG.
REM Uses Dart Sass (sass-embedded) from the hl7fhir/ig-publisher-base image, the same compiler as Jekyll.
SETLOCAL
FOR %%i IN ("%~dp0.") DO SET here=%%~fi
docker run --rm --entrypoint ruby -v "%here%:/tpl" -w /tpl hl7fhir/ig-publisher-base:latest -e "require 'sass-embedded'; %%w[default dark].each { |t| css = Sass.compile(\"sass/just-the-docs-#{t}.scss\", load_paths: ['sass'], style: :expanded, silence_deprecations: %%w[import global-builtin color-functions slash-div]).css; File.write(\"content/assets/css/just-the-docs-#{t}.css\", css + \"\n\"); puts \"content/assets/css/just-the-docs-#{t}.css\" }"
EXIT /B %ERRORLEVEL%
