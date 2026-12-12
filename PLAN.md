# Implementation Plan — POOD™

## 1. Research
- Product: chicken-broccoli plush; audience: students/young adults who buy character merch and love meme humour.
- Reference look: Korean character stores — big product photo, pastel surfaces, rounded UI, tiny sticker-like badges.

## 2. Design
- Page rhythm alternates cream / light-green / dark-forest bands so each section reads as a new "chapter".
- Hero: split layout, headline left, framed photo right with floating SVG broccoli + leaves.
- Corporate stats band directly under the hero, styled like a data dashboard (mono font, live dot).
- Cons and Do-Not-Press use orange "hazard tape" accents.

## 3. Page structure
1. Loader (playful messages, ~1s) → announcement ticker → sticky nav (scroll-spy, mobile menu, ADOPT CTA)
2. `#home` hero + POOD CORP dashboard (animated counters)
3. `#details` spec cards + "The Legend of Pood" timeline + Pood Lab (mood detector, fact generator, Do-Not-Press)
4. `#pros` six feature cards
5. `#cons` warning list + warning card
6. `#reviews` 3 sample reviews + statistics card
7. `#buy` purchase card, quantity selector, promo marquee, demo adopt modal
8. `#contact` placeholder links + demo form → footer with disclaimer and hidden broccoli

## 4. Interactions (script.js)
- Smooth scroll with sticky-nav offset; IntersectionObserver scroll-spy and reveal-on-scroll.
- Modal system (focus trap-lite, Esc/backdrop close).
- Mood detector & fact generator (no immediate repeats).
- Do-Not-Press: screen flash + shake, then modal.
- Easter eggs: logo ×5, click hero Pood, tiny footer broccoli, Konami code → broccoli rain.
- Contact form: validation + playful confirmation, nothing is sent.

## 5. Test
Headless Chrome screenshots at 1440px and 390px, click-through of every interaction, console error check.

## 6. Publish
Static files at repo root → GitHub Pages (Settings → Pages → Deploy from branch `main` / root). See README.
