# Design system (driver-first redesign)

Visual language inspired by large-carrier driver-recruiting pages (blue-collar, direct, conversion-first). Only the visual language is borrowed: no other company's name, branding, copy or images.

- **Colors:** primary **black #080808** (SK's brand color, in place of the reference blue) for nav text, the breadcrumb bar, hero base, testimonial panel, footer, links and icons. **Gold #E9BC59** is for CTA buttons only, always with black text. The page is white, body text rgba(0,0,0,.87) and form text #374151.
- **Type (self-hosted):** Montserrat for headings (H1 48/64, weight 400, 1.5px tracking, white; H2 30px, weight 700, centered). Roboto 700 for nav and CTAs (CTA 20px). Body text uses Neue Haas Unica if licensed, otherwise Helvetica/Arial, 16/24. Sentence case throughout.
- **Layout:** a sticky 115px white header (logo, 4 nav links, search, phone and menu), a 63px black breadcrumb bar, and a sticky 70px CTA strip with two gold buttons. The strip shows Apply/Call on driver pages and Quote/Call on shipper pages. Below that: the hero with its lead form, a full-width CTA, intro and FAQ, the testimonial, the social feed and a black footer.
- **Components:** the main CTA is 300×44 with a 13px radius. The lead form is a 350px translucent panel with a 2px white border and square corners, using white 6px-radius fields at least 44px tall. Large panels are square; only buttons and fields are rounded.
- **Mobile (≤960px):** a 64px header with phone and menu, the form stacked under the headline, and a fixed bottom bar (Apply / Call) in place of the strip.
- **Accessibility:** visible focus rings, a skip link, an FAQ built from real H3 buttons (`aria-expanded`), reduced-motion support and paragraphs up to 75 characters wide.
- **Not supplied yet:** the hero photo (`heroPhoto` in facts and `src/static/assets/img/hero.jpg`). The testimonial and social feed show as `[PLACEHOLDER]` in the preview only and are left off the live build. `--check-launch` also fails on any `[PLACEHOLDER: ...]`.
