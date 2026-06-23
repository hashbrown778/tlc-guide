@AGENTS.md
# TLC Exam Prep — Landing Page

## Project Overview
A single-page marketing website for an NYC TLC driver license exam study guide.
The guide is a digital download sold at $24.99 with a pass-or-refund guarantee.
Built by a Stony Brook freshman ME student as a side project.

---

## Current State of the Project
- A UI-only version of this landing page already exists
- It has no integrations — no Stripe, no email capture, no API routes
- The existing code should NOT be reused or refactored
- DO extract and carry over the visual design: colors, fonts, spacing, and component layout
- Treat the existing site as a design reference only — rebuild everything from scratch using the stack below

---

## Build Order
Complete these phases in order. Do not start the next phase until the current one works.

1. **Phase 1 — Scaffold**: Set up Next.js project, Tailwind config, folder structure, and `.env.example`
2. **Phase 2 — UI**: Build all page sections as static components (no integrations yet). Match the design reference exactly.
3. **Phase 3 — Stripe**: Add `/api/checkout` route and wire up the buy buttons
4. **Phase 4 — Email capture**: Add `/api/subscribe` route and wire up the email form
5. **Phase 5 — Polish**: Verify mobile layout, accessibility, and browser auto-translate compatibility

---

## Decision Protocol
- **Ask before:** changing the folder structure, adding a new dependency, modifying the color palette, changing copy, or doing anything that affects more than one file at once
- **Proceed without asking:** fixing a bug, adding a missing Tailwind class, correcting a typo, or implementing something explicitly described in this file
- **When in doubt:** write a one-paragraph plan and wait for approval before writing any code

---

## Coding Conventions
- **Language:** TypeScript throughout — no `.js` files
- **Components:** One component per file. Name files in PascalCase (e.g. `Hero.tsx`, `PricingCard.tsx`)
- **Styling:** Tailwind utility classes only — no custom CSS files, no inline `style={}` props
- **No third-party UI libraries** — build all components from scratch using Tailwind
- **No `<form>` tags** — use `<div>` wrappers with `onClick` handlers instead
- **Server vs client:** Default to Server Components. Add `'use client'` only when the component needs state or event handlers (e.g. buy button, FAQ accordion, email form)
- **Environment variables:** Never hardcode keys. All secrets go in `.env.local`. Always keep `.env.example` up to date.
- **Comments:** Add a one-line comment above every function explaining what it does

---

## Environment Variables
Create a `.env.example` file in the project root. The developer will copy this and fill in real values — do not create `.env.local` yourself.

```
# Stripe — get these from dashboard.stripe.com
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_PRICE_ID=price_...

# Public URL — used for Stripe redirect URLs (change to real domain on deploy)
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Email capture — get from Beehiiv or Mailchimp dashboard
EMAIL_API_URL=https://...
EMAIL_API_KEY=...
```

---

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Payments:** Stripe Checkout (one-time payment, $19.99)
- **Email capture:** A simple form that posts to a Beehiiv or Mailchimp API endpoint
- **Deployment:** Vercel (free tier)
- **Language:** English only for v1

Install command:
```bash
npx create-next-app@latest tlc-exam-prep --typescript --tailwind --app
```

---

## Design Direction
- **Vibe:** Clean and simple — built for people who may not read English fluently. Visuals do the heavy lifting. Text is minimal.
- **Color palette:**
  - Primary: Deep navy `#1B2A4A`
  - Accent: NYC yellow `#F7C948`
  - Background: Off-white `#F9F9F7`
  - Text: Dark gray `#1A1A1A`
  - Success green: `#2D7A4F`
- **Typography:**
  - Headings: Inter or DM Sans, bold, large (36–48px on desktop)
  - Body: Inter, regular — keep sentences to 8 words or fewer where possible
  - Reading level target: Grade 3–4 — the page should be understandable even when auto-translated by a browser
