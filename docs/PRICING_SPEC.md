# PRICING_SPEC.md: Drishyam Media pricing pages (Phase 7)

**For Claude Code.** This file is the single source of truth for Phase 7. It fixes every price, the wording, and the layout of every pricing page.

- Save this file at `docs/PRICING_SPEC.md`.
- Also follow `docs/SITE_FACTS.md`. If the two disagree, this spec wins for pricing pages.
- **Everything here is already approved. Do not ask for approval or wait for an OK.** For Phase 7 only, this overrides the SITE_FACTS working rule about listing changes and waiting for my OK.
- If something isn't covered here, make the choice that best fits this spec and SITE_FACTS, and record it in FIX_LOG under "Decisions made by Claude".
- Never push to git. I push.

---

## PART 1: RULES

### 1.1 Visual rules (match the current site)
1. **Reuse the existing pricing styles in `app/pricing/pricing.css` and `app/globals.css`.** Do not invent a new look. Section 1.3 lists the formats to reuse.
2. **New styles are allowed only for four new things:** a "featured" state on `wd-card`, the booking steps, the FAQ accordion and the "Book this" pop-up.
   - Build them from existing tokens: `--grad`, `--grad-v`, `--bg-card`, `--border-subtle`, `--white-muted`.
   - Copy existing patterns: `pt-plan-card.featured`, `shoot-inline-badge`, `tampa-process-step`, `tampa-faq-item`.
   - Put them in `app/pricing/pricing.css`.
3. **Section rhythm.**
   - Every section uses `svc-section`, with a `svc-header` holding an `h2` and an intro `p`.
   - Keep sections as direct siblings, so the existing even/odd background alternation still works.
   - Use `section-sep` between sections where the current pages do.
4. **Gradient words.** In this spec, `[[word]]` means: wrap that word in `<span className="grad-text">`. Example: `Event [[Coverage]]`.
5. **Hero.** Every page starts with the existing `HeroSection` component (`badge`, `heading`, `description`, `categories` anchor pills).
6. **Closing.** Every page ends with the existing `CtaStrip` component, with `primaryAsCal` on.
7. **Banner.** Use the existing `AnnouncementBanner` component, rule 1.4.
8. **Responsive.** Keep the existing breakpoints and mobile behaviour of each reused format. Test at 375px, 768px and 1280px.

### 1.2 Accessibility rules (must pass)
1. **Headings.** Exactly one `h1` per page (from `HeroSection`). Then `h2` for sections, `h3` for groups or cards, and `h4` only inside groups. Never skip a level.
2. **Section labels.** Every section has `aria-labelledby` pointing to its `h2` id.
3. **Contrast.** Any text on pricing pages below 4.5:1 must be raised to at least `rgba(255,255,255,0.6)`. This includes `wd-period` (0.35), `pt-plan-period` (0.40) and `seo-plan-period` (0.38). Keep the hierarchy by using size and weight, not faint colour.
4. **Tick and cross icons.** Each ✓ / ✗ icon needs screen-reader text, "Included" or "Not included". The icon itself is `aria-hidden`.
5. **Comparison tables** (`pt-*`, `seo-*`) are built from divs. Add the ARIA table roles: `role="table"`, `row`, `columnheader`, `rowheader` and `cell`. Give each table an accessible name, for example "Video editing plans compared".
6. **Strikethrough prices.** When shown, the `<del>` gets screen-reader text "Original price", and the new price gets "Sale price". Hidden for now (Part 2.3).
7. **Badges.** Badges like "Most booked" are real text, never colour alone.
8. **Buttons.** "Book this" buttons need a unique accessible name. Add hidden text, for example "Book this: 2-Hour Session, $400".
9. **Keyboard focus.** Every link, button, accordion and pop-up control shows a visible focus ring. Copy the site's existing focus style; if there isn't one, use a 2px outline in `#9b2fff` with a 2px offset.
10. **Reduced motion.** Hover lifts, transforms and smooth scrolling are switched off under `prefers-reduced-motion: reduce`.
11. **Pop-up.**
    - Uses `role="dialog"` and `aria-modal="true"`, labelled by its heading.
    - Keyboard focus moves into it on open and stays trapped inside it.
    - Esc and the close button both close it, and focus returns to the button that opened it.
    - Every form field has a visible label.
    - Errors are announced through `aria-live="polite"`.
12. **FAQ.** Use native `<details>` / `<summary>`, with the first item open. The FAQ schema text must match the visible text word for word.
13. **Images and video.** Every portfolio image or video has descriptive alt text, lazy loading and a poster image. No autoplay with sound.

### 1.3 The existing formats to reuse (names used throughout this spec)

| Code name | Existing classes | Looks like | Used for |
|---|---|---|---|
| **GRID-3** | `webdev-grid` + `wd-card` (`wd-package`, `wd-name`, `wd-price`, `wd-price-prefix`, `wd-period`, `wd-divider`, `tick-list`) | 3 simple bordered cards in a row | Portraits, events, real estate, websites, hub cards |
| **GRID-2** | `webdev-grid` with a new modifier `webdev-grid--two` (2 columns, max-width 680px, centred) | Same cards, 2 per row | Event photo-only |
| **GLOW-2** | `shoot-cards` + `shoot-card` / `shoot-card-inner` | 2 gradient-border cards | Wedding pairs |
| **GLOW-4** | `shoot-cards-four` + `shoot-card` (+ `featured`, `shoot-inline-badge`) | 2×2 gradient-border cards | Hourly video shoots |
| **FEATURE-2** | `special-grid` + `sp-card` (`sp-badge`, `sp-original`, `sp-price`, `sp-why`) | 2 large premium gradient cards | Monthly content plans |
| **COMPARE** | `price-table-wrap` + `pt-*` | Plan cards on top, feature rows with ✓/✗ underneath | Editing, design, wedding comparison |
| **COMPARE-2** | `seo-table-wrap` + `seo-*` | 2-plan comparison | SEO |
| **BAR** | `maint-wrap` + `maint-card` | One wide card: text on the left, price or button on the right | Website care, "For agents", cross-links |
| **TEXT-CARD** | `unlimited-wrap` + `unlimited-card` + `tick-list` / `cross-list` | A text card listing what you get and what you don't | "What's included", "How unlimited works", good to know |
| **NOTE** | `sp-clarity` | A small bordered note box | Offer band, "Which page is my shoot?" |
| **FOOTNOTES** | `wd-footnotes` + `wd-footnote` (green ✔ / red ✖) | Lines with a tick or cross icon | Website inclusions |
| **STEPS** | NEW, copied from `tampa-process-grid` / `tampa-process-step` | 4 numbered step cards | How booking works, wedding payment plan |
| **FAQ** | NEW, styled like `tampa-faq-list` / `tampa-faq-item` as a `<details>` accordion | Expandable questions | Every page |
| **STATS** | Copied from `tampa-stats-bar` | A row of big numbers | Hub proof section |

**Featured card.** Add `wd-card.featured`, copying the look of `pt-plan-card.featured`, and use `shoot-inline-badge` for the badge text. `shoot-card.featured` already exists.

### 1.4 Announcement banner
- In `components/AnnouncementBanner.tsx`, change **only** "40%" to "25%". **Do not change any other word** in the banner, including "Everything is" and "on all prices listed below". Owner's decision.
- The component is switched off: its first line is `return null;`. **Leave that line as it is.** The banner stays off until I switch it on myself; note this in FIX_LOG.
- Placement: keep it where it already appears (homepage and Tampa page, `generic`). On pricing pages, place it only on Portraits, Events, Real Estate and Video Shoots. Never on the hub, Weddings, Creative or Website & SEO, because weddings, monthly plans and websites aren't eligible for the 25%.

