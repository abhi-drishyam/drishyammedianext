# Fix Log: Drishyam Media website

Branch: `website-fixes`. Rules: [SITE_FACTS.md](SITE_FACTS.md).
Each phase records its changes, the files it touched, and its open questions.

---

## Phase 0: Plan files

**Date:** 2026-12-13
**Status:** Done. No site code changed.

### Changes
- Created branch `website-fixes` from `main` (clean tree at `3f6ade3`).
- Read the whole project: `app/`, `components/`, `data/`, `next.config.ts`, and the `public/` listing.
- Created `docs/SITE_FACTS.md` and `docs/FIX_LOG.md`.

### Files touched
- `docs/SITE_FACTS.md` (new)
- `docs/FIX_LOG.md` (new)

### Baseline
- `npm run build`: **passes.** Next.js 16.1.6 (Turbopack), 33 static pages plus `/api/contact`.
- `npm run lint`: **fails with 55 problems (8 errors, 47 warnings).**

| File | Errors | Warnings |
|---|---|---|
| app/layout.tsx | 1 × no-sync-scripts (CookieYes `<script>`; intentional, see its comment) | – |
| app/page.tsx | 4 × no-explicit-any (`--c1`/`--c2` style casts) | 36 × no-img-element |
| components/HeroVideoStrip.tsx | 1 × set-state-in-effect | – |
| components/WwfTrack.tsx | 1 × set-state-in-effect, 1 × no-explicit-any | 1 × no-img-element |
| app/pricing/photography-videography/page.tsx | – | 2 × unused vars (`Check`, `Cross`) |
| app/WebsiteShowcase.tsx, app/about/page.tsx, components/GallerySection.tsx | – | 2 × no-img-element each |
| app/portfolio/web/page.tsx, app/reviews/page.tsx | – | 1 × no-img-element each |

### Project map
- **Pages:** `/`, `/about`, `/contact`, `/reviews`, `/blog` with 7 posts, `/portfolio/{shoot,video,graphic,web}`, `/pricing/{photography-videography,creative,website-seo}` (`/pricing` redirects to creative), `/locations/tampa`, `/privacy-policy`, `/terms-of-service`, `/refund-policy`, 404.
- **Shared:** `app/layout.tsx` (org JSON-LD, CookieYes, GTM, Crisp), `components/Navbar.tsx`, `components/Footer.tsx`, `components/CtaStrip.tsx`, `components/CalButton.tsx` and `components/CalLink.tsx` (Cal.com), `components/WhatsAppButton.tsx`, `components/AnnouncementBanner.tsx` (currently returns `null`).
- **Data:** `data/testimonials.ts` (11 entries). Contact form: `app/contact/ContactForm.tsx` → `app/api/contact/route.ts` (Resend).
- **JSON-LD is in:** layout, home, about, contact, reviews, Tampa, and blog posts (via `components/BlogPostLayout.tsx`).

### Conflicts with SITE_FACTS found while reading (for later phases, not acted on)
- **Brand:** "Drishyam®" in Navbar and Footer logo. "Drishyam Media Marketing Agency" in Footer copyright.
- **Street address "9946 Brompton Dr."** in JSON-LD (layout, about ×2, Tampa) and in the contact blocks of the privacy, terms and refund pages, including the DMCA agent block.
- **"Offices" and "dedicated team" wording:** contact meta description, contact "Our Global Presence" section with 4 maps, home "Each city gets a dedicated team…", home and Tampa "4 cities in 3 countries", Niagara presented as an active location.
- **Founding date:** JSON-LD says `foundingDate: '2022'` (home, about). Facts say October 2023. About says "In End 2025" for the move; facts say September 2025.
- **Founder title:** "Founder & Creative Director" (about JSON-LD) and "Founder · Cinematographer · Brand Strategist" (team card). Facts say Founder & CEO.
- **Team:** Aishwarya Bhardwaj is missing from the About team grid.
- **Stats:** "50+ brands" and "brand partnerships" (about, Tampa). "500+ happy clients" and "98% retention" (reviews meta). Unsourced: home "3× follower growth", "5× engagement", "20+ hours saved"; Tampa "Local brands using video grow up to 3× faster"; About "2 continents" and "2+ years".
- **Fake or unsourced reviews:** reviews JSON-LD has `aggregateRating` and three reviews (Scott Henry, Rahul Sharma, Anika Kumar). Contact and Tampa JSON-LD have `aggregateRating`; contact claims `reviewCount: '500'`. Home has hidden (`display:none`) video testimonials (Scott Henry, William K.) that are still in the HTML. Testimonials 9, 10 and 11 share one identical quote.
- **Banned words:** "cinematic" (layout description, Tampa page and meta, video portfolio, pricing items), "scroll-stopping" (home, Tampa, `components/AtaTimeline.tsx` defaults), "affordable" (Tampa FAQ, website-seo meta), "Tampa's Most Trusted" and "Top-rated" (Tampa hero and meta), "premium" wording (about, graphic portfolio, Tampa).
- **Tools not used but named:** Stripe, Calendly, LinkedIn Insight Tag, SMS and newsletters in the privacy policy. Stripe in terms §7.8.
- **Payment and refund terms:** terms and refund policy say the deposit is non-refundable in all cases. Facts say it is refundable if cancelled at least one month before. The wedding payment schedule is absent. Terms list "credit card, ACH, wire"; facts say Zelle preferred, cash and cards. Tampa JSON-LD says "Bank Transfer".
- **Delivery and turnaround:** terms say links last 30 days and files are kept 90 days; privacy says raw files 90 days and backups 12 months. Facts say backups 30 days. Terms say video 2–4 weeks and photo 1–2 weeks; Tampa says "same-week" and "2–3 business days for most shoots". Facts give specific turnarounds, with anything else agreed in writing.
- **Hours:** Tampa JSON-LD says Mon–Sat 09:00–19:00. Facts say Mon–Sun 10:00–20:00 ET.
- **Booking call:** Tampa process step 1 says "30-minute call". Facts say 20 minutes.
- **Drone:** Tampa services and FAQ offer "drone aerials" directly. Real estate Premium ($699) includes "Drone footage". Facts say drone only via a licensed FAA Part 107 partner, quoted separately.
- **Social links:** LinkedIn in JSON-LD is `/company/drishyammedia/`; facts say `/company/112590176/`. Threads and Facebook are missing everywhere. Footer socials are only WhatsApp, Instagram and Mail.
- **Missing assets:** `/og/logo-1200.png` (used by layout and Tampa JSON-LD), `/image/og/tampa-cover.jpg`, `/image/tampa/hero-1..3.jpg`, `/image/about/og-about.jpg`.
- **Broken breadcrumb:** Tampa breadcrumb points to `/locations`, which has no page.
- **Copy typo:** About says "Badshah,Prince Narula and," (punctuation is broken).

