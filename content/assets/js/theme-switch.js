// Colour theme: "light", "dark" or "auto" (follow the system setting).
// Loaded in <head>, right after the stylesheets (theme-switch.html), so the page
// is painted in the right theme. The reader's choice is kept in localStorage;
// otherwise the default comes from the data-theme-default attribute of the
// script tag (theme-config.html). Without JavaScript the dark stylesheet still
// follows the system setting through its media attribute.
// Sets <html data-theme="light|dark"> (resolved) and data-theme-mode (choice),
// and wires the switch at the bottom of the menu (nav_footer_custom.html).
(function() {
  var KEY = 'ig-theme';
  var MODES = ['light', 'dark', 'auto'];
  var script = document.currentScript;
  var DEFAULT = script ? script.getAttribute('data-theme-default') : null;
  if (MODES.indexOf(DEFAULT) < 0) DEFAULT = 'auto';
  var darkSheet = document.getElementById('jtd-dark-stylesheet');
  var system = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function chosen() {
    try {
      var mode = localStorage.getItem(KEY);
      if (MODES.indexOf(mode) >= 0) return mode;
    } catch (e) {}
    return DEFAULT;
  }

  function apply(mode) {
    var dark = mode === 'dark' || (mode === 'auto' && system && system.matches);
    if (darkSheet) {
      darkSheet.media = mode === 'auto' ? 'screen and (prefers-color-scheme: dark)' : (mode === 'dark' ? 'screen' : 'not all');
    }
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme-mode', mode);
  }

  // The choice in use: also right when the browser doesn't save it (local files)
  function current() {
    return document.documentElement.getAttribute('data-theme-mode');
  }

  apply(chosen());
  if (system && system.addEventListener) {
    system.addEventListener('change', function() { apply(current()); });
  }

  window.igTheme = {
    get: current,
    set: function(mode) {
      if (MODES.indexOf(mode) < 0) return;
      try { localStorage.setItem(KEY, mode); } catch (e) {}
      apply(mode);
    }
  };

  // The switch at the bottom of the menu
  document.addEventListener('DOMContentLoaded', function() {
    var options = document.querySelectorAll('.theme-switch-option');
    function mark() {
      var mode = current();
      Array.prototype.forEach.call(options, function(option) {
        option.setAttribute('aria-pressed', option.getAttribute('data-theme-mode') === mode ? 'true' : 'false');
      });
    }
    Array.prototype.forEach.call(options, function(option) {
      option.addEventListener('click', function() {
        window.igTheme.set(option.getAttribute('data-theme-mode'));
        mark();
      });
    });
    mark();
  });
})();
