// SINGLE SOURCE OF COMPANY FACTS.
// Only values confirmed in the December 21, 2026 site audit are filled in.
// Everything set to null renders as a visible "[CONFIRM: <label>]" placeholder.
// To publish a fact: put the confirmed value here, then run `node src/build.js`.
// Never fill a value from a third-party directory: several unrelated carriers share this name.

module.exports = {
  // ---- Confirmed in the audit (section 3) ----
  brandName: 'SK Carriers',
  descriptor: 'Transportation & Logistics',
  siteUrl: 'https://www.skcarriers.com',
  quotesEmail: 'quotes@skcarriers.com',
  contactEmail: 'contact@skcarriers.com',
  headline: 'Moving freight. Moving forward.',

  // ---- Not yet confirmed: label is used verbatim in every placeholder ----
  legalName:        { label: 'legal business name', value: null },
  usdot:            { label: 'USDOT number', value: null },
  mc:               { label: 'MC or docket number (if issued)', value: null },
  phone:            { label: 'phone number', value: null },          // display format, e.g. "(555) 555-0100"
  phoneE164:        { label: 'phone number', value: null },          // tel: format, e.g. "+15555550100"
  address:          { label: 'business address or base city', value: null },
  hours:            { label: 'office hours', value: null },
  operatingStatus:  { label: 'carrier, broker or both', value: 'a carrier' },
  serviceArea:      { label: 'service area (states or regions)', value: 'the United States' },
  coverage:         { label: 'local, regional or long-distance coverage', value: null },
  equipment:        { label: 'equipment and trailer types', value: null },
  freightAccepted:  { label: 'freight types accepted', value: null },
  freightRefused:   { label: 'freight not accepted (e.g. hazmat)', value: null },
  insurance:        { label: 'insurance coverage to publish', value: null },
  responseTime:     { label: 'typical quote response time', value: null },
  trackingProcess:  { label: 'how shipment updates are given', value: null },
  coordinationPricing: { label: 'how logistics coordination is priced', value: null },
  contactPerson:    { label: 'who customers talk to', value: null },
  recurringRates:   { label: 'whether contract or recurring rates are offered', value: null },
  companyStory:     { label: 'company story and leadership', value: null },
  // Drivers
  driverRoutes:     { label: 'driver route types', value: null },
  homeTime:         { label: 'driver home time', value: null },
  driverEquipment:  { label: 'driver equipment assigned', value: null },
  driverReqs:       { label: 'driver requirements (CDL class, experience)', value: null },
  driverPay:        { label: 'driver pay (typical, with written support)', value: null },
  driverBenefits:   { label: 'driver benefits', value: null },
  workerTypes:      { label: 'company drivers, owner-operators or both', value: null },
  jobLocation:      { label: 'where the driving jobs are based', value: null },
  accommodationContact: { label: 'accommodation request contact', value: null },
  // Operations / legal
  emailProvider:    { label: 'business email provider', value: null },
  hiringSystem:     { label: 'hiring or applicant tracking system', value: null },
  quoteRetention:   { label: 'quote and contact retention period', value: null },
  applicantRetention: { label: 'applicant retention period', value: null },
  privacyContact:   { label: 'privacy request contact', value: null },
  securityEmail:    { label: 'security contact email', value: null },
  effectiveDate:    { label: 'policy effective date', value: null },
  governingState:   { label: 'governing law state', value: null },
  officialEmailDomain: { label: 'official email domain (as on the FMCSA record)', value: null },
  verifyStatements: { label: 'owner-approved anti-fraud statements', value: null },
  heroPhoto:        { label: 'hero photo (src/static/assets/img/hero.jpg, with permission)', value: null },
  ga4Id:            { label: 'GA4 ID', value: null },

  // ---- Switches (keep false until the owner confirms) ----
  resumeUploadEnabled: false,  // launch blocker: true ONLY after secure upload storage is confirmed
  marketingTexts: false,       // true only if the company will send marketing texts
  verifyPagePublished: false,  // true once legal name, USDOT, phone and email domain match FMCSA
  credentialsConfirmed: false, // true once USDOT, MC, insurance and service area are confirmed
};