### Open questions for the owner
1. **Google Business Profile:** what is the link?
2. **Prices below $100/hour (not changed):** creative pricing "Video Shoots" Half-Day is $349 for 4 h (~$87/h) and Full-Day is $549 for 8 h (~$69/h). The Tampa FAQ says "Shoots start at $75 for a 30-minute session", while the pricing page says $100 for 30 min. What should these be?
3. **Discounts:** facts say 25% off the first booking. The site has a disabled 40% banner and an Event Coverage line "Introductory Pricing — Limited Time (30% Off)", but its crossed-out prices are 10–27% off. How should each be worded?
4. **Drone in the real estate Premium package ($699):** keep it listed, as "via licensed FAA Part 107 partner, quoted separately"? Does that change the package contents or price?
5. **"Animation" exclusion:** the creative pricing "Unlimited" note says "No animation, 3D, heavy VFX…", but facts list motion graphics and animation as a service. Do subscriptions exclude animation?
6. **Revisions:** facts give 2 rounds for one-time video. Terms also say 1 round for photography selections, and subscriptions say "unlimited within scope". Keep those?
7. **Locations:** facts say show "Tampa, Florida" only. Should the home "We Shoot Where You Do Business" city cards, the contact page's 4 maps and the About "Where we work" cards be removed, or rewritten as "team works remotely from India and Canada"? Niagara and Toronto are named on the site, but facts say only "Canada". May we name a Canadian city?
8. **"We've Worked With" strip:** it lists Duryodhan, Manan Vohra, Rudranshi, Yuvraj, Amit Uchana, Priyanvrindha, Pooja Brampton, Mehnoor, SD Rotract, Arnmaan Bedil, Falcon and RJ Shanky. These are not in the CREDITS list. Are they all real clients we may show? Prince Narula and Maahi are in the credits but not in the strip.
9. **Testimonials:** are all 11 real? Entries 9 (Navkiran), 10 (Aditya) and 11 (Yuvraj) share one identical quote. What are their real quotes, or should they be removed? Is "visible" a requirement that each review also appears publicly somewhere, such as Google?
10. **Nandani Farm case study numbers** (0 → 12k followers, 340% engagement, 250% revenue, 1.5 months): are these real and documented, or should they be removed?
11. **Aishwarya Bhardwaj:** please supply a photo and a short bio for the team grid.
12. **Founder's personal links in About JSON-LD** (linkedin.com/in/abhisheknagar815, instagram.com/em_abhi_nagar): keep or remove?
13. **privacy@drishyammedia.com** is used in the privacy policy. Does this mailbox exist, or should it be contact@?
14. **Legal pages:** facts don't cover the $150 chargeback fee, 1.5%/month interest, 5% late fee, arbitration, the 72-hour/24-hour cancellation tiers, the 25% reschedule fee or the 30-day retainer notice. Keep these as they are, apart from the parts that conflict with facts?
15. **Tampa claims not covered by facts:** "No travel fee within the greater Tampa Bay region", the 15-item "Tampa Industries We Serve" list, and "we've probably worked with someone like you". Keep, soften or remove?
16. **Blog posts:** they hold first-person claims (₹35 lakh TV ad, scaling to ₹4 lakh/day, "1,000+ tested video ads", "3 years"). Are these true and to be kept? Do the banned-phrase rules apply inside blog articles, where "cheap" and "cinematic" appear in teaching context? Blog dates also disagree: the index and sitemap give 2024–2025 dates, while most post pages say "Mar 15, 2026" and one says "Apr 8, 2022". Which dates are correct?
17. **Missing OG and schema images:** create them, or point the references at existing images?
18. **Lint errors:** fix them as part of a phase, or leave them? The CookieYes sync-script error is intentional.

---

## Phase 1: Remove fake reviews

**Date:** 2026-12-13
**Status:** Partly done. Owner limited the scope to the three written reviews.

### Changes
- Removed the JSON-LD `review` array (Scott Henry, Rahul Sharma, Anika Kumar) from the reviews page. Nothing visible changes.

### Files touched
- `app/reviews/page.tsx`
- `docs/FIX_LOG.md`

### Checks
- `npm run build`: passes.
- `npm run lint`: 55 problems (8 errors, 47 warnings), same count as the baseline.

### Not done (in the original Phase 1 request)
- `aggregateRating` is still in the JSON-LD of the reviews, contact and Tampa pages. SITE_FACTS says no ratings in structured data.
- Commented-out `videoTestimonials` block on the reviews page.
- Hidden video testimonials (Scott Henry, William K.) on the home page.
- Reviews meta description still says "500+ happy clients" and "98% retention rate".

## Phase 2: SEO indexing

**Date:** 2026-12-13
**Status:** Done.

