// Pages added for freight partners (shippers and brokers), safety and compliance, and dispatcher hiring.
const { F, esc, ph, LR, mail, phoneLink, page, hero, faq, has, icon, callHref, callLabel } = require('./lib');
const { f, netlify } = require('./pages-forms');
const SAFER = '<a href="https://safer.fmcsa.dot.gov/CompanySnapshot.aspx" rel="noopener">FMCSA company lookup</a>';
const radios = (name, label, opts, req) => `<div class="field full"><fieldset class="choices-wrap"><legend class="label">${label}${req?' <span class="req" aria-hidden="true">*</span>':''}</legend><div class="choices">
${opts.map((o,i)=>`<label class="choice"><input type="radio" id="${name}-${i}" name="${name}" value="${o}"${req?' required':''}> ${o}</label>`).join('')}</div></fieldset><span class="field-error" aria-live="polite"></span></div>`;
const SENSITIVE = 'Please do not include bank details, card numbers or tax IDs. We exchange setup documents by email after we confirm who you are.';

// ---------- Freight partners: win loads from shippers and brokers ----------
const partners = { path:'/freight-partners', title:'Freight Capacity for Shippers and Brokers | SK Carriers',
 desc:'Looking for a carrier you can verify? SK Carriers hauls for shippers and brokers. See our authority, equipment and lanes, request our carrier packet or send a load.',
 render(){ const list=[['/freight-partners','Shippers and brokers']]; return page({...this, crumbsList:list,
  ld:[{"@context":"https://schema.org","@type":"Service","name":"Truckload freight capacity","serviceType":"Freight transportation","areaServed":has('serviceArea')?F.serviceArea.value:undefined,"url":F.siteUrl+'/freight-partners',"provider":{"@type":"Organization","name":F.brandName,"url":F.siteUrl+'/'}}],
  body: hero({h1:'Capacity you can verify.', lead:`${F.brandName} is ${ph('operatingStatus')} hauling freight for shippers and brokers across ${ph('serviceArea')}. Check our details, request our carrier packet, or send us your lanes.`,
   extra:`<div class="btn-row"><a class="btn" href="#partner">${icon('quote')}Become a load partner</a><a class="btn btn-line" href="/quotes">Quote one load</a></div>`}) + `
<section class="section"><div class="wrap"><div class="section-head"><h2>Why tender loads to us</h2><p>Everything below is something you can check. Details we have not confirmed yet are marked, never guessed.</p></div>
<div class="grid g3">
<article class="card"><h3>Authority you can look up</h3><p>USDOT ${ph('usdot')}, MC ${ph('mc')}. Check both on the ${SAFER} before you book.</p></article>
<article class="card"><h3>Equipment and coverage</h3><p>Equipment: ${ph('equipment')}. Fleet: ${ph('fleetSize')}. Coverage: ${ph('coverage')}.</p></article>
<article class="card"><h3>Straight communication</h3><p>Quotes answered within ${ph('responseTime')}. Updates in transit: ${ph('trackingProcess')}. You talk to ${ph('contactPerson')}.</p></article>
</div></div></section>
<section class="section light"><div class="wrap split">
<div><h2>For brokers: carrier setup</h2><dl class="specs">
<dt>Legal name</dt><dd>${ph('legalName')}</dd><dt>USDOT</dt><dd>${ph('usdot')}</dd><dt>MC</dt><dd>${ph('mc')}</dd>
<dt>Cargo insurance</dt><dd>${ph('cargoInsurance')}</dd><dt>Auto liability</dt><dd>${ph('liabilityInsurance')}</dd>
<dt>Payment terms</dt><dd>${ph('paymentTerms')}</dd><dt>Find us on</dt><dd>${ph('loadBoards')}</dd></dl>
<p class="muted">Certificate of insurance, W-9 and authority letter are sent on request as part of our carrier packet. We do not post them online.</p></div>
<div><h2>For shippers: lanes and recurring freight</h2><ul class="checks">
<li>Main lanes: ${ph('lanes')}</li><li>Freight we haul: ${ph('freightAccepted')}</li><li>Freight we do not haul: ${ph('freightRefused')}</li>
<li>Contract or recurring rates: ${ph('recurringRates')}</li><li>Dedicated capacity: ${ph('capacityNote')}</li></ul>
<p>Every rate and pickup is confirmed in writing before anything is booked.</p></div>
</div></section>
<section class="section"><div class="wrap"><div class="head-block"><h2>How a new partnership starts</h2></div><ol class="steps">
<li><h3>Send your lanes</h3><p>Use the form below or email ${mail(F.quotesEmail)} with lanes, freight and volume.</p></li>
<li><h3>Swap paperwork</h3><p>We send our carrier packet and complete your setup. ${ph('carrierPacketContact')} handles it.</p></li>
<li><h3>First load</h3><p>Rate and pickup confirmed in writing, then we haul it.</p></li>
<li><h3>Keep it moving</h3><p>Recurring lanes get a set point of contact and agreed check-in calls or updates.</p></li></ol></div></section>
<section class="section light" id="partner"><div class="wrap form-layout">
<div class="form-card"><h2 class="left">Become a load partner</h2>${netlify('partners','/thank-you/partner')}
<fieldset><legend>Your company</legend><div class="fields">
${f('full-name','Full name',{req:true,ac:'name'})}${f('company','Company name',{req:true,ac:'organization'})}
${f('email','Work email',{type:'email',req:true,ac:'email',max:254})}${f('phone','Phone number',{type:'tel',ac:'tel',max:30})}
${radios('partner-type','You are a',['Shipper','Freight broker','3PL or logistics provider','Other'],true)}
${f('mc-number','Your MC number (brokers)',{max:20,hint:'Lets us check your authority before setup.'})}
</div></fieldset>
<fieldset><legend>Your freight</legend><div class="fields">
${f('lanes','Lanes or regions',{req:true,full:true,max:300,hint:'For example, Dallas TX to Atlanta GA, or Midwest to Southeast'})}
${f('freight-type','Freight and equipment',{max:150,hint:'For example, palletized dry goods, 53-foot dry van'})}
<div class="field"><label for="frequency">How often you ship</label><select id="frequency" name="frequency"><option value="">Choose one (optional)</option><option>One-time load</option><option>Weekly</option><option>Several loads a week</option><option>Daily</option><option>Not sure yet</option></select><span class="field-error" aria-live="polite"></span></div>
${f('message','Anything else',{type:'textarea',full:true,max:2000,hint:SENSITIVE})}
</div></fieldset>
<p class="hint">We use your details only to reply and set up the partnership. See our <a href="/privacy">Privacy policy</a>.</p>
<button class="btn" type="submit">Send partnership request</button></form></div>
<aside class="aside"><h2 class="h3-size">Prefer email or phone?</h2><p>Loads and lanes: ${mail(F.quotesEmail)}</p><p>Carrier packet: ${mail(F.contactEmail)}</p><p>Phone: ${phoneLink()}</p>
<h2 class="h3-size">Protect yourself from fraud</h2><p>Only use the phone number and email domain published here and on our FMCSA record. If anyone asks you to change payment details, call us first.</p>
<p class="muted">One load to move right now? <a href="/quotes">Request a quote</a>.</p></aside>
</div></section>
<section class="section"><div class="wrap"><div class="head-block"><h2>Questions from shippers and brokers</h2></div>${faq([
 ['Are you a carrier or a broker?', `${F.brandName} operates as ${ph('operatingStatus')}.`],
 ['How do I get your carrier packet?', `Email ${mail(F.contactEmail)} from your company email. We confirm who you are, then send it.`],
 ['What equipment do you run?', `${ph('equipment')}.`],
 ['Do you haul hazmat or other restricted freight?', `We do not haul ${ph('freightRefused')}.`],
 ['How do I check your safety record?', `Look up USDOT ${ph('usdot')} on the ${SAFER}. Our <a href="/safety">safety and compliance page</a> lists what we can share.`],
])}</div></section>`}); } };