- **Icons over words:** Every section should lead with a large icon or illustration. Use emoji or simple SVG icons — no icon libraries needed for v1.
- **No walls of text:** Maximum 2 sentences per paragraph anywhere on the page. Break things into bullet points or cards instead.
- **Big buttons:** CTAs should be large, high-contrast, and obvious. Minimum height 56px. One clear action per section.
- **Mobile-first:** Assume the user is on a cheap Android phone with a small screen. Everything stacks vertically. Font sizes stay readable without zooming.
- **Browser auto-translate friendly:** Avoid embedding important text inside images. All real content must be in HTML so Google Translate and Chrome auto-translate can catch it.
- **No jargon:** Replace any legal or government-style language with plain equivalents. Example: "pass" not "achieve a satisfactory score."

---

## Page Structure (Single Page, All Sections Stack Vertically)

### 1. Nav Bar
- Logo / wordmark (left): placeholder text "TLC Exam Prep" for now
- Right: "Get the Guide →" button (scrolls to pricing)
- Sticky on scroll
- No hamburger menu needed for v1

---

### 2. Hero Section
**Headline (H1):**
> Pass the NYC TLC Exam — First Try

**Subheadline — max 2 short lines:**
> Practice questions. Full answers. Map practice.

**Two CTAs stacked on mobile, side by side on desktop:**
1. Primary button (large, yellow, 56px tall): "Get the Guide — $24.99" → triggers Stripe Checkout
2. Secondary button (outlined): "Get 10 Free Questions" → scrolls to email capture form

**Below CTAs — three trust badges as large icons + 3 words each:**
- ✅ Updated 2026
- ✅ Easy to Read

**Hero image / illustration:**
- Placeholder: a clean mockup of a phone showing the guide cover
- Alt text: "TLC Exam Prep study guide on a phone screen"

---

### 3. "Who This Is For" Section
**Heading:** Is This Guide for You?

Short 3-column card grid. Each card has an icon + 2 sentences max:

| Card | Icon | Text |
|------|------|------|
| New applicants | 🚖 | First time applying for a TLC license? This guide covers everything on the exam. |
| Repeat test-takers | 📋 | Already failed once? Most people fail because of the map section. We fix that. |
| Busy drivers | 🎧 | No time to sit and study? Audio included — listen between fares. |

---

### 4. "What the Exam Covers" Section
**Heading:** What's on the TLC Exam?

**Subtext:** 80 questions. You need 70% to pass. You have 2 hours.

Display as a clean icon list or accordion. Each item is one line:

- 📘 TLC Rules & Regulations — the biggest section
- 🗺️ NYC Geography & Map Reading — ~20 questions, the hardest part
- 🚦 Safe Driving & NY Vehicle and Traffic Law
- 👁️ Vision Zero
- 🤝 Customer Service & Anti-Discrimination
- ♿ Passenger Assistance & WAV Securement

**Callout box** (yellow background, navy text):
> ⚠️ The map section trips up most people — not because it's hard, but because of time pressure and tricky questions. We're the only guide with a real map module.

---

### 5. "Why This Guide" Section (Features / Differentiators)
**Heading:** What Makes This Different

Display as a 2-column feature grid on desktop, stacked on mobile.
Each feature: bold title + 1–2 sentences.

1. **Updated for 2026** — Most competitors haven't changed since 2020. Every question in this guide is based on the current TLC Rules.
2. **Real Map Practice** — Dedicated geography module with bridge, tunnel, and airport drills. No other guide has this.
3. **Explanations for Every Answer** — Not just "correct" or "wrong." We explain *why*, in plain language.
4. **Written at Grade 6 Level** — Short sentences. Simple words. Easy to read on a phone.
5. **Audio Study Mode** — MP3 files included. Study while you drive, walk, or cook.
6. **One-Time Price** — Pay once, own it forever. No subscriptions.

---

### 6. Pricing + Guarantee Section
**Heading:** One Price. Full Guide. No Risk.

**Pricing card (centered, clean box):**
- Price: **$24.99**
- Subtext: One-time payment. Instant download.
- Feature list inside the card (checkmarks):
  - ✅ Full question bank with explanations
  - ✅ NYC Map & Geography module
  - ✅ Audio study files
  - ✅ Updated for 2026 TLC Rules
  - ✅ Pass-or-refund guarantee
- CTA button: "Get the Guide — $24.99" → Stripe Checkout

