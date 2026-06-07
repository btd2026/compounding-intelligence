# Website

Empty and ready for code. This is where the Compounding Intelligence marketing site lives.

## What this site needs to do

1. **Sell the workshop** — clear pitch, founding-cohort pricing, register CTA → Luma
2. **Establish Brian's credibility** — the underdog → Yale CS → comp bio lab → AI Symposium arc
3. **Explain what students leave with** — concrete capabilities, not vague promises
4. **Answer parent objections** — competitive pricing context, refund policy, format clarity
5. **Be cheap to host and fast to load** — static site, GitHub Pages or Netlify

## Pages

1. **Home** — hero (Brian photo + tagline), the pitch, what students walk away with, CTA
2. **About Brian** — full bio, credentials, underdog story
3. **The workshop** — format, what each session covers, what's included
4. **Register** — pricing, dates, link to Luma, refund policy
5. **FAQ** — parent objections, age fit, tech requirements, what's not included
6. **(Future) Prompt library** — public showcase of student work from past cohorts

## Where content already exists

| Page | Source |
|---|---|
| Home | `../marketing/flyer.html` (current best version) + `../marketing/intro-video-script.md` (pitch language) |
| About Brian | `../strategy/Vision.md` (Why Brian section) + `../strategy/Day_1_Segment_What_Is_AI.md` (the underdog story) |
| The workshop | `../strategy/Course_Structure_v2.md` + `../curriculum/README.md` |
| Register | `../marketing/intro-video-script.md` (founding cohort pricing language) |
| FAQ | `../strategy/Vision.md` ("What this is / isn't" section) |

## Recommended stack

**Astro** — best balance for a content-heavy marketing site:
- Markdown + components
- Zero JS by default (fast load)
- Easy to add interactivity later if needed
- Great DX, deploys to GitHub Pages / Netlify in one command

Alternative: **plain HTML/CSS** if speed-to-launch matters more. The existing `flyer.html` is already a strong starting point — could become the home page directly.

## Brand reference

- Colors / typography conventions established in `../brand/` images
- Photos in `../brand/photos/`
- Logo / hero image: `../brand/images/ai-hero.svg`
- Brand tone: direct, honest, underdog → ahead, no condescension
- See `../strategy/Vision.md` for the "talk WITH teens, not AT them" principles