### Changes
- **Canonicals:** removed the root `alternates.canonical` (it pointed every page at the homepage). Every page now sets its own canonical through the new helper `lib/seo.ts` (`pageMetadata()`): home, about, contact, reviews, blog index and 7 posts, the 4 portfolio pages, the 3 pricing pages, Tampa, and the 3 legal pages. not-found has none.
- **Titles:** removed the duplicate brand from About, Tampa, Privacy, Terms, Refund and 404. The homepage uses an absolute title.
- **Social previews:** every page has its own OG and Twitter title, description and url. The root OG no longer sets a url. References to missing images are gone. The default image is `/icons/icon-512x512.png` (Twitter card `summary`). Blog posts use their cover image (`summary_large_image`).
- **Structured data:** one `ProfessionalService` in `app/layout.tsx` (`@id` https://www.drishyammedia.com/#organization), using SITE_FACTS data only: Tampa, FL with no street address, founder Abhishek Nagar (Founder & CEO), foundingDate 2023, areaServed Tampa Bay, hours Mon–Sun 10:00–20:00, and the 5 SITE_FACTS socials. It has no priceRange, rating or "cinematic".
  - Deleted the Organization schemas on home, about, contact and reviews. This also removes the aggregateRating on contact and reviews.
  - Home keeps a WebSite schema with its publisher set to the @id.
  - About keeps AboutPage and Person (Founder & CEO, www URLs, no street address; personal LinkedIn and Instagram kept by owner decision), both pointing to the @id. The Person's knowsAbout list was dropped.
  - Tampa: LocalBusiness replaced by a Service schema with provider set to the @id. The breadcrumb is now Home > Tampa. The FAQ schema is unchanged (Phase 5).
  - Blog Article author and publisher point to the @id.
- Removed `keywords` from the layout and the Tampa page.
- `sitemap.ts`: static pages use the fixed date 2026-12-13. `robots.ts`: removed the `/admin/` rule and kept `/thank-you`.
- `/pricing`: added a 308 permanent redirect to `/pricing/creative` in `next.config.ts`. Deleted `app/pricing/page.tsx` (owner approved).

### Files touched
`lib/seo.ts` (new), `app/layout.tsx`, `app/page.tsx`, `app/not-found.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/reviews/page.tsx`, `app/blog/page.tsx` and the 7 post pages, `app/portfolio/{graphic,shoot,video}/page.tsx`, `app/portfolio/web/layout.tsx`, the 3 pricing pages, `app/locations/tampa/page.tsx`, the 3 legal pages, `components/BlogPostLayout.tsx`, `app/sitemap.ts`, `app/robots.ts`, `next.config.ts`, `app/pricing/page.tsx` (deleted), `docs/FIX_LOG.md`.

### Checks
- `npm run build`: passes (32 static pages).
- `npm run lint`: 55 problems (8 errors, 47 warnings), the same as the baseline.
- Rendered HTML of /, /about, /locations/tampa, /blog/killer-video-ad-scripts and /privacy-policy: each has its own canonical, title, og:title, og:url and og:image, and exactly one Organization-type schema. The routes manifest has the /pricing 308 redirect.

### Left for later
- Meta description wording (banned words such as "cinematic" and "Top-rated" on Tampa, "premium" and "50+ brands" on About, "Offices in…" on Contact, "500+ happy clients" and "98% retention" on Reviews, "Affordable" on website-seo) belongs to the copy phases.
- 1200×630 social images to design: `/og/default.png` (home and fallback), `/og/about.png`, `/og/tampa.png`, `/og/contact.png`, `/og/pricing.png` (or one for each pricing page), `/og/portfolio.png` (or one for each portfolio page), `/og/reviews.png`, and 1200×630 crops of the 7 blog covers. When they exist, set `DEFAULT_IMAGE` in `lib/seo.ts` and pass `image` per page.

## Phase 3: Contact form hardening

**Date:** 2026-12-13
**Status:** Done in code. Turnstile turns on once its keys are set in Vercel (see below).

### Changes
- **Escaping:** every visitor value in the lead email HTML goes through `escapeHtml()`. The `mailto:` link is URL-encoded.
- **Confirmation email to the visitor is fixed text only.** The "copy of what you sent us" block is gone. The only visitor text left is the first name in the greeting, cleaned to letters, spaces, `- ' .` and cut to 40 characters. If nothing is left after cleaning, the greeting has no name. A plain-text version was added. The "within 12 hours" wording is unchanged.
- **Lengths:** the server trims every field, then rejects (400) a first or last name over 80, an email over 254, a message over 3000, any value that isn't a string, and control characters (CR/LF) in name or email. The form has matching `maxLength`, trims before sending, and shows a "n / 3000" counter.
- **Cloudflare Turnstile (owner approved):** the widget renders only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set. The server checks the token with Cloudflare siteverify only when `TURNSTILE_SECRET_KEY` is set. If the secret is not set, the check is skipped and a warning is logged. The widget resets after a failed submit.
- **Unchanged:** honeypot, in-memory rate limit, lead inbox, FROM address, reply-to set to the visitor.

### Files touched
`app/api/contact/route.ts`, `app/contact/ContactForm.tsx`, `docs/FIX_LOG.md`.

### Checks
- `npm run build`: passes. `npm run lint`: 55 problems (8 errors, 47 warnings), the same as the baseline.
- **Local test:** `next start` with Resend's `fetch` stubbed, so no email was sent, and the Cloudflare test secret key. Results:
  - HTML in the name and message (`<script>`, `<img onerror>`, `<a href>`): 200. The lead HTML shows it all escaped as text. The confirmation contains no message text and only the cleaned name.
  - Message of 3001 characters: 400. Name of 81 characters: 400. Missing Turnstile token: 400. Honeypot filled: 200 and nothing sent. CR/LF in the name: 400.

### Setup (owner, done 2026-12-13)
- Cloudflare Turnstile widget "Drishyam Media Contact Form", Managed mode. Hostnames: www.drishyammedia.com, drishyammedia.com, localhost.
- Vercel project `drishyammedianext`: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (plain) and `TURNSTILE_SECRET_KEY` (Secret), each set for Production and Preview.
- Not redeployed. Turnstile goes live with the first deploy that includes this phase, after `website-fixes` is merged into main and pushed by the owner. A Preview deploy of the branch can be used to test it first.
- Not in `.env.local`, so local dev runs without the bot check.

### Live verification (2026-12-13)
- `main` fast-forwarded to `website-fixes` (`33e8b77`) and pushed by Claude at the owner's request. This also put Phases 1 and 2 live. Vercel deployed in about 1 minute.
- Live API: requests with no Turnstile token or a fake one are rejected (400 "Bot check failed").
- Owner's real browser test: Turnstile passed by itself and the form showed the success message. Lead email: `<b>bold test</b>` shows as literal text. Confirmation email: greeting "Thanks, Test", no copy of the message, Cal button, WhatsApp number, "within 12 hours".

### Left for later
- Persistent rate limit (Upstash Redis or a Vercel WAF rule): not added. The owner chose Turnstile only.

## Phase 4: Site facts
### Changes
- Navbar and footer logo: "Drishyam®" → "Drishyam Media". Footer copyright: "Drishyam Media Marketing Agency" → "Drishyam Media".
- Contact page: the meta description stays as it is (owner decision). Locations aria-label → "Where our team works". Subtitle "from our offices across the globe" → "We serve clients worldwide. Founder-led in Tampa, Florida, with a remote team in India and Canada."
- Homepage: global-presence aria-label → "Where our team works". Stat "Millions+" → "Millions".
- Tampa page: Step 01 "30-minute call" → "20-minute call". "Million+" → "Millions". "Brands" → "Clients" (trust strip, stat label, body copy).
- About page meta: "50+ brands" → "50+ clients".

### Not changed (owner decision)
- Contact meta "Offices in…", homepage "on the ground across the globe" and "Each city gets a dedicated team", Tampa FAQ "4 cities in 3 countries", About "In End 2025".
- City cards (homepage, contact, About): kept as they are.
- "Drishyam Studios" in Rueben's testimonial: kept (client's own quote).

