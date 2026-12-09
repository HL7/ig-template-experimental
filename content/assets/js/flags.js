// Language selector (base2 fragment-language.html), replacing base2's flags.js:
// same click behaviour, plus keyboard and screen reader support (WCAG 2.1.1,
// 4.1.2). The selector is a button that opens the list of languages; Escape
// or moving focus out of it closes the list.
(function() {
  var button = document.getElementById('select_flg');
  var list = document.getElementById('flaglist');
  if (!button || !list) return;
  var container = document.getElementById('language') || button.parentNode;

  button.setAttribute('role', 'button');
  button.setAttribute('tabindex', '0');
  button.setAttribute('aria-haspopup', 'true');
  button.setAttribute('aria-controls', 'flaglist');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Language: ' + button.textContent.trim());

  function isOpen() {
    return list.style.display !== 'none';
  }

  function open() {
    list.style.display = 'block';
    button.setAttribute('aria-expanded', 'true');
  }

  function close(returnFocus) {
    list.style.display = 'none';
    button.setAttribute('aria-expanded', 'false');
    if (returnFocus) button.focus();
  }

  button.addEventListener('click', function(event) {
    event.stopPropagation();
    if (isOpen()) close(false); else open();
  });

  button.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
      event.preventDefault();
      open();
      var first = list.querySelector('a[href]');
      if (first) first.focus();
    }
  });

  // Arrow keys move between the languages, Escape closes the list
  list.addEventListener('keydown', function(event) {
    var links = Array.prototype.slice.call(list.querySelectorAll('a[href]'));
    var i = links.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      close(true);
    } else if (event.key === 'ArrowDown' && i > -1) {
      event.preventDefault();
      links[(i + 1) % links.length].focus();
    } else if (event.key === 'ArrowUp' && i > -1) {
      event.preventDefault();
      links[(i - 1 + links.length) % links.length].focus();
    }
  });

  container.addEventListener('focusout', function(event) {
    if (!container.contains(event.relatedTarget)) close(false);
  });

  document.body.addEventListener('click', function() {
    close(false);
  });
})();
