const { F, esc, ph, LR, mail, phoneLink, page, hero, PREVIEW } = require('./lib');
const f = (id,label,{type='text',req=false,full=false,max=120,ac='',hint='',extra='',ph:pl=''}={}) =>
 `<div class="field${full?' full':''}"><label for="${id}">${label}${req?' <span class="req" aria-hidden="true">*</span>':''}</label>
${type==='textarea'?`<textarea id="${id}" name="${id}" maxlength="${max}"${req?' required':''}${hint?` aria-describedby="${id}-hint"`:''}${extra}></textarea>`
:`<input id="${id}" name="${id}" type="${type}"${type==='number'?'':` maxlength="${max}"`}${req?' required':''}${ac?` autocomplete="${ac}"`:''}${pl?` placeholder="${pl}"`:''}${hint?` aria-describedby="${id}-hint"`:''}${extra}>`}
${hint?`<span class="hint" id="${id}-hint">${hint}</span>`:''}<span class="field-error" aria-live="polite"></span></div>`;
const radios = (name,label,opts,req) => `<div class="field full"><fieldset class="choices-wrap"><legend class="label">${label}${req?' <span class="req" aria-hidden="true">*</span>':''}</legend><div class="choices">
${opts.map((o,i)=>`<label class="choice"><input type="radio" id="${name}-${i}" name="${name}" value="${o}"${req?' required':''}> ${o}</label>`).join('')}</div></fieldset><span class="field-error" aria-live="polite"></span></div>`;
const netlify = (name, action, multipart=false) => `<form name="${name}" method="POST" action="${action}" data-netlify="true" netlify-honeypot="bot-field" data-validate${multipart?' enctype="multipart/form-data"':''}>
<input type="hidden" name="form-name" value="${name}">
<p class="hp" aria-hidden="true"><label>Leave this empty: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<div class="form-summary" tabindex="-1" role="alert"></div>
<p class="hint"><span class="req" aria-hidden="true">*</span> Required field</p>`;
const SENSITIVE = 'Please do not include Social Security numbers, dates of birth, license numbers, medical information, bank details or card numbers.';
const smsBox = () => F.marketingTexts ? `<div class="field full"><label class="consent"><input type="checkbox" id="sms-consent" name="sms-consent" value="yes"> <span>I agree to receive marketing texts from ${ph('legalName')} at this number, including messages sent by automated systems. Consent is not a condition of purchase or employment. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. ${LR()}</span></label></div>` : '<!-- Optional marketing-text consent: enable marketingTexts in src/facts.js only if the company will text -->';

const quotes = { path:'/quotes', title:'Request a Freight Quote: Pickup to Delivery | SK Carriers',
 desc:'Request a freight quote from SK Carriers. Send pickup, delivery and shipment details and our team reviews them and replies with a rate. Email quotes@ also works.',
 render(){ const list=[['/quotes','Request a quote']]; return page({...this, crumbsList:list, body: hero({eyebrow:'Freight quotes', h1:'Request a quote.', lead:'Tell us about your shipment and our team will review your transportation needs.', list}) + `
<section class="section light"><div class="wrap form-layout">
<div class="form-card">${netlify('quotes','/thank-you/quote')}
<fieldset><legend>Contact</legend><div class="fields">
${f('full-name','Full name',{req:true,ac:'name'})}${f('company','Company name',{ac:'organization'})}
${f('email','Email address',{type:'email',req:true,ac:'email',max:254})}${f('phone','Phone number',{type:'tel',ac:'tel',max:30})}
</div></fieldset>
<fieldset><legend>Route</legend><div class="fields">
${f('pickup-location','Pickup location',{req:true,hint:'City and state, or ZIP code'})}${f('delivery-location','Delivery location',{req:true,hint:'City and state, or ZIP code'})}
${f('pickup-date','Pickup date',{type:'date'})}${f('delivery-date','Delivery date',{type:'date',hint:'Only if the delivery date is fixed'})}
</div></fieldset>
<fieldset><legend>Shipment</legend><div class="fields">
<div class="field"><label for="service">Service needed</label><select id="service" name="service"><option value="">Choose one (optional)</option><option value="freight-transportation">Freight transportation</option><option value="logistics-coordination">Logistics coordination</option><option value="business-transportation">Business transportation</option><option value="not-sure">Not sure</option></select><span class="field-error" aria-live="polite"></span></div>
${f('equipment-type','Equipment type',{hint:'For example, 53-foot dry van. Leave blank if unsure.',max:80})}
${f('weight','Estimated shipment weight (lbs)',{type:'number',extra:' min="0" max="200000" step="1" inputmode="numeric"'})}
${f('pieces','Number of pallets or pieces',{type:'number',extra:' min="0" max="10000" step="1" inputmode="numeric"'})}
${f('shipment-details','Shipment details',{type:'textarea',req:true,full:true,max:2000,hint:'What is it, how is it packed, and anything unusual. '+SENSITIVE})}
${smsBox()}
</div></fieldset>
<p class="notice">Submitting this form is a request for a quote. It does not book a shipment or create a contract. Rates and acceptance are confirmed in writing. ${LR()}</p>
<p class="hint">We use your details only to reply to this request. See our <a href="/privacy">Privacy policy</a>.</p>
<button class="btn btn-gold" type="submit">Submit quote request</button></form></div>
<aside class="aside"><h2 class="h3-size">What happens next</h2><ol class="checks">
<li>We review your shipment details.</li><li>We reply within ${ph('responseTime')} with a rate or questions.</li><li>Nothing is booked until you confirm the rate and pickup in writing.</li></ol>
<p>Prefer email? Send the same details to ${mail(F.quotesEmail)}.</p>
<p>Phone: ${phoneLink()}</p>
<p class="muted">Looking for driving work? <a href="/careers">Apply here</a> instead.</p></aside>
</div></section>`}); } };