### Already correct
Hours, phone, email, Cal link, company LinkedIn (112590176), foundingDate 2023, "Founder & CEO".

### Flagged for later
- Brompton address: privacy-policy lines 79, 518, 562; refund-policy line 404; terms-of-service line 867. Fixed in Phase 8.
- Tampa FAQ "Shoots start at $75 for a 30-minute session" is under the $100/hour floor. This is a pricing decision for the owner.
- "premium cinematography" (About meta) is left for the copy phase.

### Checks
- `npm run build`: passes. `npm run lint`: 55 problems (8 errors, 47 warnings), the same as the baseline.

## Phase 5: Tampa positioning
### Changes (app/locations/tampa/page.tsx)
- H1: "Tampa's Most Trusted Photography & Videography Production Team." → "Your Tampa Photography & Videography Production Team."
- Meta description: removed "Top-rated", "cinematic" and the neighborhood list. Now ends "Book a free 20-minute call."
- Hero button "View Tampa Portfolio" → "See our work". Trust bar "Same-Week Turnaround" → "Real Estate Photos in 1 Business Day".
- Intro H2: dropped "Premium". Intro paragraph 3: removed "same-week turnaround" and "trusted production partner for Tampa Bay's most ambitious teams". Now lists the global stats only (500+ shoots, 50+ clients, 4.9 stars, 95% retention).
- Service cards: "Cinematic videography" → "Videography for Tampa businesses". Removed "scroll-stopping" and "invisible to in-demand". Real estate drone → "through a licensed FAA Part 107 partner (quoted separately)".
- Why section: H2 → "Tampa Businesses Need Content That Keeps Up." The unsourced "fastest-growing market" and "3× faster / Across our Tampa client base" items are replaced with "Your customers decide online first" and "Consistency beats a one-off shoot" (no numbers, no names). "International quality" item → "Proven in India and Canada, now in Tampa"; "brands" → "clients".
- Industries line → "The kinds of Tampa businesses we serve, from solo creators to growing teams."
- Process step 3: "Same-week turnaround" → "Turnaround agreed in writing before booking", delivery "via Google Drive".
- FAQ: real estate answer now says "Yes.", gives the licensed-partner drone wording and the SITE_FACTS turnarounds (photos 1 business day, video 2–3 business days).
- Price (owner decision): "Shoots start at $75 for a 30-minute session" → "$100 for a 30-minute session". The session stays 30 minutes. The 20-minute change in Phase 4 was only for the strategy call. This settles the Phase 4 flag, so nothing is left for Phase 7 here.
- FAQ JSON-LD is now built from the visible `faqs` array, so it matches the visible FAQ word for word.

### Not changed (owner decision)
- Hero text, intro paragraphs 1 and 2 (they still contain "cinematic" and the neighborhood names), card keyword lines, services description, FAQ 1, FAQ 3 (still "most shoots 2–3 business days"), FAQ 8 ("Why is your pricing more affordable…"), FAQ 9 ("we've probably worked with someone like you").
- The whole-site banned-phrase sweep (B): nothing changed. Hits found: About meta and line 114 "premium", homepage "scroll-stopping", AtaTimeline "scroll-stopping", portfolio/video "cinematic", portfolio/graphic "Premium", pricing/creative "premium", website-seo meta "Affordable", photography-videography "Cinematic" ×3. Tier names "Premium — …" are kept. Blog posts are left as they are.
- "No travel fee within Tampa Bay": confirmed true by the owner.

### Layout fix
- Tampa hero eyebrow "Tampa · Florida · United States" sat under the fixed header. The announcement banner is switched off (returns null), and the breadcrumbs that used to give the page its top offset were removed. `.tampa-hero` now uses the same top padding as `.page-hero` on the other pages: 148px, 120px at ≤640px, 100px at ≤400px. (The first attempt, a banner-based rule, never applied and was reverted.)

### Checks
- `npm run build`: passes. `npm run lint`: 55 problems (8 errors, 47 warnings), the same as the baseline.

## Phase 6
_Not started._

