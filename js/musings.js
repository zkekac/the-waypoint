(function () {
  'use strict';
  var buttons = document.querySelectorAll('.filters button');
  var entries = document.querySelectorAll('.entry');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      var cat = this.getAttribute('data-filter');
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].setAttribute('aria-pressed', buttons[j] === this ? 'true' : 'false');
      }
      for (var k = 0; k < entries.length; k++) {
        var show = cat === 'all' || entries[k].getAttribute('data-cat') === cat;
        entries[k].hidden = !show;
      }
    });
  }
})();