const careers = { path:'/careers', title:'CDL Driver Jobs: Start Your Application | SK Carriers',
 desc:'Driving jobs at SK Carriers: routes, home time, equipment, requirements, pay and benefits. Read the details, then start your application in a few minutes.',
 render(){ const list=[['/careers','Careers']]; return page({...this, crumbsList:list, body: hero({eyebrow:'Join our team', h1:'Drive your future.', lead:'Interested in working with SK Carriers? Read what the job involves, then tell us about yourself and the work you are looking for.', list, extra:'<div class="btn-row"><a class="btn btn-gold" href="#apply">Start your application</a></div>'}) + `
<section class="section"><div class="wrap split">
<div><h2>The job</h2><dl class="specs">
<dt>Driver types</dt><dd>${ph('workerTypes')}</dd><dt>Based in</dt><dd>${ph('jobLocation')}</dd><dt>Routes</dt><dd>${ph('driverRoutes')}</dd><dt>Home time</dt><dd>${ph('homeTime')}</dd><dt>Equipment</dt><dd>${ph('driverEquipment')}</dd><dt>Pay</dt><dd>${ph('driverPay')}</dd><dt>Benefits</dt><dd>${ph('driverBenefits')}</dd></dl></div>
<div><h2>Requirements</h2><ul class="checks"><li>${ph('driverQuals')}</li><li>${ph('driverReqs')}</li><li>Authorized to work in the United States, with a valid CDL and medical certificate</li><li>Offers depend on a pre-employment drug test and a Drug and Alcohol Clearinghouse query</li></ul>
<h2>How hiring works</h2><ol class="checks"><li>Start your application with the short form below.</li><li>We review it and contact you.</li><li>If we move forward, we will send you a separate, complete driver application through a secure system.</li></ol></div>
</div></section>
<section class="section light" aria-labelledby="open-title"><div class="wrap"><div class="section-head"><h2 id="open-title">Open positions</h2></div>
<ul class="grid g3 job-list">${(F.jobs&&F.jobs.length) ? F.jobs.map(j=>`<li class="card"><h3><a href="/careers/${j.slug}">${esc(j.title)}</a></h3><p>${esc([j.remote?'Remote':[j.city,j.region].filter(Boolean).join(', '), j.routes].filter(Boolean).join(' · '))}</p><a class="text-link" href="/careers/${j.slug}">${esc(j.title)} details &rarr;</a></li>`).join('')
 : `<li class="card"><h3>${ph('openPositions')}</h3><p>${PREVIEW?'<a href="/careers/sample-driver-job">See how a job page will look</a>':'Start an application below and we will contact you when a position fits.'}</p></li>`}
${F.dispatcherHiring||PREVIEW ? '<li class="card"><h3><a href="/careers/dispatchers">Truck dispatcher jobs</a></h3><p>In-house dispatcher roles at SK Carriers.</p></li>' : ''}${F.ownerOperatorsHired||PREVIEW ? '<li class="card"><h3><a href="/careers/owner-operators">Owner-operator opportunities</a></h3><p>Lease on with your own truck.</p></li>' : ''}</ul></div></section>
<section class="section" id="apply"><div class="wrap form-layout">
<div class="form-card"><h2>Start your application</h2>${netlify('careers','/thank-you/careers',true)}
<fieldset><legend>About you</legend><div class="fields">
${f('full-name','Full name',{req:true,ac:'name'})}${f('email','Email address',{type:'email',req:true,ac:'email',max:254})}
${f('phone','Phone number',{type:'tel',req:true,ac:'tel',max:30})}${f('zip','ZIP code',{req:true,ac:'postal-code',max:10,extra:' inputmode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" data-pattern-msg="Enter a 5-digit ZIP code."'})}
</div></fieldset>
<fieldset><legend>The work you want</legend><div class="fields">
${radios('employment-preference','Employment preference',['Full-time','Part-time','Either'],true)}
${radios('load-preference','Load preference',['Local loads','Long-distance loads','Either'],true)}
${radios('cdl-status','CDL status',['Class A','Class B','Other / No CDL'],false)}
${f('driving-experience','Driving experience',{full:true,max:200,hint:'For example, 3 years Class A, regional dry van'})}
${f('additional-information','Additional information',{type:'textarea',full:true,max:2000,hint:SENSITIVE})}
<div class="field full"${F.resumeUploadEnabled?'':' hidden'}><label for="resume">Resume upload</label><input id="resume" name="resume" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"${F.resumeUploadEnabled?'':' disabled'} aria-describedby="resume-hint"><span class="hint" id="resume-hint">One file: PDF, DOC or DOCX, up to 5 MB.</span><span class="field-error" aria-live="polite"></span></div>
${F.resumeUploadEnabled?'':'<p class="hint full">No resume needed now. If we move forward, we will ask for one through a secure system.</p>'}
${smsBox()}
</div></fieldset>
<div class="field"><label class="consent" for="consent"><input type="checkbox" id="consent" name="consent" value="yes" required data-summary="Consent" data-required-msg="Please tick this box so we can review your application."> <span>I agree that SK Carriers may use the information I submit to evaluate my application and contact me about employment opportunities. <span class="req" aria-hidden="true">*</span></span></label>
<span class="hint">Read our <a href="/privacy">Privacy policy</a> and <a href="/privacy/applicants">Applicant privacy notice</a>.</span><span class="field-error" aria-live="polite"></span></div>
<p class="notice">This form tells us you are interested. It is not the formal driver application. If we move forward, we will send you a separate, complete driver application through a secure system.</p>
<button class="btn btn-gold" type="submit">Submit application</button></form></div>
<aside class="aside"><h2 class="h3-size">Equal opportunity</h2><p>${F.brandName} considers all qualified applicants without regard to race, color, religion, sex, national origin, age, disability or any other characteristic protected by law. ${LR()}</p>
${F.eeocPosterLink?'<p><a href="https://www.eeoc.gov/poster" rel="noopener">Know Your Rights: workplace discrimination is illegal (EEOC poster)</a></p>':'<!-- EEOC poster link: set eeocPosterLink once headcount is confirmed (15+ employees) -->'}
<h2 class="h3-size">Need an accommodation?</h2><p>If you need help applying because of a disability, contact ${ph('accommodationContact')}.</p>
<p class="muted">Shipping freight? <a href="/quotes">Request a quote</a> instead.</p></aside>
</div></section>`}); } };

