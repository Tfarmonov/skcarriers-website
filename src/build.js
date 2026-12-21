// Run: node src/build.js   (renders /site from src/facts.js; Netlify itself needs no build step)
const fs = require('fs'), path = require('path');
const L = require('./lib'); const { F, log, setCurrent, has } = L;
const M = require('./pages-main'), FM = require('./pages-forms'), O = require('./pages-other'), G = require('./pages-growth');
// Modes: default writes site/ (Netlify, live). --preview writes dist-preview/ (GitHub Pages, under BASE).
// --check-launch: normal build, then fail if any [CONFIRM: ...] or [LEGAL REVIEW] marker is left in site/.
const PREVIEW = process.argv.includes('--preview');
const CHECK = process.argv.includes('--check-launch');
const BASE = '/skcarriers-website';
const OUT = path.join(__dirname, '..', PREVIEW ? 'dist-preview' : 'site');
const STATIC = path.join(__dirname, 'static');
fs.rmSync(OUT, { recursive: true, force: true }); // both outputs are fully generated

// Preview rewriting: prefix every root-relative URL with BASE. Page URLs become folder URLs with a
// trailing slash (services/index.html), so /services and /services/... both work on GitHub Pages.
function prefixUrl(u) {
  const m = /^\/([^?#]*)(.*)$/.exec(u); const p = m[1], rest = m[2];
  if (p === '') return BASE + '/' + rest;
  if (/\.[a-z0-9]+$/i.test(p) || p.endsWith('/')) return BASE + '/' + p + rest;
  return BASE + '/' + p + '/' + rest;
}
const prefixAttrs = t => t.replace(/\b(href|src|action)="(\/(?!\/)[^"]*)"/g, (_, a, u) => `${a}="${prefixUrl(u)}"`);
function previewize(html) {
  html = prefixAttrs(html);
  html = html.replace(/<meta name="robots"[^>]*>\n?/, '');
  html = html.replace('<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n<meta name="robots" content="noindex, nofollow">');
  html = html.replace('</head>', `<link rel="stylesheet" href="${BASE}/assets/css/preview.css">\n<script src="${BASE}/assets/js/preview.js" defer></script>\n</head>`);
  html = html.replace(/(<body[^>]*>)/, '$1\n<div class="preview-banner" role="note">Preview, not the live site.</div>');
  // Forms: no action, no method, no Netlify attributes, disabled submit. Nothing can be sent.
  html = html.replace(/<form name="([\w-]+)" method="POST" action="[^"]*" data-netlify="true" netlify-honeypot="bot-field" data-validate(?: enctype="multipart\/form-data")?>/g,
    (_, n) => `<form name="${n}" data-preview-disabled aria-describedby="${n}-preview-off">\n<p class="preview-off" id="${n}-preview-off" role="status">Forms are turned off in this preview.</p>`);
  html = html.replace(/<input type="hidden" name="form-name" value="[\w-]+">\n?/g, '');
  html = html.replace(/<button class="([^"]*)" type="submit">([\s\S]*?)<\/button>/g, '<button class="$1" type="submit" disabled>$2 (off in preview)</button>');
  return html;
}
function copyStatic(src, dst) {
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const a = path.join(src, e.name), b = path.join(dst, e.name);
    if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copyStatic(a, b); continue; }
    if (PREVIEW && /\.(css|js)$/.test(e.name)) {
      let t = fs.readFileSync(a, 'utf8');
      t = t.replace(/url\((\/(?!\/)[^)]*)\)/g, (_, u) => `url(${BASE}${u})`);
      t = prefixAttrs(t);
      fs.writeFileSync(b, t);
    } else fs.copyFileSync(a, b);
  }
}
// Pages marked preview:true (for example dispatcher jobs while dispatcherHiring is false) are left out of the live site.
const pages = [M.home, M.servicesIndex, ...M.SERVICES.map(s => M.serviceDetail(s[0])), M.about, FM.quotes, FM.careers, FM.contact,
  G.partners, G.safety, G.claims, G.dispatchers, G.ownerOps, ...G.jobPages,
  O.privacy, O.applicants, O.terms, O.a11y, O.verify, O.tyQuote, O.tyContact, O.tyCareers, G.tyPartner, O.notFound].filter(p => PREVIEW || !p.preview);
