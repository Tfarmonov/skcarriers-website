/* SK Carriers — menu, service preselect and form validation. No form values leave the page except via the form POST. */
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js'); root.classList.add('js');

  // Mobile menu
  var toggle = document.querySelector('.nav-toggle'), nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu'; toggle.focus(); }
    });
  }

  // Preselect service on the quote form from ?service= (a link parameter, never a submitted value)
  var svc = document.getElementById('service');
  if (svc) {
    var m = /[?&]service=([a-z-]+)/.exec(location.search);
    if (m) { for (var i = 0; i < svc.options.length; i++) { if (svc.options[i].value === m[1]) svc.selectedIndex = i; } }
  }

  // Form validation with inline errors; entries are never cleared.
  var messages = {
    valueMissing: 'This field is required.',
    typeMismatch: { email: 'Enter an email address like name@company.com.', tel: 'Enter a phone number.' },
    patternMismatch: 'Check the format of this entry.',
    tooLong: 'This entry is too long.'
  };
  function fieldWrap(el) { return el.closest('.field'); }
  function errorFor(el) {
    var v = el.validity;
    if (v.valueMissing) return el.getAttribute('data-required-msg') || messages.valueMissing;
    if (v.typeMismatch) return messages.typeMismatch[el.type] || 'Check this entry.';
    if (v.patternMismatch) return el.getAttribute('data-pattern-msg') || messages.patternMismatch;
    if (v.tooLong) return messages.tooLong;
    return '';
  }
  function setError(el, msg) {
    var w = fieldWrap(el); if (!w) return;
    var box = w.querySelector('.field-error');
    if (msg) { w.classList.add('has-error'); box.textContent = msg; el.setAttribute('aria-invalid', 'true'); }
    else { w.classList.remove('has-error'); box.textContent = ''; el.removeAttribute('aria-invalid'); }
  }
  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    var summary = form.querySelector('.form-summary');
    form.addEventListener('submit', function (e) {
      var bad = [], seen = {};
      form.querySelectorAll('input,select,textarea').forEach(function (el) {
        if (el.disabled || el.type === 'hidden' || el.name === 'bot-field') return;
        if (el.type === 'radio') { if (seen[el.name]) return; seen[el.name] = 1; }
        var msg = el.checkValidity() ? '' : errorFor(el);
        setError(el, msg);
        if (msg) bad.push({ el: el, msg: msg });
      });
      if (bad.length) {
        e.preventDefault();
        var html = '<strong>Please fix ' + bad.length + (bad.length === 1 ? ' entry' : ' entries') + ':</strong><ul>';
        bad.forEach(function (b) {
          var w = fieldWrap(b.el), lab = w && w.querySelector('label,.label');
          var name = lab ? lab.textContent.replace('*', '').trim() : b.el.name;
          html += '<li><a href="#' + b.el.id + '">' + name.replace(/</g, '&lt;') + '</a></li>';
        });
        summary.innerHTML = html + '</ul>';
        summary.classList.add('show');
        summary.focus();
      } else if (summary) { summary.classList.remove('show'); }
    });
    form.addEventListener('change', function (e) {
      var w = fieldWrap(e.target);
      if (w && w.classList.contains('has-error')) setError(e.target, e.target.checkValidity() ? '' : errorFor(e.target));
    });
  });
})();
