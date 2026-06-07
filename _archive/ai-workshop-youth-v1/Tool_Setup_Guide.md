# Tool Setup Guide — 2-Day AI Workshop for Youth

Operational reference for Brian. Every tool used across the 2 days, with the honest fine print: age minimums, free-tier limits, and what has to be provisioned ahead of time.

> **Note:** Day numbers in some tables/sections below still reflect the original 3-day plan (especially the storefronts/payments rows tagged as "Day 3"). In the new 2-day workshop, those collapse into Day 2. Full alignment pass is pending the curriculum-content decisions in `Vision.md` (specifically: does the workshop still include a payment-setup segment now that money is no longer the headline value?).

> **Hard reality on age:** Almost every major consumer AI tool has a **13+ minimum**. For 12-year-olds, the supported pattern is either (a) a parent-owned account that the parent has explicitly authorized the child to use under supervision, or (b) a school/education account where the tool offers one. Brian needs to ask each parent of a 12-year-old whether they want to provide a supervised account or whether their 12-year-old should use Brian's "facilitator console" (Brian's screen, projected) for the AI demos that day. This is called out in the Parent Pre-Workshop Note.

> **Hard reality on payments (if payment setup stays in the curriculum):** All real payment platforms (Stripe, PayPal, Venmo, Gumroad payouts) require the account holder to be **18+**. Under-18 kids cannot legally hold the merchant account — they need a parent-owned account. The Day 2 monetization segment is built around this reality. (See open question at the bottom of `Vision.md` about whether the workshop still includes a payment-setup segment now that money is no longer the headline value.)

---

## Tool inventory

### Large language models (chat)

| Tool | Used for | Day | Tier | Min age | Notes |
|---|---|---|---|---|---|
| ChatGPT (OpenAI) | Universal copilot, prompting practice, ideation, debugging | 1, 2, 3 | Free tier works; Plus optional | **13+** (with parent consent under 18 in many regions) | Free tier rate-limits on GPT-4-class models — for hands-on prompting Day 1, free is fine. |
| Claude.ai (Anthropic) | Alternative copilot, longer-context tasks, writing | 1, 2, 3 | Free tier works | **18+** for personal accounts under Anthropic's standard ToS in most regions | For under-18s, kids should use ChatGPT or Gemini as their primary chat tool. Brian can demo Claude from his account. |
| Gemini (Google) | Alternative copilot, multimodal (image input) | 1, 2 | Free tier | **13+** for personal Google accounts; lower with school accounts | Useful as a comparison demo on Day 1. |

### Image generation

| Tool | Used for | Day | Tier | Min age | Notes |
|---|---|---|---|---|---|
| Adobe Firefly | Image gen exercise Day 1; product mockups Day 2 | 1, 2 | Free tier (limited generative credits/month) | **13+** with Adobe ID | Commercial-safe training data — useful framing point. |
| ChatGPT image generation | Quick image gen inside the chat workflow | 1, 2 | Plus accounts get higher limits; free has limited daily | **13+** | Lowest-friction option for kids who already have a ChatGPT account open. |
| Canva (Magic Studio / Magic Media) | Visual design + image gen | 2, 3 | Free tier OR Canva for Education (free for students 13+) | **13+** (Canva for Education available for younger via school) | Use this for thumbnails, product mockups, and Demo Day slide if a kid wants one. |
| Midjourney | Optional advanced image gen | 2 | **Paid only** (no free tier as of pilot prep) | 13+ via Discord | Skip unless a specific kid is already paying for it. Don't make it a default. |

### Voice and audio

| Tool | Used for | Day | Tier | Min age | Notes |
|---|---|---|---|---|---|
| Suno | Music / jingles for product demos | 2 | Free tier (limited daily generations) | **13+** with parent consent | Good for a kid who wants a soundtrack on their 60-sec demo video. |
| ElevenLabs (text-to-speech) | Voiceover on demos | 2 | Free tier | **13+** for TTS; **18+** for voice cloning | **Do not let kids clone voices.** Use stock voices only — this is a safety + consent lesson woven in. |

### Video

| Tool | Used for | Day | Tier | Min age | Notes |
|---|---|---|---|---|---|
| Runway | AI video gen (image-to-video for product demos) | 2 | Free tier (limited monthly credits) | **13+** | Use sparingly — credits run out fast across 10–15 kids. Demo from Brian's account, then have 2–3 kids try on their own accounts. |
| QuickTime / device screen recorder | 60-sec demo recording | 2, 3 | Built-in | n/a | Default option — every laptop has one. No AI required. |
| CapCut (optional) | Lightweight video editing | 2, 3 | Free | **13+** | Optional. Only if a kid wants to trim/polish their demo. |

### App and prototype builders

| Tool | Used for | Day | Tier | Min age | Notes |
|---|---|---|---|---|---|
| Lovable | No-code AI app builder (web apps from a prompt) | 2 | Free tier (limited daily messages); paid for more | **13+** in practice; ToS varies | **Default pick for the pilot.** Lowest friction, prompt-to-running-app, kids see a result in minutes. Flag for Brian: if Brian prefers Bolt.new (more agentic, also strong), it's interchangeable. |
| Bolt.new | Alternative no-code AI app builder | 2 | Free tier | **13+** | Equivalent to Lovable for our purposes. Pick one; don't teach both — would split the room. |
| Cursor | Code editor with AI built in | 2 | Free tier (Hobby) | **13+**; **16+** in EU | **Level-up path only.** Offer this to the 4–5 kids in the room who already code or want to. Don't make it a default — it's a code editor, not a no-code tool, and will overwhelm a 12-year-old. |
| Claude / ChatGPT (artifacts / canvas) | Prototype simple HTML pages, calculators, quizzes | 2 | Free works | 13+ / 18+ (see above) | Useful for kids who want a one-pager rather than a full app. |
| Glide | No-code app from a spreadsheet | 2 | Free starter tier | **13+** | Backup option if Lovable/Bolt is having a bad day. Honest: more limited but more reliable. |

