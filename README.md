# Compounding Intelligence

> *"Stop using AI to catch up. Start using it to outsmart the room."*

The AI workshop where 14–20-year-olds learn to wield AI as a force multiplier — taught by Brian, the underdog who used it to catch up at Yale.

---

## Where things live

| Folder | What's in it |
|---|---|
| `brand/` | Reusable visual assets — photos, images, header cards, logos |
| `curriculum/` | The course material itself (private): Facilitator Guide, Student Workbook, Pre-Workshop Prep, 30-Day Action Plan, Tool Setup Guide, Outreach Toolkit + build scripts |
| `marketing/` | Public-facing content — flyer (HTML + DOCX + PDF), video script, speaker outline, landing page copy, RSVP QR |
| `strategy/` | Internal strategy docs — Vision, Course Structure, the Day 1 "What is AI" segment script, Brian's personal assistant prompt |
| `website/` | Website code (to be built next) — the public site that hosts marketing + registration |
| `_archive/` | Earlier iterations kept for reference. Safe to delete entirely once you don't need the history |
| `intro-session/` | Earlier version of marketing content — superseded by `marketing/`, contents copied there. Safe to delete |

---

## Current state

- **Brand:** *Compounding Intelligence* (workshop). Tagline: *"Stop using AI to catch up. Start using it to outsmart the room."*
- **Format:** 2 live sessions × 90 min on Zoom (3 hours total)
- **Audience:** Ages 14–20
- **Price:** $297 founding cohort. Cap 15 students.
- **First cohort:** June 12 + 13, 2026
- **Registration:** Luma (link in `marketing/intro-video-script.md`)
- **Facilitator:** Brian Tshilengi Di Bassinga — Yale '26 B.S. CS, D1 athlete, computational biology research lab building an agentic AI scientist, presenter at Yale's AI Symposium

---

## Open reconciliations to do before website launch

A few inconsistencies remain from earlier iterations. Worth resolving before the website goes live:

1. **`curriculum/README.md` references "3 days × 3 hours."** Marketing and pricing have converged on **2 × 90 min**. Curriculum content needs format alignment.
2. **Two landing pages exist.** `marketing/flyer.html` (the polished HTML version) and `marketing/landing-page-copy.md` (the simpler MD version). Pick which is canonical for the website.
3. **Strategy docs may overlap with curriculum positioning.** `strategy/Vision.md` and `curriculum/README.md` both contain strategic framing — worth a single unified positioning pass.

---

## Next step — build the website

`website/` is empty and ready. Recommended approach:

- **Static site** (no backend needed)
- **Stack:** Astro (best for content-driven marketing sites with strong DX) — or plain HTML/CSS if speed-to-launch matters more than ergonomics
- **Hosting:** GitHub Pages or Netlify (both free)
- **Pages:**
  1. Home / landing
  2. About Brian
  3. The workshop (what students learn — pulled from `curriculum/README.md` + `strategy/Vision.md`)
  4. Schedule / register (links to Luma)
  5. FAQ
  6. (Future) Prompt library showcasing student work

The content for each page already exists in `marketing/` and `strategy/` — the website build is structural + visual, not content creation.

---

## Cleanup todos (manual)

Sandbox cannot delete files. Once you've verified the new structure works, delete the following manually in Finder:

**At root (now duplicates in their new folders):**
- `Brian_Personal_Assistant_Prompt.md` → in `strategy/`
- `Course_Structure_v2.md` → in `strategy/`
- `Curriculum_Facilitator_Guide.docx` → in `_archive/ai-workshop-youth-v1/`
- `Day_1_Schedule.md` → in `_archive/ai-workshop-youth-v1/`
- `Day_1_Segment_What_Is_AI.md` → in `strategy/`
- `Day_2_Schedule.md` → in `_archive/ai-workshop-youth-v1/`
- `Landing_Page_Online_Workshop.md` → in `marketing/landing-page-copy.md`
- `Parent_Pre_Bootcamp_Note.docx` → in `_archive/ai-workshop-youth-v1/`
- `Schedule_Overview.md` → in `_archive/ai-workshop-youth-v1/`
- `Student_Workbook.docx` (root, stale 3-day version) → in `_archive/ai-workshop-youth-v1/`
- `Tool_Setup_Guide.md` (root, stale) → in `_archive/ai-workshop-youth-v1/` (canonical version stays in `curriculum/`)
- `Vision.md` → in `strategy/`
- `brian-speaking.jpeg` → in `brand/photos/`
- `header_banner_1200x628.png` → in `brand/images/`
- `header_stripe_1024.png` → in `brand/images/`

**Entire folder safe to delete (everything copied to `marketing/` and `brand/`):**
- `intro-session/`

**Junk to delete:**
- `.DS_Store` (root)
- `curriculum/.~lock.*` files
- `curriculum/lu*.tmp` files
- `intro-session/~$mpounding-Intelligence-Intro-Flyer.docx`

**Don't delete:** `curriculum/`, `brand/`, `marketing/`, `strategy/`, `website/`, `_archive/`, and the new `README.md`.

Or, even simpler: drag everything at root EXCEPT `README.md` and the new folders into the trash. The new folders contain everything that matters.
