// Mukesh Roy — site scripts
(function () {
  var nav = document.querySelector('.nav');
  var isLight = nav && nav.classList.contains('light');
  function onScroll() {
    if (!nav || isLight) return;
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  var burger = document.querySelector('.burger');
  var menu = document.querySelector('.menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!isLight) nav.classList.add('scrolled');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // reveal on scroll
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // pricing tabs
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = list.querySelectorAll('[role="tab"]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          var sel = t === tab;
          t.setAttribute('aria-selected', sel ? 'true' : 'false');
          var p = document.getElementById(t.getAttribute('aria-controls'));
          if (p) p.hidden = !sel;
        });
      });
    });
  });

  // contact form (FormSubmit AJAX, falls back to normal POST)
  document.querySelectorAll('form[data-ajax]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (!window.fetch) return;
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var label = btn.innerHTML;
      btn.disabled = true; btn.textContent = 'Sending…';
      fetch(form.getAttribute('data-ajax'), {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      }).then(function (r) {
        if (!r.ok) throw new Error('fail');
        form.innerHTML = '<div style="text-align:center;padding:30px 10px"><div style="font-size:44px">✅</div><h3 style="margin:10px 0 8px">Message sent!</h3><p style="color:#5A6175">Thanks — I’ll reply within 24 hours (Mon–Sat). For a faster answer, message me on <a href="https://wa.me/918595080159" style="color:#FF6A1F;font-weight:600">WhatsApp</a>.</p></div>';
      }).catch(function () {
        btn.disabled = false; btn.innerHTML = label;
        form.submit();
      });
    });
  });

  var y = document.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();
