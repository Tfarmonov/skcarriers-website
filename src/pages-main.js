const { F, esc, ph, LR, mail, phoneLink, page, hero, faq, orgLd, has, icon, callHref, callLabel, PREVIEW, log } = require('./lib');
const { f, netlify } = require('./pages-forms');

const routeArt = `<svg viewBox="0 0 560 400" role="img" aria-labelledby="art-t" width="560" height="400">
<title id="art-t">Illustration of a dashed route line running from a pickup marker to a delivery marker, with a semi-truck on the road between them and mile markers along the way.</title>
<rect width="560" height="400" rx="8" fill="#141414"/>
<g stroke="#2a2416" stroke-width="1">${Array.from({length:13},(_,i)=>`<line x1="${i*46+10}" y1="0" x2="${i*46+10}" y2="400"/>`).join('')}${Array.from({length:9},(_,i)=>`<line x1="0" y1="${i*46+16}" x2="560" y2="${i*46+16}"/>`).join('')}</g>
<path d="M70 320 C 170 320, 170 170, 280 190 S 420 90, 490 80" fill="none" stroke="#40351E" stroke-width="22" stroke-linecap="round"/>
<path d="M70 320 C 170 320, 170 170, 280 190 S 420 90, 490 80" fill="none" stroke="#E9BC59" stroke-width="3" stroke-dasharray="12 10" stroke-linecap="round"/>
<g fill="#F5F3EE" font-family="Barlow Condensed,Arial Narrow,Arial,sans-serif" font-weight="700" font-size="15" letter-spacing="1.5">
<circle cx="70" cy="320" r="11" fill="#080808" stroke="#E9BC59" stroke-width="4"/><text x="40" y="358">PICKUP</text>
<circle cx="490" cy="80" r="11" fill="#E9BC59"/><text x="452" y="52">DELIVERY</text></g>
<g fill="#B9B4A8" font-family="Public Sans,Arial,sans-serif" font-size="11" font-weight="600">
<rect x="150" y="268" width="26" height="18" rx="2" fill="#080808" stroke="#40351E"/><text x="156" y="281">MI</text>
<rect x="356" y="112" width="26" height="18" rx="2" fill="#080808" stroke="#40351E"/><text x="362" y="125">MI</text></g>
<g transform="translate(232 150) rotate(-8)">
<rect x="0" y="0" width="74" height="30" rx="2" fill="#F5F3EE"/><rect x="0" y="0" width="74" height="5" fill="#E9BC59"/>
<path d="M76 8 h16 l10 10 v12 h-26z" fill="#E9BC59"/><rect x="84" y="11" width="9" height="7" fill="#080808"/>
<circle cx="14" cy="33" r="6" fill="#080808" stroke="#B9B4A8" stroke-width="2"/><circle cx="58" cy="33" r="6" fill="#080808" stroke="#B9B4A8" stroke-width="2"/><circle cx="92" cy="33" r="6" fill="#080808" stroke="#B9B4A8" stroke-width="2"/></g>
</svg>`;

const SERVICES = [
  ['freight-transportation','Freight transportation','You have a load and need it picked up and delivered.','Tell us the pickup, delivery and freight requirements, and we confirm what it takes to move it.'],
  ['logistics-coordination','Logistics coordination','You need shipment details, timing and requirements worked out before anything moves.','We help plan shipment details, scheduling and transportation requirements with you.'],
  ['business-transportation','Business transportation','Your business ships regularly and needs a transportation option that fits.','We look at how your business ships and talk through the options that fit it.'],
];
const steps = (light) => `<ol class="steps">
<li><h3>Request</h3><p>Send the quote form or email ${mail(F.quotesEmail)} with pickup, delivery and freight details.</p></li>
<li><h3>Review</h3><p>We review the shipment and reply within ${ph('responseTime')}.</p></li>
<li><h3>Schedule</h3><p>Rate and pickup are confirmed in writing before anything is booked.</p></li>
<li><h3>Deliver</h3><p>The freight is picked up and delivered as scheduled. How you get updates: ${ph('trackingProcess')}.</p></li></ol>`;