// ---------- Safety and compliance: public trust page (facts only, no claims beyond what the owner confirms) ----------
const safety = { path:'/safety', title:'Safety and Compliance: Authority and Insurance | SK Carriers',
 desc:'SK Carriers safety and compliance details: USDOT and MC numbers, FMCSA safety rating, insurance, drug and alcohol testing, hours of service and maintenance.',
 render(){ const list=[['/safety','Safety and compliance']]; return page({...this, crumbsList:list, body: hero({h1:'Safety and compliance', lead:'The registration, insurance and safety details shippers, brokers and drivers ask us for. Check every number against FMCSA\'s own record.'}) + `
<section class="section light"><div class="wrap split">
<div><h2>Registration</h2><dl class="specs">
<dt>Legal name</dt><dd>${ph('legalName')}</dd><dt>Operating as</dt><dd>${ph('operatingStatus')}</dd>
<dt>USDOT</dt><dd>${ph('usdot')}</dd><dt>MC</dt><dd>${ph('mc')}</dd><dt>Authority granted</dt><dd>${ph('authorityDate')}</dd>
<dt>Safety rating</dt><dd>${ph('safetyRating')}</dd></dl>
<p>Check these on the ${SAFER}. It shows our current authority, insurance on file, inspection and crash history.</p></div>
<div><h2>Insurance</h2><dl class="specs"><dt>Auto liability</dt><dd>${ph('liabilityInsurance')}</dd><dt>Cargo</dt><dd>${ph('cargoInsurance')}</dd></dl>
<p>Certificate available on request. Email ${mail(F.contactEmail)} to ask for one.</p></div>
</div></section>
<section class="section"><div class="wrap"><div class="section-head"><h2>How we run safely</h2><p>${ph('safetyStatement')}</p></div>
<div class="grid g2">
<article class="card"><h3>Drug and alcohol testing</h3><p>${ph('drugTesting')}</p></article>
<article class="card"><h3>Hours of service</h3><p>Electronic logging devices: ${ph('eldProvider')}.</p></article>
<article class="card"><h3>Trucks and trailers</h3><p>${ph('maintenanceProgram')}</p></article>
<article class="card"><h3>Driver qualification</h3><p>${ph('driverQualification')}</p></article>
</div></div></section>
<section class="section light"><div class="wrap narrow"><h2>Report a concern</h2><p>To report a safety concern about one of our trucks, email ${mail(F.contactEmail)}${has('phone')?` or call ${phoneLink()}`:''} with the date, location and truck or trailer number. Suspected impersonation of ${F.brandName}? Tell us right away.</p></div></section>
<section class="cta-band"><div class="wrap"><h2>Ready to work together?</h2><div class="btn-row"><a class="btn" href="/freight-partners#partner">Become a load partner</a><a class="btn btn-line" href="/careers">Drive for us</a></div></div></section>`}); } };

