# Fresh Aura — Design & UX Audit Report

**Scope:** Visual design, brand expression, customer capture, UI/UX patterns, and content hierarchy.  
**Sources:** `website/src` components, global styles (`index.css`), `index.html`, and a **hands-on Playwright MCP session** (navigation, forms, tabs, mobile sheet, viewport resize, DOM queries) against `http://localhost:5173/`.  
**Date:** March 2026

---

## Executive summary

The site presents a **cohesive, modern service-business aesthetic**: cool blues, rounded cards, clear typography (Outfit + DM Sans), and a strong hero with dual paths (quote vs. phone). **Primary gaps** are **lead-capture plumbing** (form does not submit to a real backend), **limited social proof** (no reviews, logos, or outcomes), and **heading / semantics** issues (skipped heading levels) alongside IA/polish (logo link, OG image, duplicate top branding). Live testing confirmed **core flows work** (hero→tabs, validation, selects, mobile menu, successful submit UI), with **no console errors** observed during the session.

---

## 1. Visual identity & craft

### Strengths

- **Typography:** Clear hierarchy—Outfit for headings, DM Sans for body. Loads from Google Fonts with `preconnect`; weights cover UI needs without clutter.
- **Color system:** A defined brand scale (`brand-50`–`brand-900`) plus semantic tokens (foreground, muted, borders) keeps surfaces and forms consistent. Hero gradient (`from-brand-800 via-brand-700 to-brand-500`) reads “clean / sky / professional.”
- **Texture & depth:** Noise overlay on the quote sidebar “Why choose us?” card and wave dividers add subtle personality without noisy clutter.
- **Components:** Rounded-2xl cards, soft shadows (`shadow-xl shadow-brand-200/20`), and pill CTAs align with current SaaS/service-site expectations.
- **Motion:** `scroll-behavior: smooth`, fade-in-on-scroll sections, and restrained hover (e.g. scale on primary buttons) feel intentional rather than gimmicky.

### Risks / inconsistencies

