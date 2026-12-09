// Mermaid diagrams (```mermaid code blocks, or <div class="mermaid">), loaded at
// the end of the page (mermaid.html). Loads base2's mermaid.js only on pages that
// have a diagram (its path is in the data-mermaid-src attribute of the script
// tag), then converts and renders the blocks with the same settings as base2's
// mermaid-init.js (which can't be used here: it waits for DOMContentLoaded,
// already past when the library is loaded on demand).
(function() {
  var loader = document.currentScript;
  var src = loader ? loader.getAttribute('data-mermaid-src') : null;
  if (!src) return;

  var codes = document.querySelectorAll('code.language-mermaid');
  if (!codes.length && !document.querySelector('div.mermaid')) return;

  var script = document.createElement('script');
  script.src = src;
  script.addEventListener('load', function() {
    Array.prototype.forEach.call(codes, function(code) {
      var block = code.closest('div.language-mermaid') || code.closest('pre') || code;
      var diagram = document.createElement('div');
      diagram.className = 'mermaid';
      diagram.textContent = code.textContent;
      block.parentNode.replaceChild(diagram, block);
    });
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    mermaid.initialize({ startOnLoad: false, securityLevel: 'sandbox', theme: dark ? 'dark' : 'default' });
    mermaid.run({ querySelector: 'div.mermaid' });
  });
  document.body.appendChild(script);
})();