## Phase 7A: Pricing data and prices
### Changes
- Git tag `pre-pricing-update` created on commit f511f03, before any price change.
- `PRICING_SPEC.md` moved from the project root to `docs/PRICING_SPEC.md`, as the spec says.
- New `data/pricing.ts`: every package in PRICING_SPEC 2.1 (id, page, name, price, unit, hours, inclusions, badge, `firstBookingEligible`, and empty `originalPrice` / `saleLabel`), plus `getPackage`, `formatPrice`, `lowestPrice` and `hourlyFloorViolations`.
- $100/hour check: `next.config.ts` runs `hourlyFloorViolations()` on every build and dev start and prints a "PRICING WARNING" for any eligible package under $100/hour after 25% off. All packages pass now (lowest: video-8h at $103.13/hour).
- Hidden sale display: `components/pricing/SalePrice.tsx` (`SaleOriginal` + `PriceText`). Shows the sale label and the crossed-out `sp-original` price only when `originalPrice` is set and higher than `price`, with "Original price" / "Sale price" screen-reader text. Used on every card type on the three existing pages: GRID-3 (`wd-card`), GLOW (`shoot-card`), FEATURE-2 (`sp-card`), COMPARE (`pt-plan-card`), COMPARE-2 (`seo-plan-card`) and BAR (`maint-card`).
- New shared `components/pricing/MonthlyPlans.tsx` (Creator / Business plans, 3.7 wording) and `components/pricing/CompareTable.tsx` (pt-* table read from the data file). Layout and classes unchanged.
- `/pricing/photography-videography`: portraits, events, real estate, hourly video shoots (now 1/2/4/8 hours) and monthly plans all read from the data file, with the new prices and inclusions. Meta description now lists the "from" prices from the data file.
- `/pricing/creative`: monthly plans, editing and design tables read from the data file, with the 3.7 rows. "Video Shoots: Project Based" ($349/$549) section and its pill removed. "How unlimited works" list uses the 3.7 wording. New title and meta (no "$249/month").
- `/pricing/website-seo`: WordPress, custom-coded, care and SEO read from the data file. One shared footnote list under the custom grid ("Both website types include"); the old, disagreeing lists are gone. SEO table uses the 3.8 rows (Growth now has ✗ for content, links and competitors). New title and meta (no "Affordable").
- Removed from the pricing pages: every 30-minute option, every strikethrough price, "Introductory Pricing — Limited Time (30% Off)", "cancel anytime", "Cinematic", "premium — not outsourced", "Senior Editor Review", "Same Day Revisions", "Dedicated Design Lead", "Cancel or Pause Anytime", "Most Popular" (now "Most booked").
- Tampa FAQ "How much does a shoot cost?": "$100 for a 30-minute session" → "Portrait sessions start at $250 for 1 hour, and hourly video shoots at $175", read from the data file. The FAQ JSON-LD is built from the same array, so it matches.
- AnnouncementBanner: "40%" → "25%" only. `return null;` left in place: the banner stays off until the owner switches it on.
- New `docs/PRICING_GUIDE.md`: changing a price, running and ending a sale, the 25% rule and the $100/hour rule.

### Decisions made by Claude
- Git status was not clean only because of the untracked spec file; the tag points at the last commit, so it was created anyway.
- Package names "Premium" (events, real estate) and the "Best for …" inclusion lines are kept, because PRICING_SPEC 2.1 itself uses them. Rule 1.5 is read as banning the superlative/marketing use.
- Events on the old page show only the 3 photo + video packages; photo-only events and weddings appear in Phase 7C pages.
- The Tampa FAQ now quotes the new lowest prices instead of a 30-minute session, since the 30-minute option no longer exists.
- In the creative tables the featured column's button is now the Cal "Get Started" button (it was a /contact link); "Book this" buttons come in 7B.
- Screen-reader text in the sale display uses an inline visually-hidden style; the site has no `sr-only` class.

### Checks
- `npm run build`: passes, no pricing warnings. `npm run lint`: 53 problems (8 errors, 45 warnings), down from 55; no problems in the changed files.

## Phase 7B: Pricing components and hub
### Changes
- Shared components in `components/pricing/`: `PricingSection` (svc-section, `aria-labelledby` its h2, `[[ ]]` gradient words via `gradText`), `PriceCard` (GRID and GLOW variants; badge, hidden sale display, "Book this"), `CompareTable` (COMPARE and COMPARE-2, ARIA table roles and an accessible name), `InfoBar` (BAR), `TextCard` (TEXT-CARD), `NoteBox` + `OfferNote` (NOTE, 2.6 OFFER text), `BookingSteps` + `STANDARD_STEPS` + `GoodToKnow` (STEPS and the 2.6 lines, chosen per page), `PricingFaq` (native details/summary, first item open, FAQPage JSON-LD built from the same text), `BookPopup` (`BookPopupProvider` + `BookButton`), `PortfolioStrip` (reuses GallerySection / VideoGallerySection, max 6 items), `OldHashRedirect`. `MonthlyPlans` (FEATURE-2) now uses "Book this".
- `app/pricing/layout.tsx` wraps every pricing page in the pop-up provider.
- New CSS in `app/pricing/pricing.css`, from existing tokens: `wd-card.featured`, `webdev-grid--two`, STEPS (`pr-steps`), FAQ accordion (`pr-faq`), BookPopup (`bp-*`).
- Accessibility (1.2): contrast raised to 0.6 on `wd-period`, `pt-plan-period`, `seo-plan-period`, `maint-period`, `sp-period` and the faint card/intro text; ✓/✗ icons `aria-hidden` with "Included" / "Not included" text; "Original price" / "Sale price" text on sales; "Book this" buttons named "Book this: <package>, <price>"; 2px `#9b2fff` focus ring, 2px offset (the site had none); hover lifts and transitions off under reduced motion.
- BookPopup: `role="dialog"`, `aria-modal`, labelled by its heading; focus moves in on open, is trapped, Esc and × close it and focus returns to the opener; visible labels on every field; errors in an `aria-live="polite"` line; success text "Thanks, [first name]. We'll reply within 12 hours." "Pick a time" opens the Cal.com popup; a visible fallback link opens https://cal.com/drishyam/discovery-call.
- `/api/contact`: new optional fields `phone` (40), `package` (120), `date` (40), `location` (120), with the same control-character check and HTML escaping; honeypot, Turnstile and rate limit unchanged. With a package the lead email is titled "New Booking Request".
- Hub `/pricing` built as 3.1: hero, services groups (6 + 3 + 3 cards, "from" prices from `data/pricing.ts`), OFFER, booking + good to know (all lines), proof (stats + 3 testimonials, text as written), FAQ, CTA. Old-hash handling on load. The `/pricing → /pricing/creative` redirect is removed from `next.config.ts`.