const problems = [], seenT = {}, seenD = {};
// Expired or incomplete job postings must never go live (Google's job posting rules).
const today = new Date().toISOString().slice(0, 10);
for (const j of (F.jobs || [])) {
  for (const k of ['slug','title','description','datePosted']) if (!j[k]) problems.push(`job ${j.slug||'?'}: missing ${k}`);
  if (!j.payText) problems.push(`job ${j.slug}: missing payText (pay range is required before a job shows)`);
  if (/\b(young|recent grad|college student|citizens? only|green card)\b/i.test([j.title, j.description, ...(j.requirements||[])].join(' '))) problems.push(`job ${j.slug}: age or citizenship wording is not allowed`);
  if (!j.city && !j.remote) problems.push(`job ${j.slug}: needs city and region, or remote: true`);
  if (j.validThrough && j.validThrough < today) problems.push(`job ${j.slug}: validThrough ${j.validThrough} has passed; remove the job`);
}
for (const p of pages) {
  setCurrent(p.path);
  const html = p.render();
  const file = p.file || (p.path === '/' ? 'index.html' : p.path.slice(1) + (PREVIEW ? '/index.html' : '.html'));
  fs.mkdirSync(path.dirname(path.join(OUT, file)), { recursive: true });
  fs.writeFileSync(path.join(OUT, file), PREVIEW ? previewize(html) : html);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${p.path}: ${h1} h1`);
  if (p.title.length < 45 || p.title.length > 62) problems.push(`${p.path}: title ${p.title.length} chars`);
  if (p.desc.length < 140 || p.desc.length > 165) problems.push(`${p.path}: description ${p.desc.length} chars`);
  if (seenT[p.title]) problems.push('duplicate title ' + p.title); seenT[p.title] = 1;
  if (seenD[p.desc]) problems.push('duplicate desc ' + p.path); seenD[p.desc] = 1;
  if (/style=|base64/.test(html)) problems.push(`${p.path}: inline style or base64`);
}
fs.mkdirSync(OUT, { recursive: true });
copyStatic(STATIC, OUT);
if (PREVIEW) copyStatic(path.join(STATIC, '..', 'preview-static'), OUT);
const w = (f, s) => { fs.mkdirSync(path.dirname(path.join(OUT, f)), { recursive: true }); fs.writeFileSync(path.join(OUT, f), s); };
const indexed = pages.filter(p => !p.noindex);
if (!PREVIEW) {
w('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map(p => `  <url><loc>${F.siteUrl}${p.path === '/' ? '/' : p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
w('robots.txt', `User-agent: *\nDisallow: /thank-you/\nDisallow: /verify\n\nSitemap: ${F.siteUrl}/sitemap.xml\n`);
w('llms.txt', `# ${F.brandName}\n\n> ${F.brandName} (${F.descriptor}). Freight transportation, logistics coordination and business transportation. Quote requests: ${F.quotesEmail}. General: ${F.contactEmail}.\n\n## Pages\n${indexed.map(p => `- [${p.title}](${F.siteUrl}${p.path === '/' ? '/' : p.path}): ${p.desc}`).join('\n')}\n`);
const exp = new Date(Date.UTC(2027, 11, 1)).toISOString().replace('.000', '');
w('.well-known/security.txt', `Contact: mailto:${has('securityEmail') ? F.securityEmail.value : '[CONFIRM: security contact email]'}\nExpires: ${exp}\nPreferred-Languages: en\nCanonical: ${F.siteUrl}/.well-known/security.txt\n`);
if (!has('securityEmail')) (log['[CONFIRM: security contact email]'] = log['[CONFIRM: security contact email]'] || new Set()).add('/.well-known/security.txt');
w('_headers', `/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; manifest-src 'self'; upgrade-insecure-requests
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
# HSTS is already sent by Netlify on the custom domain; it is left unchanged here. Do not add "preload" without the owner's approval.
# When GA4 is enabled, add https://www.googletagmanager.com to script-src and
# https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com to connect-src and img-src.

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/thank-you/*
  X-Robots-Tag: noindex, nofollow

/verify
  X-Robots-Tag: noindex, nofollow
`);
w('_redirects', `# Old shared thank-you page
/thank-you   /   301

# Send the netlify.app duplicate to the main domain. Replace the subdomain, then remove the leading "#".
# https://[CONFIRM: netlify subdomain].netlify.app/*   https://www.skcarriers.com/:splat   301!
`);
(log['[CONFIRM: netlify subdomain]'] = log['[CONFIRM: netlify subdomain]'] || new Set()).add('/_redirects');
}
const B = PREVIEW ? BASE : '';
w('site.webmanifest', JSON.stringify({ name: F.brandName, short_name: 'SK Carriers', start_url: B + '/', display: 'browser', background_color: '#080808', theme_color: '#080808',
  icons: [{ src: B + '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: B + '/icon-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));
// placeholder list
log['[CONFIRM: original logo files]']=new Set(['header and footer (SK monogram stands in)']);
log['[CONFIRM: real photos with permission]']=new Set(['home hero (route illustration stands in)']);
const rows = Object.keys(log).sort().map(k => `| \`${k}\` | ${[...log[k]].sort().join(', ')} |`);
if (!PREVIEW) fs.writeFileSync(path.join(__dirname, '..', 'PLACEHOLDERS.md'), `# Placeholder list\n\nGenerated by \`node src/build.js\`. Each \`[CONFIRM: ...]\` comes from a \`null\` value in \`src/facts.js\`; fill it there and rebuild.\n\n| Placeholder | Pages |\n|---|---|\n${rows.join('\n')}\n`);
// manual items not rendered in pages
console.log(`Built ${pages.length} pages into ${path.relative(path.join(__dirname, '..'), OUT)}/. ${Object.keys(log).length} distinct placeholders.`);
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'Checks passed: one h1 each, title/description lengths, unique, no inline styles or base64.');

if (problems.length) process.exitCode = 1;
if (CHECK && !PREVIEW) {
  const found = [];
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(e => {
    const f = path.join(d, e.name);
    if (e.isDirectory()) return walk(f);
    if (!/\.(html|txt|xml|webmanifest)$|^_(headers|redirects)$/.test(e.name)) return;
    const t = fs.readFileSync(f, 'utf8'); let m; const re = /\[CONFIRM: [^\]]+\]|\[PLACEHOLDER: [^\]]+\]|\[LEGAL REVIEW\]/g;
    while ((m = re.exec(t))) found.push(`${path.relative(OUT, f)}: ${m[0]}`);
  });
  walk(OUT);
  if (found.length) {
    const uniq = [...new Set(found)];
    console.log(`\nLAUNCH CHECK FAILED: ${found.length} markers (${uniq.length} unique file/marker pairs) left in site/:`);
    uniq.forEach(x => console.log('  ' + x));
    process.exitCode = 1;
  } else console.log('\nLaunch check passed: no [CONFIRM: ...] or [LEGAL REVIEW] markers in site/.');
}
