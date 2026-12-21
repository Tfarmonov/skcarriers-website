const { F, ph, LR, mail, phoneLink, page, hero, has } = require('./lib');
const legal = (path, title, desc, h1, list, html) => ({ path, title, desc, render(){ return page({...this, crumbsList:list, body: hero({eyebrow:'Legal', h1, list, extra:`<p>${LR()} Draft for review by ${F.brandName}'s lawyer. Effective date: ${ph('effectiveDate')}.</p>`}) + `<section class="section light"><div class="wrap prose">${html()}</div></section>`}); } });

const privacy = legal('/privacy','Privacy Policy | SK Carriers Website and Forms',
'How the SK Carriers website collects and uses your information: quote, contact and careers forms, server logs, cookies, who receives the data, and your choices.',
'Privacy policy', [['/privacy','Privacy']], () => `
<p>This policy explains what information this website collects, why, and what you can do about it. It covers www.skcarriers.com only.</p>
<h2>Who we are</h2><p>${ph('legalName')}, doing business as ${F.brandName}, ${ph('address')}. Contact: ${mail(F.contactEmail)}.</p>
<h2>What we collect</h2><ul>
<li><strong>Quote form:</strong> name, company, email, phone, pickup and delivery locations and dates, service, equipment type, weight, pallets or pieces, and shipment details.</li>
<li><strong>Contact form:</strong> name, company, email, phone, subject and message.</li>
<li><strong>Careers form:</strong> name, email, phone, ZIP code, employment and load preferences, CDL status, driving experience, additional information${F.resumeUploadEnabled?', and a resume if you upload one':''}, and your consent.</li>
<li><strong>Technical data:</strong> our host records IP addresses and basic request information to deliver the site, filter spam and keep it secure.</li>
<li><strong>Analytics:</strong> ${has('ga4Id')?'if you accept analytics, Google Analytics records pages visited and whether a form was submitted. It does not receive what you type into forms.':'this site does not currently use analytics or advertising cookies.'}</li></ul>
<p>Our forms ask you not to send Social Security numbers, dates of birth, license numbers, medical information, bank details or card numbers.</p>
<h2>Why we use it</h2><ul><li>To reply to quote requests and messages.</li><li>To review applications and contact applicants about work.</li><li>To run, secure and improve the site.</li></ul>
<h2>Who receives it</h2><ul><li>Netlify, which hosts the site and processes form submissions.</li><li>${ph('emailProvider')}, which delivers our email.</li>
<li>${ph('hiringSystem')}, for applications we take forward.</li>${has('ga4Id')?'<li>Google, for analytics if you accept it.</li>':''}
<li>Authorities, where the law requires it.</li></ul><p>We do not sell personal information.</p>
<h2>How long we keep it</h2><p>Quote and contact submissions: ${ph('quoteRetention')}. Applications: ${ph('applicantRetention')}.</p>
<h2>Your choices</h2><p>You can ask to see, correct or delete your information by contacting ${ph('privacyContact')}. Depending on where you live, you may have more rights under state law.</p>
<h2>Do Not Track and Global Privacy Control</h2><p>Browsers' Do Not Track signals have no agreed meaning, so the site does not respond to them differently. If analytics is turned on, a Global Privacy Control signal is treated as a decline.</p>
<h2>Security</h2><p>We take reasonable steps to protect information, but no website or email system can be guaranteed secure.</p>
<h2>Children</h2><p>This site is not directed at children under 13.</p>
<h2>Changes</h2><p>We will post changes here and update the effective date.</p>`);

