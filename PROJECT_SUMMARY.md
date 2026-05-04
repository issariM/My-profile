# Issari Mothanaprakun — Profile Page · Project Summary

A personal portfolio-style page. Editorial / dark aesthetic. Live at:
**https://agent-69eede6abd5d65d23ac1e--candid-dasik-59ad36.netlify.app**

---

## Files

| File | Purpose |
|---|---|
| `My Profile.html` | The dev/source page. Loads `data.jsx` + `variation-dark.jsx` via Babel. |
| `data.jsx` | Single source of truth — all CV/personal/faith/radio content. `window.ME` |
| `variation-dark.jsx` | All React components for the page. `window.VariationDark` |
| `My Profile (standalone-source).html` | Same as My Profile.html but lifts asset URLs from `window.__resources` and points to `.standalone.jsx` files. Used as input to the bundler. |
| `data.standalone.jsx` / `variation-dark.standalone.jsx` | Mirror of dev files with two `assets/...` paths swapped to `window.__resources` lookups (portrait, CV, seeker photo). |
| `Issari Mothanaprakun.html` | The bundled standalone single-file output (~2.5MB). What the user uploads to Netlify. |
| `assets/portrait.jpg` | Hero photo (full color). |
| `assets/seeker.jpg` | Photo of him speaking at "Seeker" Bible group. |
| `assets/Issari_CV.pdf` | Downloadable CV PDF. |

## Build / re-bundle

After editing `data.jsx` or `variation-dark.jsx`:
1. Mirror to `.standalone.jsx`: `copy_files data.jsx → data.standalone.jsx` and `variation-dark.jsx → variation-dark.standalone.jsx`
2. Re-apply the three runtime resource lookups in the standalone files:
   - `data.standalone.jsx`: `cvFile: (typeof window !== 'undefined' && window.__resources && window.__resources.cv) || 'assets/Issari_CV.pdf'`
   - `data.standalone.jsx`: `personal.faith.practice.photo: (typeof window !== 'undefined' && window.__resources && window.__resources.seeker) || 'assets/seeker.jpg'`
   - `variation-dark.standalone.jsx`: `<img src={(window.__resources && window.__resources.portrait) || "assets/portrait.jpg"} ...`
3. `super_inline_html` from `My Profile (standalone-source).html` → `Issari Mothanaprakun.html`
4. User re-uploads to Netlify Drop.

`My Profile (standalone-source).html` already declares the three resources via `<meta name="ext-resource-dependency">` tags + a `<template id="__bundler_thumbnail">` splash.

---

## Page structure (in order, in `VariationDark`)

1. **DarkHero** — name, rotating headline (cycles 7 lines), portrait. `who am i ?` typewriter cap. Hero photo is full color (no grayscale, soft bottom vignette only).
2. **DarkStory** (§ I) — three-paragraph intro
3. **DarkWins** (§ II) — six-figure stat grid (570M, 228M Shell, 100% retention, 10–20% YoY, 15% cost cut, 8+ yrs)
4. **DarkTimeline** (§ III) — accordion of 4 roles. Each row expands to: industry/location, stats strip, ★ Achievements / ◆ Responsibilities tabs with bullets, tag pills. Caldic role opens by default.
5. **DarkMethod** (§ V) — "How I sell" 4-step grid: Listen first → Match precisely → Negotiate honestly → Stay in the relationship.
6. **DarkBeyond** (§ IV) — three cards: Way of Life Radio, Bethania Charity, YWAM. Header: "Since October 2024, three commitments have filled the space between roles."
7. **DarkRadio** — "On the air — Craft your health." Info card: role, platform (YouTube · Way of Life Radio), weekly cadence, 2 eps out, launched 2026. Topic pills.
8. **DarkValues** — three value cards (Long horizons, Bring spreadsheet leave script, Quietly competitive)
9. **DarkPersonal** (§ VI) — Beneath the suit. Three hobbies (Reading, Piano, AI) + Faith aside. Header: "Three pursuits that keep me sharp." Faith aside has Psalm 23, "And one more I keep close" note about a second favourite verse, "faith shapes how I work" paragraph. Below the aside: full "In practice · Seeker" block with photo + headline "Worship · pray · share." + body about twice-monthly Thursday Bible group at Nexus East.
10. **DarkSkills** (§ VII) — Tools of the trade (5 grouped lists)
11. **DarkContact** (Coda) — email/phone/LinkedIn/status grid + amber "↓ Download CV — PDF" button + footer

