# SK Carriers website

Static HTML/CSS/vanilla JS. **Edit `src/`, never `site/` or `dist-preview/` by hand.**
- `src/facts.js`: every company fact. `null` renders as a visible `[CONFIRM: ...]` placeholder.
- `src/*.js`: page templates and the generator. `src/static/`: CSS, JS, fonts and icons, copied as-is.
- `src/preview-static/`: preview-only banner styles and the form blocker.

## Two outputs

| | Live site | Preview |
|---|---|---|
| URL | https://www.skcarriers.com/ | https://tfarmonov.github.io/skcarriers-website/ |
| Host | Netlify (forms live here) | GitHub Pages |
| Folder | `site/` (committed) | `dist-preview/` (git-ignored, built in CI) |
| Build | `node src/build.js` | `node src/build.js --preview` |
| Deploys | Netlify, from `site/` (`netlify.toml`), no build step | `.github/workflows/pages-preview.yml` on push to `main` or a manual run |
| Forms | Netlify Forms with honeypot and a thank-you page per form | Turned off: no action, disabled buttons, submissions blocked in JS |
| Search engines | Indexed | `noindex` on every page, plus a "Preview, not the live site" banner |

The preview prefixes every root-relative URL with `/skcarriers-website` and writes each page as `folder/index.html`, so `/services` and `/services/freight-transportation` both work on GitHub Pages. No custom domain or CNAME is set for Pages. The domain stays on Netlify.

**One-time setup:** GitHub > Settings > Pages > Build and deployment > Source = **GitHub Actions**. Then run the "Pages preview" workflow from the Actions tab, or push to `main`.

Design system: see `DESIGN.md`. Shippers and brokers land on `/freight-partners` (Netlify form `partners`), and `/safety` lists registration, insurance and safety facts. `/careers/dispatchers` is built in the preview only until `dispatcherHiring` is set to true in `src/facts.js`. The same goes for `/careers/owner-operators` (`ownerOperatorsHired`) and `/claims` (`claimsPagePublished`). Real driving jobs go in the `jobs` list in `src/facts.js`. Each one gets its own page with Google job posting markup. The build fails if a job is expired, has no pay range, or uses age or citizenship wording. Keep `brokerAuthority` false unless SK holds broker authority: while it is false, no page may offer brokering, "capacity partners" or a dispatch service. The homepage is a driver-recruiting landing page with a lead form (Netlify form `driver-lead`, which goes to `/thank-you/careers`).

## Launch steps (live site)
1. **Fill in facts:** put confirmed values in `src/facts.js`. Leave unknowns `null`, and never copy details from carriers with similar names. Flip switches only when the owner confirms them.
2. **Legal review:** the company's lawyer reviews every `[LEGAL REVIEW]` draft (privacy, applicant notice, terms, accessibility, quote notice, EEO). Replace the drafts with approved text in `src/`.
3. **Pass the launch check:** `node src/build.js --check-launch` rebuilds `site/` and exits non-zero while any `[CONFIRM: ...]`, `[PLACEHOLDER: ...]` or `[LEGAL REVIEW]` marker is left, listing each one. It is not run in the preview workflow.
4. **Commit `site/`** and connect the repo to the existing Netlify site (publish directory `site`, no build command).
5. **Test all three forms** on the live domain (below).

## Test forms (after each deploy)
- Netlify UI > Forms: `driver-lead`, `quotes`, `contact`, `careers` and `partners` must all be listed. Enable spam filtering.
- Submit each form once with test data. Each should land on its own thank-you page (`/thank-you/quote`, `/thank-you/contact`, `/thank-you/careers`, `/thank-you/partner`).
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
