# SK Carriers website

Static HTML/CSS/vanilla JS for Netlify. **Netlify runs no build step** and publishes `site/` as-is.
`src/` holds a small Node generator so every company fact lives in one file (`src/facts.js`).

## Deploy
1. Connect this folder or repo to the existing Netlify site (`netlify.toml` sets `publish = "site"`).
2. Deploy, then check `https://www.skcarriers.com/`, `/quotes`, `/careers` and `/contact`.

## Replace placeholders
1. Open `src/facts.js`, put each **confirmed** value in place of `null`, and flip switches only when the owner confirms them (`credentialsConfirmed`, `verifyPagePublished`, `marketingTexts`, `resumeUploadEnabled`).
2. Run `node src/build.js` (Node 18+). It rewrites `site/` and `PLACEHOLDERS.md`, then checks titles, descriptions, H1s, inline styles and base64.
3. Never copy details from third-party carrier directories: several unrelated carriers share this name.

## Test forms (after each deploy)
- Netlify UI > Forms: `quotes`, `contact` and `careers` must all be listed. Enable spam filtering.
- Submit each form once with test data. Each should land on its own thank-you page (`/thank-you/quote`, `/thank-you/contact`, `/thank-you/careers`).
- Set form notifications to say "new submission" only. Do not attach full applications or resumes.
- Field names changed from the old site (for example `full-name`, `pickup-location`), so old and new submissions show different columns.
- Delete old submissions on a schedule. Netlify does not remove them.

## "Powered by Netlify" badge
It is not in this code. If it still shows after deploy, check Site settings > Build & deploy > Post processing > **Snippet injection**, and remove any badge snippet there. Also check that no old file outside `site/` is being deployed. *(Where it comes from could not be verified from outside the account.)*

## Analytics (off)
Set `ga4Id` in `src/facts.js` and rebuild. A consent banner then appears with equal Accept and Decline buttons, and Global Privacy Control is honored. Events: `quote_submitted`, `contact_submitted`, `application_submitted` (fired on thank-you pages), `phone_click` and `email_click`. Form contents are never sent. **Also** add the Google domains listed in `site/_headers` to the CSP, and update `/privacy` before switching it on.

## Security notes
- `_headers` sets a strict CSP (no inline scripts or styles, no third parties), plus X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy. HSTS is left to Netlify; do not add `preload` without the owner's approval.
- `_redirects`: `/thank-you` → `/`. The `netlify.app` → main-domain rule is written but commented out until the subdomain is confirmed.
- **Resume upload is OFF (launch blocker).** Turn it on only after a secured Netlify upload setup or an access-controlled applicant tracking system is confirmed. When on: PDF, DOC or DOCX only, one file, 5 MB max, validated and malware-scanned at the receiving end, and kept off public URLs.

## Owner checklist: accounts and operations
- [ ] Multi-factor sign-in on Netlify, the registrar, email, Google Analytics, load boards and the FMCSA account. One named owner each, no shared passwords, least access needed.
- [ ] Registrar lock and auto-renew on the domain.
- [ ] Publish DMARC: start with `p=none` and a reporting address, then move to quarantine and reject.
- [ ] Redirect the `netlify.app` duplicate (see `_redirects`).
- [ ] Rollback plan (Netlify deploy history), an uptime alert, and a dated list of who has access.
- [ ] A form-submission deletion schedule.
- [ ] Written data-incident steps: who decides, who to call, how to preserve evidence, and when to involve counsel. State breach-notice laws vary.

## Questions for the compliance adviser (outside this website)
Operating authority and insurance filings; BOC-3 process agent; Unified Carrier Registration; IFTA and IRP; drug and alcohol testing and Clearinghouse; hours of service and ELDs; driver qualification files; vehicle maintenance; state permits; CCPA and other state privacy laws; state pay-range laws for job ads; FCRA background-check process.

## Launch gate
| Item | Status |
|---|---|
| Strict security headers in `_headers` | Done |
| No inline scripts or styles; fonts and scripts self-hosted | Done |
| Spam trap `bot-field` on all forms | Done (enable spam filtering in Netlify: Needs owner) |
| Max lengths and types on all fields; no sensitive identifiers requested | Done |
| Resume upload switched off | Done; enabling it: **Needs owner** |
| Analytics inactive until configured and consented | Done; GA4 ID: Needs owner |
| Marketing-text consent separate, optional and unticked | Built and off; Needs owner (will they text?) |
| `/.well-known/security.txt` | Done; contact email: Needs owner |
| `netlify.app` redirect | Needs owner (subdomain) |
| DMARC, MFA, registrar lock | Needs owner |
| Legal name, USDOT, MC on footer, About, Contact, Verify | Needs owner |
| Carrier vs broker wording | Needs owner, then legal review |
| `/verify` page published | Built; Needs owner |
| Privacy policy, applicant notice, terms | Needs legal review |
| Quote estimate notice, EEO statement | Needs legal review |
| Accessibility statement | Needs legal review; independent audit recommended |
| Insurance shown with "Certificate available on request" | Needs owner |

Full placeholder list: `PLACEHOLDERS.md`.