const applicants = legal('/privacy/applicants','Applicant Privacy Notice for Drivers | SK Carriers',
'How SK Carriers handles information from driver applicants: what the careers form collects, why, who sees it, how long it is kept, and how to ask about your data.',
'Applicant privacy notice', [['/privacy','Privacy'],['/privacy/applicants','Applicant privacy notice']], () => `
<p>This notice is for people who start an application through our careers page. Read it with our <a href="/privacy">Privacy policy</a>.</p>
<h2>What we collect</h2><p>The careers form collects your name, email, phone, ZIP code, work preferences, CDL status, driving experience and any additional information you choose to give${F.resumeUploadEnabled?', plus a resume if you upload one':''}.</p>
<h2>What we do not collect here</h2><p>The website form is not the formal driver application. We do not ask for your Social Security number, date of birth, license details or employment history here. If we move forward, we will send a separate, complete driver application through a secure system, and any background check will come with its own disclosure and consent.</p>
<h2>How we use it</h2><p>To review your interest, contact you about openings and keep a record of applications.</p>
<h2>Who sees it</h2><p>Staff involved in hiring, Netlify (form processing), ${ph('emailProvider')} and ${ph('hiringSystem')}.</p>
<h2>How long we keep it</h2><p>${ph('applicantRetention')}. Some hiring records must be kept for minimum periods set by law.</p>
<h2>Your requests</h2><p>Contact ${ph('privacyContact')} to ask about, correct or delete your information, or to withdraw your application.</p>`);

const terms = legal('/terms','Website Terms of Use and Quote Requests | SK Carriers',
'The terms that apply when you use the SK Carriers website, including how quote requests work, which documents govern shipments, and the limits of website content.',
'Terms of use', [['/terms','Terms']], () => `
<h2>Using this site</h2><p>By using www.skcarriers.com you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>Quote requests</h2><p>Submitting a quote request does not book a shipment or create a contract. Rates and acceptance are confirmed in writing.</p>
<h2>Shipments</h2><p>Each shipment is governed by its own documents, such as the rate confirmation and bill of lading. Cargo claims and liability limits are set by those documents and applicable law, not by this website.</p>
<h2>Rates and rules</h2><p>Our rates, rules and practices that apply to a shipment are available in writing on request from ${ph('tariffContact')}.</p>
<h2>Website content</h2><p>We try to keep information on this site accurate, but it may change without notice and is provided for general information only.</p>
<h2>Impersonation</h2><p>Only trust requests that you can confirm through our published contact details. Report suspected impersonation to ${mail(F.contactEmail)}.</p>
<h2>Governing law</h2><p>${ph('governingState')}.</p>
<h2>Contact</h2><p>${mail(F.contactEmail)}</p>`);

const a11y = { path:'/accessibility', title:'Accessibility Statement and Feedback | SK Carriers',
 desc:'SK Carriers aims for this website to meet WCAG 2.2 AA. Read what we have done so far and how to tell us about any barrier, so we can fix it or help another way.',
 render(){ const list=[['/accessibility','Accessibility']]; return page({...this, crumbsList:list, body: hero({eyebrow:'Accessibility', h1:'Accessibility', list, extra:`<p>${LR()}</p>`}) + `<section class="section light"><div class="wrap prose">
<p>We want everyone to be able to use this site. Our target is the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>
<h2>What we have done</h2><ul><li>Keyboard access to every link, menu and form, with a visible focus outline and a skip link.</li><li>Labels on every form field, and error messages that say what to fix.</li><li>Text and background colors chosen for readable contrast.</li><li>Layouts that work on small screens and at 200% zoom.</li></ul>
<p>The site has not yet had an independent accessibility audit, so we do not claim full conformance. We do not use accessibility overlay widgets.</p>
<h2>Report a barrier</h2><p>If something on this site is hard to use, email ${mail(F.contactEmail)} with the page and what happened${has('phone')?`, or call ${phoneLink()}`:''}. We will reply and, where we can, offer another way to get what you need, such as sending a quote request or application by email.</p>
</div></section>`}); } };

