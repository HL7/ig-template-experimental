# fhir.experimental.template

Experimental repository for template work. **Do not use it for published IGs.**

An experimental FHIR IG template with a [just-the-docs](https://just-the-docs.com/) look:
a left sidebar for navigation, a top bar with search, a language selector and light and dark colour schemes.
It is based on `fhir2.base.template`, so it supports multilingual IGs (`i18n-lang`), RTL languages and
translation notices.

## Use it in an IG

In the IG's `ig.ini`:

```ini
template = fhir.experimental.template#current
```

To try local changes to the template, run `_installDev.bat` (Windows) or `./_installDev.sh`.
They copy the template into the local FHIR package cache as `fhir.experimental.template#dev`; then use:

```ini
template = fhir.experimental.template#dev
```

Run the install again after each change to the template.
The IG Publisher can't load a local template (`template = #folder`) from outside the IG's own folder.

The first build asks you to trust the template, because it contains `.js` files
(browser scripts for the published pages). Run the IG Publisher once with
`-trust-template fhir.experimental.template`; the choice is recorded in `~/.fhir/fhir-settings.json`.

## Build a test IG in Docker

If Jekyll doesn't run on your computer (for example when Windows blocks Ruby's native libraries),
build the test IG in the `hl7fhir/ig-publisher-base` image, which has Java, Ruby, Jekyll, Node and SUSHI.
In the container:

1. run this repository's `_installDev.sh`, so the template is installed as `#dev`
2. copy the IG into the container and build it there (`java -jar publisher.jar -ig .`), then copy `output/` back;
   building directly on a folder mounted from Windows is very slow, because of the IG Publisher's file checks
3. keep `~/.fhir` in a Docker volume, so the IG Publisher and the packages are downloaded only once;
   its `fhir-settings.json` needs `"trustedTemplates" : ["fhir.experimental.template"]`

## Rules for trusted templates

The template follows the [rules for authors of trusted IG templates](https://github.com/HL7/ig-template-base2/blob/master/AUTHOR-RULES.md),
so it can be put on the IG Publisher's trusted list. It has no `scripts/` or `config.json` of its own, so the rules
on ant scripts and transforms don't apply; for its pages, this means:

- no Jekyll configuration (`_config.yml`) and no Jekyll plugins (rule 13)
- every value from the IG is escaped for where it goes; the few values left unescaped are HTML the publisher
  produces, and are marked with a comment (rule 14)
- no inline scripts or event handlers: every script is a `.js` file in `content/assets/js/`, and any value it
  needs from Liquid is in an escaped `data-` attribute of its `<script>` tag (rules 15, 16, 18)
- every page starts its `<head>` with the content security policy, and loads `fhir-publisher-scripts.js`
  (rules 17, 18)
- scripts insert IG data as text, never as HTML (rule 21); `search-data.js` writes every value with `jsonify` (rule 20)

Check any change to the `.js` files against these rules before it's released (rule 23).

## Repository layout

The layout follows [ig-template-base2](https://github.com/HL7/ig-template-base2) and other template repositories:

| Path | Content |
|---|---|
| `package/package.json` | The package id, version, description and base template |
| `content/`, `includes/` | The assets (styles, scripts, images) and page includes; they replace or add to those of `fhir2.base.template` |
| `sass/` | The Sass sources of the just-the-docs stylesheets; not part of what IGs use |
| `_buildCss.bat`, `_buildCss.sh` | Compile `sass/` into `content/assets/css/just-the-docs-default.css` and `-dark.css` (in Docker); run after every change in `sass/` |
| `_installDev.bat`, `_installDev.sh` | Install the template in the local package cache as `#dev` |
| `STYLING-GUIDE.md` | How the styles are organised and how to change them |

The repository holds only the template; test it with any IG that uses `fhir.experimental.template#dev`.

## Status

Experimental: the package id and the content can still change.