### Decisions made by Claude
- `.sr-only`, the hub stats row (`pr-stats`, copied from `tampa-stats-bar`), the testimonial grid (`pr-quotes`) and small `pr-group` / `pr-note-wrap` / list helpers were added to `pricing.css` too: the hub needs them and the homepage versions live in `app/index.css`, which is too large to import.
- Hub testimonials: the first three in `data/testimonials.ts` (Sourav, Aditya Gulati, Rueben).
- "Events & Parties" hub price is the lowest across all event packages ($399, photo only).
- The pop-up's submit button uses `aria-disabled` while sending instead of `disabled`, so keyboard focus is not lost.
- Old hashes point to `/pricing/portraits`, `/events`, `/real-estate`, `/video-shoots`, which are built in 7C; until then those targets 404.
- The "Anything we should know?" field is required (the API needs a message); the other new fields are optional as the spec says.

### Checks
- `npm run build`: passes, no pricing warnings. `npm run lint`: 53 problems (8 errors, 45 warnings), unchanged; none in the new files.
- API tested locally with `test@example.invalid` and only on paths that stop before sending: honeypot (silently accepted), phone over 40, package over 120, control character in location, bad email, and the rate limit. No real email was sent.
- Keyboard-only test in Edge (Playwright) on `/pricing/creative` and `/pricing`: Tab reaches "Book this"; Enter opens the pop-up with focus inside; 40 Tabs and 10 Shift+Tabs never left it; all 8 fields have labels; package pre-filled; a submit error was announced in the live region; Esc and × close it and focus returns to the opener; focus ring visible. FAQ: one h1, first item open, Tab moves between questions, Enter opens and Space closes, schema text matches the visible text. `/pricing#special` goes to `/pricing/creative#monthly-plans`. No horizontal scroll at 375px or 768px.

## Phase 7C: Pricing pages
### Changes
- New pages built from the 7B components, with the Part 3 wording, meta, card formats, badges, sections and FAQs: `/pricing/portraits` (3.2), `/pricing/events` (3.3), `/pricing/weddings` (3.4), `/pricing/real-estate` (3.5), `/pricing/video-shoots` (3.6).
- `/pricing/creative` rebuilt as 3.7 (banner and $349/$549 section gone; monthly plans, editing, design, "How unlimited works", portfolio, good to know, FAQ, CTA). Anchors now `#monthly-plans`, `#unlimited`.
- `/pricing/website-seo` rebuilt as 3.8. Anchors changed: `#website-wp` → `#websites`, `#website-custom` → `#custom`, `#website-maintenance` → `#maintenance` (internal links are updated in 7D).
- Every price and every "from" price in meta and text is read from `data/pricing.ts`.
- AnnouncementBanner placed after the hero on Portraits, Events, Real Estate and Video Shoots only (still switched off). OFFER note on those four pages only.
- Weddings: no badge, no banner, no OFFER; 3 GLOW-2 pairs; comparison table with "from" prices and 4h/8h rows from the data file; payment-plan steps.
- New `components/pricing/PricingCta.tsx` (the 2.6 CTA, one copy instead of seven).
- CSS added to `pricing.css`: `.pr-group-sub`, `.pr-line`, `.pr-sub` and portfolio-strip sizing/animation (`.pr-strip`), because the carousel sizes live in the portfolio pages' own CSS.

### Decisions made by Claude
- Each portfolio strip sits in its own section with an h2 ("Recent portrait work" etc.), because the strip's title is an h3 and the spec gives no heading.
- Portfolio assets: portraits `model-1…6`, events `event-1…6`, real estate `real-1…6` (no walkthrough clip exists), video shoots `talking-1…6` clips, creative six graphic posts. **Weddings has no portfolio strip**: there are no wedding photos or clips in `public/`, and names need the owner's permission.
- Video clips have no poster images: `VideoCard` has no poster support and no posters exist. They are muted and play only in view, as elsewhere on the site. Open item.
- Wedding "Booking" section: h2 "Good to know" with only the cancellation and travel lines (the spec has no h2 for it). Same on Creative (payment, monthly) and Website & SEO (payment, cancellation, monthly).
- Website & SEO portfolio InfoBar text: "Browse the sites in our web portfolio." (spec gives only the title); the Website Care bar also gets a "Book this" button.
- Kept words the spec itself uses: package names "Premium", "Best for …" inclusion lines, "We work best with brands…" (3.6 intro) and "never promise a #1 ranking" (3.8 FAQ).
- `/pricing/photography-videography` is left as it is until the 7D redirect.

### Checks
- Build after each page: all passed, no pricing warnings. `npm run lint`: 53 problems (8 errors, 45 warnings), unchanged; none in the pricing files.
- Edge at 375, 768 and 1280px, all 7 pages: one h1, no skipped heading levels (three h4s under h2s were fixed to h3), no horizontal scroll, "Most booked" present on all but Weddings and Website & SEO, every "Book this" button has its pop-up. At 375px the wedding comparison table is tight but fits.

## Phase 7D: Pricing navigation and QA
### Changes
- `next.config.ts`: permanent redirect `/pricing/photography-videography` → `/pricing` (308, checked). Old hashes are forwarded by the hub's `OldHashRedirect` (all 6 checked in Edge).
- `app/pricing/photography-videography/page.tsx` deleted after the redirect was confirmed. The `pre-pricing-update` tag keeps a copy.
- `components/Navbar.tsx`:
  - "Pricing" is now a link to `/pricing`, plus a separate chevron button with `aria-expanded` and `aria-controls="nav-pricing-menu"`.
  - Opening and closing: hover opens it on hover-capable devices, Esc closes it and returns focus to the chevron, and focus leaving the menu closes it.
  - Groups: Photo & Video (5), Creative (Editing & Design, Monthly Content Plans → `/pricing/creative#monthly-plans`) and Web (Websites & SEO). The pricing menu uses a disclosure pattern with labelled lists, not `role="menu"`.
  - Mobile drawer: a "Pricing" hub link plus a toggle button that expands the same 8 items, grouped.
  - Styles are in `globals.css` (`.nav-split*`, `.nav-dropdown-group*`, `.drawer-split*`).
- `components/Footer.tsx`:
  - The pricing column now lists all 8 pricing pages, labelled "Pricing" for screen readers.
  - The CTA's "View Pricing" button now points to `/pricing`.