const US = 'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');
const PH = t => { const k = `[PLACEHOLDER: ${t}]`; (log[k] = log[k] || new Set()).add('/'); return `<span class="ph">${esc(k)}</span>`; };
const leadForm = () => `${netlify('driver-lead','/thank-you/careers').replace('<p class="hint"><span class="req" aria-hidden="true">*</span> Required field</p>','')}
<h2 id="lead-title">Start your application</h2>
<div class="pair">${f('first-name','First name',{req:true,ac:'given-name',max:60})}${f('last-name','Last name',{req:true,ac:'family-name',max:60})}</div>
${f('email','Email',{type:'email',req:true,ac:'email',max:254})}
${f('phone','Phone',{type:'tel',req:true,ac:'tel',max:30})}
<div class="pair">${f('zip','ZIP code',{req:true,ac:'postal-code',max:10,extra:' inputmode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" data-pattern-msg="Enter a 5-digit ZIP code."'})}
<div class="field"><label for="state">State <span class="req" aria-hidden="true">*</span></label><select id="state" name="state" required autocomplete="address-level1"><option value="">Select</option>${US.map(x=>`<option>${x}</option>`).join('')}</select><span class="field-error" aria-live="polite"></span></div></div>
<div class="field"><label for="cdl-status">CDL status</label><select id="cdl-status" name="cdl-status"><option value="">Select (optional)</option><option>Class A</option><option>Class B</option><option>Other / No CDL</option></select><span class="field-error" aria-live="polite"></span></div>
<div class="field"><label class="consent" for="lead-consent"><input type="checkbox" id="lead-consent" name="consent" value="yes" required data-summary="Consent" data-required-msg="Please tick this box so we can review your details."> <span>I agree that SK Carriers may use the information I submit to evaluate my application and contact me about employment opportunities. <span class="req" aria-hidden="true">*</span></span></label><span class="field-error" aria-live="polite"></span></div>
<p class="small">See our <a href="/privacy">Privacy policy</a> and <a href="/privacy/applicants">Applicant notice</a>. This is not the formal driver application.</p>
<div class="stack"><button class="btn btn-block" type="submit">${icon('apply')}Apply now</button><a class="btn btn-block btn-quiet" href="${callHref()}">${icon('phone')}${callLabel()}</a></div>
</form>`;

const home = { path:'/', title:'Driving Jobs and Freight Transportation | SK Carriers',
 desc:'Drive with SK Carriers, a carrier moving freight across the United States. Start your application in a few minutes, or request a quote for your next load.',
 render(){ const photo = has('heroPhoto'); return page({...this, ld:[orgLd()], body:`
<section class="hero on-dark${photo?' has-photo':''}" aria-labelledby="hero-title"><div class="wrap">
<div><h1 id="hero-title">Drive with SK Carriers.</h1>
<p class="sub">We move freight for shippers across ${ph('serviceArea')}. Tell us about yourself and we will contact you about openings that fit.</p></div>
<div class="lead-form" aria-labelledby="lead-title">${leadForm()}</div>
</div>${photo?'':`<p class="photo-tag">${PH('hero photo of SK drivers or equipment, daylight, used with permission')}</p>`}</section>
<div class="cta-below"><div class="wrap"><a class="btn btn-block" href="/careers">${icon('apply')}See the driving job and apply</a></div></div>
<section class="section"><div class="wrap">
<div class="section-head"><h2>Driving for SK Carriers</h2>
<p>${F.brandName} is ${ph('operatingStatus')} moving freight across ${ph('serviceArea')}. Here are the straight answers drivers ask for first. Anything we have not confirmed yet is marked, so you know exactly what is settled.</p></div>
${faq([
 ['What kind of routes do you run?', `${ph('driverRoutes')}.`],
 ['How often will I be home?', `${ph('homeTime')}.`],
 ['How much does the job pay?', `${ph('driverPay')}. Benefits: ${ph('driverBenefits')}.`],
 ['What do I need to apply?', `${ph('driverReqs')}.`],
 ['Do you hire company drivers, owner-operators or both?', `${ph('workerTypes')}.`],
 ['Is this form the full driver application?', 'No. It tells us you are interested. If we move forward, we will send you a separate, complete driver application through a secure system.'],
 ['How do I reach someone?', `Call ${phoneLink()} or email ${mail(F.contactEmail)}.`],
])}
</div></section>
${PREVIEW ? `<section class="section" aria-labelledby="t-title"><h2 id="t-title" class="sr-only">What our drivers say</h2><div class="testimonial">
<div class="portrait">${PH('driver portrait, used with written permission')}</div>
<div class="quote on-dark"><blockquote><p>${PH('driver testimonial, used with written permission')}</p></blockquote><p class="who">${PH('driver name')}, ${PH('role and years with SK')}</p></div></div></section>
<section class="section" aria-labelledby="feed-title"><div class="wrap"><div class="section-head"><h2 id="feed-title">From the road</h2><p>${PH('social media account links')}</p></div>
<div class="feed">${['h-a','h-b','h-c','h-b','h-a','h-c','h-b','h-a'].map((h,i)=>`<div class="card ${h}">${PH('social post '+(i+1))}</div>`).join('')}</div></div></section>`
 : '<!-- Testimonial and social feed are preview-only until real content (with permission) is supplied. -->'}
<section class="section" aria-labelledby="ship-title"><div class="wrap center"><h2 id="ship-title">Shipping freight?</h2>
<p>We serve shippers and brokers across ${ph('serviceArea')}. Tell us the pickup, delivery and freight details and we will reply with a rate.</p>
<div class="btn-row" data-center><a class="btn" href="/quotes">${icon('quote')}Request a quote</a></div></div></section>`}); } };

