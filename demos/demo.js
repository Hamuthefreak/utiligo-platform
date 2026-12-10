/* Language switch and one gentle reveal. No network, no dependencies.
   English is in the HTML, so the page reads fine with scripts off. */
(function () {
  var root = document.documentElement;
  var KEY = 'utiligo-demo-lang';

  function apply(lang) {
    root.lang = lang === 'fr' ? 'fr-CA' : 'en';
    var nodes = document.querySelectorAll('[data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var v = nodes[i].getAttribute('data-' + lang);
      if (v != null) nodes[i].textContent = v;
    }
    var alts = document.querySelectorAll('[data-alt-en]');
    for (var j = 0; j < alts.length; j++) {
      var a = alts[j].getAttribute('data-alt-' + lang);
      if (a != null) alts[j].setAttribute('alt', a);
    }
    var btn = document.querySelector('[data-lang-toggle]');
    if (btn) {
      btn.textContent = lang === 'fr' ? 'EN' : 'FR';
      btn.setAttribute('aria-label', lang === 'fr' ? 'Read this site in English' : 'Lire ce site en français');
    }
    /* The tab title, the description a crawler reads, and the two links back
       to the main site follow the language too. */
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    var d = root.getAttribute('data-desc-' + lang);
    var md = document.querySelector('meta[name="description"]');
    if (d && md) md.setAttribute('content', d);
    var homes = document.querySelectorAll('[data-home]');
    for (var h = 0; h < homes.length; h++) homes[h].setAttribute('href', lang === 'fr' ? '/fr' : '/');
    var contacts = document.querySelectorAll('[data-contact]');
    for (var c = 0; c < contacts.length; c++) contacts[c].setAttribute('href', lang === 'fr' ? '/fr/contact' : '/contact');
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var start = 'en';
  try { start = localStorage.getItem(KEY) || 'en'; } catch (e) {}
  /* ?lang=en or ?lang=fr wins, so a link can point at either version. */
  var q = location.search.match(/[?&]lang=(en|fr)/);
  if (q) start = q[1];
  apply(start);

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-lang-toggle]') : null;
    if (!b) return;
    e.preventDefault();
    apply(root.lang === 'fr' ? 'en' : 'fr');
  });

  var items = document.querySelectorAll('.rise');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) {
    for (var k = 0; k < items.length; k++) items[k].classList.add('in');
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px' });
  for (var m = 0; m < items.length; m++) io.observe(items[m]);
})();
