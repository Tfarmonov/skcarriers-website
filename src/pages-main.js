const { F, esc, ph, LR, mail, phoneLink, page, hero, faq, orgLd, has } = require('./lib');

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

const home = { path:'/', title:'SK Carriers | Freight Transportation & Logistics', 
 desc:'SK Carriers moves freight for shippers and brokers. Request a quote online or by email, and see current openings for drivers who want to apply in a few minutes.',
 render(){ return page({...this, ld:[orgLd()], body:`
<section class="hero"><div class="wrap">
<div><p class="route">${F.brandName} &middot; ${esc(F.descriptor)}</p>
<h1>${F.headline}</h1>
<p class="lead">We move ${ph('freightAccepted')} for shippers and brokers across ${ph('serviceArea')}. Tell us where your freight needs to go.</p>
<div class="btn-row"><a class="btn btn-gold" href="/quotes">Request a quote</a><a class="btn btn-line" href="/careers">Apply to drive</a></div></div>
<div class="hero-art">${routeArt}</div>
</div></section>
${F.credentialsConfirmed ? `<section class="section light" aria-label="Credentials"><div class="wrap"><dl class="specs"><dt>USDOT</dt><dd>${ph('usdot')}</dd><dt>MC</dt><dd>${ph('mc')}</dd><dt>Insurance</dt><dd>${ph('insurance')} &middot; Certificate available on request</dd><dt>Service area</dt><dd>${ph('serviceArea')}</dd></dl></div></section>` : '<!-- Credentials strip hidden until credentialsConfirmed=true in src/facts.js -->'}
<section class="section light"><div class="wrap">
<div class="head-block"><p class="route">Services</p><h2>What do you need moved?</h2><p class="lead">Pick the one closest to your situation. Each page lists what we need from you to quote it.</p></div>
<div class="grid g3">${SERVICES.map(([s,t,prob,ans],i)=>`<article class="card"><span class="stop">STOP 0${i+1}</span><h3><a href="/services/${s}">${t}</a></h3><p><strong>${prob}</strong></p><p>${ans}</p><a class="text-link" href="/services/${s}">${t} details<span class="sr-only"> page</span> &rarr;</a></article>`).join('')}</div>
</div></section>
<section class="section"><div class="wrap">
<div class="head-block"><p class="route">How it works</p><h2>From request to delivery</h2><p class="lead">Four steps. Nothing is booked until the rate and pickup are confirmed in writing.</p></div>
${steps()}
</div></section>
<section class="section light"><div class="wrap split">
<div><p class="route">Equipment &amp; freight</p><h2>What we haul</h2><p class="lead">Check this before you request a quote, so you know whether your load is a fit.</p></div>
<dl class="specs"><dt>Equipment and trailers</dt><dd>${ph('equipment')}</dd><dt>Freight we accept</dt><dd>${ph('freightAccepted')}</dd><dt>Freight we do not accept</dt><dd>${ph('freightRefused')}</dd><dt>Coverage</dt><dd>${ph('coverage')}</dd><dt>Operating as</dt><dd>${ph('operatingStatus')}</dd></dl>
</div></section>
<section class="section"><div class="wrap split">
<div><p class="route">Drivers</p><h2>Looking for driving work?</h2><p class="lead">See the routes, home time and requirements, then start your application from your phone in a few minutes.</p>
<div class="btn-row"><a class="btn btn-gold" href="/careers">Apply to drive</a></div></div>
<dl class="specs"><dt>Routes</dt><dd>${ph('driverRoutes')}</dd><dt>Home time</dt><dd>${ph('homeTime')}</dd><dt>Pay</dt><dd>${ph('driverPay')}</dd><dt>Requirements</dt><dd>${ph('driverReqs')}</dd></dl>
</div></section>
<section class="section light"><div class="wrap split">
<div><p class="route">About ${F.brandName}</p><h2>Who we are</h2></div>
<div><p>${F.brandName} is a transportation and logistics company focused on professionalism, clear communication and what each customer actually needs.</p><p>${ph('companyStory')}</p><a class="text-link" href="/about">More about us &rarr;</a></div>
</div></section>
<section class="section"><div class="wrap">
<div class="head-block"><p class="route">FAQ</p><h2>Questions shippers ask</h2></div>
${faq([
 ['Are you a carrier or a broker?', `${F.brandName} operates as ${ph('operatingStatus')}.`],
 ['Where do you operate?', `We serve customers across ${ph('serviceArea')}. Coverage: ${ph('coverage')}.`],
 ['How fast will I hear back on a quote?', `We aim to reply within ${ph('responseTime')}. For anything urgent, email ${mail(F.quotesEmail)}.`],
 ['What do you need to quote my shipment?', 'Pickup and delivery locations, the pickup date, an estimated weight, the number of pallets or pieces, and anything unusual about the freight.'],
 ['Does submitting the form book my shipment?', 'No. A quote request is not a booking or a contract. Rates and acceptance are confirmed in writing.'],
 ['How can I check I am dealing with the real SK Carriers?', `Look up USDOT ${ph('usdot')} on FMCSA's company lookup, and confirm any change to payment details by contacting us at ${mail(F.contactEmail)} before acting on it.`],
])}
</div></section>
<section class="cta-band"><div class="wrap"><h2>Have a load to move? Send us the details.</h2><div class="btn-row"><a class="btn btn-gold" href="/quotes">Request a quote</a><a class="btn btn-line" href="/careers">Apply to drive</a></div></div></section>`}); } };

const servicesIndex = { path:'/services', title:'Freight Transportation and Logistics Services | SK Carriers',
 desc:'Compare SK Carriers services: freight transportation, logistics coordination and business transportation. See what each covers and what we need to quote it.',
 render(){ return page({...this, crumbsList:[['/services','Services']], body: hero({eyebrow:'Services', h1:'Services', lead:`Three ways we can help. ${F.brandName} operates as ${ph('operatingStatus')}.`, list:[['/services','Services']]}) + `
<section class="section light"><div class="wrap"><div class="grid g3">${SERVICES.map(([s,t,prob,ans],i)=>`<article class="card"><span class="stop">STOP 0${i+1}</span><h2 class="h3-size"><a href="/services/${s}">${t}</a></h2><p><strong>Best for:</strong> ${prob}</p><p>${ans}</p><a class="text-link" href="/services/${s}">${t} details &rarr;</a><br><a class="text-link" href="/quotes?service=${s}">Request a quote for ${t.toLowerCase()} &rarr;</a></article>`).join('')}</div></div></section>
<section class="section"><div class="wrap"><div class="head-block"><p class="route">How it works</p><h2>Same four steps for every service</h2></div>${steps()}</div></section>
<section class="cta-band"><div class="wrap"><h2>Not sure which fits? Describe the shipment.</h2><a class="btn btn-gold" href="/quotes">Request a quote</a></div></section>`}); } };

const SDETAIL = {
 'freight-transportation': { title:'Freight Transportation: Request a Load Quote | SK Carriers', desc:'Freight transportation from SK Carriers: send pickup, delivery and freight details, get a written rate, and have your load moved as scheduled. Request a quote.',
   who:['Shippers with a load ready, or one coming up','Brokers looking for capacity on a lane'],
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
<section class="section"><div class="wrap"><div class="head-block"><p class="route">FAQ</p><h2>${name} questions</h2></div>${faq(d.faq.map(([q,a])=>[q,fill(a)]))}</div></section>
<section class="cta-band"><div class="wrap"><h2>Ready to send the details?</h2><a class="btn btn-gold" href="/quotes?service=${slug}">Request a quote for ${name.toLowerCase()}</a></div></section>`}); } }; };