const servicesIndex = { path:'/services', title:'Freight Transportation and Logistics Services | SK Carriers',
 desc:'Compare SK Carriers services: freight transportation, logistics coordination and business transportation. See what each covers and what we need to quote it.',
 render(){ return page({...this, crumbsList:[['/services','Services']], body: hero({eyebrow:'Services', h1:'Services', lead:`Three ways we can help. ${F.brandName} operates as ${ph('operatingStatus')}.`, list:[['/services','Services']]}) + `
<section class="section light"><div class="wrap"><div class="grid g3">${SERVICES.map(([s,t,prob,ans],i)=>`<article class="card"><span class="stop">STOP 0${i+1}</span><h2 class="h3-size"><a href="/services/${s}">${t}</a></h2><p><strong>Best for:</strong> ${prob}</p><p>${ans}</p><a class="text-link" href="/services/${s}">${t} details &rarr;</a><br><a class="text-link" href="/quotes?service=${s}">Request a quote for ${t.toLowerCase()} &rarr;</a></article>`).join('')}</div></div></section>
<section class="section"><div class="wrap"><div class="head-block"><h2>Same four steps for every service</h2></div>${steps()}
<p class="muted center">Our rates, rules and practices are available in writing on request from ${ph('tariffContact')}.${F.claimsPagePublished||PREVIEW?' Need to report loss or damage? See <a href="/claims">cargo claims</a>.':''}</p></div></section>
<section class="cta-band"><div class="wrap"><h2>Not sure which fits? Describe the shipment.</h2><a class="btn btn-gold" href="/quotes">Request a quote</a></div></section>`}); } };

