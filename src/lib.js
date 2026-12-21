// Shared layout + helpers. Output is plain static HTML (no build step on Netlify).
const F = require('./facts');
const YEAR = 2026;
const log = {}; // placeholder label -> Set(page)
let current = '/';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const has = k => F[k] && F[k].value;
function ph(k) {
  const f = F[k]; if (!f) throw new Error('unknown fact ' + k);
  if (f.value) return esc(f.value);
  const t = `[CONFIRM: ${f.label}]`;
  (log[t] = log[t] || new Set()).add(current);
  return `<span class="ph">${esc(t)}</span>`;
}
function phText(k){ const f=F[k]; if(f.value) return f.value; const t=`[CONFIRM: ${f.label}]`; (log[t]=log[t]||new Set()).add(current); return t; }
const LR = () => { (log['[LEGAL REVIEW]']=log['[LEGAL REVIEW]']||new Set()).add(current); return '<span class="legal-flag">[LEGAL REVIEW]</span>'; };
const mail = a => `<a href="mailto:${a}">${a}</a>`;
const phoneLink = () => has('phoneE164') ? `<a href="tel:${esc(F.phoneE164.value)}">${esc(F.phone.value)}</a>` : ph('phone');

const mark = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="18.5" fill="#080808" stroke="#E9BC59" stroke-width="2"/><text x="20" y="25.5" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,Arial,sans-serif" font-weight="700" font-size="16" fill="#E9BC59">SK</text></svg>`;

const NAV = [['/services','Services'],['/about','About'],['/careers','Careers'],['/contact','Contact']];

function header(path){
  const cur = p => (path===p || path.startsWith(p+'/')) ? ' aria-current="page"' : '';
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="/">${mark}<span>${F.brandName}<small>${esc(F.descriptor)}</small></span></a>
<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
<nav class="site-nav" id="site-nav" aria-label="Main"><ul>
${NAV.map(([h,t])=>`<li><a href="${h}"${cur(h)}>${t}</a></li>`).join('\n')}
<li><a class="btn btn-gold" href="/quotes"${cur('/quotes')}>Request a quote</a></li>
</ul></nav></div></header>`;
}

function footer(){
  return `<footer class="site-footer"><div class="wrap"><div class="foot-grid">
<div><a class="brand" href="/">${mark}<span>${F.brandName}<small>${esc(F.descriptor)}</small></span></a>
<ul>
<li>Quotes: ${mail(F.quotesEmail)}</li>
<li>General: ${mail(F.contactEmail)}</li>
<li>Phone: ${phoneLink()}</li>
<li>${ph('address')}</li>
</ul></div>
<nav aria-label="Shippers"><h2>Shippers</h2><ul>
<li><a href="/quotes">Request a quote</a></li><li><a href="/services">All services</a></li>
<li><a href="/services/freight-transportation">Freight transportation</a></li>
<li><a href="/services/logistics-coordination">Logistics coordination</a></li>
<li><a href="/services/business-transportation">Business transportation</a></li></ul></nav>
<nav aria-label="Company"><h2>Company</h2><ul>
<li><a href="/about">About</a></li><li><a href="/careers">Apply to drive</a></li><li><a href="/contact">Contact</a></li>
${F.verifyPagePublished ? '<li><a href="/verify">Verify us</a></li>' : '<!-- Verify us link: set verifyPagePublished in src/facts.js -->'}</ul></nav>
<nav aria-label="Legal"><h2>Legal</h2><ul>
<li><a href="/privacy">Privacy</a></li><li><a href="/privacy/applicants">Applicant privacy notice</a></li>
<li><a href="/terms">Terms</a></li><li><a href="/accessibility">Accessibility</a></li>
<li hidden><button type="button" class="linkish" data-cookie-choices hidden>Cookie choices</button></li></ul></nav>
</div>
<div class="foot-legal"><span>&copy; ${YEAR} ${F.brandName} &middot; ${esc(F.descriptor)}</span>
<span>USDOT ${ph('usdot')} &middot; MC ${ph('mc')}</span></div>
</div></footer>`;
}

function crumbs(list){
  if(!list) return '';
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>${list.map((c,i)=> i===list.length-1 ? `<li aria-current="page">${c[1]}</li>` : `<li><a href="${c[0]}">${c[1]}</a></li>`).join('')}</ol></nav>`;
}
function crumbLd(list){
  const items=[['/', 'Home'],...list];
  return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items.map((c,i)=>({"@type":"ListItem","position":i+1,"name":c[1],"item":F.siteUrl+(c[0]==='/'?'/':c[0])}))};
}
const orgLd = () => ({"@context":"https://schema.org","@type":"Organization","name":F.brandName,"url":F.siteUrl+'/',"email":F.contactEmail,
  ...(has('legalName')?{legalName:F.legalName.value}:{}), ...(has('phoneE164')?{telephone:F.phoneE164.value}:{})});

function page({path, title, desc, body, noindex=false, crumbsList=null, conversion=null, ld=[], ogType='website'}){
  const url = F.siteUrl + (path==='/'?'/':path);
  const lds = [...ld, ...(crumbsList?[crumbLd(crumbsList)]:[])];
  const html = `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${noindex?'<meta name="robots" content="noindex, nofollow">\n':''}<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${F.brandName}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${F.siteUrl}/assets/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="SK Carriers wordmark on black with a gold dashed route line and the words Moving freight. Moving forward.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${F.siteUrl}/assets/img/og-image.jpg">
<meta name="theme-color" content="#080808">
<meta name="ga4-id" content="${has('ga4Id')?esc(F.ga4Id.value):''}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/barlow-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
<script src="/assets/js/site.js" defer></script>
<script src="/assets/js/analytics.js" defer></script>
${lds.map(o=>`<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body${conversion?` data-conversion="${conversion}"`:''}>
${header(path)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>
`;
  return html;
}
function hero({eyebrow, h1, lead, list, extra=''}){
  return `<section class="page-hero"><div class="wrap">${crumbs(list)}<p class="route">${eyebrow}</p><h1>${h1}</h1>${lead?`<p class="lead">${lead}</p>`:''}${extra}</div></section>`;
}
function faq(items){ return `<div class="faq">${items.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`; }
function setCurrent(p){ current=p; }
module.exports = { F, esc, ph, phText, LR, mail, phoneLink, page, hero, faq, crumbs, orgLd, setCurrent, log, has, YEAR };