Sticky top nav: Story · Numbers · Career · Beyond · Personal · Contact

## Visual system

- Palette (`dk_palette` in variation-dark.jsx): bg `#0b0c10`, surface `#13151b`/`#181b22`, ink `#f4f0e8`/`#c4c0b6`, muted `#7a7868`, amber `#e8a657`, amberDim, cyan `#7fc4cf`, rule `#1a1d24`.
- Type: Newsreader (body), Instrument Serif (italic display + accents), JetBrains Mono (caps/labels), Noto Serif Thai (for any Thai content via `.dk-thai` class).
- Responsive: section padding/grids collapse at 980px and 560px via `[data-page] ...` overrides in `My Profile.html`.

## What's NOT yet on the page (user-suggested next)

User has been offered, hasn't yet supplied content for:
- **"What I'm looking for next"** — role/industry/location/company-stage/start-date
- **Signature case study** — Shell 228M renewal as 4-act story
- **One testimonial** — quote from procurement, manager, or charity colleague
- **Books that shaped you** — 3–5 titles
- A second photo (radio booth / teaching / fresh headshot)
- Family one-liner (optional)
- "Currently reading / learning / working on" block
- Awards, expanded languages, talks/articles, mentorship

Tier-1 ask is: "what's next" + Shell case study + books — those three would change the page from descriptive to actionable for recruiters.

## Recent edits log (most recent first)

- **2026-05-04** — Re-bundled `Issari Mothanaprakun.html` (2.4MB) so the live single-file build now carries the new 1s/4s/1s headline timing.
- **2026-05-04** — Renamed local folder + GitHub repo: `Habit tracker from claude design` → `My profile` (folder), `Habit-tracker` → `My-profile` (GitHub). Repo now at `https://github.com/issariM/My-profile`.
- **2026-05-04** — Added `index.html` (copy of `Issari Mothanaprakun.html`) so Netlify serves the profile at the site root.
- **2026-05-04** — Connected GitHub repo to Netlify for auto-deploy on push.
- **2026-05-04** — Rotating hero headline timing slowed: fade-in 1s, hold 4s, fade-out 1s (was 0.55s/2s/0.55s). Total cycle now 6s per line (was 3.2s). Changed in both `variation-dark.jsx` and `variation-dark.standalone.jsx`.
- **2026-05-04** — Project pushed to GitHub. (Earlier note about `Habit-tracker` superseded by rename to `My-profile`.)

- Added Seeker block (photo + body), Nexus East mention in faith header, second-verse sub-block, faith-shapes-work paragraph, full "Craft your health" radio section.
- Removed Thai bio (`DarkBio` still defined in variation-dark.jsx but not rendered; `bioThai` data still in data.jsx).
- "Three things that have my evenings" → "Three pursuits that keep me sharp."
- Reading tag → "A book a fortnight"; Piano tag → "A patient practice"; Reading blurb rewritten around upgrading knowledge/skill.
- "Renewed Shell. Twice." → "Renewed Shell — five years running." Removed three quieter headlines.
- "Since October 2024, three things have had my Tuesdays." → "...three commitments have filled the space between roles."
- "$ whoami" → "who am i ?"
- Thai surname corrected to "อิสรี โมทนาพระคุณ"
- Hero portrait switched from grayscale+luminosity to full color
- Career timeline rewritten with rich achievements + responsibilities tabs and stats strips
- "How I sell" 4-step method added
- Download CV button + amber CTA in Coda
- Faith block expanded ("I am a Christian" intro + Psalm 23 lines + note)

## Identity quick reference

- Name: Issari Mothanaprakun · นิคเนม Issari · อิสรี โมทนาพระคุณ
- Bangkok, Thailand · issari.mah@gmail.com · +66 081-207-5798 · linkedin.com/in/issarim
- 8+ yrs B2B sales / KAM. Caldic 2019–2024 (KAM/Sales/Product, automotive lubricants & specialty chemicals — PTT, Shell, Bangchak, Premier; 570M THB/yr portfolio; Shell 228M renewal). Sun Chemical 2016–2019 (cosmetics KA coordinator). Lufthansa Services 2012–2016 (air cargo).
- Career break since Oct 2024: Way of Life Radio co-producer/director; Bethania Charity volunteer teacher; YWAM community organiser.
- Christian, Nexus East campus. Helps lead "Seeker" Bible-discussion group, twice-monthly Thursdays.
- Self-taught piano. Reads long-form non-fiction. Following AI.
- TOEIC 715. Available immediately.
