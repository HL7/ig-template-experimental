// Numbers the h3-h6 headings of a page after the page's own number, e.g. 2.1, 2.1.1
// (template-page.html, template-page-md.html). The page number comes from the
// data-page-label attribute of the script tag; pages without one aren't numbered.
(function() {
  var script = document.currentScript;
  var pageLabel = script ? script.getAttribute('data-page-label') : '';
  if (!pageLabel) return;

  document.addEventListener('DOMContentLoaded', function() {
    var counters = [0, 0, 0, 0]; // h3, h4, h5, h6
    var main = document.getElementById('main-content');
    if (!main) return;

    var headings = main.querySelectorAll('h3, h4, h5, h6');
    Array.prototype.forEach.call(headings, function(h) {
      var level = parseInt(h.tagName.charAt(1), 10) - 3; // 0 for h3, 1 for h4, etc.
      counters[level]++;
      for (var i = level + 1; i < counters.length; i++) {
        counters[i] = 0;
      }
      var num = pageLabel;
      for (var j = 0; j <= level; j++) {
        num += '.' + counters[j];
      }
      var span = document.createElement('span');
      span.className = 'heading-number';
      span.textContent = num + ' ';
      h.insertBefore(span, h.firstChild);
    });
  });
})();