// ---------- Dispatcher jobs (preview only until dispatcherHiring is true) ----------
const dispatchers = { path:'/careers/dispatchers', title:'Truck Dispatcher Jobs: Join Our Team | SK Carriers', preview:!F.dispatcherHiring,
 desc:'Dispatcher jobs at SK Carriers: what the role covers, pay, schedule, requirements and how to apply. Plan loads, support drivers and keep freight moving with us.',
 render(){ const list=[['/careers','Careers'],['/careers/dispatchers','Dispatchers']]; return page({...this, crumbsList:list, body: hero({h1:'Dispatch with SK Carriers.', lead:'Keep our trucks loaded and our drivers supported. Here is what the dispatcher job involves and how to apply.',
  extra:`<div class="btn-row"><a class="btn" href="mailto:${F.contactEmail}?subject=Dispatcher%20application">${icon('apply')}Apply by email</a></div>`}) + `
<section class="section"><div class="wrap split">
<div><h2>The job</h2><dl class="specs"><dt>Role</dt><dd>${ph('dispatcherType')}</dd><dt>Based in</dt><dd>${ph('dispatcherLocation')}</dd><dt>Pay</dt><dd>${ph('dispatcherPay')}</dd><dt>Benefits</dt><dd>${ph('dispatcherBenefits')}</dd></dl></div>
<div><h2>What you will do</h2><ul class="checks"><li>${ph('dispatcherDuties')}</li></ul>
<h2>What you need</h2><ul class="checks"><li>${ph('dispatcherReqs')}</li></ul></div>
</div></section>
<section class="section light"><div class="wrap narrow"><h2>How to apply</h2><p>Email ${mail(F.contactEmail)} with the subject "Dispatcher application", a few lines about your experience and the best number to reach you. Please do not send your Social Security number, date of birth or bank details.</p>
<p>${F.brandName} considers all qualified applicants without regard to race, color, religion, sex, national origin, age, disability or any other characteristic protected by law. ${LR()}</p>
<p>Need an accommodation to apply? Contact ${ph('accommodationContact')}.</p></div></section>`}); } };

const tyPartner = { path:'/thank-you/partner', title:'Partnership Request Received: Next Steps | SK Carriers', noindex:true, conversion:'partner_submitted',
 desc:'Your load partnership request reached SK Carriers. Here is what happens next, how we exchange carrier setup paperwork, and how to send a load in the meantime.',
 render(){ return page({...this, body:`<section class="page-hero"><div class="wrap thanks"><h1>Thanks. We have your lanes.</h1><ol class="checks">
<li>We review your lanes and freight and reply within ${ph('responseTime')}.</li><li>We exchange setup paperwork by email after we confirm who you are.</li><li>Have a load now? <a href="/quotes">Request a quote</a> or email ${mail(F.quotesEmail)}.</li></ol>
<div class="btn-row"><a class="btn" href="/">Back to the homepage</a></div></div></section>`}); } };

module.exports = { partners, safety, dispatchers, tyPartner };
