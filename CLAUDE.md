# Hyzen Clean — website

Static marketing site for **Hyzen Clean** (renamed from "Vijesh Home Cleaning" on 2026-12-03), a residential/office cleaning business in Thoraipakkam, Chennai (India). Plain HTML + CSS + jQuery, no build system, no package.json. Built on a purchased cleaning-services HTML template (classes prefixed `th-`), then customised. Hosted on **GitHub Pages** (repo `vijeshhomecleaning/vijeshhomecleaning-site`, branch `main`, deploys on push).

## Business facts (keep consistent everywhere)
- Phone / WhatsApp: `+918838650663` (`tel:+918838650663`, `https://wa.me/918838650663`)
- Email: `hyzenclean@gmail.com` (changed from `info@hyzenclean.in` on 2026-12-03) — rendered via JS from `data-user="hyzenclean" data-domain="gmail.com"` on `.js-email-link` (anti-scrape); don't hardcode in new markup. Also appears written out in index.html JSON-LD, llms.txt and contact.html's contact card.
- Address: Sri Hari Apartment, A5, Vinayaga Nagar, Anand Nagar Main Road, MCN Nagar Extension, Thoraipakkam, Chennai-600097, Tamil Nadu (moved from Saligramam 2026-12-03). Service areas in the FAQ (Ambattur, Ramapuram, Greater Chennai) were confirmed by the owner after the move; keep them
- Hours: Mon–Sun 10:00–20:00, open all 7 days (changed from Mon–Fri 09:00–17:00 on 2026-12-03)
- Rating used in schema/llms.txt: 4.9 from 28 Google reviews
- Services: Full House (empty / occupied), Kitchen (incl. modular), Bathroom, Bedroom, Sofa, Carpet, Mattress, Office cleaning
- Prices were deliberately removed from the site (commit "Removed price tag"; template pricing page/sections deleted 2026-12-03). Don't re-add prices unless asked — the FAQ says quotes are given on call-back.
- Service details per service (what's included) appear in three places that must stay in sync: the index.html slider, the service.html cards, and the per-service pages (`*-cleaning.html` checklists).

## Domain
- Live domain: `https://hyzenclean.in/` (`CNAME`). Previously `vijeshhomecleaning.com` (switched 2026-11-17 in CNAME, rest of site switched 2026-12-03).
- Canonical URLs, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` all use `hyzenclean.in` (the email is a Gmail address, not on this domain) — keep them in step if the domain ever changes again.

## Files
- Pages: `index`, `about`, `service` (all 9 service cards, anchors `#full-house`, `#full-house-occupied`, `#kitchen`, `#bathroom`, `#bedroom`, `#sofa`, `#carpet`, `#mattress`, `#office`; card titles link to the service pages, "Book This Service" → `appointment.html?service=<name>`), `faq` (10 real Q&As + `FAQPage` JSON-LD), `appointment`, `contact`, `privacy` (privacy policy, added 2026-12-03, linked from footer Quick Links), `404`.
- Per-service pages (added 2026-12-03, for local SEO): `full-house-cleaning` (sections `#empty`, `#occupied`), `kitchen-cleaning`, `bathroom-cleaning`, `bedroom-cleaning`, `sofa-cleaning`, `carpet-cleaning`, `mattress-cleaning`, `office-cleaning`. Layout: image, intro, included checklist, "How Booking Works", "Why Hyzen Clean", book/WhatsApp buttons, sidebar with service list + quote box. Each has canonical/OG meta plus `Service` + `BreadcrumbList` JSON-LD (provider `@id` `https://hyzenclean.in/#business`). `office-cleaning.html` is the old `service-details.html` content; `service-details.html` is now only a meta-refresh redirect stub (noindex).
- `404.html` (was `error.html`): GitHub Pages serves it for any missing URL, so it has `<base href="/">` to keep assets working at nested paths, and `noindex`.
- `index.html` — home page: SEO meta, OG/Twitter tags, `HomeAndConstructionBusiness` + `FAQPage` JSON-LD, service slider, appointment form, FAQ accordion. Several template sections are still commented out in it (About "Over 35 Years", Video, Feature).
- Template-only pages were deleted on 2026-12-03 (shop, shop-details, cart, checkout, wishlist, blog, blog-details, pricing, team, team-details, project-details, gallery, home-cleaning-service, home-house-cleaner). Don't link to them.
- Header (dark `header-layout2`: nav Home / About Us / Services / FAQ / Contact + "Book Now" → appointment.html, plus mobile menu) and footer (contact boxes, about + WhatsApp/call icons, Quick Links, Our Services → `service.html#<id>`) are **identical copies in every HTML file**; change every page together (footer Our Services now links to the `*-cleaning.html` pages). Every page has the floating Call/WhatsApp pills and loads `assets/js/site.js` after `main.js`. WhatsApp links carry a prefilled `?text=` message.
- Every page has the Google Ads gtag `AW-17753721443` and the same `HomeAndConstructionBusiness` JSON-LD (`@id` `https://hyzenclean.in/#business`; index.html also has `FAQPage`). Other pages have canonical + meta description + OG tags.
- `assets/js/site.js`: builds `.js-email-link` mailto links; `HyzenClean.trackLead(service)` (gtag `generate_lead`, plus an Ads `conversion` once `LEAD_CONVERSION_LABEL` is filled in — currently empty, owner needs to paste the label from Google Ads); `HyzenClean.isSpam(form)`; sends gtag `contact` events on tel:/WhatsApp clicks; preselects the form's service from `?service=`.
- `sitemap.xml`, `robots.txt` (explicitly allows AI crawlers), `llms.txt` (LLM-facing business summary) — SEO/GEO files, keep in sync with business facts.
- No server-side code: the template's `mail.php` was removed (2026-12-03) because GitHub Pages can't run PHP. Never add forms that POST to a server script.

## Forms
- All lead/booking forms are `#appointmentForm` and `fetch` POST JSON to a **Make.com webhook** `https://hook.eu1.make.com/nnn2opwv8k44vs7fbkr4683xulli6rpw`. They validate name, Indian mobile `^[6-9][0-9]{9}$`, service and location. There's no date/time field; the team calls customers back to schedule.
  - Spam guard: each form has a hidden honeypot `<input class="js-hp" name="company_website">` inside `.hp-field` (moved off-screen in CSS). If it's filled, the script shows success but sends nothing. All three scripts call `HyzenClean.trackLead()` after a successful send.
  - `appointment.html` and `faq.html` use the shared `assets/js/appointment-form.js` (sends `{name, phone, service, location}`; field ids `name`, `phone`, `subject`, `location`, `formMessages`).
  - `index.html` has an inline copy of the same logic.
  - `contact.html` has its own inline variant (field ids `number`/`service`, optional `message`, sends `message` too, uses `alert()`). (Fixed 2026-12-03: an empty message used to throw on a missing `#error-message` element and silently block the submit.)
  - Changing the webhook URL means editing `appointment-form.js` plus the two inline scripts.
  - Service dropdowns offer the 8 services (Full House, Kitchen, Bedroom, Bathroom, Office, Sofa, Carpet, Mattress).
- No newsletter/search forms remain. The template's AJAX contact handler in `main.js` (section 08) is commented out.

## CSS / JS
- Pages load `assets/css/style.min.css` (not `style.css`). Vendor CSS: bootstrap, fontawesome (Pro 6, local fonts), magnific-popup, swiper, datetimepicker.
- **Edit `assets/css/style.css`, then regenerate the min file**: `npx --yes clean-css-cli -o assets/css/style.min.css assets/css/style.css`.
- `assets/sass/` is the template's SCSS source but is **out of date** — custom rules (e.g. `.floating-pill-wrapper`, `.service-points`, appended at the end of `style.css`) exist only in `style.css`. Don't recompile SCSS over `style.css` or those customisations are lost.
- Theme tokens (`:root` in style.css / `_variable.scss`): `--theme-color #068FFF`, `--theme-color2 #54B435`, `--title-color #001524`; fonts Inter (titles) + Poppins (body) from Google Fonts.
- `assets/js/main.js` — template behaviours (mobile menu, sticky header, sliders via `data-slider-options`, `data-bg-src` backgrounds, popups, isotope filter, counters, woocommerce toggles). jQuery 3.7.1 + vendor libs in `assets/js/`.
- Preloader was removed from pages on purpose.
- Mobile rules live in the "Mobile layout fixes" block at the end of `style.css`: below 768px the Call/WhatsApp pills become a full-width bar fixed to the bottom (body gets matching `padding-bottom`, scroll-top is lifted above it); below 992px the empty `.header-top` bar is hidden. Service cards use `.service-card .box-content { flex: 1 }` so buttons line up.
- To check mobile layout, use a real browser viewport (e.g. 375px). Headless Chrome `--window-size` below ~500px clamps the viewport and makes pages look cut off when they aren't.

## Workflow
- No tests or build. Preview by opening the HTML files or any static server. Optional validation: `npx --yes html-validate index.html`.
- Commits are typically small direct pushes to `main` (often made via GitHub web UI by the owner account).
- Remaining design ideas (not done): hero copy + trust badges, real testimonial cards instead of the Google-review screenshot, before/after photos, areas-served section. `service-details.html` only covers office cleaning.

## Rebrand status (Vijesh Home Cleaning → Hyzen Clean)
- Done: all visible/SEO text (titles, meta, OG, JSON-LD, alt text, llms.txt, CSS header comment) says "Hyzen Clean". Page titles follow `Hyzen Clean - Home Cleaning Services - <Page>`. All URLs and the email moved to `hyzenclean.in`.
- Logo v2 (2026-12-03, vector recreation of the owner's "HZ house" image): blue gradient roof with chimney over a rounded gradient badge (`#34B1FF`→`#0A47D6`) holding white "HZ"; wordmark "HYZEN" (Segoe UI Black, navy `#001524`, or white on dark) over letter-spaced "CLEAN" (blue `#068FFF`, `#1FA2FF` on dark). Text is outlined to paths, so no font dependency. Favicon is a gradient tile with a white roof above "HZ".

## Logo files
- `assets/img/logo.svg` (dark text, light backgrounds) and `assets/img/logo-white.svg` (white text, dark header/footer) are the masters, 228x80. All `<img>` tags use these SVGs. `logo-footer.svg` is a copy of the white version (unused).
- `assets/img/logo.png` / `logo-white.png` are 456x160 transparent renders, kept for `og:image`, Twitter card and JSON-LD `image` (social sites need PNG).
- `assets/img/favicons/favicon.svg` is the icon-only mark, used as `<link rel="icon">`. Every PNG in `favicons/` plus `favicon.ico` (16/32/48) is a render of it. `manifest.json` name is "Hyzen Clean".
- To change the logo, edit the SVGs and re-render the PNGs at the same sizes (headless Chrome `--screenshot` with `--default-background-color=00000000` works for transparent output).