const about = { path:'/about', title:'About SK Carriers: Who We Are and How to Verify Us',
 desc:'Who SK Carriers is, how we work with shippers and drivers, and the registration details you can check yourself before you tender a load or apply to drive.',
 render(){ const list=[['/about','About']]; return page({...this, crumbsList:list, body: hero({eyebrow:'About '+F.brandName, h1:'About SK Carriers', lead:'Professional service, clear communication and attention to what each customer needs.', list}) + `
<section class="section light"><div class="wrap split">
<div><h2>Our story</h2><p>${ph('companyStory')}</p></div>
<div><h2>Company details</h2><dl class="specs"><dt>Legal name</dt><dd>${ph('legalName')}</dd><dt>Operating as</dt><dd>${ph('operatingStatus')}</dd><dt>USDOT</dt><dd>${ph('usdot')}</dd><dt>MC</dt><dd>${ph('mc')}</dd><dt>Based in</dt><dd>${ph('address')}</dd><dt>Service area</dt><dd>${ph('serviceArea')}</dd></dl>
<p class="muted">Check these details on FMCSA's company lookup at <a href="https://safer.fmcsa.dot.gov/CompanySnapshot.aspx" rel="noopener">safer.fmcsa.dot.gov</a>.</p></div>
</div></section>
<section class="section"><div class="wrap"><div class="head-block"><p class="route">How we work</p><h2>From request to delivery</h2></div>${steps()}</div></section>
<section class="cta-band"><div class="wrap"><h2>Work with us or drive with us.</h2><div class="btn-row"><a class="btn btn-gold" href="/quotes">Request a quote</a><a class="btn btn-line" href="/careers">Apply to drive</a></div></div></section>`}); } };

module.exports = { home, servicesIndex, about, serviceDetail, SERVICES, routeArt };
