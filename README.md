# POOD™ — The Chicken Broccoli Empire 🥦🐥

> DON'T QUESTION IT. JUST ADOPT IT.

A one-page demo e-commerce site for **Pood (ปูด)**, a chicken plush with broccoli hair. Built for the "build a page that sells your item" workshop:
Research → Design → CLAUDE.md → Plan → Build → Test → Publish.

**Sections:** Home · Details · Pros · Cons · Reviews · Buy · Contact
**Extras:** Pood Mood Detector, Useless Fact Generator, DO NOT PRESS button, fake corporate dashboard, 4 hidden easter eggs.

## Run locally
Just open `index.html` in a browser. No build step, no dependencies.

## Deploy to GitHub Pages
1. Create a **public** repo (e.g. `pood`) and upload everything in this folder (keep `assets/`).
   ```bash
   git init && git add . && git commit -m "POOD has entered the market"
   git branch -M main
   git remote add origin https://github.com/<you>/pood.git
   git push -u origin main
   ```
2. Repo → **Settings → Pages** → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
3. After ~1 minute the site is live at `https://<you>.github.io/pood/`.

**Cloudflare Pages alternative:** Workers & Pages → Create → Pages → connect the repo → framework preset *None*, build command empty, output directory `/`.

## Easter eggs (spoilers)
- Click the POOD logo 5 times
- Poke the Pood photo in the hero
- Find the tiny broccoli in the footer
- Konami code: ↑ ↑ ↓ ↓ ← → ← → B A

## Disclaimer
POOD is a fictional character brand concept. Prices are placeholders, reviews are samples, and the adopt button does not take payment.