const SDETAIL = {
 'freight-transportation': { title:'Freight Transportation: Request a Load Quote | SK Carriers', desc:'Freight transportation from SK Carriers: send pickup, delivery and freight details, get a written rate, and have your load moved as scheduled. Request a quote.',
   who:['Shippers with a load ready, or one coming up','Brokers who need a truck on a lane we run'],
   inc:['A review of your pickup, delivery and freight requirements','A written rate and pickup confirmation before booking',`Equipment: ${'%equipment%'}`,`Coverage: ${'%coverage%'}`],
   faq:[['Can you take my freight?',`We accept ${'%freightAccepted%'}. We do not accept ${'%freightRefused%'}.`],['Do you guarantee delivery dates?','Pickup and delivery times are agreed in writing for each shipment.']]},
 'logistics-coordination': { title:'Logistics Coordination for Shippers | SK Carriers', desc:'Logistics coordination from SK Carriers: we help plan shipment details, scheduling and transportation requirements with you before freight moves. Ask us.',
   who:['Shippers with several pickups or deliveries to line up','Teams that need dates, docks and requirements sorted before booking'],
   inc:['Planning shipment details with you','Scheduling pickups and deliveries','Working through transportation requirements',`How you get updates: ${'%trackingProcess%'}`],
   faq:[['Is this a separate charge?',`${'%coordinationPricing%'}`],['Who will I talk to?',`${'%contactPerson%'}`]]},
 'business-transportation': { title:'Business Transportation Options | SK Carriers', desc:'Business transportation from SK Carriers: tell us how your business ships and we will talk through options that fit your volume, timing and freight. Ask now.',
   who:['Businesses that ship on a regular schedule','Companies setting up or changing how they move freight'],
   inc:['A look at how and how often you ship','Options that match your volume and timing','A written rate before anything is booked',`Coverage: ${'%coverage%'}`],
   faq:[['Do you offer contract or recurring rates?',`${'%recurringRates%'}`],['Can you cover multiple locations?',`Our service area is ${'%serviceArea%'}.`]]},
};
const NEED = ['Pickup and delivery locations','Pickup date, and delivery date if fixed','Estimated weight in pounds','Number of pallets or pieces','Equipment type, if you know it','Anything unusual: dimensions, handling, appointment times'];
const fill = s => s.replace(/%(\w+)%/g,(_,k)=>ph(k));
const serviceDetail = slug => { const [, name, prob] = SERVICES.find(s=>s[0]===slug); const d = SDETAIL[slug]; return {
 path:'/services/'+slug, title:d.title, desc:d.desc,
 render(){ const list=[['/services','Services'],['/services/'+slug,name]]; return page({...this, crumbsList:list,
  ld:[{"@context":"https://schema.org","@type":"Service","name":name,"serviceType":name,"url":F.siteUrl+'/services/'+slug,"provider":{"@type":"Organization","name":F.brandName,"url":F.siteUrl+'/'}}],
  body: hero({eyebrow:'Service', h1:name, lead:prob, list, extra:`<div class="btn-row"><a class="btn btn-gold" href="/quotes?service=${slug}">Request a quote</a></div>`}) + `
<section class="section light"><div class="wrap grid g3">
<div><h2 class="h3-size">Who it is for</h2><ul class="checks">${d.who.map(x=>`<li>${x}</li>`).join('')}</ul></div>
<div><h2 class="h3-size">What is included</h2><ul class="checks">${d.inc.map(x=>`<li>${fill(x)}</li>`).join('')}</ul><p class="muted">Provided as: ${ph('operatingStatus')}.</p></div>
<div><h2 class="h3-size">What we need to quote it</h2><ul class="checks">${NEED.map(x=>`<li>${x}</li>`).join('')}</ul></div>
</div></section>
<section class="section"><div class="wrap"><div class="head-block"><h2>${name} questions</h2></div>${faq(d.faq.map(([q,a])=>[q,fill(a)]))}</div></section>
<section class="cta-band"><div class="wrap"><h2>Ready to send the details?</h2><a class="btn btn-gold" href="/quotes?service=${slug}">Request a quote for ${name.toLowerCase()}</a></div></section>`}); } }; };

const about = { path:'/about', title:'About SK Carriers: Who We Are and How to Verify Us',
 desc:'Who SK Carriers is, how we work with shippers and drivers, and the registration details you can check yourself before you tender a load or apply to drive.',
 render(){ const list=[['/about','About']]; return page({...this, crumbsList:list, body: hero({eyebrow:'About '+F.brandName, h1:'About SK Carriers', lead:'Professional service, clear communication and attention to what each customer needs.', list}) + `
<section class="section light"><div class="wrap split">
<div><h2>Our story</h2><p>${ph('companyStory')}</p></div>
<div><h2>Company details</h2><dl class="specs"><dt>Legal name</dt><dd>${ph('legalName')}</dd><dt>Operating as</dt><dd>${ph('operatingStatus')}</dd><dt>USDOT</dt><dd>${ph('usdot')}</dd><dt>MC</dt><dd>${ph('mc')}</dd><dt>Based in</dt><dd>${ph('address')}</dd><dt>Service area</dt><dd>${ph('serviceArea')}</dd></dl>
<p class="muted">Check these details on FMCSA's company lookup at <a href="https://safer.fmcsa.dot.gov/CompanySnapshot.aspx" rel="noopener">safer.fmcsa.dot.gov</a>. Insurance and safety details are on our <a href="/safety">safety and compliance page</a>.${F.verifyPagePublished?' To check that someone contacting you really works for us, see <a href="/verify">Verify us</a>.':''}</p></div>
</div></section>
<section class="section"><div class="wrap"><div class="head-block"><h2>From request to delivery</h2></div>${steps()}</div></section>
<section class="cta-band"><div class="wrap"><h2>Work with us or drive with us.</h2><div class="btn-row"><a class="btn btn-gold" href="/quotes">Request a quote</a><a class="btn btn-line" href="/careers">Apply to drive</a></div></div></section>`}); } };

module.exports = { home, servicesIndex, about, serviceDetail, SERVICES, routeArt };