### 1.5 Words never used on pricing pages
cinematic, scroll-stopping, affordable, cheap, premium, elevate, passionate, best, #1, top-rated, leading, most trusted, "not outsourced", "Senior Editor Review", "Dedicated Design Lead", "Same Day Revisions", "cancel anytime", "Limited Time", any video length (such as "1–2 minutes").

Also: no "one location" or "one outfit", and no limit on outfits or locations, on portrait cards.

---

## PART 2: DATA AND SHARED COMPONENTS

### 2.1 Master price list (goes into `data/pricing.ts`)

| id | Page | Name | Price | Unit | Inclusions (in order) | Badge |
|---|---|---|---|---|---|---|
| `portrait-1h` | Portraits | 1-Hour Session | 250 | one-time | Up to 1 hour of shooting · Typically 40–50 edited photos · Best for headshots, senior portraits and quick personal shoots | |
| `portrait-2h` | Portraits | 2-Hour Session | 400 | one-time | Up to 2 hours of shooting · Typically 60–80 edited photos · Best for personal branding, couples and creators | Most booked |
| `portrait-3h` | Portraits | 3-Hour Session | 500 | one-time | Up to 3 hours of shooting · Typically 80–100 edited photos · Best for portfolios, graduation groups and content days | |
| `event-starter` | Events | Starter | 549 | one-time | Up to 2 hours of coverage · Edited event photos · Highlight video · Best for birthdays, small parties and short events | |
| `event-growth` | Events | Growth | 999 | one-time | Up to 4 hours of coverage · Edited event photos · Highlight video · 3 short social media cutdowns (Reels, TikTok) · Best for proms, graduation parties and corporate events | Most booked |
| `event-premium` | Events | Premium | 1799 | one-time | Up to 8 hours of coverage · Edited event photos · Highlight video plus a full event recap film · Social media videos · Best for full-day events, conferences and concerts | |
| `event-photo-2h` | Events | Photo Only, 2 Hours | 399 | one-time | Up to 2 hours of coverage · Edited event photos · Best for birthdays and small parties | |
| `event-photo-4h` | Events | Photo Only, 4 Hours | 699 | one-time | Up to 4 hours of coverage · Edited event photos · Best for proms, graduation parties and corporate events | |
| `wed-photo-4h` | Weddings | Photo Only, 4 Hours | 800 | one-time | Up to 4 hours of coverage · About 200–400 edited photos · All raw files included · Instagram-ready carousel set · Best for ceremonies and smaller weddings | |
| `wed-photo-8h` | Weddings | Photo Only, 8 Hours | 1500 | one-time | Up to 8 hours of coverage · About 200–400 edited photos · All raw files included · Instagram-ready carousel set · Best for the full day, from getting ready to the send-off | |
| `wed-solo-4h` | Weddings | Photo + Film Solo, 4 Hours | 1500 | one-time | Up to 4 hours of coverage · Edited photos · All raw photo files included · Instagram-ready carousel set · Highlight film · Full wedding film · Social media reel | |
| `wed-solo-8h` | Weddings | Photo + Film Solo, 8 Hours | 2500 | one-time | Up to 8 hours of coverage · Edited photos · All raw photo files included · Instagram-ready carousel set · Highlight film · Full wedding film · Social media reel | |
| `wed-team-4h` | Weddings | Photo + Film Team, 4 Hours | 2500 | one-time | Up to 4 hours of coverage · Edited photos · All raw photo files included · Instagram-ready carousel set · Highlight film · Full wedding film · Social media reel · Both photo and video covered at every moment | |
| `wed-team-8h` | Weddings | Photo + Film Team, 8 Hours | 3500 | one-time | Up to 8 hours of coverage · Edited photos · All raw photo files included · Instagram-ready carousel set · Highlight film · Full wedding film · Social media reel · Both photo and video covered at every moment | |
| `re-starter` | Real estate | Starter: Photos | 279 | per listing | 25–40 edited photos · Interior and exterior · MLS-ready sizes · Delivered in 1 business day | |
| `re-growth` | Real estate | Growth: Photos + Video | 549 | per listing | Everything in Starter · Walkthrough video · 1 vertical reel for social media · Video delivered in 2–3 business days | Most booked |
| `re-premium` | Real estate | Premium: Full Listing | 849 | per listing | Everything in Growth · Aerial photos and video by a licensed FAA Part 107 partner · Day-to-dusk (twilight) edits · Virtual staging of up to 6 rooms | |
| `video-1h` | Video shoots | Quick | 175 | 1 hour | Short shoots, talking-head clips or quick product content | |
| `video-2h` | Video shoots | Standard | 325 | 2 hours | Small shoots, a batch of reels or a podcast episode | Most booked |
| `video-4h` | Video shoots | Half-Day | 600 | 4 hours | Content days, interviews and brand shoots | |
| `video-8h` | Video shoots | Full-Day | 1100 | 8 hours | Full production days and multi-location shoots | |
| `plan-creator` | Creative | Creator Plan | 999 | per month | (Part 3.6) | For creators |
| `plan-business` | Creative | Business Plan | 1399 | per month | (Part 3.6) | For businesses |
| `edit-starter` / `edit-growth` / `edit-scale` | Creative | Video Editing: Starter / Growth / Scale | 699 / 999 / 1449 | per month | (Part 3.6 table) | Growth: Most booked |
| `design-starter` / `design-growth` / `design-scale` | Creative | Graphic Design: Starter / Growth / Scale | 399 / 599 / 799 | per month | (Part 3.6 table) | Growth: Most booked |
| `wp-single` / `wp-multi` / `wp-shop` | Web | WordPress: Single Page / Multi-Page / E-commerce | 699 / 1199 / 2900 | one-time | (Part 3.7) | |
| `cc-single` / `cc-multi` / `cc-shop` | Web | Custom-Coded: Single Page / Multi-Page / E-commerce | 999 / 1899 / 4500 | one-time | (Part 3.7) | |
| `care-monthly` | Web | Monthly Care | 229 | per month | (Part 3.7) | |
| `seo-growth` / `seo-authority` | Web | SEO Growth / SEO Authority | 749 / 1299 | per month | (Part 3.7 table) | |

### 2.2 Business rules (enforced in code)
- **25% first-booking discount.** Allowed only on Portraits, Events, Real Estate and Video Shoots. Store this as `firstBookingEligible: true|false` on each package.
- **$100/hour floor.** Shoot packages store `hours`. During the build, check that `price × 0.75 ÷ hours ≥ 100` for every eligible package. Fail the build check, or warn me, if not.
- **Rush.** Never show a percentage. The wording is always: "Need it sooner? Tell us your deadline when you book. A rush fee applies to editing only."

### 2.3 Hidden sale display (strikethrough kept for the future)
- Every package has two optional fields, **`originalPrice`** and **`saleLabel`**. Both are empty now.
- When `originalPrice` is set, the card shows it crossed out above the price, in the current `sp-original` / `<del>` style, with `saleLabel` (for example "Holiday price") above it.
- This must work on every card format: GRID-3, GRID-2, GLOW-2, GLOW-4, FEATURE-2, COMPARE, COMPARE-2 and BAR.
- Write **`docs/PRICING_GUIDE.md`** in plain language:
  - how to change a price;
  - how to run a sale (fill `originalPrice` and `saleLabel`, then clear them after);
  - the 25% rule and the $100/hour rule.
