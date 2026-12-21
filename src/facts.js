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
  // Freight partners (shippers and brokers)
  lanes:            { label: 'main lanes or regions served', value: null },
  fleetSize:        { label: 'number of trucks and trailers', value: null },
  capacityNote:     { label: 'whether dedicated trucks or lanes are offered, and how to ask', value: null },
  paymentTerms:     { label: 'payment terms and factoring company (if any)', value: null },
  loadBoards:       { label: 'load boards or broker networks SK is on', value: null },
  carrierPacketContact: { label: 'who sends the carrier packet', value: null },
  // Safety and compliance (every item must match the FMCSA record or a document the owner holds)
  authorityDate:    { label: 'date operating authority was granted', value: null },
  safetyRating:     { label: 'FMCSA safety rating (Satisfactory, Conditional, Unsatisfactory or Not Rated)', value: null },
  cargoInsurance:   { label: 'cargo insurance amount', value: null },
  liabilityInsurance: { label: 'auto liability insurance amount', value: null },
  drugTesting:      { label: 'drug and alcohol testing program and consortium', value: null },
  eldProvider:      { label: 'ELD provider', value: null },
  driverQualification: { label: 'how drivers are screened and qualified before hauling', value: null },
  maintenanceProgram: { label: 'how trucks are inspected and maintained', value: null },
  safetyStatement:  { label: 'owner-approved safety statement', value: null },
  claimsContact:    { label: 'where cargo claims are sent (email or address)', value: null },
  tariffContact:    { label: 'who sends rates, rules and practices on request', value: null },
  // Hiring compliance
  driverQuals:      { label: 'driver minimums (age 21+, CDL class, medical card, experience)', value: null },
  employeeCount:    { label: 'number of employees (decides EEO poster and pay-range rules)', value: null },
  ownerOperatorTerms: { label: 'owner-operator pay basis and chargebacks, exactly as in the lease', value: null },
  ownerOperatorReqs:  { label: 'owner-operator equipment and authority requirements', value: null },
  // Dispatcher hiring (only shown if dispatcherHiring is true)
  dispatcherType:   { label: 'dispatcher role type (in-office, remote, full-time)', value: null },
  dispatcherLocation: { label: 'where the dispatcher job is based', value: null },
  dispatcherPay:    { label: 'dispatcher pay range', value: null },
  dispatcherBenefits: { label: 'dispatcher benefits', value: null },
  dispatcherReqs:   { label: 'dispatcher requirements (experience, software)', value: null },
  dispatcherDuties: { label: 'dispatcher main duties', value: null },
  // Business profiles and social links (exact URLs only)
  googleProfileUrl: { label: 'Google Business Profile link', value: null },
  socialLinks:      { label: 'social media profile links', value: null }, // array of URLs when confirmed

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

  // ---- Open jobs ----
  // One entry per REAL, currently open position. Each entry gets its own page at /careers/<slug> with
  // Google JobPosting markup. Leave the list empty when nothing is open: then no job pages and no job markup
  // are published (the preview shows one sample page with placeholders). Remove a job the day it is filled,
  // or set validThrough to that date. Example (do not uncomment until every value is confirmed):
  // { slug: 'cdl-a-regional-dry-van-driver', title: 'CDL-A Regional Dry Van Driver', employmentType: 'FULL_TIME',
  //   datePosted: '2027-01-05', validThrough: '2027-03-31',            // validThrough only if the posting has an end date
  //   city: 'Example City', region: 'TX', postalCode: '75001',          // where the job is based (addressCountry is US)
  //   remote: false,                                                    // true only for remote jobs such as dispatch
  //   routes: 'Regional, Texas and neighboring states', homeTime: 'Home every weekend', equipment: '53-foot dry van',
  //   payMin: 0.60, payMax: 0.70, payUnit: 'MILE',                      // HOUR, DAY, WEEK, MONTH, YEAR or MILE (MILE shows on the page only)
  //   payText: '60 to 70 cents per mile, paid weekly',  // REQUIRED pay range (some states require it), typical not best-case, backed in writing benefits: 'Health insurance, paid time off',
  //   requirements: ['Class A CDL', '1 year of tractor-trailer experience'],
  //   description: 'Full paragraph describing the job, written by the owner. It must describe the role, not repeat the title.' },
  jobs: [],
  openPositions:    { label: 'open driving positions', value: null }, // shown on /careers only while jobs is empty

  // ---- Switches (keep false until the owner confirms) ----
  resumeUploadEnabled: false,  // launch blocker: true ONLY after secure upload storage is confirmed
  marketingTexts: false,       // true only if the company will send marketing texts
  verifyPagePublished: false,  // true once legal name, USDOT, phone and email domain match FMCSA
  credentialsConfirmed: false, // true once USDOT, MC, insurance and service area are confirmed
  dispatcherHiring: false,
  brokerAuthority: false,      // true only if SK holds broker authority. While false, the site never says broker, capacity partners or dispatch service.
  ownerOperatorsHired: false,  // true only if SK leases owner-operators; publishes /careers/owner-operators
  eeocPosterLink: false,       // true once headcount is confirmed (15+ employees); links EEOC "Know Your Rights" poster on /careers
  claimsPagePublished: false,  // true once claimsContact is set; publishes /claims     // true only if the company is actually hiring dispatchers; the page is preview-only until then
};