- `app/sitemap.ts`: added `/pricing` and the 5 new service pages; photography-videography removed; all 8 pricing URLs use a fixed `pricingDate` (2026-12-13).
- SEO:
  - New `components/pricing/ServiceSchema.tsx` on all 8 pages adds `Service` JSON-LD:
    - `provider` is `{"@id": "https://www.drishyammedia.com/#organization"}`;
    - the offers come from `data/pricing.ts` (monthly plans carry a `UnitPriceSpecification` with `MON`);
    - there are no ratings.
  - Canonical, title, description and OG already came from `pageMetadata` (7B/7C) and were checked on every page. FAQPage JSON-LD (from `PricingFaq`) matches the visible FAQ word for word on all 8 pages.
- Internal links:
  - On the Tampa page, the "Browse" list now links the hub and all 5 new service pages instead of photography-videography.
  - The old creative/website-seo anchors (`#special`, `#website-*`) are no longer linked anywhere.
  - The homepage and blog had no pricing links, so nothing changed there.
- Contrast fixes found in QA:
  - `.shoot-label`, `.shoot-duration` and `.shoot-price-note` brightened;
  - `.sp-section-title` and `.sp-why-title` → `#c084ff`;
  - portfolio-strip `.cat-count` on pricing sections → 0.62 white.
- Lint errors (pre-existing, 8 → 0), fixed so check 7 passes:
  - `--c1/--c2/--rot` style casts typed as `CSSProperties` instead of `any`;
  - commented disables for the intentional CookieYes sync script and the two mount-time `setState` effects (HeroVideoStrip device profile, WwfTrack cached-image check). No behaviour change.

### Decisions made by Claude
- `areaServed: Tampa` is set only for the shoot pages and the hub; Creative and Website & SEO are remote work (3.1 FAQ), so it is left off there.
- The footer has 8 pricing links: the hub plus the 7 service pages. "Monthly Content Plans" appears in the nav only, since it is a section of Creative.
- The Navbar's pricing link stays inside the existing `role="tablist"` like the other tabs. Portfolio and Locations dropdowns were not changed (outside the spec).

### Verification (Edge via Playwright against `next start`)
1. **Prices.** Every "Book this" name and price on all 7 service pages matches a package in `data/pricing.ts`, and no dollar figure on any of the 8 pages (text, meta, JSON-LD) is missing from the data file.
2. **$100/hour.** `hourlyFloorViolations()` returns none; the build prints no PRICING WARNING.
3. **1.5 words.** No video lengths and no outfit or location limits. The only hits are words the spec itself requires (see 7C): package names "Premium", the "Best for…" lines, "We work best with…" and "never promise a #1 ranking". There is also one client testimonial on the hub that says "best ROI", a real quote that was left unedited.
4. **Links.** All 55 internal links in the nav, footer, the 8 pricing pages and the Tampa page return 200, and every `#anchor` target exists. The old URL and all 6 old hashes land on the right page.
5. **Booking.** Every "Book this" opens the pop-up: 42 of 42 buttons across the 7 pages.
   - The form option shows the success message with the package prefilled. The `/api/contact` request was intercepted, so no email was sent.
   - The call option closes the pop-up and opens the Cal.com modal.
6. **Headings and contrast.** Each page has one h1 and no skipped heading levels. After the fixes above, no text in `main` is below 4.5:1 (or 3:1 for large text).
7. **Build and lint.** The build passes. Lint: 0 errors, 45 warnings, all pre-existing `no-img-element` and similar.

### Still open
- Weddings has no portfolio strip, because there are no wedding assets (from 7C).
- Video clips have no poster images (from 7C).
- Real estate has no walkthrough clip (from 7C).
- The Announcement banner is still switched off (`return null;`), by the owner's choice.
- The social images are still the 512px logo placeholder (Phase 2).
- The Portfolio and Locations dropdowns still use `role="menu"` without arrow-key handling. This was outside the 7D scope.

### Follow-up (owner request)
- Weddings now has a portfolio strip ("Recent wedding work") with 6 placeholder images, `public/image/wedding/placeholder-1…6.svg`. To use real photos, swap those files (or change `src` in `app/pricing/weddings/page.tsx`).
- AnnouncementBanner switched on (`return null;` removed) by the owner. It shows on the homepage, Tampa, Portraits, Events, Real Estate and Video Shoots. It does not show on the hub, Weddings, Creative or Website & SEO.
- The banner's existing wording includes "Limited-time offer", which is on the 1.5 list. Left unchanged because 1.4 says not to change the wording; this needs the owner's decision.
- Gap fix: the banner is `position: fixed`, and its `.ann-spacer` (44px + 88px margin) only works above the hero.
  - On Portraits, Events, Real Estate and Video Shoots the banner was placed after the hero, so the spacer showed as a ~132px empty band.
  - The banner now sits above `HeroSection`, using a new `heroOffset` prop. Because `.page-hero` padding already clears the header, its spacer adds only the banner height: 44px, 64px at ≤620px and 88px at ≤480px, where the text wraps.
  - Checked from 320 to 1280px: the hero never sits under the banner.
- Nav fix: on pricing pages the active pill covered only the "Pricing" link. It now wraps the link and the chevron (`.nav-split.active`).

#### Hub redesign (owner request)
- Owner feedback: every hub card looked the same (text block, name and price only), so services were hard to tell apart.
- New `components/pricing/HubCard.tsx`: a photo-led card built from the blog-card pattern and site tokens. Each card has a cover photo, an optional tag on the photo (for example "25% off first booking", "Pay in 4 parts", "Shoot included"), a one-line description, two quick facts with icons taken from `data/pricing.ts`, and a footer with "from" price, unit and "See prices →".
- The whole card is clickable through a stretched title link. Keyboard focus shows a 2px `#9b2fff` outline on the card. Heading order is h2 → h3 (group) → h4 (card).
- Group headers are now numbered (01 Photo & Video, 02 Creative, 03 Web) with a one-line summary and chips (One-time / Monthly / Remote).
- Layout: 3 columns on desktop, 2 on tablet (an odd last card spans the row with the photo beside the text), 1 on phones. Motion is turned off for reduced-motion users.
- New covers: `public/image/pricing/video-shoot-cover.webp` (bts-5 frame) and `content-plan-cover.webp` (bts-3 frame). Other covers reuse existing portfolio images. Weddings uses `shoot/model-1.webp` (a bridal-wear portrait) until real wedding photos are added.
- This replaces GRID-3 on the hub only, at the owner's request. The other pricing pages are unchanged.

