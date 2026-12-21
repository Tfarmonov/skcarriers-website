/* SK Carriers — menu, service preselect and form validation. No form values leave the page except via the form POST. */
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js'); root.classList.add('js');

  // Header dropdowns (search + menu are <details>): one open at a time, close on Escape or outside click.
  var drops = document.querySelectorAll('.tools details');
  drops.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) { drops.forEach(function (o) { if (o !== d) o.open = false; }); var i = d.querySelector('input'); if (i) i.focus(); }
    });
  });
  document.addEventListener('click', function (e) { drops.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    drops.forEach(function (d) { if (d.open) { d.open = false; d.querySelector('summary').focus(); } });
  });
  // "Find a page" filter
  document.querySelectorAll('[data-filter]').forEach(function (box) {
    var input = box.querySelector('input'), items = box.querySelectorAll('li');
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase();
      items.forEach(function (li) { li.hidden = q && li.textContent.toLowerCase().indexOf(q) === -1; });
    });
  });
  // FAQ accordion: open without JS; with JS, collapsed until a question is pressed.
  document.querySelectorAll('[data-accordion] .faq-q').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.setAttribute('aria-expanded', 'false'); panel.hidden = true;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open)); panel.hidden = open;
    });
  });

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
          var name = b.el.getAttribute('data-summary') || (lab ? lab.textContent.replace('*', '').trim() : b.el.name);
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
