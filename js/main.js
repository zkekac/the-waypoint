(function () {
  'use strict';

  var views = {
    gate: document.getElementById('view-gate'),
    author: document.getElementById('view-author'),
    athlete: document.getElementById('view-athlete')
  };
  var titles = {
    gate: 'The Waypoint | Zachary M. Kekac',
    author: 'Zachary M. Kekac | Author of The Wayfarer',
    athlete: 'Zachary M. Kekac | Natural Parkour'
  };
  var overlay = document.getElementById('shimmer');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 'gate';
  var busy = false;

  function fromHash() {
    var h = (location.hash || '').replace('#', '');
    return views[h] ? h : 'gate';
  }

  function syncVideos() {
    var vids = document.querySelectorAll('video');
    for (var i = 0; i < vids.length; i++) {
      var v = vids[i];
      if (v.closest('[hidden]')) {
        v.pause();
      } else {
        var p = v.play();
        if (p && p.catch) { p.catch(function () {}); }
      }
    }
  }

  function show(name) {
    for (var k in views) { views[k].hidden = (k !== name); }
    current = name;
    document.title = titles[name];
    window.scrollTo(0, 0);
    syncVideos();
  }

  function go(name) {
    if (busy || name === current || !views[name]) { return; }
    var url = name === 'gate' ? location.pathname + location.search : '#' + name;
    if (reduceMotion) {
      show(name);
      history.pushState({ v: name }, '', url);
      return;
    }
    busy = true;
    overlay.className = 'shimmer ' + (name === 'athlete' ? 'shimmer-gold' : 'shimmer-green');
    overlay.hidden = false;
    setTimeout(function () {
      show(name);
      history.pushState({ v: name }, '', url);
    }, 550);
    setTimeout(function () {
      overlay.hidden = true;
      overlay.className = 'shimmer';
      busy = false;
    }, 1300);
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-go]') : null;
    if (el) { go(el.getAttribute('data-go')); }
  });

  window.addEventListener('popstate', function () { show(fromHash()); });

  show(fromHash());

  /* ---------- inquiry form ---------- */
  var form = document.getElementById('inquiry');
  if (form && window.fetch) {
    var status = document.getElementById('inquiry-status');
    var send = document.getElementById('inquiry-send');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var body = {};
      data.forEach(function (value, key) { body[key] = value; });
      if (body._honey) { return; }
      send.disabled = true;
      status.className = 'form-status';
      status.textContent = 'Sending...';
      fetch('https://formsubmit.co/ajax/thewayfarer@zkekac.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(body)
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res && (res.success === true || res.success === 'true')) {
          form.reset();
          status.className = 'form-status ok';
          status.textContent = 'Thank you. Your message was sent.';
        } else {
          throw new Error('send failed');
        }
      }).catch(function () {
        status.className = 'form-status err';
        status.textContent = 'That did not go through. Please email thewayfarer@zkekac.com directly.';
      }).then(function () { send.disabled = false; });
    });
  }
})();
