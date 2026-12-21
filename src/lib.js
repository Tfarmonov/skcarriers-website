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

const PREVIEW = process.argv.includes('--preview');
const markLogo = (cls='brand-mark') => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false"><circle cx="20" cy="20" r="18.5" fill="#080808" stroke="#E9BC59" stroke-width="2"/><text x="20" y="25.5" text-anchor="middle" font-family="Montserrat,Arial,sans-serif" font-weight="700" font-size="14" fill="#E9BC59">SK</text></svg>`;
const mark = markLogo();
const I = {
 phone:'<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 apply:'<path d="M7 3h7l5 5v13H7z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 3v5h5M10 13h6M10 17h6" stroke="currentColor" stroke-width="2"/>',
 quote:'<path d="M4 4h16v13H8l-4 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 13h5" stroke="currentColor" stroke-width="2"/>',
 check:'<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 chev:'<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
};
const icon = (n, cls='icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${I[n]}</svg>`;
// Call target: tel: once the phone number is confirmed, otherwise the contact page.
const callHref = () => has('phoneE164') ? `tel:${esc(F.phoneE164.value)}` : '/contact';
const callLabel = () => has('phone') ? `Call us` : 'Contact us';

const NAV = [['/careers','Drive for us'],['/freight-partners','Shippers &amp; brokers'],['/safety','Safety'],['/about','About'],['/contact','Contact']];
const ALL = [['/','Home'],['/careers','Drive for us: start your application'],...(F.dispatcherHiring||PREVIEW?[['/careers/dispatchers','Dispatcher jobs']]:[]),...(F.ownerOperatorsHired||PREVIEW?[['/careers/owner-operators','Owner-operators']]:[]),['/quotes','Request a freight quote'],['/freight-partners','Shippers and brokers: become a load partner'],['/services','Services for shippers'],
 ['/services/freight-transportation','Freight transportation'],['/services/logistics-coordination','Logistics coordination'],['/services/business-transportation','Business transportation'],
 ['/safety','Safety and compliance'],...(F.claimsPagePublished||PREVIEW?[['/claims','File a cargo claim']]:[]),['/about','About SK Carriers'],['/contact','Contact'],['/privacy','Privacy policy'],['/privacy/applicants','Applicant privacy notice'],['/terms','Terms of use'],['/accessibility','Accessibility']];
const shipperPage = p => p === '/quotes' || p.startsWith('/services') || p === '/freight-partners';
const ctaPair = (path, cls='btn btn-sm') => shipperPage(path)
 ? `<a class="${cls}" href="/quotes">${icon('quote')}Request a quote</a><a class="${cls}" href="${callHref()}">${icon('phone')}${callLabel()}</a>`
 : `<a class="${cls}" href="/careers#apply">${icon('apply')}Apply now</a><a class="${cls}" href="${callHref()}">${icon('phone')}${callLabel()}</a>`;

function header(path, list){
  const cur = p => (path===p || path.startsWith(p+'/')) ? ' aria-current="page"' : '';
  const trail = [['/','Home'], ...(list||[])];
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="/">${mark}<span>${F.brandName}<small>${esc(F.descriptor)}</small></span></a>
<nav class="main-nav" aria-label="Main"><ul>${NAV.map(([h,t])=>`<li><a href="${h}"${cur(h)}>${t}</a></li>`).join('')}</ul></nav>
<div class="tools">
<details class="t-search"><summary aria-label="Find a page">${icon('search')}</summary><div class="drop" data-filter>
<label for="page-filter">Find a page</label><input type="text" id="page-filter" autocomplete="off" placeholder="Type to filter">
<ul>${ALL.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div></details>
<a class="tool" href="${callHref()}" aria-label="${has('phone')?'Call us':'Contact us'}">${icon('phone')}</a>
<details><summary aria-label="Menu">${icon('menu')}</summary><div class="drop"><ul>${ALL.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div></details>
</div></div></header>
<nav class="crumb-bar" aria-label="Breadcrumb"><div class="wrap"><ol>${trail.map((c,i)=> i===trail.length-1 ? `<li aria-current="page">${c[1]}</li>` : `<li><a href="${c[0]==='/'?'/':c[0]}">${c[1]}</a></li>`).join('')}</ol></div></nav>
<div class="cta-strip"><div class="wrap">${ctaPair(path,'btn')}</div></div>`;
}

function footer(path){
  return `<footer class="site-footer"><div class="wrap"><div class="foot-grid">
<div><a class="brand" href="/">${markLogo()}<span>${F.brandName}<small>${esc(F.descriptor)}</small></span></a>
<ul><li>Quotes: ${mail(F.quotesEmail)}</li><li>General: ${mail(F.contactEmail)}</li><li>Phone:&nbsp;${phoneLink()}</li><li>${ph('address')}</li></ul></div>
<nav aria-label="Drivers and shippers"><h2>Work with us</h2><ul>
<li><a href="/careers">Drive for us</a></li>${F.dispatcherHiring||PREVIEW?'<li><a href="/careers/dispatchers">Dispatcher jobs</a></li>':''}${F.ownerOperatorsHired||PREVIEW?'<li><a href="/careers/owner-operators">Owner-operators</a></li>':''}<li><a href="/freight-partners">Shippers and brokers</a></li><li><a href="/quotes">Request a quote</a></li><li><a href="/services">Services</a></li></ul></nav>
<nav aria-label="Company"><h2>Company</h2><ul>
<li><a href="/about">About</a></li><li><a href="/safety">Safety and compliance</a></li>${F.claimsPagePublished||PREVIEW?'<li><a href="/claims">Cargo claims</a></li>':''}<li><a href="/contact">Contact</a></li>
${F.verifyPagePublished ? '<li><a href="/verify">Verify us</a></li>' : '<!-- Verify us link: set verifyPagePublished in src/facts.js -->'}</ul></nav>
<nav aria-label="Legal"><h2>Legal</h2><ul>
<li><a href="/privacy">Privacy</a></li><li><a href="/privacy/applicants">Applicant privacy notice</a></li>
<li><a href="/terms">Terms</a></li><li><a href="/accessibility">Accessibility</a></li>
<li hidden><button type="button" class="linkish" data-cookie-choices hidden>Cookie choices</button></li></ul></nav>
</div>
<div class="foot-legal"><span>&copy; ${YEAR} ${F.brandName} &middot; ${esc(F.descriptor)}</span>
<span>USDOT ${ph('usdot')} &middot; MC ${ph('mc')}</span></div>
</div></footer>
<div class="bottom-bar">${ctaPair(path,'btn')}</div>`;
}

function crumbs(){ return ''; } // breadcrumbs now live in the bar under the header
function crumbLd(list){
  const items=[['/', 'Home'],...list];
  return {"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":items.map((c,i)=>({"@type":"ListItem","position":i+1,"name":c[1],"item":F.siteUrl+(c[0]==='/'?'/':c[0])}))};
}
// Organization markup: only confirmed facts are added. sameAs lists the Google profile and social links once confirmed.
const orgLd = () => { const same = [...(has('googleProfileUrl')?[F.googleProfileUrl.value]:[]), ...(Array.isArray(F.socialLinks.value)?F.socialLinks.value:[])];
  return {"@context":"https://schema.org","@type":"Organization","name":F.brandName,"url":F.siteUrl+'/',"email":F.contactEmail,"logo":F.siteUrl+'/icon-512.png',
  ...(has('legalName')?{legalName:F.legalName.value}:{}), ...(has('phoneE164')?{telephone:F.phoneE164.value}:{}),
  ...(has('usdot')?{identifier:[{"@type":"PropertyValue","propertyID":"USDOT","value":F.usdot.value}, ...(has('mc')?[{"@type":"PropertyValue","propertyID":"MC","value":F.mc.value}]:[])]}:{}),
  ...(has('serviceArea')?{areaServed:F.serviceArea.value}:{}), ...(same.length?{sameAs:same}:{})}; };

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
<link rel="preload" href="/assets/fonts/montserrat-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css">
<script src="/assets/js/site.js" defer></script>
<script src="/assets/js/analytics.js" defer></script>
${lds.map(o=>`<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>
<body${conversion?` data-conversion="${conversion}"`:''}>
${header(path, crumbsList)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(path)}
</body>
</html>
`;
  return html;
}
function hero({h1, lead, extra=''}){
  return `<section class="page-hero on-dark"><div class="wrap"><h1>${h1}</h1>${lead?`<p class="lead">${lead}</p>`:''}${extra}</div></section>`;
}
let faqN = 0;
function faq(items){
  return `<div class="faq" data-accordion>${items.map(([q,a])=>{ const id='faq-'+(++faqN);
    return `<div class="faq-item"><h3><button type="button" class="faq-q" aria-expanded="true" aria-controls="${id}">${icon('check')}<span>${q}</span>${icon('chev','chev')}</button></h3><div class="faq-a" id="${id}" role="region"><p>${a}</p></div></div>`; }).join('')}</div>`;
}
function setCurrent(p){ current=p; }
module.exports = { PREVIEW, icon, callHref, callLabel, ctaPair, F, esc, ph, phText, LR, mail, phoneLink, page, hero, faq, crumbs, orgLd, setCurrent, log, has, YEAR };