- **`brand-800` (#678cc6)** skews **periwinkle / gray-purple** compared to the brighter blues in the hero; it works for footer and html overscroll but can feel **slightly off-brand** next to `brand-600` buttons. Worth one pass to ensure **hero → header scrolled state → footer** feel like one family.
- **Success state** after form submit uses **generic green** (`bg-green-100` / `text-green-600`). Functional but **not on-brand**; could use `brand-*` success tones for cohesion.
- **Service grid** uses many small cards with `text-xs` descriptions—readable on desktop; on small screens density is high. Not wrong, but **scan fatigue** is possible.

---

## 2. Layout, hierarchy & page flow

### Strengths

- **Hero:** Headline + supporting line + tagline in italics + trust chips + **two CTAs** (quote primary, call secondary) matches **intent capture** and **phone-first** callers.
- **Header:** Fixed bar with scroll-based background (transparent → frosted white) keeps **navigation and “Get a Quote”** always available; scroll-spy underline reinforces place on the page.
- **Services:** Tabbed Commercial / Residential / Specialized avoids an endless page; hero cards syncing to tabs is a strong **cross-section story**.
- **Quote block:** **2/3 form + 1/3 sidebar** is a proven pattern: form for leads, sidebar for reassurance (phone, email, area, response time) and repeated value bullets.

### Considerations

- **Duplicate “Fresh Aura” lockup at the top:** The **fixed header** already shows the circular logo + wordmark, and the **hero** repeats the same pairing directly below (logo + “Fresh Aura” beside the headline). Above the fold, users see **two identical brand stacks** in quick succession. That can feel **redundant** or **busy** and competes with the headline for attention. Common patterns: **hero-only** brand (header shows nav + CTA without wordmark, or icon-only mark), **text-only** hero without repeating the logo, or a **smaller / subtler** secondary treatment so the H1 leads.
- **Section order** (Hero → Services → How It Works → About → Areas → Quote) puts **process** before **deep “why us”**. Some visitors expect **About / trust** earlier; consider testing **About before How It Works** or a **short testimonial strip** after Services.
- **Repeated messaging:** “Why choose us?” bullets appear near the form and echo themes from About—**intentional reinforcement** but can feel **redundant** if copy isn’t varied enough.
- **Logo link** uses `href="#"`—common pattern is **`#top`** or scroll-to-top to avoid a dead affordance for users who expect “home.”

---

## 3. Customer capture & conversion UX

### What works

- **Multiple CTAs** to `#quote` and **tel:** links reduce friction for mobile users.
- **Form structure:** Numbered sections (“1 Contact Information”, “2 Service Details”) improve **scannability**; consent checkbox is explicit.
- **Sidebar:** Phone + email + geography + “Within 24 hours” answers **objections** at the point of conversion.
- **Post-submit:** Thank-you state with clear next expectation (“within 24 hours”) supports **confidence**.

### Gaps (high impact)

- **Submission pipeline:** Current behavior is **client-side only** (`console.log` + simulated delay). For **real customer capture**, wire to email API, CRM, or form backend; add **error states** and **retry** if submission fails.
- **Validation vs. input:** Phone field shows a mask-style placeholder but schema expects **min length 10**—ensure masking and validation **stay aligned** so users aren’t confused by errors.
- **Optional vs. required:** Many service fields are optional—good for **low friction**, but you may lose **routing** (e.g. commercial vs. residential) if users skip selects. Consider **soft required** for “Type of Service” or smart defaults from hero/tab context.
- **Social proof:** No **star ratings, Google reviews, testimonials, client logos, or before/after**—for local services this often **outweighs** another paragraph of claims. Highest ROI design/content addition.

### Medium-impact polish

- **OG / sharing:** `og:image` points at `/logo.jpg`—often **small or square**; for link previews, a **1200×630** branded image performs better.
- **Trust badges** (“Insured & Bonded”) are **text only**—pairing with **certification marks** (where licensed) increases credibility.
- **Footer:** Strong contact repeat; copyright line could use a **non-breaking space** or design tweak if line breaks awkwardly on narrow screens.

---

## 4. UI components & interaction design

### Strengths

- **Tabs** for services are keyboard- and screen-reader friendly when implemented with proper roles (Base UI / shadcn patterns).
- **Form controls** use shared input/select/checkbox styles—**consistent focus rings** and borders.
- **Mobile navigation** via sheet is appropriate; primary actions remain reachable.

### Watch items

- **Checkbox / consent row:** Base UI renders **multiple focusable parts**; you’ve mitigated **scroll jump** on consent with mousedown-based scroll restore—good UX fix. Long-term, consider whether **keyboard Tab** into the checkbox needs the same treatment.
- **Primary button** hover `scale` on submit—subtle delight; ensure it doesn’t **shift layout** on repeated hovers (usually fine).
- **Fade-in sections** start at `opacity-0` until observed—if IntersectionObserver fails or is slow, content could **flash**; low risk but worth a quick **reduced-motion** check (`prefers-reduced-motion`).

---

## 5. Content & tone

- **Headlines** are benefit-oriented (“Professional Cleaning You Can Count On”, “Get a free quote today”)—good for scanning.
- **Geography** (Vancouver Mainland, Fraser Valley, city pills) supports **local SEO** and user self-qualification.
- **Tagline** (“Purify your space, elevate your Aura!”) is memorable; repeated in footer—**brand reinforcement**.

**Opportunity:** Add **one concrete proof point** (years in business, homes/offices served, satisfaction line) where claims currently stand alone.

---

## 6. Accessibility & inclusive design

- Semantic landmarks: `header`, `main`, `footer`, section headings—**good baseline** (one `main`, single `h1`).
- **Color contrast:** White text on gradient hero is generally strong; muted text (`white/70`, `muted-foreground`) should be spot-checked against WCAG for small sizes.
- **Focus visibility:** shadcn/Base UI components typically expose focus rings—verify **visible focus** on all custom-styled links (especially transparent header state).

### Heading outline (DOM order — Playwright `document.querySelectorAll('h1–h6')`)

The page **skips heading levels**, which hurts **screen reader outline navigation** and some SEO parsers:

| Issue | Example |
|--------|---------|
| **H1 → H3** | After the single `h1`, the next headings are **three `h3`s** (hero service cards: Commercial / Residential / Specialized) with **no `h2` in between**. |
| **H2 → H4** | Under “Cleaning solutions…” (`h2`), service cards jump to **`h4`** (Office Cleaning, etc.) with no `h3` for the grid. |
| **H2 → H4** | Under About’s `h2`, differentiator items use **`h4`** without an intervening `h3`. |

**Recommendation:** Promote/demote headings so levels don’t skip (e.g. hero cards as `p`/`div` with visual classes, or an `h2` “Explore services”); use `h3` for service grid groups or card titles as appropriate. The **“How It Works”** strip uses a **styled `<p>`** for the section title—screen readers jumping by heading **miss the whole block**; use an **`h2`** (visually identical) or `aria-labelledby`.

---

## 7. Playwright exploratory session (live interaction audit)

**Environment:** Playwright MCP, dev server `http://localhost:5173/`, viewports **1280×800** (desktop) and **390×844** (mobile). Actions performed manually via automation (navigate, click, type, resize).

### What we exercised

| Area | Action | Result |
|------|--------|--------|
| **Anchors** | Confirmed `#services`, `#about`, `#areas`, `#quote` exist in DOM | All present |
| **Nav** | Read header nav `href`s | Services, About, Areas, Contact → matching hash links |
| **Hero → Services** | Click “Residential Cleaning…” hero link | **Residential** tab shows `aria-selected=true`; URL `#services` |
| **Tabs** | Click **Specialized** tab | Specialized `tabpanel` visible |
| **Quote / hash** | Load `#quote` | Hash applied; scroll position non-zero (browser scrolls into section; **not** top-of-page) |
| **Form validation** | Submit empty | Errors: name, phone, email, consent (expected) |
| **Form validation** | Name + invalid phone + bad email + submit | Field-level errors surface as expected |
| **Select** | Open first combobox (“Type of Service”), pick **Commercial Cleaning** | **3** options; selection works |
| **Happy path** | Valid name, phone, email, consent checked, submit | **“Thank you!”** heading appears; submit logged to console (no backend) |
| **Console** | Listened for `console.error` during flows | **No errors** (React DevTools info message only) |
| **Page length** | `document.documentElement.scrollHeight` | ~**5183px** (long single page) |
| **Areas** | `#areas` links/buttons | **2** links (CTAs only); city “pills” are **not** links (static badges) |
| **Mobile** | `390×844`, open header **menu** button | Sheet opens (`dialog`); links: Services, About, Areas, Contact, phone, **Get a Free Quote**; tap **Services** → `#services` + scroll |
| **Mobile header** | `getComputedStyle` on `header nav` | `display: none` (`hidden md:flex`) — desktop nav correctly hidden |
| **“How It Works” label** | Role in accessibility tree | Rendered as a **paragraph** (`<p>`), not a heading—steps use `h3`, but the **section title is not in the heading outline** |

### Visual / branding (above the fold)

- With **scroll at top**, both the **fixed header** and **hero** show the **circular logo + “Fresh Aura”** wordmark—**two full brand lockups** visible together (matches §2). Not a functional bug; purely **visual density**.

### UX notes from testing

- **Long page:** ~5k+ px scroll height is normal for a landing page; ensure **sticky header + repeated CTAs** (already present) continue to carry users who don’t read linearly.
- **Quote block after submit:** Entire form is replaced by thank-you; **no way to send another quote** without refresh—consider a **“Submit another request”** link.
- **Validation:** Multiple errors at once is clear; **asterisk-only** fragments can appear in generic error lists when querying `.text-red-500`—worth ensuring **screen reader text** for each field stays paired (already mostly per-field).

---

## 8. Prioritized recommendations

| Priority | Area | Recommendation |
|----------|------|----------------|
| P0 | Conversion | Connect quote form to real lead handling + user-visible success/failure |
| P0 | Trust | Add testimonials, review snippet, or partner/client logos |
| P0 | A11y | Fix **skipped heading levels** (H1→H3, H2→H4) without changing visual design |
| P1 | Brand | Unify darkest blue / footer with hero; align success state with brand greens/blues |
| P1 | Marketing | Larger `og:image`; optional FAQ block for SEO and objection handling |
| P2 | UX | Logo link → top of page; consider About or proof earlier in scroll |
| P2 | UX | After thank-you, offer **“Submit another request”** (or scroll to fresh form) |
| P2 | Form | Align phone mask with validation; consider “Type of Service” as soft-required |
| P3 | Motion | Respect `prefers-reduced-motion` for fade-in animations |

---

## 9. Overall verdict

**Visual & UX foundation: solid (B+).** The site looks **purpose-built for a regional cleaning business**: clear CTAs, readable type, consistent UI kit, and a quote flow that **behaves** coherently under interaction (tabs, validation, selects, mobile sheet). **Customer capture, trust assets, and semantic heading structure** are the main levers to move from “polished brochure” to **high-performing, accessible lead engine**.

---

*This audit combines code review, static analysis, and Playwright-driven interaction on a local dev server. Validate with real users, analytics, and A/B tests on headline and form length.*
