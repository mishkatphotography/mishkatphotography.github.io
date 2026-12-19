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
