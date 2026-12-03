# Hyzen Clean — website

Static marketing site for **Hyzen Clean** (renamed from "Vijesh Home Cleaning" on 2026-12-03), a residential/office cleaning business in Saligramam, Chennai (India). Plain HTML + CSS + jQuery, no build system, no package.json. Built on a purchased cleaning-services HTML template (classes prefixed `th-`), then customised. Hosted on **GitHub Pages** (repo `vijeshhomecleaning/vijeshhomecleaning-site`, branch `main`, deploys on push).

## Business facts (keep consistent everywhere)
- Phone / WhatsApp: `+918838650663` (`tel:+918838650663`, `https://wa.me/918838650663`)
- Email: `info@hyzenclean.in` — rendered via JS from `data-user`/`data-domain` on `.js-email-link` (anti-scrape); don't hardcode in new markup
- Address: 22/52, Vijayaragapuram, 4th st, Saligramam, Chennai-600093, Tamil Nadu
- Hours: Mon–Fri 09:00–17:00, Sunday closed
- Rating used in schema/llms.txt: 4.9 from 28 Google reviews
- Services: Full House (empty / occupied), Kitchen (incl. modular), Bathroom, Bedroom, Sofa, Carpet, Mattress, Office cleaning
- Prices were deliberately removed from the site (commit "Removed price tag"); the pricing section on index.html is commented out. Don't re-add prices unless asked.

## Domain
- Live domain: `https://hyzenclean.in/` (`CNAME`). Previously `vijeshhomecleaning.com` (switched 2026-11-17 in CNAME, rest of site switched 2026-12-03).
- Canonical URLs, Open Graph, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` and the email all use `hyzenclean.in` — keep them in step if the domain ever changes again.

## Files
- `index.html` — the real, most-customised home page (~1900 lines): SEO meta, OG/Twitter tags, Google Ads gtag `AW-17753721443`, `HomeAndConstructionBusiness` + `FAQPage` JSON-LD, service slider, appointment form, FAQ accordion, floating Call/WhatsApp pills. Only page with gtag and JSON-LD.
- `home-house-cleaner.html` — near-duplicate older home variant (also has the Make.com form). `home-cleaning-service.html` — second template home layout.
- Content pages: `about`, `service`, `service-details`, `pricing`, `gallery`, `project-details`, `team`, `team-details`, `faq`, `appointment`, `contact`, `blog`, `blog-details`, `error`.
- Leftover template e-commerce pages still linked from the nav "Pages > Shop" menu: `shop`, `shop-details`, `cart`, `checkout`, `wishlist` (not relevant to the business). Blog content is template placeholder text.
- Header/nav/footer markup is **copy-pasted in every HTML file** — a nav/footer/contact change must be made across all ~22 pages.
- `sitemap.xml`, `robots.txt` (explicitly allows AI crawlers), `llms.txt` (LLM-facing business summary) — SEO/GEO files, keep in sync with business facts.
- No server-side code: the template's `mail.php` was removed (2026-12-03) because GitHub Pages can't run PHP. Never add forms that POST to a server script.

## Forms
- All lead/booking forms are `#appointmentForm` and `fetch` POST JSON to a **Make.com webhook** `https://hook.eu1.make.com/nnn2opwv8k44vs7fbkr4683xulli6rpw`. They validate name, Indian mobile `^[6-9][0-9]{9}$`, service and location. There's no date/time field; the team calls customers back to schedule.
  - `appointment.html`, `faq.html` and `team-details.html` use the shared `assets/js/appointment-form.js` (sends `{name, phone, service, location}`; field ids `name`, `phone`, `subject`, `location`, `formMessages`).
  - `index.html` and `home-house-cleaner.html` have inline copies of the same logic.
  - `contact.html` has its own inline variant (field ids `number`/`service`, optional `message`, sends `message` too, uses `alert()`). (Fixed 2026-12-03: an empty message used to throw on a missing `#error-message` element and silently block the submit.)
  - Changing the webhook URL means editing `appointment-form.js` plus the three inline scripts.
- Newsletter/search forms are `action="#"` stubs. The template's AJAX contact handler in `main.js` (section 08) is commented out.

## CSS / JS
- Pages load `assets/css/style.min.css` (not `style.css`). Vendor CSS: bootstrap, fontawesome (Pro 6, local fonts), magnific-popup, swiper, datetimepicker.
- **Edit `assets/css/style.css`, then regenerate the min file**: `npx --yes clean-css-cli -o assets/css/style.min.css assets/css/style.css`.
- `assets/sass/` is the template's SCSS source but is **out of date** — custom rules (e.g. `.floating-pill-wrapper`, `.service-points`, appended at the end of `style.css`) exist only in `style.css`. Don't recompile SCSS over `style.css` or those customisations are lost.
- Theme tokens (`:root` in style.css / `_variable.scss`): `--theme-color #068FFF`, `--theme-color2 #54B435`, `--title-color #001524`; fonts Inter (titles) + Poppins (body) from Google Fonts.
- `assets/js/main.js` — template behaviours (mobile menu, sticky header, sliders via `data-slider-options`, `data-bg-src` backgrounds, popups, isotope filter, counters, woocommerce toggles). jQuery 3.7.1 + vendor libs in `assets/js/`.
- Preloader was removed from pages on purpose.

## Workflow
- No tests or build. Preview by opening the HTML files or any static server. Optional validation: `npx --yes html-validate index.html`.
- Commits are typically small direct pushes to `main` (often made via GitHub web UI by the owner account).
- Known template leftovers worth cleaning if asked: `lewis@gmail.com` placeholder (2 occurrences), "Over 35 Years" about block (commented out), footer "Our Services" list includes Window/Wall cleaning which aren't offered, footer "Terms of Use" links to about.html, copyright text says "Page last updated: August 2026".

## Rebrand status (Vijesh Home Cleaning → Hyzen Clean)
- Done: all visible/SEO text (titles, meta, OG, JSON-LD, alt text, llms.txt, CSS header comment) says "Hyzen Clean". Page titles follow `Hyzen Clean - Home Cleaning Services - <Page>`. All URLs and the email moved to `hyzenclean.in`.
- New logo (2026-12-03): blue rounded-square mark with a white house whose walls + crossbar form an "H", plus a green sparkle; stacked wordmark "HYZEN" (navy `#001524`, or white on dark) over "CLEAN" (blue `#068FFF`). Text is outlined to paths, so no font dependency.

## Logo files
- `assets/img/logo.svg` (dark text, light backgrounds) and `assets/img/logo-white.svg` (white text, dark header/footer) are the masters, 228x80. All `<img>` tags use these SVGs. `logo-footer.svg` is a copy of the white version (unused).
- `assets/img/logo.png` / `logo-white.png` are 456x160 transparent renders, kept for `og:image`, Twitter card and JSON-LD `image` (social sites need PNG).
- `assets/img/favicons/favicon.svg` is the icon-only mark, used as `<link rel="icon">`. Every PNG in `favicons/` plus `favicon.ico` (16/32/48) is a render of it. `manifest.json` name is "Hyzen Clean".
- To change the logo, edit the SVGs and re-render the PNGs at the same sizes (headless Chrome `--screenshot` with `--default-background-color=00000000` works for transparent output).
