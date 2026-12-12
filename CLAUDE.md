# CLAUDE.md — POOD™ Website

## Project
A one-page, premium-looking (but absurd) e-commerce site for **Pood (ปูด)**, a green chicken plush with broccoli hair.
Workshop brief: navbar on top with smooth-scroll links → 7 sections in order:
**Home (product image) · Details · Pros · Cons · Reviews · Buy · Contact (always last)**.
Deliverable: public GitHub repo + live page on GitHub Pages or Cloudflare Pages.

## Tone
- Visual design: serious, polished Korean character-merch store (think clean product shots, rounded cards, soft shadows).
- Copy: deadpan, ridiculous, corporate. The brand takes itself extremely seriously.
- Slogan: **"DON'T QUESTION IT. JUST ADOPT IT."**

## Design tokens (do not invent new brand colors)
| Token | Hex | Use |
|---|---|---|
| `--light` | #C5E8A5 | primary surfaces |
| `--fresh` | #A8D879 | accents, highlights |
| `--green` | #477A42 | secondary text, borders |
| `--forest` | #294D2B | main text, dark sections |
| `--cream` | #FFF9E9 | page background |
| `--orange` | #F5A15D | CTAs, warnings |
| `--white` | #FFFFFF | cards |

Fonts: **Bagel Fat One** (display), **Gowun Dodum** (body), **Space Mono** (corporate/data). System fallbacks required.
Radius: 28px cards, 999px buttons. Shadows soft and green-tinted.

## Rules
1. Use only the real Pood photos in `assets/` (`pood-front.jpg`, `pood-side.jpg`). Never swap in generic or AI art. Decorations (broccoli, leaves) are inline SVG.
2. No invented physical specs (size, weight, materials). Price stays **THB XXX**.
3. Reviews are fictional and must be labelled **sample reviews**.
4. Adopt flow is a demo: no payment, no "order placed" claims.
5. Plain HTML/CSS/JS, no build step, no dependencies besides Google Fonts. Relative paths only (GitHub Pages safe).
6. Every animation must be disabled/reduced under `prefers-reduced-motion`.
7. No console errors. Test nav, modals, mood detector, fact generator, Do-Not-Press, easter eggs, form, mobile menu.

## Files
- `index.html` – semantic markup, sections with ids `home, details, pros, cons, reviews, buy, contact`
- `style.css` – tokens, layout, components, responsive, reduced motion
- `script.js` – nav, scroll-spy, reveal, counters, modals, generators, easter eggs, form
- `assets/` – product photos
- `PLAN.md` – implementation plan
