/* GA4 hook. INACTIVE until <meta name="ga4-id"> has a real ID (set ga4Id in src/facts.js and rebuild).
   Nothing loads before the visitor accepts. Global Privacy Control is treated as a decline.
   Never sends form contents: only event names. When enabling, add the Google domains to the CSP in _headers. */
(function () {
  var meta = document.querySelector('meta[name="ga4-id"]');
  var id = meta && meta.content;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return; // not configured: do nothing at all

  var KEY = 'sk-analytics-consent';
  var gpc = navigator.globalPrivacyControl === true;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    var conv = document.body.getAttribute('data-conversion'); // set on thank-you pages only
    if (conv) window.gtag('event', conv);
  }
  function track(name) { if (loaded && window.gtag) window.gtag('event', name); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="mailto:"]');
    if (a) track(a.getAttribute('href').indexOf('tel:') === 0 ? 'phone_click' : 'email_click');
  });

  function banner() {
    var old = document.querySelector('.consent-bar'); if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'consent-bar'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Analytics choice');
    d.innerHTML = '<p>We would like to use Google Analytics to count visits and form submissions. It does not record what you type into forms. See our <a href="/privacy/">Privacy policy</a>.</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-gold" data-choice="accept">Accept analytics</button>' +
      '<button type="button" class="btn btn-gold" data-choice="decline">Decline analytics</button></div>';
    d.addEventListener('click', function (e) {
      var c = e.target.getAttribute('data-choice'); if (!c) return;
      set(c); d.remove(); if (c === 'accept') load(); else if (loaded) location.reload();
    });
    document.body.appendChild(d);
  }

  var choiceBtn = document.querySelector('[data-cookie-choices]');
  if (choiceBtn) { choiceBtn.hidden = false; choiceBtn.parentElement.hidden = false; choiceBtn.addEventListener('click', banner); }

  if (gpc) return;                 // honor Global Privacy Control
  var c = get();
  if (c === 'accept') load(); else if (c !== 'decline') banner();
})();