- **Before** any price change, run `git tag pre-pricing-update`. To go back: `git checkout pre-pricing-update`.

### 2.4 Shared components (`components/pricing/`)

| Component | Format | Purpose |
|---|---|---|
| `PricingSection` | `svc-section` + `svc-header` | Wraps every section: id, `h2` with `[[ ]]`, intro text |
| `PriceCard` | GRID-3 / GLOW / FEATURE variants | Reads a package from `data/pricing.ts`. Handles badge, sale display and the "Book this" button |
| `CompareTable` | COMPARE / COMPARE-2 | Columns and rows passed in, with ARIA table roles |
| `InfoBar` | BAR | Title, text, and either a price or a button |
| `TextCard` | TEXT-CARD | A title, a tick list and an optional cross list |
| `NoteBox` | NOTE | A short note or offer text |
| `BookingSteps` | STEPS | Numbered steps |
| `PricingFaq` | FAQ | Renders the questions and outputs matching FAQPage JSON-LD |
| `BookPopup` | NEW dialog | Part 2.5 |
| `PortfolioStrip` | Reuse the existing `GallerySection` / `VideoGallerySection` | Max 6 items, lazy-loaded, posters on video |

### 2.5 "Book this" pop-up (`BookPopup`)
Opened by every "Book this" button. The package is passed in.

- **Heading:** How would you like to start?
- **Line under the heading:** You picked: **[package name] · [price]**
- **Option 1: Book a free 20-min call**
  - Text: Talk it through with us and get a written quote.
  - Button: **Pick a time**, which opens the existing Cal.com popup (`CalLink`). Fallback link: https://cal.com/drishyam/discovery-call
- **Option 2: Send your requirements**
  - Text: Tell us the details and we'll reply within 12 hours with a quote.
  - Fields, all with visible labels:
    - First name
    - Last name
    - Email
    - Phone (optional)
    - Package (pre-filled, can be changed)
    - Date (optional)
    - Location in Tampa Bay (optional)
    - Anything we should know?
  - Button: **Send requirements**
  - Sends to the existing `/api/contact` route. Keep all of the Phase 3 protection: HTML escaping, length limits, the honeypot and Turnstile. Extend the route to accept the new optional fields, with the same escaping and limits.
  - On success, show inside the pop-up: "Thanks, [first name]. We'll reply within 12 hours." (/thank-you is built later, in Phase 12.)
- **Line at the bottom:** Prefer WhatsApp? +1 813 965 7606 (link `https://wa.me/18139657606`)

### 2.6 Shared wording blocks

**OFFER** (NoteBox). Used on Portraits, Events, Real Estate, Video Shoots and the hub.
> **New here? 25% off your first booking.** Applies to one-time shoots and packages for new clients. Not valid on weddings, monthly plans or websites. Mention it when you book.

**STEPS: How booking works** (BookingSteps). `h2`: How booking [[works]]
1. **Free 20-minute call.** Tell us what you need. We'll suggest the right package.
2. **Written quote.** You get the price, what's included and the delivery date in writing.
3. **Book your date.** 50% to book, 50% after the shoot and before delivery.
4. **Delivery.** Final files arrive through Google Drive. We keep a backup for 30 days.

**GOOD TO KNOW** (TextCard, title "Good to know", placed directly under STEPS in the same section). Each page uses only the lines listed for it in Part 3:
- **Payment:** Zelle preferred. Cash and cards accepted.
- **Cancellation:** cancel at least one month before your date and your booking amount is refunded. Refunds need a stated reason.
- **Rush:** Need it sooner? Tell us your deadline when you book. A rush fee applies to editing only.
- **Travel:** included within 25 miles of Tampa. Further locations are quoted.
- **Revisions:** 2 rounds on one-time video projects.
- **Monthly plans:** cancel or pause with 30 days' notice.
- Links: Terms of Service · Refund Policy

**CTA** (CtaStrip, primaryAsCal)
- heading: Not sure which option [[fits]]?
- subheading: Book a free 20-minute call and we'll point you to the right one. No pressure, no obligation.
- primary: Book a free 20-min call
- secondary: Send us a message → /contact

### 2.7 Page skeleton (every service page, in this order)
1. `HeroSection`
2. `AnnouncementBanner`: only where Part 1.4 allows
3. Price section(s)
4. "What's included" / add-ons section (TextCard)
5. Cross-link NoteBox or InfoBar
6. Portfolio strip
7. How booking works + Good to know (one section)
8. FAQ
9. CTA

---

## PART 3: PAGES

### 3.1 Pricing hub: `/pricing` (new; replaces the current redirect)

**Meta**
- Title: Pricing: Photo, Video, Editing & Websites in Tampa
- Description: Clear prices for portraits, events, weddings, real estate, video shoots, editing, design, websites and SEO. Tampa-based team. Free 20-minute call.