const verify = { path:'/verify', title:'Verify SK Carriers: Official Details and Fraud Reports', noindex:true,
 desc:'Check that you are dealing with the real SK Carriers. Official registration numbers, phone and email domain, an FMCSA lookup link, and how to report an impersonator.',
 render(){ const list=[['/verify','Verify us']]; return page({...this, crumbsList:list, body: hero({eyebrow:'Fraud protection', h1:'Verify us', lead:'Freight fraud often starts with someone pretending to be a real carrier. Use these details to check you are dealing with us.', list}) + `<section class="section light"><div class="wrap split">
<div><h2>Official details</h2><dl class="specs"><dt>Legal name</dt><dd>${ph('legalName')}</dd><dt>USDOT</dt><dd>${ph('usdot')}</dd><dt>MC</dt><dd>${ph('mc')}</dd><dt>Main phone</dt><dd>${phoneLink()}</dd><dt>Email domain</dt><dd>${ph('officialEmailDomain')}</dd></dl>
<p>Check these against FMCSA's own record: <a href="https://safer.fmcsa.dot.gov/CompanySnapshot.aspx" rel="noopener">FMCSA company lookup</a>.</p></div>
<div><h2>How we operate</h2><ul class="checks"><li>${ph('verifyStatements')}</li></ul>
<h2>Carrier packet</h2><p>We do not post insurance certificates, W-9s or authority letters online. Email ${mail(F.contactEmail)} to request our carrier packet. We confirm who you are before we send it.</p>
<h2>Report an impersonator</h2><p>If someone contacts you claiming to be ${F.brandName} and something seems wrong, do not act on it. Email ${mail(F.contactEmail)} with the subject "Impersonation report"${has('phone')?` or call ${phoneLink()}`:''}. You can also report fraud to the <a href="https://www.oig.dot.gov/hotline" rel="noopener">U.S. DOT Inspector General hotline</a>.</p></div>
</div></section>`}); } };

const thanks = (slug, conv, title, desc, h1, steps) => ({ path:'/thank-you/'+slug, title, desc, noindex:true, conversion:conv,
 render(){ return page({...this, body: `<section class="page-hero"><div class="wrap thanks"><h1>${h1}</h1><ol class="checks">${steps()}</ol><div class="btn-row"><a class="btn btn-gold" href="/">Back to the homepage</a></div></div></section>`}); } });
const tyQuote = thanks('quote','quote_submitted','Quote Request Received: What Happens Next | SK Carriers','Your quote request reached SK Carriers. Here is what happens next, how long a reply usually takes, and how to add anything you forgot to include in the form.','Thanks. We have your quote request.',
 () => `<li>We review your shipment details.</li><li>Expect a reply within ${ph('responseTime')}.</li><li>Forgot something? Email ${mail(F.quotesEmail)}.</li><li>Nothing is booked until you confirm the rate in writing.</li>`);
const tyContact = thanks('contact','contact_submitted','Your Message Was Received: Next Steps | SK Carriers','Your message reached SK Carriers. Here is what happens next and how to reach us by email if you need to add anything or follow up on your question.','Thanks. Your message is in.',
 () => `<li>We read every message and reply by email or phone.</li><li>Need to add something? Email ${mail(F.contactEmail)}.</li><li>Need a rate? Use the <a href="/quotes">quote form</a>.</li>`);
const tyCareers = thanks('careers','application_submitted','Application Started | SK Carriers Driver Jobs','Thanks for starting your application with SK Carriers. Here is what happens next, including the separate full driver application we send if we move forward.','Thanks. We have your details.',
 () => `<li>We review your information and contact you about openings that fit.</li><li>If we move forward, we will send you a separate, complete driver application through a secure system.</li><li>Questions? Email ${mail(F.contactEmail)}.</li>`);

const notFound = { path:'/404', file:'404.html', title:'Page Not Found | SK Carriers Transportation & Logistics', noindex:true,
 desc:'That page is not on the SK Carriers website. Request a freight quote, start a driver application, or head back to the homepage to find what you were looking for.',
 render(){ return page({...this, body:`<section class="page-hero"><div class="wrap thanks"><h1>Page not found.</h1><p class="lead">That page is not here. Try one of these instead.</p><div class="btn-row"><a class="btn btn-gold" href="/quotes">Request a quote</a><a class="btn btn-line" href="/careers">Apply to drive</a><a class="btn btn-line" href="/">Homepage</a></div></div></section>`}); } };

module.exports = { privacy, applicants, terms, a11y, verify, tyQuote, tyContact, tyCareers, notFound };