### Storefronts and payment links (Day 3)

| Tool | Used for | Day | Tier | Min age | Notes |
|---|---|---|---|---|---|
| Gumroad | Digital product storefront (templates, guides, prompts, art) | 3 | Free tier (Gumroad takes a per-sale cut) | Payouts require **18+** + tax info | **Default for digital products.** Under-18 kids need a parent-owned Gumroad account that lists the kid's product. |
| Stripe Payment Links | Service offerings, one-off payments | 3 | Free to create; Stripe takes per-transaction fee | Account holder **18+** + verified ID | Under-18 kids need a parent's Stripe account. Parent Pre-Workshop Note flags this. |
| Venmo Business Profile | Local service payments (yard work, tutoring, mowing) | 3 | Free | **18+** | Parent-owned. Parent and kid set up together post-workshop; Day 3 covers the *setup workflow*, not the live account creation. |
| PayPal.me | Catch-all payment link | 3 | Free | **18+** | Same as Venmo — parent-owned. |
| Cash App | Backup payment option | 3 | Free | **18+** (formal); some teen accounts via parent | Mention as an alternative, don't centralize on it. |

### Hardware / room

| Item | Used for | Notes |
|---|---|---|
| Projector or large display | Brian's screen for demos | Required. Plan for HDMI + USB-C adapter. |
| Whiteboard or large pad | Pricing exercise, ideation, daily recap | Required. Bring fresh markers. |
| Wi-Fi (capacity for 15 simultaneous AI users) | Everything | Test the bandwidth ahead of time. Run a speed test with 5+ tabs of video gen open. |
| Power strips | Laptops will drain fast under AI workloads | Bring 3–4 power strips minimum. |
| Printed Student Workbooks | One per kid | Print at least 17 (15 + 2 backup). Spiral-bind if possible. |
| Name tents | Brian learns names by lunch Day 1 | Cheap card stock + a Sharpie. |

---

## Pre-workshop setup, by phase

### 4 weeks before pilot — Brian
- Decide app-builder default: **Lovable** (current pick) vs. Bolt.new. Don't teach both.
- Decide LLM default for kids: ChatGPT free tier (the safe, accessible bet). Claude.ai requires 18+; don't make kids sign up.
- Create Brian-owned "facilitator console" accounts on every tool (one of each, logged in on his laptop, projected). This is the demo screen.
- Create Brian-owned Gumroad account that he can demo product setup on Day 3.
- Set a bandwidth-tested room. Run the Wi-Fi speed test under load.

### 1 week before pilot — Brian → parents
- Send `Parent_Pre_Workshop_Note.docx` to every parent.
- For 12-year-olds specifically: confirm with parent whether the child will use a parent-supervised account or will work alongside Brian's demos. Do not assume.
- Confirm whose parent will be the "Demo Day payments anchor" — i.e., a parent who is willing to walk a kid through Stripe/Gumroad/Venmo setup after the workshop.

### Night before each day — Kids (via parent)

**Night before Day 1:**
- Laptop charged. Charger packed.
- Gmail / Google account confirmed and logged in (no new account creation on Day 1 — burns time).
- ChatGPT free account created and logged in (with parent for under-13s — though under-13s shouldn't have one at all per ToS; under-13s in our group use Brian's projected console for Day 1 prompting demos).
- Headphones (any kind).

**Night before Day 2:**
- Adobe Firefly account created (free; 13+ with parent help).
- Canva account created (free or Canva for Education).
- A photo of one personal interest saved to the laptop (used in image-gen exercise — pet, hobby, favorite place).

**Night before Day 3:**
- Parent and kid discuss: "if I sell something, whose payment account do we use?" (kid's account is not an option under 18). This is the most important pre-Day-3 conversation.
- Kid drafts a one-line answer to: "what am I selling, and who is my first 3 customers?"

---

## Free vs. paid — what Brian provisions vs. what kids bring

| Cost bucket | Items | Action |
|---|---|---|
| **Free for kids** | ChatGPT, Firefly, Canva (free or Education), Lovable free tier, Suno free, Runway free, Gumroad free | Kids sign up at home. No cost. |
| **Brian provisions (free or low-cost)** | His own console accounts on every tool; one Gumroad demo store | Brian's accounts. ~$0–$25 total. |
| **Optional paid (skip unless needed)** | ChatGPT Plus, Midjourney, Runway paid credits, Claude Pro | Don't require for the pilot. If Brian wants a richer image-gen demo, ChatGPT Plus or Firefly's paid tier is the cheapest add. |

---

## Flag for Brian — pick before pilot

1. **Lovable vs. Bolt.new.** Picked Lovable as default. Equivalent in capability; Lovable's onboarding is slightly gentler for first-timers. Bolt is more agentic. Either works — just pick one and stop offering both.
2. **Claude.ai for the 18-year-olds in the room?** It's 18+ and some seniors will already have accounts. Worth mentioning as a comparison tool. Don't require it.
3. **Demo Day live payment vs. setup-only.** Recommendation: **setup-only with parents on Day 3.** Day 3 ends with each kid having a payment link (parent-owned) ready to share — not necessarily a live transaction. If a parent wants to buy on the spot, fine. But don't promise live sales as the headline outcome.