**Hero**
- badge "Pricing · Tampa Bay"
- heading "Clear [[Pricing]]"
- description "Clear prices for photo, video, editing and websites. Tampa-based, globally proven."
- pills: Photo & Video (#photo-video) · Creative (#creative) · Web (#web) · How booking works (#booking) · FAQ (#faq)

**No AnnouncementBanner on the hub.**

**Section `#services`: "What do you [[need]]?"**
- Intro: Pick a service to see full packages, what's included and FAQs.
- Three groups. Each group has an `h3` and a GRID-3 of hub cards.
- **Hub card layout:**
  - `wd-package`: group label
  - `wd-name`: title (`h4`)
  - `wd-price`: price, with `wd-price-prefix` "from"
  - `wd-period`: unit
  - `wd-divider`
  - `wd-desc`: one line
  - `btn-outline` link "See prices", with hidden text naming the service
- Cards have no tick list.

**Group `h3` "Photo & Video" (`id="photo-video"`): 6 cards, so 2 full rows**

| Title | Price | Unit | One line | Link |
|---|---|---|---|---|
| Portraits & Personal Shoots | from $250 | per session | Headshots, seniors, graduation, couples and creator shoots. | /pricing/portraits |
| Events & Parties | from $399 | per event | Birthdays, proms, graduation parties, corporate events and concerts. Photo only, or photo and video. | /pricing/events |
| Weddings | from $800 | per wedding | Photo only, or photo and film with one or two shooters. | /pricing/weddings |
| Real Estate | from $279 | per listing | Listing photos, walkthrough video, aerials and twilight edits. | /pricing/real-estate |
| Hourly Video Shoots | from $175 | per hour | A camera operator and gear by the hour. You get the footage. | /pricing/video-shoots |
| **Not sure?** (6th card, `featured`) | n/a | n/a | Tell us what you're planning and we'll recommend a package. | Button `btn-solid` "Book a free call" (CalLink) |

**Group `h3` "Creative (monthly)" (`id="creative"`): 3 cards**

| Title | Price | One line | Link |
|---|---|---|---|
| Graphic Design | from $399/mo | Social posts, ads, thumbnails and photo retouching. | /pricing/creative#graphic-design |
| Video Editing | from $699/mo | Reels, YouTube, podcasts and ads, edited every month. | /pricing/creative#video-editing |
| Monthly Content Plans | from $999/mo | A monthly shoot plus editing and design in one plan. | /pricing/creative#monthly-plans |

**Group `h3` "Web" (`id="web"`): 3 cards**

| Title | Price | One line | Link |
|---|---|---|---|
| Websites | from $699 | WordPress or custom-coded, from one page to online stores. | /pricing/website-seo#websites |
| SEO | from $749/mo | Monthly local SEO so Tampa customers can find you. | /pricing/website-seo#seo |
| Website Care | $229/mo | Updates, backups, security and small edits. | /pricing/website-seo#maintenance |

All hub prices are read from `data/pricing.ts` (lowest price in each group).

**OFFER** NoteBox, directly under the services section.

**Section `#booking`:** STEPS + GOOD TO KNOW, with all lines.

**Section `#proof`: "Work clients come [[back]] for"**
- STATS row: 500+ shoots · 50+ clients · 4.9★ average rating · 95% client retention
- 2–3 real testimonials from `data/testimonials.ts`, using the existing `TestimonialCard`. Use the text exactly as written; never write new quotes.
- **No Google reviews button and no Google Business Profile link anywhere for now** (owner's decision).

**Section `#faq`: "Pricing [[questions]]"**
- **Can you build a custom package?** Yes. If nothing here fits, tell us what you need on a free call and we'll send a written quote.
- **Do you work outside Tampa?** We're based in Tampa and cover the Tampa Bay area. Travel within 25 miles of Tampa is included. Further locations are quoted. Editing, design, websites and SEO are done remotely for clients anywhere.
- **How does the 25% first-booking discount work?** New clients get 25% off their first one-time shoot or package: portraits, events, real estate or hourly video shoots. It doesn't apply to weddings, monthly plans or websites, and it can't be combined with other offers.
- **How do I pay?** Zelle is preferred. We also take cash and cards. Most projects are 50% to book and 50% before delivery. Weddings are paid in four parts.
- **Is my booking amount refundable?** Yes, if you cancel at least one month before your date and give a reason. See our Refund Policy for details.
- **How will I receive my files?** Through a Google Drive link. We keep a backup for 30 days after delivery.

**CTA**

**Old-link handling (client-side, on this page only).** On load, read `location.hash`:

| Old hash | Send to |
|---|---|
| `#photoshoots` | /pricing/portraits |
| `#events` | /pricing/events |
| `#real-estate` | /pricing/real-estate |
| `#photo-video-shoots` or `#social-content` | /pricing/video-shoots |
| `#special` | /pricing/creative#monthly-plans |

---

### 3.2 Portraits: `/pricing/portraits`

**Meta**
- Title: Portrait & Personal Photo Shoot Prices in Tampa
- Description: Portrait, headshot, senior and graduation photo sessions in Tampa from $250. Edited photos included. 1, 2 or 3-hour sessions.

**Hero**
- badge "Portraits · Tampa Bay"
- heading "Portrait & Personal [[Shoots]]"
- description "Headshots, senior portraits, graduation, couples, family and creator shoots, with edited photos included in every session."
- pills: Sessions · What's included · FAQ

**AnnouncementBanner**: yes, if switched on.

**Section `#sessions`: "Choose your [[session]]"**
- Intro: Every session includes edited photos. You get every strong shot from your session, edited, not a fixed small number. Change outfits and move between locations as often as your time allows.
- **GRID-3:** `portrait-1h`, `portrait-2h` (featured, badge "Most booked") and `portrait-3h`.
  - `wd-package`: "Session"
  - `wd-period`: "up to N hour(s) · one-time"
  - tick list: the inclusions from 2.1
  - Button: `btn-solid` "Book this" on the featured card, `btn-outline` on the others.
- One line under the grid (`wd-footnote`): Outfits and locations are up to you: as many as fit in your time. Photo counts depend on the shoot. We deliver every good, non-repeated shot, edited.

**OFFER** NoteBox.

**Section `#included`: "What every session [[includes]]"**
- TextCard, tick list:
  - Professional camera and lighting gear
  - Posing direction throughout
  - As many outfits and locations as fit in your time
  - Edited, high-resolution photos
  - Delivery by Google Drive within 5–7 business days
  - Free 20-minute planning call
- Then a sub-title "Add-ons" and a plain list:
  - **Extra hour:** quoted at booking
  - **Rush delivery:** tell us your deadline. A rush fee applies to editing.
  - **Travel beyond 25 miles of Tampa:** quoted
  - **Studio rental:** paid by the client, if you want a studio
- NoteBox: "Posed photos of one person or a small group, up to 3 hours: you're in the right place. Covering an occasion with guests, like a graduation party or prom? **See Event pricing →**"

**Portfolio strip:** 6 portrait images.

**Section `#booking`:** STEPS + GOOD TO KNOW (payment, cancellation, rush, travel).

**Section `#faq`: "Portrait [[questions]]"**
- **How many photos will I get?** It depends on the shoot, but typically 40–50 edited photos for 1 hour, 60–80 for 2 hours and 80–100 for 3 hours. We deliver every strong shot, edited, and leave out repeats.
- **Can I change outfits or locations?** Yes, as many times as your session allows. There's no fixed limit on outfits or locations, only on time.
- **Where do we shoot?** Anywhere in the Tampa Bay area: a park, a downtown street, your home or a studio you book. We can suggest spots on the planning call. Studio rental, if needed, is paid by the client.
- **Can we shoot a group, like graduation friends?** Yes. Small groups fit in a session. For a party or event with guests, see our Event pricing.
- **When do I get my photos?** Within 5–7 business days, through Google Drive, and often sooner. Need them by a set date? Tell us your deadline when you book.
- **Do you offer the first-booking discount here?** Yes. New clients get 25% off their first session.

**CTA**

---

### 3.3 Events: `/pricing/events`

**Meta**
- Title: Event Photography & Videography Prices in Tampa
- Description: Event photo and video coverage in Tampa from $399. Birthdays, proms, graduation parties, corporate events and concerts. Photo only, or photos plus a highlight video.

**Hero**
- badge "Events · Tampa Bay"
- heading "Event [[Coverage]]"
- description "Photos, or photos and video, for birthdays, proms, graduation parties, corporate events, launches and concerts."
- pills: Photo + video · Photo only · Delivery · FAQ

**AnnouncementBanner**: yes, if switched on.

**Section `#photo-video`: "Photo + video [[coverage]]"**
- Intro: Edited photos plus a highlight video. Video length is agreed with you on the call.
- **GRID-3:** `event-starter`, `event-growth` (featured, "Most booked") and `event-premium`. `wd-package`: "Package".

**Section `#photo-only`: "Just need [[photos]]?"**
- Intro: Photo-only coverage, all photos edited.
- **GRID-2:** `event-photo-2h` and `event-photo-4h`. `wd-package`: "Photo only".
- `wd-footnote` under it: Need a second shooter or longer coverage? We'll quote it. A short overrun of up to 20 minutes is on us.

**OFFER** NoteBox.

**Section `#delivery`: "Delivery and [[add-ons]]"**
- TextCard "Delivery", tick list:
  - Edited photos within 7 days
  - Highlight video within 10–14 days
  - Delivered through Google Drive
- Sub-title "Add-ons":
  - **Second shooter:** quoted
  - **Extra time:** up to 20 minutes free; beyond that, charged by the hour, confirmed with you first
  - **Aerial footage:** by a licensed FAA Part 107 partner, quoted separately
  - **Rush delivery:** tell us your deadline. A rush fee applies to editing.
- NoteBox: "Getting married? **See Wedding pricing →** · Just need a camera operator and the footage? **See Hourly video shoots →**"

**Portfolio strip:** event and concert photos and clips.

**Section `#booking`:** STEPS + GOOD TO KNOW (payment, cancellation, rush, travel).

**Section `#faq`: "Event [[questions]]"**
- **Do packages include both photos and video?** Our photo + video packages include edited photos and a highlight video. The bigger ones add social cutdowns and a full recap film.
- **Can I book photos only?** Yes. Our photo-only packages cover 2 or 4 hours with all photos edited. Want video too? Choose a photo + video package.
- **What if my event runs longer than planned?** Events run late, and we plan for it. If yours runs up to 20 minutes over, there's no extra charge. Beyond that, we can stay longer if our schedule allows. Extra time is charged by the hour, and we'll always check with you before we continue. If we have another booking right after yours, we'll tell you in advance, so you know we can't extend that day.
- **Can you cover large events and concerts?** Yes. Our team has covered concerts of 1,000–5,000 people and multi-camera stage shows. For large events, we'll quote a second shooter.
- **How soon will I get my photos and video?** Photos within 7 days and the highlight video within 10–14 days, through Google Drive. Need it sooner? A rush fee applies to editing.
- **Do you offer drone shots?** Yes, through a licensed FAA Part 107 partner, quoted separately. Some venues don't allow drones, so we check first.
- **Is there a first-booking discount?** Yes. New clients get 25% off their first event package.

**CTA**

---

### 3.4 Weddings: `/pricing/weddings`

**Meta**
- Title: Wedding Photography & Videography Prices in Tampa
- Description: Tampa wedding photo and film packages from $800. Photo only, solo photo + film, or a two-person team. 4 or 8 hours, everything edited.

**Hero**
- badge "Weddings · Tampa Bay"
- heading "Wedding [[Packages]]"
- description "Photo only, or photo and film. One shooter or a two-person team. 4 or 8 hours of coverage, and everything is edited."
- pills: Photo Only · Photo + Film Solo · Photo + Film Team · Compare · Payment plan · FAQ

**No AnnouncementBanner and no OFFER** on this page. **No "Most booked" badge anywhere** on this page.

**Section `#packages`: "Choose your [[coverage]]"**
- Intro: Choose how many people you want and how long. Every package is fully edited.
- Three groups. Each has an `h3`, a one-line sub-text, and a **GLOW-2** pair (4 hours on the left, 8 hours on the right):
  - `id="photo-only"`, `h3` "Photo Only", sub "1 photographer": `wed-photo-4h`, `wed-photo-8h`
  - `id="solo"`, `h3` "Photo + Film Solo", sub "1 person shooting both photo and video": `wed-solo-4h`, `wed-solo-8h`
  - `id="team"`, `h3` "Photo + Film Team", sub "1 photographer + 1 videographer": `wed-team-4h`, `wed-team-8h`
- Card layout (GLOW-2):
  - `shoot-label`: the group name
  - `shoot-name`: "4 Hours" / "8 Hours"
  - `shoot-price`
  - `shoot-price-note` "one-time"
  - `shoot-divider`
  - tick list
  - "Book this" button
- Line under the last pair: Need extra hours or a second day (mehndi, sangeet, reception)? We'll quote it.

**Section `#compare`: "Compare [[packages]]"** (COMPARE, 3 columns, no featured column)

Header cards: Photo Only, from $800 · Photo + Film Solo, from $1,500 · Photo + Film Team, from $2,500

| Row | Photo Only | Solo | Team |
|---|---|---|---|
| People on the day | 1 photographer | 1 person, photo + video | Photographer + videographer |
| 4 hours | $800 | $1,500 | $2,500 |
| 8 hours | $1,500 | $2,500 | $3,500 |
| Edited photos | ✓ (about 200–400) | ✓ | ✓ |
| All raw photo files | ✓ | ✓ | ✓ |
| Instagram-ready carousel set | ✓ | ✓ | ✓ |
| Highlight film | ✗ | ✓ | ✓ |
| Full wedding film | ✗ | ✓ | ✓ |
| Social media reel | ✗ | ✓ | ✓ |
| Photo and video covered at every moment | ✗ | ✗ | ✓ |

CTA row: "Book this", opening the pop-up with that group pre-filled.

**Section `#payment`: "A payment plan that follows your [[wedding]]"**
- STEPS (4):
  1. **20%** to book your date
  2. **30%** as your date gets close
  3. **30%** after the wedding
  4. **20%** on delivery
- One line below: Zelle preferred. Cash and cards accepted.

**Section `#delivery`: "Delivery and [[add-ons]]"**
- TextCard "Delivery", tick list:
  - Edited photos 7–10 days after the wedding
  - Wedding films 3–4 weeks after the wedding
  - Delivered through Google Drive
- "Add-ons":
  - **Extra hours** or **multi-day events** (mehndi, sangeet, reception): quoted
  - **Aerial footage:** by a licensed FAA Part 107 partner, quoted separately
  - **Rush delivery:** a rush fee applies to editing

**Portfolio strip:** wedding photos and film clips. No names unless I've confirmed permission.

**Section `#booking`:** GOOD TO KNOW only (cancellation, travel). Use the wedding payment plan above, not the standard STEPS.

**Section `#faq`: "Wedding [[questions]]"**
- **What's the difference between Solo and Team?** Solo is one person switching between photo and video. Team is a dedicated photographer and a dedicated videographer, so both are covered at every moment, from two angles.
- **How many photos will we get?** Usually about 200–400 edited photos, depending on the length of the day and the number of guests.
- **Do you shoot multi-day weddings?** Yes. We've covered South Asian weddings with several events. Tell us the schedule and we'll quote each day.
- **When do we get everything?** Edited photos in 7–10 days and films in 3–4 weeks, through Google Drive.
- **How do we book our date?** Pay 20% to hold the date. The rest follows the four-part plan above.
- **What if we have to cancel?** If you cancel at least one month before the wedding and give a reason, your booking amount is refunded. See our Refund Policy.
- **Does the first-booking discount apply?** No. Wedding packages are already priced as packages, so the 25% offer doesn't apply.

**CTA**

---

### 3.5 Real estate: `/pricing/real-estate`

**Meta**
- Title: Real Estate Photography & Video Prices in Tampa
- Description: Tampa real estate photography from $279. MLS-ready photos in 1 business day, walkthrough video, aerials via a licensed partner, twilight edits and virtual staging.

**Hero**
- badge "Real Estate · Tampa Bay"
- heading "Real Estate Photo & [[Video]]"
- description "MLS-ready listing photos, walkthrough video and aerials for Tampa Bay agents and homeowners."
- pills: Packages · For agents · FAQ

**AnnouncementBanner**: yes, if switched on.

**Section `#packages`: "Listing [[packages]]"**
- Intro: Photos in 1 business day. Video in 2–3 business days.
- **GRID-3:** `re-starter`, `re-growth` (featured, "Most booked") and `re-premium`. `wd-package`: "Package"; `wd-period`: "per listing".
- `wd-footnote`: Prices are for homes up to 3,000 sq ft. Larger homes and commercial properties are quoted.

**OFFER** NoteBox.

**Section `#add-ons`: "Add-[[ons]]"**
- TextCard list:
  - **Extra virtual staging:** quoted per room
  - **Rush delivery:** a rush fee applies to editing
  - **Larger properties:** quoted

**Section `#agents`: InfoBar (BAR)**
- `maint-name` "For agents"
- `maint-title` "Shooting listings every month?"
- `maint-desc` "Agents and teams with regular listings can get a standing rate."
- Right column: button "Ask about a standing rate", opening the pop-up with package "Real estate: agent rate".

**Portfolio strip:** listing photos plus a walkthrough clip (or a still from it).

**Section `#booking`:** STEPS + GOOD TO KNOW (payment, cancellation, rush, travel).

**Section `#faq`: "Real estate [[questions]]"**
- **How fast do I get the photos?** Edited photos within 1 business day. Videos within 2–3 business days.
- **Are the photos ready for the MLS?** Yes. We deliver MLS-ready sizes, plus full-resolution files for print and web.
- **Who flies the drone?** A licensed FAA Part 107 partner. We arrange it and handle the airspace checks. Aerials are included in Premium.
- **What should the homeowner do before the shoot?** Clear counters, turn on all lights, open blinds and move cars from the driveway. We'll send a short checklist when you book.
- **Do you work with agents regularly?** Yes. Agents with steady listings can ask about a standing rate.
- **Is there a first-booking discount?** Yes. New clients get 25% off their first listing.

**CTA**

---

### 3.6 Hourly video shoots: `/pricing/video-shoots`

**Meta**
- Title: Hourly Video Shoot Prices in Tampa
- Description: Hire a Tampa camera operator by the hour from $175. 4K camera, gimbal, tripod and pro mic included. Footage delivered by Google Drive. Editing optional.

**Hero**
- badge "Video Shoots · Tampa Bay"
- heading "Hourly Video [[Shoots]]"
- description "A camera operator and pro gear by the hour. You get all the footage. Add editing if you need it."
- pills: Hourly rates · Content production · FAQ

**AnnouncementBanner**: yes, if switched on.

**Section `#rates`: "Pick your [[time]]"**
- **GLOW-4** (2×2): `video-1h`, `video-2h` (featured, `shoot-inline-badge` "Most booked"), `video-4h` and `video-8h`.
- Card layout:
  - `shoot-label` "Package"
  - `shoot-name` (Quick / Standard / Half-Day / Full-Day)
  - `shoot-duration` (1 Hour / 2 Hours / 4 Hours / 8 Hours)
  - `shoot-price`
  - `shoot-price-note` "footage only · one-time"
  - `shoot-divider`
  - `shoot-equipment`: the "best for" line
  - "Book this" button
- `shoot-delivery-note` under the grid:
  - **Gear included:** Sony 10-bit 4K camera, gimbal, tripod, pro mic.
  - **Delivery:** all footage shared through Google Drive.
  - **Add-ons quoted separately:** editing, extra camera, aerial footage by a licensed partner, rush delivery (rush fee on editing).

**OFFER** NoteBox.

**Section `#content-production`: "Have a content plan? We'll [[shoot it]]."**
- Move the existing "Social Media Content Production" section here, keeping its current layout. New wording:
  - Intro: We work best with brands and creators who know what they want to make, or who want help planning it.
  - "How it works":
    1. You share your content plan or ideas.
    2. We agree on location, formats and references.
    3. We shoot it.
    4. Optional: we edit and deliver the final videos.
  - "What we shoot":
    - Reels, Shorts and TikToks
    - Brand story videos
    - Product shoots
    - Talking-head and podcast setups
- InfoBar under it:
  - `maint-name` "Monthly"
  - `maint-title` "Shooting every month?"
  - `maint-desc` "Our Monthly Content Plans include a 2-hour shoot plus editing and design."
  - Right column: "from $999/mo" and a link "See monthly plans" → /pricing/creative#monthly-plans

**Portfolio strip:** reels, podcast and brand clips.

**Section `#booking`:** STEPS + GOOD TO KNOW (payment, cancellation, rush, travel).

**Section `#faq`: "Video shoot [[questions]]"**
- **Is editing included?** No. Hourly shoots give you the footage. Add editing per video, or choose a monthly editing plan.
- **What gear do you bring?** A Sony 10-bit 4K camera, a gimbal, a tripod and a pro microphone. Need a second camera or lights? Ask and we'll quote it.
- **How do I get the footage?** Through a Google Drive link after the shoot. We keep a backup for 30 days.
- **Can you shoot podcasts?** Yes. We've shot and edited 40+ podcast episodes. We'll set up the cameras and audio for your space.
- **Is there a first-booking discount?** Yes. New clients get 25% off their first shoot.

**CTA**

---

### 3.7 Creative: `/pricing/creative` (existing page, restructured)

**Meta**
- Title: Video Editing & Graphic Design Monthly Plans
- Description: Monthly video editing from $699, graphic design from $399, or a full content plan with a monthly Tampa shoot from $999. Unlimited requests, one at a time.

**Hero**
- badge "Monthly plans"
- heading "Editing, Design & [[Content Plans]]"
- description "Send unlimited requests. We work through them in order, with clear turnaround times."
- pills: Monthly Content Plans · Video Editing · Graphic Design · How "unlimited" works · FAQ

**Remove from this page:**
- the AnnouncementBanner
- the "Video Shoots: Project Based" section ($349/$549)

**Section `#monthly-plans`: "Monthly Content [[Plans]]"**
- Intro: A shoot, editing and design in one monthly price.
- **FEATURE-2** (existing `sp-card` design):
- **Card `plan-creator`**
  - `sp-badge` "For creators"
  - `sp-name` "Creator Plan"
  - `sp-price` $999
  - `sp-period` "per month"
  - Sub-title "What's included", tick list:
    - 2-hour shoot each month (Tampa Bay)
    - 1 video editing request and 1 design request at a time
    - Unlimited requests; unlimited revisions within scope
    - Short-form videos (Reels, Shorts, TikTok)
    - Long-form videos (YouTube, podcasts)
    - Motion graphics and animation
    - Thumbnails and social graphics
    - Basic photo cleanup and retouching
    - Formatted for each platform
    - 24–48 business-hour turnaround per task
    - Priority queue
  - `sp-why` "Why creators choose it":
    - Keeps your content moving every week
    - Test and improve without extra costs
    - Made for influencers, YouTubers, coaches and personal brands
    - You create; we handle editing and design
- **Card `plan-business`**
  - `sp-badge` "For businesses"
  - `sp-name` "Business Plan"
  - `sp-price` $1,399
  - `sp-period` "per month"
  - Tick list:
    - 2-hour shoot each month (Tampa Bay)
    - 1 video editing request and 1 design request at a time
    - Unlimited requests; unlimited revisions within scope
    - Social videos, ads and promos
    - Motion graphics and animation
    - Social posts, banners and marketing graphics
    - Photo retouching
    - Monthly local SEO
    - Google Business Profile optimization
    - Google Maps visibility work
    - Monthly SEO report
    - 24–48 business-hour turnaround per task
    - Priority queue
  - `sp-why` "Why businesses choose it":
    - Content and search visibility in one plan
    - No need to manage several freelancers
    - Helps customers find you, trust you and contact you
    - A monthly report shows exactly what was done
- `sp-clarity` under both cards: Cancel or pause with 30 days' notice. Unused shoot time doesn't carry over to the next month.

**Section `#video-editing`: "Video Editing: Monthly [[Plans]]"**
- Intro: Unlimited requests. Clear turnaround. Consistent quality.
- **COMPARE** (existing `pt-*`):
  - Header cards: Starter $699/mo, "1 active request" · Growth $999/mo, "2 active requests" (featured, `pt-badge` "Most booked") · Scale $1,449/mo, "3 active requests"
  - Rows:

| Row | Starter | Growth | Scale |
|---|---|---|---|
| Unlimited requests | ✓ | ✓ | ✓ |
| Unlimited revisions within scope | ✓ | ✓ | ✓ |
| Short-form edits (Reels, Shorts) | ✓ | ✓ | ✓ |
| Long-form edits (YouTube, podcasts) | ✓ | ✓ | ✓ |
| Motion graphics and animation | ✓ | ✓ | ✓ |
| Ads, promos, social content | ✓ | ✓ | ✓ |
| Formatted for each platform | ✓ | ✓ | ✓ |
| Queue priority | `pt-priority` std "Standard" | high "High" | top "Top" |
| Turnaround per task | 3–4 business days | 24–48 business hours | 24–48 business hours |
| Cancel or pause | 30 days' notice | 30 days' notice | 30 days' notice |

  - CTA row: "Book this" on each column.
  - `pt-note`: **Turnaround:** depends on length and complexity: footage quality, style, pacing and effects.
  - Delete these rows: "Senior Editor Review", "Same Day Revisions", "Cancel or Pause Anytime".

**Section `#graphic-design`: "Graphic Design + Photo Editing: Monthly [[Plans]]"**
- Intro: Clean, on-brand design every month.
- **COMPARE:**
  - Header cards: Starter $399/mo, 1 active · Growth $599/mo, 2 active (featured, "Most booked") · Scale $799/mo, 3 active
  - Rows:

| Row | Starter | Growth | Scale |
|---|---|---|---|
| Unlimited design requests | ✓ | ✓ | ✓ |
| Unlimited revisions within scope | ✓ | ✓ | ✓ |
| Social media posts and carousels | ✓ | ✓ | ✓ |
| Ads, banners, thumbnails | ✓ | ✓ | ✓ |
| Photo retouching and cleanup | ✓ | ✓ | ✓ |
| Brand consistency support | ✓ | ✓ | ✓ |
| Queue priority | Standard | High | Top |
| Turnaround per task | 2–3 business days | 24–48 business hours | 24–48 business hours |
| Cancel or pause | 30 days' notice | 30 days' notice | 30 days' notice |

  - Delete the row "Dedicated Design Lead" and the line "not outsourced".

**Section `#unlimited`: "How \"unlimited\" [[works]]"**
- Intro: No fine print. Here's exactly what you get.
- **TEXT-CARD**, tick list:
  - Send as many requests as you like. They wait in your queue.
  - We work on 1, 2 or 3 active requests at a time, depending on your plan.
  - Turnaround applies to each active request.
  - Revisions are unlimited within the original request's scope.
  - Motion graphics and animation are included.
- Cross list ("Not included"):
  - 3D, heavy VFX and film-level production
  - Source files, unless agreed in writing
  - Abuse of "unlimited": very high volume may slow the queue (fair use)

**Portfolio strip:** editing and design samples.

**Section `#booking`:** GOOD TO KNOW only (payment, monthly plans). **No OFFER.**

**Section `#faq`: "Plan [[questions]]"**
- **What does "unlimited requests" mean?** You can send as many requests as you want. We work on 1, 2 or 3 at a time, depending on your plan, and move to the next one as each is finished.
- **How many revisions do I get?** Unlimited revisions within the scope of the original request. A new idea or a big change counts as a new request.
- **Do the plans include motion graphics and animation?** Yes. Motion graphics and animation are included. 3D, heavy VFX and film-level production are not.
- **Who does the editing and design?** Our own team of editors and designers in India and Canada, led from Tampa. Work isn't handed to random freelancers.
- **How do I send requests?** When you join, we walk you through it step by step: how to send requests, share files and track progress. Just get in touch to start.
- **Can I pause or cancel?** Yes, with 30 days' notice.
- **Is the monthly shoot included in every plan?** Only in the Creator and Business Content Plans: 2 hours a month in Tampa Bay. Editing-only and design-only plans don't include a shoot.

**CTA**

---

### 3.8 Website & SEO: `/pricing/website-seo` (existing page, updated)

**Meta**
- Title: Website Design & SEO Prices in Tampa
- Description: WordPress websites from $699, custom-coded sites from $999, website care at $229/month and local SEO from $749/month. Clear prices, no hidden fees.

**Hero**
- keep the badge
- heading "Websites & [[SEO]]"
- description "WordPress and custom-coded websites built to load fast, plus monthly local SEO so customers can find you."
- pills: WordPress · Custom-Coded · Website Care · SEO · FAQ

**No AnnouncementBanner and no OFFER.**

**Section `#websites`: "WordPress [[Websites]]"**
- Intro: Faster launch. Easy to update yourself.
- **GRID-3:**
  - `wp-single` $699: `wd-desc` "One-page site. Theme customization. Mobile-friendly."
  - `wp-multi` $1,199: `wd-period` "5–7 pages · one-time"; `wd-desc` "Custom page layouts. Mobile-friendly. Basic on-page SEO."
  - `wp-shop` $2,900: `wd-desc` "WooCommerce store setup. Checkout and payment gateway setup. Mobile-friendly."

**Section `#custom`: "Custom-Coded [[Websites]]"**
- Intro: Built from scratch for speed, growth and custom features.
- **GRID-3:**
  - `cc-single` $999: "Custom-coded one-page site. Fast loading."
  - `cc-multi` $1,899: "5–7 pages. Custom layout and responsive structure. Basic on-page SEO."
  - `cc-shop` $4,500: "Custom online store. Checkout and payment gateway setup. Built to grow with your catalog."
- **FOOTNOTES**, shown once under the custom grid and covering both sections. Heading "Both website types include":
  - ✔ 2 months of post-launch maintenance
  - ✔ Setting the site up on your hosting and connecting your domain
  - ✖ Domain name and hosting plan are paid by you. We'll recommend options.
  - ✖ Payment gateway setup on Single and Multi-Page sites is billed separately. It's included in E-commerce.
- Delete the old separate footnote lists, which disagreed with each other.

**Section `#maintenance`: "Website [[Care]]"**
- **BAR:**
  - `maint-name` "Ongoing plan"
  - `maint-title` "Monthly Care"
  - `maint-desc` "Updates, backups, security monitoring, bug fixes and small text and image edits."
  - Price "$229/mo"
  - `maint-period` "cancel with 30 days' notice"

**Section `#seo`: "Local SEO: Monthly [[Plans]]"**
- Intro: Built for local visibility: more calls, more directions and more customers from Google.
- **COMPARE-2** (existing `seo-*`): SEO Growth $749/mo ("From" removed) · SEO Authority $1,299/mo

| Row | Growth | Authority |
|---|---|---|
| On-page SEO | Up to 10 pages | Up to 25 pages |
| Keyword research | ✓ | ✓ |
| Technical SEO | Basic | Advanced |
| Google Business Profile optimization | ✓ | ✓ |
| Google Maps visibility | ✓ | ✓ |
| Content optimization | ✗ | ✓ |
| Link strategy | ✗ | ✓ |
| Competitor tracking | ✗ | ✓ |
| Monthly SEO report | ✓ | ✓ |

- `seo-note`: Every month you get a report on tasks completed, pages optimized and changes in visibility. Cancel with 30 days' notice. SEO takes months to show results; we don't promise rankings.

**Portfolio:** InfoBar "See websites we've built" → /portfolio/web.

**Section `#booking`:** GOOD TO KNOW (payment, cancellation, monthly plans).

**Section `#faq`: "Website & SEO [[questions]]"**
- **WordPress or custom-coded: which should I choose?** WordPress is faster to launch and easy to edit yourself. Custom-coded sites load faster and suit custom features. We'll recommend one on a free call.
- **How long does a website take?** Usually 1–2 weeks for a single page and 3–6 weeks for multi-page and online stores, once we have your content.
- **Do I own my website?** Yes. Once it's paid in full, the site and its content are yours.
- **Are domain and hosting included?** You pay for your domain and hosting directly, so they stay in your name. We set everything up and connect it.
- **How long until SEO shows results?** Local SEO usually takes 3–6 months to show clear results. We report progress every month and never promise a #1 ranking.
- **Is there a first-booking discount?** No. Websites and SEO plans are excluded from the 25% offer.

**CTA**

---

## PART 4: SITE-WIDE CHANGES

1. **Redirects.**
   - Remove the current `/pricing → /pricing/creative` redirect (in `next.config.ts`) and `app/pricing/page.tsx`'s redirect. `/pricing` becomes the hub.
   - Add a permanent redirect `/pricing/photography-videography → /pricing`. Old hashes are handled on the hub (3.1).
2. **Navigation (`components/Navbar.tsx`).**
   - "Pricing" is a link to /pricing, with a separate chevron button that opens a dropdown. The button has `aria-expanded` and `aria-controls`. Esc closes it. It also opens on hover on desktop.
   - Dropdown groups:
     - **Photo & Video:** Portraits · Events · Weddings · Real Estate · Video Shoots
     - **Creative:** Editing & Design · Monthly Content Plans
     - **Web:** Websites & SEO
   - Mobile: "Pricing" links to the hub, with the same items as an expandable list.
3. **Footer.** All 8 pricing links.
4. **Sitemap.** Add the 6 new URLs, with fixed dates. Remove photography-videography.
5. **SEO on every page.**
   - Its own canonical, title, description and Open Graph (from this spec).
   - A `Service` JSON-LD with `provider` pointing to `https://www.drishyammedia.com/#organization` and `offers` from `data/pricing.ts`.
   - No ratings in schema.
   - FAQPage JSON-LD that matches the visible FAQ.
6. **Internal links.** Update homepage service cards, the Tampa page, the blog CTAs and any `/pricing/photography-videography#…` link to point to the new pages.
7. **Old file.** Delete `app/pricing/photography-videography/page.tsx` once the redirect works (the git tag `pre-pricing-update` keeps a copy).

---

## PART 5: DECISIONS (all settled)
1. Event photo-only prices: **$399 for 2 hours, $699 for 4 hours.** Confirmed.
2. Wedding Solo and Team packages **include all raw photo files and the Instagram-ready carousel set**. Confirmed.
3. Banner: change "40%" to "25%" only; no other wording changes (1.4).
4. Google Business Profile: **not added anywhere for now.**

No open items remain. If something isn't covered, decide in line with this spec and log it in FIX_LOG.

---

## PART 6: PROMPTS TO PASTE INTO CLAUDE CODE (one per session, `/clear` between them)

### Phase 7A: Prices, data file, sale switch (no new pages)
```
Phase 7A. Read docs/SITE_FACTS.md, docs/FIX_LOG.md and docs/PRICING_SPEC.md first. PRICING_SPEC is the source of truth for prices and wording.
For this phase, the SITE_FACTS working rule "list changes and wait for my OK" does not apply.
Do ONLY this:
1. Run git status. If clean, create tag "pre-pricing-update".
2. Create data/pricing.ts with every package in PRICING_SPEC 2.1, including hours, unit, inclusions, badge, firstBookingEligible, and empty originalPrice and saleLabel (2.2, 2.3).
3. Make the EXISTING pages (app/pricing/photography-videography, creative, website-seo) read prices from data/pricing.ts and show the new prices and inclusions, keeping their current layout. Add the hidden sale display (2.3) to every card type on those pages.
4. Remove from the existing pages: all 30-minute options, the creative page's $349/$549 shoots, every "$75" (including the Tampa FAQ and its JSON-LD), the creative meta "$249/month", "Introductory Pricing — Limited Time (30% Off)", every strikethrough price, and every phrase in PRICING_SPEC 1.5.
5. Add a check that warns if any firstBookingEligible package is under $100/hour after 25% off.
6. AnnouncementBanner: change "40%" to "25%" only and no other words. Leave its "return null;" line as it is (1.4).
7. Write docs/PRICING_GUIDE.md (2.3).
Everything is approved: do not ask me anything or wait for approval, just do the work. After: npm run build, npm run lint, update FIX_LOG, commit "Phase 7A: pricing data and prices". Never push.
```

### Phase 7B: Shared components + pricing hub
```
Phase 7B. Read docs/SITE_FACTS.md, docs/FIX_LOG.md and docs/PRICING_SPEC.md first.
For this phase, the SITE_FACTS working rule "list changes and wait for my OK" does not apply. If something isn't covered, decide in line with the spec and log it in FIX_LOG.
1. Build the shared components in components/pricing/ exactly as PRICING_SPEC 2.4–2.7, reusing the existing classes in 1.3. New CSS only for: wd-card.featured, webdev-grid--two, STEPS, FAQ accordion and BookPopup, all built from existing tokens in app/pricing/pricing.css.
2. Apply the accessibility rules in 1.2 to these components, including the contrast fixes.
3. BookPopup: extend /api/contact for the new optional fields with the same escaping, length limits, honeypot and Turnstile as Phase 3. Test it locally without spamming real addresses.
4. Build the hub at /pricing (PRICING_SPEC 3.1), including the old-hash handling. Remove the /pricing → /pricing/creative redirect.
Everything is approved: do not ask me anything or wait for approval, just do the work. After: build, lint, check keyboard-only use of the pop-up and the FAQ, update FIX_LOG, commit "Phase 7B: pricing components and hub". Never push.
```

### Phase 7C: The service pages
```
Phase 7C. Read docs/SITE_FACTS.md, docs/FIX_LOG.md and docs/PRICING_SPEC.md first.
For this phase, the SITE_FACTS working rule "list changes and wait for my OK" does not apply. If something isn't covered, decide in line with the spec and log it in FIX_LOG.
Using only the components from 7B, build or update these pages exactly as PRICING_SPEC Part 3, with all wording, card formats, badges, sections, FAQs and meta:
/pricing/portraits (3.2), /pricing/events (3.3), /pricing/weddings (3.4), /pricing/real-estate (3.5), /pricing/video-shoots (3.6), /pricing/creative (3.7), /pricing/website-seo (3.8).
Rules: the banner only where 1.4 allows; no "Most booked" on weddings; no video lengths; no limits on outfits or locations on portrait cards; every price comes from data/pricing.ts.
Everything is approved: do not ask me anything or wait for approval, just do the work. Do one page at a time and run a build after each page. At the end: lint, check each page at 375px, 768px and 1280px, update FIX_LOG, commit "Phase 7C: pricing pages". Never push.
```

### Phase 7D: Navigation, redirects, SEO and final check
```
Phase 7D. Read docs/SITE_FACTS.md, docs/FIX_LOG.md and docs/PRICING_SPEC.md first.
For this phase, the SITE_FACTS working rule "list changes and wait for my OK" does not apply. If something isn't covered, decide in line with the spec and log it in FIX_LOG.
Do PRICING_SPEC Part 4:
- the redirect from /pricing/photography-videography
- the Navbar dropdown (accessible, as written)
- the footer links
- sitemap
- per-page canonical, title, description and OG
- Service and FAQPage JSON-LD
- every internal link updated
Delete the old photography-videography page file once the redirect works. Everything is approved: do not ask me anything or wait for approval, just do the work.
Then verify:
(1) every price on every page matches data/pricing.ts;
(2) the $100/hour check passes;
(3) no phrase from 1.5 appears on any pricing page;
(4) every link in nav, footer and pages works, including old hash links;
(5) every "Book this" opens the pop-up, and both options work;
(6) each page has one h1, correct heading order and readable contrast;
(7) build and lint have zero errors.
Update FIX_LOG with a summary and anything still open. Commit "Phase 7D: pricing navigation and QA". Never push.
```
