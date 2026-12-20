// Mishkat Photography — small, dependency-free script
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = document.body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open);
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // Hero slideshow: each frame fades to its next photo every 5 s (frames offset so they don't change together)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.fader').forEach(function (fig) {
      var imgs = fig.querySelectorAll('img'); if (imgs.length < 2) return;
      imgs.forEach(function (im) { im.loading = 'eager'; });
      var i = 0;
      setTimeout(function () {
        setInterval(function () {
          if (document.hidden) return;
          imgs[i].classList.remove('is-on'); imgs[i].setAttribute('aria-hidden', 'true');
          i = (i + 1) % imgs.length;
          imgs[i].classList.add('is-on'); imgs[i].removeAttribute('aria-hidden');
        }, 5000);
      }, parseInt(fig.getAttribute('data-delay') || '0', 10));
    });
  }

  // Lead tracking: sends an event to Google Analytics (if installed) on every WhatsApp / call click
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-track]');
    if (a && typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', { method: a.getAttribute('data-track'), page: location.pathname });
    }
  });

  // Booking form → opens WhatsApp with a ready-made message (no server needed)
  var form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var lines = [
        'Assalam o Alaikum Mishkat Photography! I want to book / check availability.',
        '',
        'Name: ' + (d.get('name') || ''),
        'Phone: ' + (d.get('phone') || ''),
        'Event: ' + (d.get('event') || ''),
        'Date: ' + (d.get('date') || ''),
        'Venue / city: ' + (d.get('venue') || ''),
        'Package: ' + (d.get('package') || ''),
        'Details: ' + (d.get('message') || '')
      ];
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead', { method: 'booking_form' });
      window.open('https://wa.me/' + form.getAttribute('data-wa') + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }
})();

/* Mobile hero slider: arches move right to left */
(function () {
  var track = document.querySelector('.m-track');
  if (!track || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var mq = window.matchMedia('(max-width:600px)');
  var originals = Array.prototype.slice.call(track.children);
  originals.slice(0, 3).forEach(function (n) { var c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
  var i = 0, timer = null, paused = false;
  function offset(n) { var el = track.children[n]; return el ? el.offsetLeft - track.children[0].offsetLeft : 0; }
  function go(n, anim) {
    track.classList.toggle('no-anim', !anim);
    track.style.transform = 'translateX(' + (-offset(n)) + 'px)';
  }
  function next() {
    if (paused || document.hidden || !mq.matches) return;
    i++;
    go(i, true);
    if (i === originals.length) {
      setTimeout(function () { i = 0; go(0, false); }, 750);
    }
  }
  function start() { if (!timer) timer = setInterval(next, 2000); }
  function stop() { clearInterval(timer); timer = null; }
  track.addEventListener('touchstart', function () { paused = true; }, { passive: true });
  track.addEventListener('touchend', function () { setTimeout(function () { paused = false; }, 2500); }, { passive: true });
  window.addEventListener('resize', function () { go(i, false); });
  if (mq.matches) start();
  mq.addEventListener ? mq.addEventListener('change', function (e) { e.matches ? start() : (stop(), go(0, false), i = 0); }) : null;
})();

/* Mobile gallery: two balanced columns (each photo goes to the shorter column) */
(function () {
  var g = document.querySelector('.gallery-sm');
  if (!g) return;
  var mq = window.matchMedia('(max-width:600px)');
  var figs = Array.prototype.slice.call(g.querySelectorAll('figure'));
  var SHOW = 20;
  function build() {
    if (!mq.matches) return restore();
    if (g.classList.contains('m-cols')) return;
    var cols = [document.createElement('div'), document.createElement('div')];
    cols.forEach(function (c) { c.className = 'm-col'; g.appendChild(c); });
    g.classList.add('m-cols');
    // measure each photo at column width, then pick how many to show so both columns end level
    figs.forEach(function (f) { cols[0].appendChild(f); });
    var gap = 8, hs = figs.map(function (f) { return f.offsetHeight + gap; });
    function sim(n) { var h = [0, 0], where = []; for (var i = 0; i < n; i++) { var k = h[0] <= h[1] ? 0 : 1; h[k] += hs[i]; where.push(k); } return { d: Math.abs(h[0] - h[1]), where: where }; }
    var best = null, bestN = SHOW;
    for (var n = Math.max(2, SHOW - 4); n <= Math.min(figs.length, SHOW + 6); n++) { var r = sim(n); var good = r.d <= 24; if (!best || (good && (best.d > 24 || n > bestN)) || (!good && best.d > 24 && r.d < best.d)) { best = r; bestN = n; } }
    figs.forEach(function (f, i) {
      if (i < bestN) cols[best.where[i]].appendChild(f); else { f.classList.add('m-hide'); cols[1].appendChild(f); }
    });
  }
  function restore() {
    if (!g.classList.contains('m-cols')) return;
    figs.forEach(function (f) { f.classList.remove('m-hide'); g.appendChild(f); });
    Array.prototype.slice.call(g.querySelectorAll('.m-col')).forEach(function (c) { c.remove(); });
    g.classList.remove('m-cols');
  }
  build();
  if (mq.addEventListener) mq.addEventListener('change', build);
})();
