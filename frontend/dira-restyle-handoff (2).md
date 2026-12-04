# Dira website: restyle handoff

Last updated: 4 Dec 2026

## Intention

The Dira Careers & Counselling site (React + Vite + TypeScript + Tailwind v4, no animation library) is complete in data and architecture. The only job left is **presentation**: styling, motion/effects, and images. No content or architecture changes.

We work **one section at a time**, top to bottom, finish it, then move on. **Home, About, Services, Contact and Partner are done.** Next: **Approach** (long page), then **NotFound** (small), then a final pass.

## How we work (this is what has been working, keep it up)

- **John describes what he wants per section; Claude does that and adds one idea of its own** (a progress rail, a compass that rides a trail, a circle of partners). If John has no idea for a section, Claude proposes one. When John says "go ahead" or "leave it to you", Claude builds the whole thing in one go, then lists what to check on screen.
- **A preliminary plan is optional.** On Services, John pasted a full-page phone screenshot first and Claude proposed a treatment per section before any code. That worked well for a long page. Do the same for Approach if he sends a screenshot.
- **One code path for phone and desktop.** Responsive Tailwind utilities, not separate phone and desktop components. Behaviour that differs by screen should fall out of the same logic (examples: the Services trail runs down the left on phones and the centre on desktop; the Contact topic list is a swipeable row on phones and a vertical list on desktop; the same buttons).
- **Lean files.** Few new files; no file over 250 lines unless one job needs it. Merge small similar jobs into one file (example: `PartnerPledge.tsx` holds the pledge section and `PartnerClosing`).
- **Real production quality.** Short shippable comments (the why, not the what), path comment on line one of every code file, reduced-motion fallback for every animation, screen-reader text for anything typed or animated.
- **Diffs vs full files.** Full file when it changes a lot or is small; diff (red/green) when a large file changes partially.
- **Images:** explicit named imports in `src/content/imagery.ts` (or the section's content file) with a comment saying where each appears, plus a table of filenames. Never filename-pattern auto-loading. Assume the image exists in `src/assets/`; John adds it himself. Images are compressed before deploy, so do not nag about size. Leave unused leftover assets alone. When reusing existing assets, give a short search description per image so John can find a better one later.
- **Copy:** no invented copy, testimonials or facts; use existing site copy. **Exception John granted on Partner:** where a page has very few words, Claude may add short relevant lines, always flagged as new copy so he can edit it (see `partnerRoles` in `src/content/partner.ts`). Microcopy only when unavoidable otherwise (example: "Open now · until 5:00pm", "Copied").
- **Do not question the tree or imports.** The handoff says what was built, the tree shows what is on disk. Take it as given.
- **Do not guess unseen files.** Claude has not seen `Icon.tsx`, `useSlideshow.ts`, `SlideDots.tsx`, `Reveal.tsx`, `ButtonLink.tsx`, `Container.tsx` or `ScrollManager.tsx` in this thread. Contact and Partner use small inline SVG icons instead of `Icon`. If `Icon` should be used, John pastes it.
- **Do not pause auto-advancing things on mouse hover.** A resting cursor on a laptop stopped the Services hero from ever moving. Use a pause button and keyboard `:focus-visible` only.
- John is on **Windows**. After each section, list the assumptions to check on screen.
- Stack notes: Tailwind v4 tokens in `src/index.css` (`navy`, `teal`, `teal-dark`, `gold`, `mist`; Inter + Lora). Content in `src/content/*.ts`. Helpers: `Reveal`, `useReveal`, `Container`, `ButtonLink`, `SectionHeading`, `Icon`, `CompassMark`, `Typewriter` / `useInView` / `reducedMotion` (all three exported from `src/components/ui/Typewriter.tsx`).

## Done: Home page

Header (sliding underline, scroll shadow), mobile bottom tab bar and menu sheet, Hero slideshow with word reveal and parallax, AudienceGrid photo cards, ApproachTeaser drifting cards, HowItWorks WhatsApp-status story, Footer with icons and back to top. Files: `Icon`, `HeroSlideshow`, `SlideDots`, `MobileNav`, `useSlideshow`, `useMarquee`, and the `heroSlides`, `audienceImages`, `approachQuotes`, `howItWorksImages` content files.

## Done: About page (through Who we serve, plus Founder)

| Section | What it does now |
|---|---|
| Hero | Founder photo as background; one continuous navy tint that eases to white inside the story section (no seam); tagline words fade in one by one. Desktop/tablet (768px+): cover-fit, slow settle zoom. Phones: separate mobile photo via `<picture>`, shown whole so her face is not cropped. |
| Story | First paragraph static, the rest typed in order as they scroll into view; gold reading-progress rail; frosted white card over the photo; slim fixed column on desktop. |
| Dira compass card | Compass swings and settles, "Dira" letters dance, ring pulses; while the pointer is inside the story section the compass points at it, on leaving it spins down. Sticky on desktop. |
| Why Dira exists | Cartoon fills the left column under the heading; swinging compass watermark on the conviction card. |
| Vision + Mission | One split panel (navy / teal) with a swinging compass badge on the seam; the hovered half grows on desktop. |
| Core values | Cards appear one by one, then each description types. |
| Who we serve | Each card has its own colour: dot, grows to fill the card, colour settles into the border, text fades in. |
| Inclusion | Left as is on purpose. |
| Founder | Tall photo with name plate and focus chips, gold offset frame, sticky on desktop. |
| Partnerships | Second cartoon fills the empty left column under the heading. |
| Team, CtaBand | Unchanged. |

Files: `Typewriter.tsx`, `AboutIntro.tsx`, `AboutPurpose.tsx`; touched `About.tsx` (near the 250-line limit: move Founder to its own file if it grows), `imagery.ts`, `index.css` (`animate-swing`, `animate-dance`, `animate-settle`).
Tuning knobs: `BLEED` and `tint` in `AboutIntro.tsx`; phone hero `min-h-[42rem]`, `h-[44rem]`, `object-[50%_5rem]`; story card width `30rem`; `NEEDLE_OFFSET`; `speed` on `Typewriter`; `SERVE_COLORS` in `AboutPurpose.tsx`.

## Done: Services page

| Section | What it does now |
|---|---|
| Hero (`ServicesHero.tsx`) | Seven slides (intro + one per service). Backgrounds slide in from the right; each slide has its own text: heading, first sentence of the summary, the service's existing button (WhatsApp chat, else `/contact`). Text fades in slowly top to bottom (`animate-fade-slow`, 400ms base + 600ms step) and replays on every slide. Auto-advances every 9s; dots, swipe, pause button; no hover pause. `h1` only on the intro slide, `h2` on the rest. |
| Service index (`ServiceIndex.tsx`) | Sticky chip bar under the hero on phone and desktop; scroll-spy highlights the current service; the row scrolls sideways on phones and keeps the active chip centred. Chips use the full service titles. |
| Six services (`ServiceTrail.tsx`) | A dotted trail down the page (left on phones, centre on desktop, cards alternate sides on desktop). Gold-to-teal fill follows scroll via a `--p` CSS variable; a compass rides the trail and spins; numbered pins fill and ripple when reached. Each card has its own accent colour, a self-drawing line icon (`ServiceGlyph`), a ghost numeral, a serif lead sentence, the remaining sentences fading in one by one. "Other ways to reach us" is now a quiet text link. Dotted-map background. |
| Feature block (`ImageFeature`) | Unchanged so far. |
| Closing statement | Unchanged so far. |

Files: new `ServicesHero.tsx`, `ServiceIndex.tsx`, `ServiceTrail.tsx`, `src/components/ui/ServiceGlyph.tsx` (exports `GLYPHS`, `GlyphStrokes`, default `ServiceGlyph`); touched `Services.tsx`, `imagery.ts` (`servicesHeroImages`, `ServiceId` import), `index.css` (`--animate-fade-slow` and its keyframes in `@theme`).
Tuning knobs: `INTERVAL_MS`, `BASE`, `STEP` in `ServicesHero.tsx`; sticky `top-16 md:top-20` in `ServiceIndex.tsx` and `scroll-mt-32 md:scroll-mt-36` on each stop (they depend on the header height); `MARKER`, `PIN_Y`, `ACCENTS` in `ServiceTrail.tsx`.

## Done: Contact page

| Section | What it does now |
|---|---|
| Hero | Navy to teal-dark gradient, slow top-to-bottom fade, swinging compass watermark, live status pill ("Open now · until 5:00pm" / "Closed · opens tomorrow at 8:00am") worked out from `openingHours` in Nairobi time. |
| WhatsApp topics (`ContactTopics.tsx`) | Topic list on the left (swipeable row on phones) with self-drawing icons; a phone mock on the right shows the pre-filled message after a typing indicator; the button opens WhatsApp with that exact message. |
| Other ways to reach us (`ContactChannels.tsx`) | Icon cards for email and phone with a Copy button ("Copied" for 2s), location card if set. |
| Opening hours | Monday to Sunday strip, today highlighted, closed days dashed; stacked rows on phones. Falls back to the plain list if the hours text cannot be parsed. |

Also fixed: the "Opening hours" block used to sit outside any `Container`.
Files: new `src/lib/hours.ts`, `ContactTopics.tsx`, `ContactChannels.tsx`; rewritten `Contact.tsx`.
Tuning knobs: typing pause (650ms) in `ContactTopics.tsx`; phone mock width `22rem`; `TIMEZONE` in `hours.ts`.

## Done: Partner page

| Section | What it does now |
|---|---|
| Hero | Navy to teal-dark gradient, slow fade of eyebrow, heading, intro and the "Start a partnership conversation" button; faint orbit of six dots turning around a swinging compass. |
| ImageFeature | Unchanged, still right after the hero. |
| Who We Partner With (`PartnerCircle.tsx`) | The six partner types around a navy compass hub, each node with its own self-drawing icon (briefcase and globe are new; others reuse service icons). The active line turns gold and a dot carries support into the hub. Cycles every 4.5s until the visitor taps, hovers or focuses; a panel (below on phones) shows the type, a role line and the WhatsApp button with the same pre-filled message as before. |
| Pledge (`PartnerPledge.tsx`) | First sentence of `partner.body` typed in large serif beside the rest; three phrases (`partnerOutcomes`) get a gold highlighter stroke one after another; buttons and quiet links below ("Other ways to reach us" is now a text link). |
| Closing (`PartnerClosing`) | Six coloured dots slide together into a chain, then the closing line fades in word by word with "clarity" and "purposeful action" in teal. |

New copy to review: the six `partnerRoles` lines in `src/content/partner.ts`.
Files: new `PartnerCircle.tsx`, `PartnerPledge.tsx`; touched `Partner.tsx` (full rewrite), `partner.ts` (`partnerEnquiry`, `partnerOutcomes`, `partnerRoles`), `ServiceGlyph.tsx` (split into `GLYPHS` + `GlyphStrokes`).
Tuning knobs: `CYCLE_MS`, `RADIUS`, `NODES` in `PartnerCircle.tsx`; `EMPHASIS`, `DOTS` in `PartnerPledge.tsx`.

## Reusable patterns

- **Slow top-to-bottom hero fade:** `motion-safe:animate-fade-slow` plus an inline `animationDelay` of `line * 600`ms.
- **Photo-less page hero:** `bg-linear-to-br from-navy via-navy to-teal-dark/70`, with a faint swinging compass watermark.
- **Scroll-linked effects without re-rendering:** write a CSS variable (`--p`) to the DOM in a rAF-throttled scroll handler; let CSS `calc()` read it (`ServiceTrail.tsx`). Use `data-reached` plus `group-data-[reached=true]:` variants for state.
- **Self-drawing icons:** `GlyphStrokes` (strokes of a 64x64 viewBox, `pathLength={1}`, `[stroke-dasharray:1_2]`, offset 1 to 0).
- **Per-item accent colour:** set `--accent` and `--ink` on the item and use `bg-(--accent)`, `border-(--accent)`.
- **Lead sentence plus the rest:** `text.split(/(?<=[.!?])\s+/)`, lead in serif, the others fading in one by one with a tick.
- **Highlighter pen:** `Marked` in `PartnerPledge.tsx` (background-size animates from 0% to 100%).
- **Sequenced reveal:** `useInView` per item plus a parent `done` counter (from About).

## Images to add (put in `src/assets/`)

**Services hero placeholders** (existing assets used as stand-ins; swap the import path in `imagery.ts` when a better photo exists). Landscape, about 1920x1080, subject on the right because the text sits on the left.

| Slide | Currently uses | Search description |
|---|---|---|
| Intro: What We Do | `workshop-partners.png` | Facilitator addressing a seated group of learners in a bright hall |
| Career Guidance | `howitworks-1.jpg` | Teenage learner at a desk exploring career options with a counsellor |
| Counselling | `counselling-first-session.webp` | Counsellor and young person talking calmly in a warm, quiet room |
| Parent and Caregiver | `audience-2.jpg` | Parent and teenager talking together over a notebook or laptop at home |
| School-Based | `workshop-guidance.png` | Career workshop in an African secondary school classroom, learners in uniform |
| Personal Development | `audience-3.jpg` | Mentor and young adult chatting outdoors, mentee smiling and confident |
| Community Outreach | `hero-session-1-outdoor.jpg` | Young people and volunteers at an outdoor community event under a tent |

About and Home images are listed in the earlier handoff and in `imagery.ts` (`about-hero*`, `why-dira-cartoon`, `partnerships-cartoon`, `hero-session-*`, `audience-1..4`, `howitworks-1..3`). Contact and Partner use no new images.

## Assumptions not yet confirmed (Claude has not seen these files)

- `ButtonLink` opens external `https://wa.me/...` links correctly (the old Services page already passed WhatsApp URLs to it).
- `Reveal` accepts `delay` and `className`; `useInView` returns `[ref, seen]` and keeps `seen` true once set; `Container` accepts `as` and `className`.
- `animate-fade-up` uses fill-mode `both`, so delayed items do not flash before they start.
- The sticky header is about 4rem tall on phones and 5rem on desktop (drives the sticky bar offsets on Services).

## Still to verify on real phone and desktop

- **Home and About** (unchanged from before): hero fade, compass pointing direction, typed sequences, founder frame, cartoon size, About hero face position and story card clear of her chin, page background assumed pure white.
- **Services:** hero slides move on a laptop with the mouse resting on it; text readable on all seven photos; sticky bar position under the header and where a chip jump lands; trail compass and pins in step with scrolling; counselling card readable on a narrow phone.
- **Contact:** status pill matches the real Nairobi time inside and outside hours; topic row swipes on a phone; WhatsApp button opens with the right message; Copy buttons work.
- **Partner:** six node labels do not collide on a phone ("Community organisations" wraps); tapping a node does not make the page jump; role lines read right; the three highlighted phrases still match the body text exactly.

## Next focus: Approach (long page), then NotFound

Same method, section by section, top to bottom. Approach is long, so:

1. Paste `src/pages/Approach.tsx` once, in full, plus `src/content/approach.ts`, `src/content/approachQuotes.ts` (also used by the Home `ApproachTeaser`) and any section component it uses. Add a full-page phone screenshot if possible.
2. Claude first lists the sections it sees with a suggested treatment and one extra idea per section (short table, like Services), unless John says to skip the plan and go.
3. Build top to bottom in chunks of a few sections per message. Keep `Approach.tsx` itself under 250 lines by moving sections into `src/components/sections/` (merge small similar ones into one file).
4. The image feature on Approach is `featureImages.approach` in `imagery.ts` (`workshop-guidance.png`, reversed, "Listen. Support. Empower."): decide its treatment as part of the page, not separately.
5. When it changes partially and the file is large, show a diff (red/green); when it changes a lot, give the full file.
6. After Approach: **NotFound** (small, reuse the compass), then a final consistency pass (shared hero fade, quiet links, motion and reduced-motion, headings order).