const contact = { path:'/contact', title:'Contact SK Carriers: Phone, Email, Hours and Message Form',
 desc:'Contact SK Carriers by email or phone, or send a message. For freight rates use the quote page, and for driving jobs use the careers page so we can reply faster.',
 render(){ const list=[['/contact','Contact']]; return page({...this, crumbsList:list, body: hero({eyebrow:'Get in touch', h1:'Contact SK Carriers', lead:'Have a question about transportation, freight or our company? Send us a message.', list}) + `
<section class="section light"><div class="wrap form-layout">
<div class="form-card">${netlify('contact','/thank-you/contact')}
<div class="fields">
${f('full-name','Full name',{req:true,ac:'name'})}${f('company','Company',{ac:'organization'})}
${f('email','Email address',{type:'email',req:true,ac:'email',max:254})}${f('phone','Phone number',{type:'tel',ac:'tel',max:30})}
${f('subject','Subject',{req:true,full:true,max:150})}
${f('message','Message',{type:'textarea',req:true,full:true,max:3000,hint:SENSITIVE})}
</div>
<p class="hint">We use your details only to reply. See our <a href="/privacy">Privacy policy</a>.</p>
<button class="btn btn-gold" type="submit">Send message</button></form></div>
<aside class="aside"><h2 class="h3-size">Reach us directly</h2><dl class="specs">
<dt>General</dt><dd>${mail(F.contactEmail)}</dd><dt>Quotes</dt><dd>${mail(F.quotesEmail)}</dd><dt>Phone</dt><dd>${phoneLink()}</dd><dt>Hours</dt><dd>${ph('hours')}</dd><dt>Based in</dt><dd>${ph('address')}</dd></dl>
<p><strong>Need a rate?</strong> The <a href="/quotes">quote form</a> gets it to the right person faster.</p>
<p><strong>Looking to drive?</strong> <a href="/careers">Start your application</a>.</p></aside>
</div></section>`}); } };
module.exports = { quotes, careers, contact, f, netlify };