#### Navbar: Pricing matches Locations (owner request)
- The owner saw the split Pricing link and chevron as a plain white browser button, and the menu as raw bullet lists. The split design also didn't match Portfolio or Locations.
- Pricing is now the same `nav-dropdown` + `nav-dropdown-trigger` button as Locations. The menu has "All pricing" (/pricing) first, then small group labels (Photo & Video, Creative, Web) over plain `nav-dropdown-item` links. There are no lists and no separate chevron button.
- Mobile drawer: a "Pricing" group label, then "All pricing" and the 8 pages as sub-items, the same as Portfolio and Locations.
- Removed the `nav-split*`, `drawer-split*`, `drawer-pricing-list` and `nav-dropdown-group*` styles. Esc and click-outside still close the menu.

#### Navbar "crack" on pages with the banner (owner request)
- Symptom: on Portraits, Events, Real Estate and Video Shoots, the navbar looked split in two: dark on top, purple underneath.
- Cause: the earlier gap fix set the banner spacer's `margin-top` to 0. The hero then started 44px from the top of the page, behind the see-through navbar, so the lower part of the navbar showed the hero's purple glow.
- Fix (same layout as the homepage): the spacer keeps its 88px / 65px `margin-top`, so the hero starts below the navbar and the banner, and `.ann-spacer--hero + .hero-wrapper .page-hero` drops the hero's header padding to 56px (40px at 900px and below).
- The spacer now holds a hidden copy of the banner text (`visibility: hidden`, `aria-hidden`), so its height matches the banner at every width. The banner wraps to 42–103px depending on width, so fixed breakpoint heights couldn't match it.
- Checked at 12 widths (320–1440px) on 5 pages: the hero starts exactly at the banner's bottom edge, and the hero text is never under the banner.
- At the owner's request, the banner is now also on the pricing hub, using the `generic` wording ("Everything is 25% OFF for first-time customers."). The OfferNote on the hub still lists the exclusions. This overrides spec 3.1 "No AnnouncementBanner on the hub".

#### Pricing mega menu and laptop navbar fit (owner request)
- Desktop Pricing dropdown is now a 4-column panel (`nav-dropdown-menu--mega`):
  - Column 1: an "All pricing" card (gradient, "25% off your first booking" chip, "Compare all →").
  - Then Photo & Video (5 pages), Creative (Video Editing, Graphic Design, Monthly Content Plans) and Web (Websites, Local SEO, Website Care). Creative and Web link to the section anchors, as the hub cards do.
- Every link shows its starting price, computed in `Navbar.tsx` from `data/pricing.ts` (`lowestPrice`, `formatPrice`), so it updates with the price list.
- The panel anchors to the whole tab pill (`.nav-tabs { position: relative }`, `.nav-dropdown--mega { position: static }`), so it stays centred under the navbar. At 1160px and below it aligns to the pill's right edge, and the "All pricing" card becomes a full-width row above three columns.
- The mobile drawer keeps the shorter 9-link list (`drawerPricingItems`).
- Navbar fit (an older bug, found while testing): between 901px and about 1350px, the logo wrapped onto two lines or the "Contact Now" button went off-screen. Added `.nav-logo { white-space: nowrap }` and two steps:
  - 1360px and below: tighter padding and a 24px logo.
  - 1160px and below: the separate "Contact Now" button is hidden (Contact is still in the pill), with compact tabs and a 21px logo.
  - The navbar height is unchanged, so the banner position still matches.
- Checked at 17 widths (901–1920px): the logo, pill, button and menu are all on screen, the logo stays on one line, and there is no horizontal scroll. Click, keyboard (Enter opens, Tab reaches "All pricing", Esc closes) and links all work.

#### Menu closing on slow mouse, pages "not opening" (owner report)
- Symptom: moving the mouse slowly from Pricing into the menu closed it, so clicks on Portraits or Weddings landed on the page underneath and nothing opened.
- Cause: the mega panel was anchored to the bottom of the tab pill, which left a 5px strip under the Pricing button where the dropdown lost `:hover`.
- Fixes, all in `globals.css` and `Navbar.tsx`:
  - The mega panel starts 6px higher (`top: calc(100% - 6px)`, `padding-top: 16px`), so it overlaps that strip.
  - Every dropdown (Portfolio, Locations, Pricing) closes after a 0.3s delay instead of at once. It still opens instantly. Hidden menus now block the mouse with `visibility` instead of `pointer-events: none`, so moving back in during the delay keeps the menu open.
  - Clicking a menu link closes its dropdown at once (`closeAfterClick` adds `nav-dropdown--closing` until the mouse leaves). Before this, the menu stayed open over the new page.
- Owner's dev server: from 01:37 its log showed Turbopack "module factory is not available" errors (500 on every page), with recompiles of 143–250s. This lined up with production test builds running in the same folder. It is dev-server state, not site code; restarting `npm run dev` clears it.
- Older bug fixed: the About page team photos used relative paths (`image/about/...`). When the About page was prefetched from a page one level deep, the browser requested `/pricing/image/about/...` and got a 404. Added the leading `/`.
- Checked:
  - Slow (3s) and wobbly mouse paths to Portraits, Weddings, Website Care, All pricing, Portfolio > Video Editing and Locations > Tampa all navigate, and the menu closes.
  - Rapid page switching plus back and forward work.
  - All 21 routes return 200 with one h1, and there are no 404s.
  - The only console errors left come from third-party scripts: CookieYes (localhost is not the registered domain) and Microsoft Clarity (an occasional "reading 'sequence'" error during very fast navigation).

## Phase 8
_Not started._

## Phase 9
_Not started._

## Phase 10
_Not started._

## Phase 11
_Not started._

## Phase 12
_Not started._

## Phase 13
_Not started._

## Phase 14
_Not started._

## Phase 15
_Not started._
