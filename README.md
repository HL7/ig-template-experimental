# fhir.experimental.template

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
They copy `package/` into the local FHIR package cache as `fhir.experimental.template#dev`; then use:

```ini
template = fhir.experimental.template#dev
```

Run the install again after each change to the template.
The IG Publisher can't load a local template (`template = #folder`) from outside the IG's own folder.

The first build asks you to trust the template, because it contains `.js` files
(browser scripts for the published pages). Run the IG Publisher once with
`-trust-template fhir.experimental.template`; the choice is recorded in `~/.fhir/fhir-settings.json`.

## Repository layout

| Path | Content |
|---|---|
| `package/` | The template package (`package.json`, `config/`, `content/`, `includes/`, `layouts/`) |
| `_installDev.bat`, `_installDev.sh` | Install `package/` in the local package cache as `#dev` |
| `STYLING-GUIDE.md` | How the styles are organised and how to change them |

The repository holds only the template; test it with any IG that uses `fhir.experimental.template#dev`.

## Status

Experimental: the package id and the content can still change.
