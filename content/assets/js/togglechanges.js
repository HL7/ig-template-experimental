// "Highlight changes" checkbox (base2 fragment-pageTable.html and
// fragment-resourceTable.html), replacing base2's togglechanges.js: same
// behaviour, but pages without the checkbox are left alone. There, base2's
// version saves "off", which turns the highlighting off in the whole IG.
$(function() {
  var box = document.getElementById('showChanges');
  if (!box) return;

  if (!document.querySelector('.modified-content, .new-content')) {
    $('#toggle-change-display').hide();
  }

  var saved = null;
  try {
    saved = localStorage.getItem('showChanges');
  } catch (e) {
    // storage blocked: the choice lasts for this page only
  }
  box.checked = saved === null || saved === 'true';

  function show() {
    document.body.classList.toggle('changes-disabled', !box.checked);
  }

  box.addEventListener('change', function() {
    show();
    try {
      localStorage.setItem('showChanges', box.checked ? 'true' : 'false');
    } catch (e) {
      // as above
    }
  });

  show();
});