**Comparison nudge (small text below guarantee):**
> A second PSI exam attempt costs $49 and resets your 90-day window. This guide costs $24.99.

---

### 7. Email Capture / Lead Magnet Section
**Heading:** Not Ready to Buy? Start with 10 Free Questions.

**Subtext:** Drop your email and we'll send you 10 practice questions with full explanations — free.

**Form fields:**
- Email address (required)
- Submit button: "Send Me the Free Questions"

**After submit:** Show a simple success message inline: "Check your inbox! Questions are on the way."

**Integration:** POST to Beehiiv or Mailchimp API. Use an environment variable for the API key:
```
NEXT_PUBLIC_EMAIL_API_URL=
EMAIL_API_KEY=
```

---

### 8. FAQ Section
**Heading:** Common Questions

Use an accordion (expand/collapse on click). Start closed.

**Q: Is this guide affiliated with the TLC or NYC?**
A: No. This is an independent study guide. It is not affiliated with, endorsed by, or connected to the NYC Taxi & Limousine Commission, the City of New York, or PSI Services.

**Q: What format does the guide come in?**
A: PDF download, available immediately after purchase.

**Q: How does the pass guarantee work?**
A: Study the guide. Take the exam. If you fail, email us. We send your $24.99 back. No questions asked.

**Q: Is the content up to date?**
A: Yes. The guide is based on current TLC Rules and NYC Admin Code as of 2026.

**Q: Can I study on my phone?**
A: Yes. The PDF is mobile-optimized and audio files work on any device.

**Q: What if I have a question about the content?**
A: Email us. We answer within 24 hours.

---

### 9. Footer
- Left: "TLC Exam Prep" wordmark
- Center: Links — Privacy Policy | Refund Policy | Contact
- Right: © 2026 TLC Exam Prep

**Legal disclaimer (small text, below footer line):**
> This study guide is an independent product. It is not affiliated with, endorsed by, or produced by the NYC Taxi & Limousine Commission, the City of New York, or PSI Services LLC. All practice questions are original and written from publicly available TLC Rules and NYC Administrative Code.

---

## Stripe Integration

Use Stripe Checkout (hosted payment page — simplest, no PCI scope).

### Setup
```bash
npm install stripe @stripe/stripe-js
```

Environment variables needed:
```
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_PRICE_ID=price_...
```

### API Route
Create `/app/api/checkout/route.ts`:

```ts
import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'payment',
    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID,
        quantity: 1,
      },
    ],
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/`,
  });

  return NextResponse.json({ url: session.url });
}
```

### Buy Button Component
```tsx
'use client';

export default function BuyButton() {
  const handleClick = async () => {
    const res = await fetch('/api/checkout', { method: 'POST' });
    const { url } = await res.json();
    window.location.href = url;
  };

  return (
    <button onClick={handleClick}>
      Get the Guide — $24.99
    </button>
  );
}
```

---

## File Structure
```
/app
  /api
    /checkout
      route.ts        ← Stripe checkout session
    /subscribe
      route.ts        ← Email capture endpoint
  layout.tsx
  page.tsx            ← All sections assembled here
/components
  Navbar.tsx
  Hero.tsx
  WhoIsThisFor.tsx
  ExamCoverage.tsx
  Features.tsx
  Pricing.tsx
  EmailCapture.tsx
  FAQ.tsx
  Footer.tsx
/public
  /images
    guide-mockup.png  ← placeholder
```

---

## Placeholder Content Notes
- Guide download URL: replace with real Stripe-delivered file link or Gumroad URL after launch
- Email API: swap in Beehiiv or Mailchimp credentials via env vars
- Logo: use text wordmark until a real logo is designed
- Testimonials: skip for v1, add after first buyers provide feedback

---

## Launch Checklist
- [ ] Replace all placeholder text with final copy
- [ ] Add real Stripe keys (test first, then live)
- [ ] Connect email capture to Beehiiv or Mailchimp
- [ ] Set up `/thank-you` page with download link
- [ ] Set up `/privacy-policy` and `/refund-policy` pages
- [ ] Deploy to Vercel and connect domain when ready
- [ ] Add disclaimer to footer before going live


