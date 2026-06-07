// Build script for Facilitator_Guide.docx — 3 days × 3 hours (Cohort 1 pilot v1, best-practices showcase)
// Run: cd .../curriculum/_build && node build_facilitator.js
// Outputs ../Facilitator_Guide.docx

const fs = require('fs');
const path = require('path');

const H = require('./facilitator_guide.js');

const {
  NAVY, GOLD, SOFT_GOLD, SLATE, LIGHT_NAVY, RULE,
  FONT_BODY, FONT_HEAD, FONT_DISPLAY,
  blank, pb, p, runs, r, H1, H2, H3, H4,
  bullet, bulletRich, num, callout, quote,
  agendaTable, scorecardTable, headerBand, titlePage,
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  PageNumber, PageBreak,
} = H;

// ───────── Title page override for 3-day × 3-hour format ─────────
const titlePage3Day = () => ([
  headerBand(),
  blank(), blank(),
  new Paragraph({
    spacing: { before: 600, after: 200 },
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: 'FACILITATOR GUIDE', font: FONT_HEAD, size: 44, bold: true, color: NAVY })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [new TextRun({ text: 'Cohort 1 — Pilot v1', font: FONT_HEAD, size: 28, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 100 },
    children: [new TextRun({ text: '3 days × 3 hours · 10–15 students · ages 16–22', font: FONT_BODY, size: 22, italics: true, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 },
    children: [new TextRun({ text: 'A best-practices showcase grounded in real receipts.', font: FONT_BODY, size: 20, italics: true, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 600, after: 100 },
    children: [new TextRun({ text: 'Facilitated by', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: 'Brian Tshilengi Di Bassinga', font: FONT_HEAD, size: 28, bold: true, color: NAVY })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: 'Yale University · B.S. Computer Science · Class of 2026', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: 'Yale Education Studies certificate', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: '6× Division I All-Ivy Athlete (track / sprinter)', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: 'Yale AI Symposium panelist — the only undergraduate on a panel of PhDs', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 400 },
    children: [new TextRun({ text: '1:1 coaching: Brandon + Tabib (5×\'d their detailing business) · Zac (current GM project mentee)', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 400 },
    children: [new TextRun({ text: 'Cohort 1 starts June 12, 2026', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
  }),
  pb(),
]);

// ───────── Front matter ─────────
const workshopAtAGlance = () => ([
  H1('Workshop at a glance'),
  p('Compounding Intelligence is a paid pilot workshop for students aged 16–22 who want to stop using AI to catch up and start using it to outsmart the room. It is the funnel destination for the free intro session of the same name.'),

  H3('The pivot — a best-practices showcase'),
  p('The previous draft of this curriculum was theory-driven. This version is grounded in audited receipts from Brian\'s own AI usage across Yale CS coursework, his computational biology thesis with Smita Krishnaswamy\'s lab, his consulting business, Stanford applications, Chinese language class, and his professional outreach work. The audits found strong receipts for some techniques, decent-but-reactive receipts for others, and weak receipts where Brian relied on intuition.'),
  p('Every lesson in this guide follows the same 7-part structure so the honesty is preserved and the teaching is rigorous: (A) the principle, (B) Brian\'s receipt, (C) where Brian fell short, (D) the researched best practice, (E) a worked example, (F) the student exercise, (G) the artifact they leave with. The witness voice applied to pedagogy.'),

  H3('The format — 3 days × 3 hours'),
  bullet('Day 1: 3 hours. Foundation. Lesson 1 (AI as Tutor) and Lesson 3 (Personalized Prompting) taught in 7-part structure. Baseline demo video recorded at end of day.'),
  bullet('Day 2: 3 hours. Field Onboarding (Lesson 2) as the depth lesson. Portfolio piece work begins in earnest.'),
  bullet('Day 3: 3 hours. Positioning (Lesson 4). Real outreach drafted, reviewed, sent during workshop. Final demo video recorded showing the change.'),
  bullet('9 hours total of facilitated time. The 30 days after the workshop carry the rest of the loop.'),
  bullet('10–15 students per cohort. Cap is firm — the format breaks above 15 at this duration.'),
  bullet('Each student brings a laptop. Brian facilitates solo.'),

  H3('The promise — honest version'),
  p('In 9 hours with 10–15 students, the workshop teaches the four lessons in their full form, gets every student to send at least one real outreach email during Day 3, advances a portfolio piece to a defendable v0.7, and produces a Day 1 → Day 3 demo video pair that visibly evidences how the student\'s reasoning changed. Booked meetings start during Day 3 and land mostly during the 30-day plan.'),

  H3('The four lessons'),
  num('AI as your tutor, not your ghostwriter — the mental shift. Taught on Day 1.'),
  num('How to onboard yourself into any field, fast — Brian\'s comp-bio → AIA case, deepened. Taught on Day 2 as the depth lesson.'),
  num('How to use AI for YOUR specific learning style — personalized prompting strategies (NOT debunked learning-styles theory). Taught on Day 1.'),
  num('How to position yourself in the rooms where this skill pays off — outreach craft. Taught on Day 3.'),

  H3('The deliverable backbone — what each student leaves with'),
  num('A real first move SENT, with at least one meeting on the path — at least one cold outreach email leaves the student\'s outbox during Day 3. Meetings tend to book within Days 3–14.'),
  num('A portfolio piece ADVANCED — defendable scaffold by end of Day 2, polished v0.7+ by end of Day 3, v1.0 lands in the 30-day plan.'),
  num('A 60-second demo video on Day 1 (baseline) and Day 3 (final) — observable evidence of how the student\'s thinking changed.'),

  H3('Voice — witness, not guru'),
  p('Brian shares what he did AND what he should have done. He is not the sage on the mountain. He is the recent grad who figured this out the hard way, came back to teach it, and brought the receipts. When the literature has a sharper move than the one Brian reached for, the curriculum says so. The credibility is earned, not asserted.'),

  H3('Brian\'s credentials (use verbatim, in this order)'),
  bullet('Yale University, B.S. Computer Science, Class of 2026'),
  bullet('Yale Education Studies certificate'),
  bullet('6× Division I All-Ivy Athlete (track / sprinter)'),
  bullet('The only undergraduate on a Yale AI Symposium panel alongside PhDs and professors (computational biology research at Smita Krishnaswamy\'s lab)'),
  bullet('Active 1:1 coaching of his brother Brandon + Tabib (5×\'d their car detailing business) and his friend Zac (currently being coached on the GM project)'),

  H3('What this guide is for'),
  p('This is the document Brian runs the workshop from. It is not for students. The Student Workbook is the student-facing companion; the Pre-Workshop Prep Guide is what students get before Day 1; the 30-Day Action Plan is what they get on Day 3.'),
  pb(),
]);

const prepChecklist = () => ([
  H1('Pre-workshop prep checklist (Brian)'),
  p('Walk this list in order. The checklist assumes Day 1 is the calendar date Cohort 1 opens (June 12, 2026 for the pilot). All "T-X" markers are days before Day 1.'),

  H2('T-14 days — Lock the open decisions'),
  bullet('Resolve every item in Appendix D. The open decisions are the only items in this guide that block delivery.'),
  bullet('Confirm room, dates, time, and total student count (firm 10 to 15).'),

  H2('T-7 days — Tools and accounts'),
  bullet('Provision the cohort Claude.ai workaround for any 16- or 17-year-old students. (See Tool Setup Guide.)'),
  bullet('Verify the Google Drive cohort space is live with a shared folder per student.'),
  bullet('Confirm any paid tool credits committed (e.g., Perplexity Pro, ChatGPT Plus) are active.'),
  bullet('Test the demo video upload pipeline end to end with a junk file — confirm it lands in the shared folder and Brian can access.'),

  H2('T-5 days — Communications'),
  bullet('Send Pre_Workshop_Prep_Guide.docx to every registered student. Emphasize the field-picking prep and the "one candidate in mind" ask.'),
  bullet('Send a separate confirmation email with date, time, address, what to bring (laptop, charger, headphones, water).'),
  bullet('Reply to the registration thread of any student who hasn\'t opened the prep guide by T-3.'),

  H2('T-3 days — Materials'),
  bullet('Print Student_Workbook.docx — one per student plus two spare.'),
  bullet('Print Thirty_Day_Action_Plan.docx — one per student plus two spare. Handed out on Day 3.'),
  bullet('Print this Facilitator Guide for Brian\'s own reference. One copy. Mark up freely.'),
  bullet('Print 15 copies of the Three-Outcome Scorecard page so Brian can mark by hand.'),

  H2('T-1 day — Room and self'),
  bullet('Confirm room setup: a U-shape or pod arrangement (not classroom rows). Whiteboard or large pad. Power strips for every seat.'),
  bullet('Walk each day\'s minute-by-minute agenda out loud once.'),
  bullet('Charge the laptop Brian uses for projected demos. Confirm the cable adapter works in the room.'),
  bullet('Sleep before Day 1. Energy is the curriculum.'),
  pb(),
]);

const threeOutcomeScorecard = () => ([
  H1('Three-Outcome Scorecard'),
  p('Track each student against the three artifacts. Mark at the end of each day. The scorecard is for Brian — never shown to students.'),

  H4('Legend'),
  bullet('Email sent — at least one cold outreach email left the student\'s outbox during Day 3. Workshop-time deliverable.'),
  bullet('Meeting on calendar — at least one meeting is scheduled by close of workshop or shortly after. Many meetings land in the 30-day window.'),
  bullet('Portfolio v0.7 — defendable scaffold in the cohort folder by end of Day 3, talkable for 60 seconds without notes.'),
  bullet('Demo video pair — Day 1 baseline and Day 3 final both uploaded.'),

  blank(),
  scorecardTable(),
  blank(),
  p('After Cohort 1, also track 30-day outcomes by email check-in at Day 14 and Day 30: meetings booked, replies received, portfolio v1.0 status. Those numbers tune Cohort 2.'),
  pb(),
]);

// ═════════════════════════════════════════════════════════════════
// DAY 1 — Foundation (180 min)
// ═════════════════════════════════════════════════════════════════

const day1Agenda = () => agendaTable([
  ['0:00–0:12', 'Cold open', 'Welcome + frame', 'Mirror the intro-session opener. Name the four lessons. Set the 3-day arc.'],
  ['0:12–0:25', 'Demo', 'Tutor vs. ghostwriter — live contrast', 'Project both prompts. Run them. 2 students name the difference.'],
  ['0:25–1:20', 'Lesson 1', 'AI as Tutor (7-part structure)', 'A→G. Including 18-min student exercise: write and run a Resistance Prompt.'],
  ['1:20–1:30', 'Break', '10 minutes', 'Hard 10. Water. Reset.'],
  ['1:30–2:30', 'Lesson 3', 'Personalized Prompting (7-part structure)', 'A→G. Including 25-min exercise: run multi-modal explanation prompt + retrieval check.'],
  ['2:30–2:50', 'Commit', 'Field commit + portfolio shape', 'Each student names a specific field and the shape of their portfolio piece.'],
  ['2:50–3:00', 'Record + close', 'Day 1 baseline demo video', '60-sec video per student. Upload. End on time.'],
]);

const day1Lesson1 = () => ([
  H2('LESSON 1 — AI as Tutor, Not Ghostwriter (55 min block, 0:25–1:20)'),
  p('The mental shift that everything else depends on. Taught in the 7-part structure (A→G). All times below are within the 55-minute block.', { italics: true }),

  H3('A. The principle (2 min)'),
  p('Stop asking AI to produce. Start asking it to teach you to produce. Engineer friction into the loop — the friction is where your brain does the work the AI would otherwise do for you. Athletic analogy Brian uses: a coach who runs your reps for you doesn\'t make you faster. A coach who calibrates the resistance does.'),

  H3('B. Brian\'s receipt — The Resistance Prompt (5 min)'),
  p('February 2026. HW2 in a Yale CS course (PCA / Autoencoder problem set). Brian had his first stab at Question 1 in hand but no idea whether his approach was right.'),
  H4('Prompt (verbatim)'),
  quote('"I am working on this PSET, I want you to help me learn the concepts to excel on these problems. Lets go problem by problem and help guide my thinking, give some resistance to giving me the answer and let your approach be inspired by neuroscience and educational psychologically proven teaching techniques. Here is my first shot at answering Question 1"'),
  H4('Outcome'),
  p('Claude refused to confirm Brian\'s first attempt. Instead it returned three specific mathematical questions Brian needed to work through. Brian was forced to derive the connection between PCA and autoencoders himself. The understanding stuck because the work was his.'),
  H4('Why this receipt is strong'),
  p('Brian engineered the tutor relationship deliberately. He asked for resistance, named the pedagogical frame ("neuroscience and educational psychology"), and submitted his own attempt for friction — not for confirmation.'),

  H3('C. Where Brian fell short — The Ghostwriter Slip (4 min)'),
  p('April 2026. A different course. A reading on the Kipf & Welling Graph Convolutional Networks paper. Brian was tired. He typed:'),
  H4('Prompt (verbatim, anti-pattern)'),
  quote('"answer this question [followed by question about Kipf & Welling\'s GCN paper, with two URLs attached]"'),
  H4('Outcome'),
  p('Brian got a graduate-level answer back. He turned it in. He did not actually engage with the material. He did not retain it. Two weeks later he could not have explained the GCN propagation rule to a peer.'),
  H4('Why this matters as teaching material'),
  p('This is the negative example. Brian, who literally teaches this technique, still used AI as ghostwriter when tired and under time pressure. Naming this in the room makes the technique credible — and it gives students permission to recognize the same pattern in themselves.'),
  H4('The broader gaps Brian found in his audits'),
  bullet('Almost never asked AI to quiz him before exams.'),
  bullet('Almost never asked AI to find the gaps in his own reasoning.'),
  bullet('Almost never asked "explain this multiple ways" or "give me three different analogies."'),
  bullet('Stress-tested his understanding reactively, not before meetings or assessments.'),
  callout('Athletic translation', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: 'The reactive pattern is what a sprinter does when they only do speed work on race day. The proactive pattern — the one this lesson is teaching — is the one that compounds.', font: FONT_BODY, size: 22 })],
    }),
  ]),

  H3('D. The researched best practice (8 min)'),
  p('Four converging streams of research recommend exactly the move Brian named in the Resistance Prompt. Five concrete recommendations follow.'),

  H4('Recommendation 1: Engineer "desirable difficulties" into the loop'),
  p('Robert Bjork\'s research at UCLA shows that learning conditions that feel harder in the moment — retrieval practice, spacing, interleaving — produce dramatically stronger long-term retention than easier study conditions. The friction is the point. Source: Bjork Learning and Forgetting Lab; Roediger & Karpicke (2006).'),

  H4('Recommendation 2: Treat each session as deliberate practice'),
  p('Anders Ericsson\'s work on expert performance shows that the practice that transfers is targeted at a specific weakness, in the learner\'s zone of proximal development, with immediate feedback. A prompt that asks AI to identify a specific weakness is closer to deliberate practice than a prompt that asks AI to produce a finished product. Source: Ericsson (2008), Academic Emergency Medicine.'),

  H4('Recommendation 3: Use Socratic role prompting'),
  p('Anthropic\'s prompt engineering documentation makes role-prompting one of the highest-leverage techniques: setting a system role ("you are an experienced tutor") significantly improves domain-specific performance. Source: Anthropic Prompt Engineering Tutorial. Academic research on Socratic LLM tutors (Chang 2023; SocraticLLM 2024) shows that multi-turn questioning rather than single-shot answering produces stronger student reasoning.'),

  H4('Recommendation 4: Self-explain after each AI exchange (Feynman + retrieval)'),
  p('The Feynman Technique — explain it in your own words as if to a non-expert — is a self-explanation move with strong cognitive science backing. Recent work ports it directly into LLM prompting workflows. Pair it with retrieval practice: close the AI window, write what you understood, then re-open and check. Sources: Roediger & Karpicke (2006), Bananote (2024), arxiv 2605.13695 RTLC.'),

  H4('Recommendation 5: Stress-test BEFORE the high-stakes moment, not after'),
  p('From interview-prep literature: candidates who run mock Q&A sessions before interviews perform significantly better than those who only review materials. Apply the same to exams, meetings, presentations: ask AI to interrogate you the day before, not after the grade comes back. Source: standard mock-interview research (Berkeley Career Engagement, Case Western Career Center).'),

  H3('E. Worked example — the best practice done well (4 min)'),
  p('Brian\'s Resistance Prompt is the worked example. Project it. Walk through it slowly. Have students annotate the four parts:'),
  num('Role assignment ("help me learn the concepts").'),
  num('Process directive ("problem by problem, guide my thinking").'),
  num('Friction request ("give some resistance to giving me the answer").'),
  num('Pedagogical frame ("inspired by neuroscience and educational psychologically proven teaching techniques").'),
  bulletRich([r('Then show the AI\'s response.', { bold: true }), r(' Three specific mathematical questions back at Brian. No answer. Just the next move.')]),
  bulletRich([r('Then name what happened.', { bold: true }), r(' Brian had to derive the PCA-autoencoder connection himself. The PCA understanding stuck. That is the whole technique in one example.')]),

  H3('F. Student exercise — Write and run YOUR Resistance Prompt (24 min)'),
  p('Each student picks a real concept they need to learn this week or this month — a topic from a class, a paper, an interview prep area, a coaching project. Then they write a Resistance Prompt that follows the four-part skeleton, run it on their preferred LLM, and answer the questions the AI returns.'),

  H4('Minute-by-minute inside the exercise'),
  bullet('0–4 min: Each student writes their target concept and current first-attempt thinking in the workbook. No AI yet.'),
  bullet('4–10 min: Each student writes their Resistance Prompt using the four-part skeleton. Brian circulates. Audit: every prompt must include all four parts.'),
  bullet('10–18 min: Students run the prompt and answer the AI\'s questions IN WRITING in the workbook. The writing is the discipline — students cannot just "think they understand."'),
  bullet('18–24 min: Pair-share. Each student tells their pair partner what gap the AI exposed in their thinking. Pair partners flag any answer that sounds like the student is faking it.'),

  H4('Hard rules during the exercise'),
  bullet('No copy-paste of AI output as the answer in the workbook. The workbook captures the STUDENT\'s answer to the AI\'s questions.'),
  bullet('If the AI gives an answer instead of asking questions, the student rewrites the prompt and runs again.'),
  bullet('Brian audits 2–3 students by having them defend one written answer aloud.'),

  H3('G. The artifact (2 min, captured during the exercise)'),
  p('Each student leaves Day 1 with:'),
  bullet('One saved Resistance Prompt — their own, applied to a real concept they actually need to learn.'),
  bullet('A written record of three gaps the AI exposed in their thinking on that concept.'),
  bullet('A one-sentence reflection: "the part I was faking is __."'),
  p('This becomes the seed prompt pattern they reuse on Day 2 (onboarding) and Day 3 (positioning).'),
  callout('Where this artifact maps in the three-outcome backbone', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: 'This is the foundation for the demo video pair. The Day 1 baseline video is recorded right after the Resistance Prompt exercise — the change between Day 1 and Day 3 video is the most parent-legible evidence of the workshop\'s effect.', font: FONT_BODY, size: 22 })],
    }),
  ]),
]);

const day1Lesson3 = () => ([
  H2('LESSON 3 — Personalized Prompting (60 min block, 1:30–2:30)'),
  p('How to tune AI to YOUR brain — without falling back on the debunked "learning styles" framing. The Yale Ed Studies cert pays off here. 7-part structure. All times below are within the 60-min block.', { italics: true }),

  H3('A. The principle (3 min)'),
  p('AI can be tuned to your existing strengths — what you already know, the analogies that click for you, the explanation modes that let your brain do the work. The right frame is NOT "what learning style am I" — that theory has been debunked at the level of cognitive science. The right frame is "what prompting moves give me the retrieval, the worked examples, and the bridges from what I already know that make new material stick."'),
  callout('The framing students need to hear', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: '"You are not picking a learning style. The research on learning styles is decisively negative — Pashler et al. 2008, Riener & Willingham 2010. You are picking the prompting moves that make your brain do the work it needs to do to remember this in 6 weeks. Big difference."', font: FONT_BODY, size: 22 })],
    }),
  ]),

  H3('B. Brian\'s receipt — the visio-spatial intuition (3 min)'),
  p('Brian\'s audit found this is his WEAKEST receipt category. The honest version: Brian personalized intuitively — visio-spatial frames, sports analogies from sprinting, build-on-what-you-know moves — but rarely declared the preference explicitly in his prompts. The closest he came to a strong receipt was during Chinese language work, when he asked AI to "explain the grammar like a track race — what is the start, what is the handoff, what is the finish." The output was unusually sticky for him. But he never built a library of these moves.'),

  H3('C. Where Brian fell short (3 min)'),
  bullet('Almost never declared his prompting preferences explicitly at the top of a prompt.'),
  bullet('No systematic library of personal prompting patterns. Each new prompt was reinvented.'),
  bullet('Never asked "explain it three different ways and let me pick" — even though that move costs nothing.'),
  bullet('Never asked for analogies mapped explicitly to things he already knew (sprinting, music, building).'),
  p('Brian\'s honest read: this is the lesson he himself most needed to internalize. He is teaching it because he had to learn it the hard way.', { italics: true }),

  H3('D. The researched best practice (10 min)'),
  p('Five recommendations grounded in cognitive science. Note that the FIRST recommendation is what NOT to do.'),

  H4('Recommendation 0 (the don\'t): Do not use the VAK / learning-styles framing'),
  p('Pashler, McDaniel, Rohrer and Bjork\'s 2008 review concluded "at present, there is no adequate evidence base to justify incorporating learning-styles assessments into general educational practice." Riener and Willingham (2010) put it more bluntly: "there is no credible evidence that learning styles exist." This is settled. Use the language of prompting patterns and cognitive load instead.'),

  H4('Recommendation 1: Reduce extraneous cognitive load — use worked examples'),
  p('John Sweller\'s Cognitive Load Theory shows that for novices, walking through worked examples reduces extraneous load and lets working memory build the schemas that intermediate problem-solving requires. In prompting: instead of asking AI to "explain X," ask it for three worked examples from simple to hard, and don\'t state the rule until after the third example. Source: Sweller (1988); Educational Psychology Review.'),

  H4('Recommendation 2: Bridge from prior knowledge'),
  p('Cognitive science is unanimous that new learning is built on top of existing schemas. The strongest prompts explicitly tell AI what the learner already knows and ask it to start there. For Brian, that\'s sprinting and music. For another student it might be cooking or video games. The bridge is the move.'),

  H4('Recommendation 3: Use metacognitive prompting moves'),
  p('Kimberly Tanner\'s 2012 CBE-Life Sciences Education paper "Promoting Student Metacognition" provides specific questions students should ask themselves while learning: what do I know, what am I monitoring, how would I evaluate whether I got it. These translate directly into prompts: ask AI to teach, then ask AI to QUIZ you, then ask AI to evaluate your answer against your own evaluation. Source: Tanner (2012).'),

  H4('Recommendation 4: Ask for three explanations and pick the one that transferred'),
  p('Multi-representation learning research shows that students who encounter the same concept in multiple modalities (worked example, analogy, first-principles derivation) retain better than students who encounter one. The prompt move: "Explain X to me in three different ways — first from first principles, second through an analogy to [thing I already know], third as a worked example. Then ask me which one I can re-explain back to you."'),

  H4('Recommendation 5: Borrow from AI tutoring systems that work'),
  p('Khan Academy\'s Khanmigo personalizes by saving prior interests and using them to enrich future explanations; J-PAL\'s independent evaluation showed mastery gains comparable to human tutors. The portable insight: name your interests explicitly in your prompts and reuse them as a "prior interests" header. Source: Khan Academy Khanmigo Interests (2024); J-PAL evaluation.'),

  H3('E. Worked example — the multi-modal prompt sequence (5 min)'),
  p('A researched exemplar Brian projects and walks through. Concept used in the demo: backpropagation in neural networks (chosen because most students have heard of it without truly understanding it).'),
  H4('Step 1 — Declare prior knowledge'),
  quote('"Before you explain backpropagation: I already understand the chain rule from calculus, I already understand how a forward pass through a function works, and I have built a small neural net before. Start ABOVE that floor."'),
  H4('Step 2 — Ask for three explanations'),
  quote('"Explain backpropagation in three different ways. First, from first principles — derive the gradient step. Second, through an analogy to a process I already know — choose one of: a track relay, debugging code, or a thermostat. Third, as a worked example with a 3-layer network and small numbers. Don\'t tell me which one you think is best."'),
  H4('Step 3 — Pick and re-explain (retrieval practice)'),
  quote('"Now I\'m going to close this window and write my own one-paragraph explanation of backpropagation using whichever of your three explanations transferred. After I paste my paragraph back in, quiz me on two follow-up questions that test whether I understood or just paraphrased."'),
  p('This is the whole technique. Three prompts. Two are about how AI talks to you. The third is retrieval. Notice the absence of any "I am a visual learner" framing.'),

  H3('F. Student exercise — Build YOUR Personal Prompting Profile (25 min)'),

  H4('Minute-by-minute inside the exercise'),
  bullet('0–3 min: Each student lists three things they already understand well — domains, skills, hobbies. These become their bridge anchors.'),
  bullet('3–6 min: Each student picks ONE concept from their target field they have heard of but cannot truly explain.'),
  bullet('6–18 min: Each student runs the three-step multi-modal prompt sequence above on that concept, using their own three bridge anchors. They write their own one-paragraph explanation in the workbook between Step 2 and Step 3.'),
  bullet('18–22 min: Students close the AI window and answer the AI\'s two follow-up questions in writing — without re-opening. This is retrieval practice in action.'),
  bullet('22–25 min: Each student saves their personal prompting profile in the workbook: 3 bridge anchors, 1 working multi-modal prompt template, 1 retrieval-check prompt.'),

  H3('G. The artifact (captured during exercise)'),
  p('Each student leaves Day 1 with a Personal Prompting Profile in their workbook containing:'),
  bullet('Three named bridge anchors from their prior knowledge.'),
  bullet('A multi-modal explanation prompt template they can reuse on any new concept.'),
  bullet('A retrieval-check prompt template.'),
  bullet('One worked instance of the full sequence on a concept they actually needed to learn.'),
  p('This artifact pairs with the Resistance Prompt from Lesson 1. By end of Day 1, every student has TWO portable prompt patterns calibrated to themselves.'),
]);

const day1Close = () => ([
  H2('Field commit + portfolio shape (20 min, 2:30–2:50)'),
  p('Each student names a field (one specific sentence) AND the shape of their portfolio piece. The Pre-Workshop Prep Guide asked them to think about both in advance — most arrive with a candidate.'),
  bullet('Strong picks: a specific research area, a specific industry niche, a specific skill applied to a real project.'),
  bullet('Weak picks Brian redirects: "tech" (too broad), "medicine" (too broad), "I want to be a CEO" (not a field).'),
  bullet('The four portfolio shapes (also in Workbook Day 1 §3): research summary, working prototype scaffold, creative case study, data analysis.'),

  H2('Day 1 baseline demo video (10 min, 2:50–3:00)'),
  p('Each student records a 60-second video. Phone or laptop. No retakes. Brian does not coach the content — that is intentional.'),
  bulletRich([r('Prompt to students: ', { bold: true }), r('"Tell me what you\'re working on and how you\'re using AI to think about it. Sixty seconds. One take."')]),
  bullet('Upload to the student\'s subfolder in the shared folder. Brian confirms the upload happened before the student leaves.'),
  bulletRich([r('This is the baseline. ', { bold: true }), r('On Day 3, they record again. The change between these videos is the most parent-legible artifact of the workshop.')]),

  H2('Differentiation notes — 16-year-old vs. 22-year-old'),
  H4('For the 16-year-old'),
  bullet('Lesson 1 exercise: completing the Resistance Prompt and answering the AI\'s questions in writing is enough. Do not require a meta-prompt.'),
  bullet('Lesson 3 exercise: three bridge anchors can be hobbies (gaming, sports, art). The bridge does not need to be technical.'),
  bullet('Field pick: broader is fine ("computational biology" vs. "single-cell RNA-seq in cardiac tissue").'),
  H4('For the 22-year-old'),
  bullet('Lesson 1 exercise: also write the meta-prompt — i.e., a Resistance Prompt that another student in the room could use to find their own pattern. Forces transfer.'),
  bullet('Lesson 3 exercise: at least one of the three bridge anchors must be technical (a research method, a tool, a framework).'),
  bullet('Field pick: narrower, with a named open question from a 2024–2026 paper as a constraint.'),
  bullet('Pair-with-younger move: during the build segment, frame the 22-year-old as thinking partner for an adjacent 16-year-old. Teammate, not babysitter.'),

  H2('Mentor circulation cues'),
  bullet('0:00–0:12 — front of room. Set energy.'),
  bullet('0:12–0:25 — front of room. The demo is the teaching.'),
  bullet('0:25–1:20 — circulate constantly during the Resistance Prompt exercise. The 60-second-per-student audit is the highest-leverage move of Day 1.'),
  bullet('1:30–2:30 — full circulation during the multi-modal sequence. Watch for students who skip Step 3 (retrieval).'),
  bullet('2:30–2:50 — sit with the 2–3 students who don\'t have a field. Stand only for room-wide redirects.'),
  bullet('2:50–3:00 — back to front, but visible. Watch the upload pipeline. Help anyone whose video failed.'),

  H2('End-of-day deliverable check'),
  H4('Three-outcome status by close of Day 1'),
  bullet('Email sent — not yet (Day 3 outcome).'),
  bullet('Portfolio scaffold — field named and shape chosen. Not yet built.'),
  bullet('Demo video — baseline recorded and uploaded for every student.'),
  p('If any student has not uploaded a baseline video by 2:58, Brian sits with them until it is uploaded. Do not let a student leave Day 1 without the baseline. The whole arc depends on it.'),

  H2('Common failure modes + recovery'),
  H4('Failure: Students don\'t engage with the cold open.'),
  bullet('Recovery: Drop to one direct question to one student by name. "Maya, when you used ChatGPT this week, what was the assignment?" Specific beats general.'),
  H4('Failure: A student insists they are "a visual learner."'),
  bullet('Recovery: "Cool — the learning-styles model didn\'t hold up in the research (Pashler, Willingham). But your prompting moves can absolutely be tuned. Let\'s call it that instead." Then walk them through a multi-modal prompt with their preferred analogy.'),
  H4('Failure: A student\'s Resistance Prompt produces an answer instead of friction.'),
  bullet('Recovery: Audit the four parts of their prompt aloud. Usually the friction request is missing or too soft. Rewrite and re-run.'),
  H4('Failure: A student skips the retrieval step in Lesson 3.'),
  bullet('Recovery: Hand them a printed copy of the AI\'s explanation, take their laptop away, and ask them to write the paragraph longhand. The friction is non-negotiable.'),
  H4('Failure: The 22-year-old hijacks a discussion with credentials.'),
  bullet('Recovery: "Cool — give the 16-year-old next to you the prompt you would write for this." Reframe expertise as teaching, not asserting.'),

  callout('AI literacy thread (Day 1 callout, ~90 seconds)', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: '"Two things AI will do today that you need to catch: it will hallucinate citations, and it will be confidently wrong. The patterns we\'re building protect against both — when you ask AI to teach you instead of write for you, the wrong answer becomes obvious faster. That\'s not a side effect — that\'s the whole reason this workshop exists."', font: FONT_BODY, size: 22 })],
    }),
  ]),
  pb(),
]);

const day1 = () => ([
  H1('DAY 1 — Foundation (180 min)'),
  p('Theme: The mental shift (Lesson 1), the personalized prompting moves (Lesson 3), the field commit, the baseline video. Two 7-part lessons on Day 1; the depth lesson is Day 2.', { italics: true }),

  H2('Learning objectives'),
  num('Students can demonstrate the difference between a ghostwriter prompt and a Resistance Prompt and can write their own four-part Resistance Prompt for any topic.'),
  num('Students have built their own Personal Prompting Profile — three named bridge anchors plus a multi-modal explanation template plus a retrieval-check template — and used it on a real concept.'),
  num('Each student has committed to a specific field and chosen the shape of their portfolio piece.'),
  num('Each student has recorded and uploaded a 60-second Day 1 baseline demo video.'),

  H2('Materials needed'),
  bullet('Projector + Brian\'s laptop (mirroring on).'),
  bullet('Whiteboard or large pad + markers.'),
  bullet('Printed Student Workbook per student.'),
  bullet('Printed Three-Outcome Scorecard.'),
  bullet('Phone tripod or laptop stand for baseline demo videos (optional — phones work).'),
  bullet('Shared folder set up with a subfolder per student (use student first name).'),

  H2('Minute-by-minute agenda (180 min)'),
  day1Agenda(),

  H2('Segment notes'),

  H3('0:00–0:12 · Cold open + frame'),
  p('Mirror the intro-session opener. The 12 minutes carry both the energy set and the curriculum frame.'),
  bulletRich([r('Hand-raise: ', { bold: true }), r('"Who used AI in the last 24 hours and couldn\'t tell me what you actually learned? Keep your hand up if you\'ve done that more than once this week."')]),
  bulletRich([r('Athletic moment: ', { bold: true }), r('"I ran the 100 and the 200 at Yale for four years. The reason I got to All-Ivy six times wasn\'t talent. It was reps that compounded. We\'re doing that with AI. We have 9 hours together over three days. Today is your block start."')]),
  bulletRich([r('Frame the four lessons: ', { bold: true }), r('"Each lesson follows the same shape — what the technique is, what I actually did with it, where I fell short, what the research says, and what you\'re going to do with it. I\'m showing you my receipts AND my gaps. The teaching is in both."')]),
  bulletRich([r('Name the 3-day arc: ', { bold: true }), r('"Today: tutor mode and personalized prompting. Tomorrow: how to onboard yourself into any field in weeks instead of years. Day 3: how to reach into the room where this skill pays off. By the end of Day 3 you will have sent at least one cold email that gets you a meeting."')]),

  H3('0:12–0:25 · Demo — Tutor vs. ghostwriter (live contrast)'),
  p('Brian projects his screen. Run two prompts back to back, live. The contrast is the teaching.'),
  H4('Prompt A (ghostwriter, the wrong one — this is the actual GCN prompt Brian regrets)'),
  quote('"answer this question [paste a real coursework question]"'),
  H4('Prompt B (tutor, the right one — abbreviated Resistance Prompt)'),
  quote('"I am working on this question. Help me learn the concept. Go step by step, give resistance to giving me the answer, let your approach be inspired by cognitive science. Here is my first attempt."'),
  p('After both run, Brian takes 2 student responses to "which one made you smarter for next time?" Land the frame in one sentence: "AI as tutor compounds. AI as ghostwriter doesn\'t — and I know because I\'ve done both."'),

  ...day1Lesson1(),

  H3('1:20–1:30 · Break (10 min)'),
  p('Hard 10. Brian does not coach during break. Water, bathroom, stretch.'),

  ...day1Lesson3(),

  ...day1Close(),
]);

// ═════════════════════════════════════════════════════════════════
// DAY 2 — Field Onboarding (180 min, depth lesson)
// ═════════════════════════════════════════════════════════════════

const day2Agenda = () => agendaTable([
  ['0:00–0:08', 'Warm open', 'Day 2 frame', 'Lesson 2 is the depth lesson. Today we onboard.'],
  ['0:08–0:25', 'Story', 'Brian\'s comp-bio → AIA case', 'The story made operational. Name the gap honestly.'],
  ['0:25–2:00', 'Lesson 2', 'Field Onboarding (7-part structure)', 'A→G. Including 40-min exercise: build the Field Map.'],
  ['2:00–2:10', 'Break', '10 minutes', 'Hard 10.'],
  ['2:10–2:55', 'Build', 'Portfolio piece — deep build', 'Each student advances their piece from scaffold to v0.5. Brian audits.'],
  ['2:55–3:00', 'Close', 'Day 3 preview', 'Tomorrow we send. Bring your one candidate fully researched.'],
]);

const day2Lesson2 = () => ([
  H2('LESSON 2 — Field Onboarding (95 min block, 0:25–2:00)'),
  p('The depth lesson. The technique that turned Brian from zero in computational biology to the only undergrad on a Yale AI Symposium panel in 18 months. 7-part structure. All times below are within the 95-minute block.', { italics: true }),

  H3('A. The principle (3 min)'),
  p('Compress your time-to-fluency in a new field by treating onboarding as a project, not a hope. The moves: map the vocabulary, identify the most-cited papers and the names attached to them, surface the open questions the field has not yet solved, and read adversarially using AI as your toughest advisor. The point is not to "study" the field. The point is to be able to hold a conversation in the field that earns you the next conversation.'),

  H3('B. Brian\'s receipt — The PHATE Deep Research (6 min)'),
  p('January 2026. Brian was entering computational biology for thesis work with Smita Krishnaswamy\'s lab. PHATE — Potential of Heat-diffusion for Affinity-based Transition Embedding — was one of the lab\'s foundational visualization methods. Brian had to onboard fast.'),
  H4('Prompt (verbatim)'),
  quote('"I want you to do a deep research to understand what is this fate analysis? This visualization of big data what is it doing? What bottleneck is it solving in big data? What is why the people that cite this paper, what are they saying about it? And to give me a better understanding of how this is fitting into the current landscape of bioinformatics, and just big data in general."'),
  H4('Outcome'),
  p('AI returned a structured response that did four things at once:'),
  bullet('Synthesized the paper\'s core contribution — preserving local AND global structure simultaneously in single-cell embeddings.'),
  bullet('Ran a citation analysis — who cites this paper, in what subfield, with what extensions.'),
  bullet('Mapped the limitations — where PHATE struggles and what the open critiques are.'),
  bullet('Placed it in the bioinformatics landscape — UMAP, t-SNE, force-directed layouts, what trade-offs it accepts.'),
  p('Brian could walk into the lab and discuss PHATE the next day. Not because he had memorized a Wikipedia entry. Because he understood what bottleneck it solves and what questions it leaves open.'),
  H4('Why this receipt is strong'),
  p('The "bottleneck + citation map + landscape" frame is the field-onboarding move at its sharpest. Brian asked AI for four distinct artifacts in one prompt. Students can copy this template directly.'),

  H3('C. Where Brian fell short (4 min)'),
  p('The PHATE work is excellent. Most of Brian\'s other onboardings were ad hoc.'),
  bullet('Brian onboarded organically as work demanded — read the paper in front of him today, learn the vocabulary that came up in lab meeting yesterday. This worked, but it was reactive.'),
  bullet('Brian did not systematically identify the 5–10 core questions, key researchers, or primer papers as a discipline. He would have onboarded into computational biology twice as fast if he had.'),
  bullet('Brian rarely ran citation network analysis on a new field — even though it is one prompt away.'),
  bullet('Brian almost never made a Field Map artifact before starting work. He kept the field in his head; it got fuzzy.'),
  callout('The honest version', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: '"What I am teaching you in this lesson is what I should have been doing all along. The PHATE prompt is one example of doing it right. Most of my onboardings were the reactive version. You\'re going to do the proactive version today."', font: FONT_BODY, size: 22 })],
    }),
  ]),

  H3('D. The researched best practice (12 min)'),
  p('Five recommendations grounded in literature-review methodology, knowledge-management research, and how researchers actually navigate unfamiliar fields.'),

  H4('Recommendation 1: Use Keshav\'s three-pass paper-reading method'),
  p('S. Keshav\'s 2007 ACM SIGCOMM paper "How to Read a Paper" remains the standard reference for efficient paper reading. Pass 1: title, abstract, intro, headings, conclusions — 5–10 minutes for a bird\'s-eye view. Pass 2: figures, tables, and the body, without getting stuck on math — grasp content not details. Pass 3: full read, attempt to reconstruct the argument, identify weak points. AI accelerates each pass without replacing it. Source: Keshav (2007), SIGCOMM CCR.'),

  H4('Recommendation 2: Build a Field Map artifact, not a mental model'),
  p('Tiago Forte\'s "Building a Second Brain" (CODE: Capture, Organize, Distill, Express) makes the case that knowledge held only in the head decays; knowledge captured in a structured external artifact compounds. For field onboarding, the artifact is a Field Map: vocabulary, papers, people, open questions, your own first-pass observations. Progressive summarization — highlight, then bold, then summarize — keeps the map usable as it grows. Source: Forte (2022).'),

  H4('Recommendation 3: Aim for T-shaped fluency'),
  p('The T-shaped knowledge framework — broad across many adjacent areas, deep in one — is the explicit goal of field onboarding. You build the horizontal bar fast (vocabulary, landscape, citation map), then you deepen the vertical bar where the work demands it (one paper read adversarially, one sub-area you can hold your own in). Source: T-shaped skills profile literature; SkillBrew (2024).'),

  H4('Recommendation 4: Onboard from co-authors and postdocs, not senior PIs'),
  p('Two PhD-onboarding patterns converge: (a) recent papers reveal the active research front, and (b) co-authors and postdocs respond to outreach at significantly higher rates than senior PIs. Combine: identify the 5 most-cited papers from the last 3 years, list every author and co-author, filter to the postdocs and grad students. They become both your reading list and your first outreach targets on Day 3. Source: Princeton PCUR cracking-cold-emails guide; Undergrad in the Lab.'),

  H4('Recommendation 5: Use AI to surface open questions, not to summarize'),
  p('The pattern Brian used in the PHATE prompt — "what bottleneck does this solve" + "what are people citing this paper saying" — is closer to citation network analysis than to summary. Karpathy\'s research-paper tooling (Research Lei, researchpooler) reflects the same instinct: paper-as-node-in-a-graph, not paper-as-isolated-document. Prompt for the graph. Source: Karpathy (researchpooler); arxiv 2110.06354.'),

  H3('E. Worked example — the PHATE prompt, expanded (5 min)'),
  p('Brian projects the PHATE prompt and walks through what it asked for, what came back, and what he did next. Then he projects an UPGRADED version of the same prompt — the version he should have used as a default for every new field.'),
  H4('Upgraded "Field Map" prompt'),
  quote('"You are an expert in [FIELD]. I am onboarding into this field over the next 30 days. Do a deep research pass and return: (1) the 10 vocabulary words I will hear most often and need to know — one sentence definition + one concrete example each. (2) The 5 most-cited papers from the last 3 years and the names of their first and last authors. (3) The 3 open questions those papers name but do not solve. (4) The 2 methodological debates currently active in the field. (5) The 1 sentence I would say to a senior researcher in this field to prove I am not faking. Cite your sources for each."'),
  p('This is the move. One prompt. Five artifacts. Verify the citations the AI returns by opening the source links — hallucinated papers are a known failure mode.'),

  H3('F. Student exercise — Build YOUR Field Map (45 min)'),
  p('Each student executes the Field Map prompt on their chosen field, verifies what came back, runs Keshav\'s three-pass method on ONE of the surfaced papers, and produces a 1-page Field Map artifact.'),

  H4('Minute-by-minute inside the exercise'),
  bullet('0–5 min: Each student writes their field in one specific sentence at the top of the Field Map worksheet.'),
  bullet('5–20 min: Each student runs the upgraded Field Map prompt. Fills in the workbook\'s vocabulary table (10 words + paraphrase + example), papers list, open questions, and the "one sentence" line. Brian circulates and audits paraphrases — the paraphrase column is where understanding happens.'),
  bullet('20–25 min: Each student picks ONE paper from the five surfaced. Verifies the paper exists by opening the link. (If the paper is hallucinated, the student knows AI failed here; they pick a different one.)'),
  bullet('25–45 min: Each student runs Keshav\'s three-pass method on that one paper. Pass 1 (5 min): title, abstract, intro, headings, conclusions. Pass 2 (8 min): figures and body. Pass 3 (7 min): identify one strong point, one weak point, one open question this paper raises. Use the Resistance Prompt from Day 1 to read adversarially — ask AI to quiz you after each pass.'),

  H4('Hard rules during the exercise'),
  bullet('The vocabulary table must include the student\'s own paraphrase in the third column. If the student cannot paraphrase a word, it goes back into a re-prompt.'),
  bullet('The "one sentence to prove I am not faking" must be in the student\'s own voice, not AI\'s.'),
  bullet('At least one author from the papers list must be a postdoc or co-author (not the senior PI). This is the candidate the student brings to Day 3.'),
  bullet('Brian audits 3 students by asking them to defend one Field Map entry aloud.'),

  H3('G. The artifact (captured during exercise)'),
  p('Each student leaves Day 2 with:'),
  bullet('A 1-page Field Map: 10 vocabulary words with paraphrases, 5 papers, 3 open questions, 2 methodological debates, 1 "I-am-not-faking" sentence.'),
  bullet('One adversarial-read pass on ONE of the surfaced papers — including strong point, weak point, and the open question it raises.'),
  bullet('A named candidate (postdoc or co-author) to research and reach out to on Day 3.'),
  p('This is the foundation for everything Day 3 does. Without the Field Map, the outreach has nothing specific to say.'),
]);

const day2PortfolioBuild = () => ([
  H2('Portfolio piece — deep build (45 min, 2:10–2:55)'),
  p('Day 1 chose the shape. Day 2 advances the portfolio piece from scaffold to v0.5. The Field Map from Lesson 2 feeds directly in — the portfolio piece is the student\'s first artifact IN the field, not about the field generically.'),
  H4('What v0.5 looks like by piece type'),
  bullet('Research student: a 1-page synthesis of the open question + 3 paragraphs on why it matters + 1 paragraph on how the student would approach it. References at least 2 of the 5 papers from the Field Map.'),
  bullet('Build student: a working prototype that does ONE specific thing, plus a 1-paragraph methodology note. The thing the prototype does must connect to one of the 3 open questions from the Field Map.'),
  bullet('Creative student: a 2–3 paragraph case study, working title, central question, and one piece of "evidence" (a sketch, a reference, a small artifact made).'),
  bullet('Analysis student: a chart or table with one clean annotation, a methods note, and a paragraph naming what the analysis reveals that was not obvious before.'),

  H4('Brian\'s audit during this segment'),
  bullet('Every student gets one verbal-defense check: "explain this sentence to me." If they can\'t, the sentence is rewritten on the spot or cut.'),
  bullet('At least one vocabulary word from the Field Map must appear correctly used in the piece.'),
  bullet('At least one open question from the Field Map must be referenced.'),
  bullet('Filename and folder location must be clean. Brian audits the shared folder visually at 2:50.'),

  H2('Differentiation notes'),
  H4('For the 16-year-old'),
  bullet('Field Map: 8 vocabulary words is fine. Paraphrase quality matters more than count.'),
  bullet('Adversarial read: completing Pass 1 and Pass 2 is enough. Pass 3 can be lighter.'),
  bullet('Portfolio v0.5: a clean 1-page synthesis is a win.'),
  H4('For the 22-year-old'),
  bullet('Field Map: 10 vocabulary words plus a "what I would push back on" note. Forces real reading.'),
  bullet('Adversarial read: full three passes. Pass 3 must include a named methodological critique.'),
  bullet('Portfolio v0.5: must include an evaluable hook — a hosted link, a working API call, or a named data source.'),

  H2('Mentor circulation cues'),
  bullet('0:08–0:25 — front of room. The story is Brian\'s.'),
  bullet('0:25–2:00 — full circulation during the Field Map and adversarial read. This is the densest segment of the workshop. Students need help fast.'),
  bullet('2:10–2:55 — sit at the front but visible. Students bring their piece for the verbal-defense check. Fastest review cycle wins.'),
  bullet('2:55–3:00 — front of room. Close on time.'),

  H2('End-of-day deliverable check'),
  H4('Three-outcome status by close of Day 2'),
  bullet('Email sent — not yet (Day 3 outcome).'),
  bullet('Meeting on calendar — not yet (Day 3+).'),
  bullet('Portfolio piece — v0.5 in cohort folder. Defendable for 30 seconds aloud.'),
  bullet('Demo video — Day 1 baseline still in folder. Day 3 final pending.'),

  H2('Common failure modes + recovery'),
  H4('Failure: AI returns hallucinated paper titles in the Field Map.'),
  bullet('Recovery: Use this as a teaching moment. "AI just lied to you. This is the second thing you have to catch." Have the student verify each paper title by opening the link.'),
  H4('Failure: A student\'s Field Map is generic — paraphrases that match the AI definition word-for-word.'),
  bullet('Recovery: Ask the student to explain one paraphrase aloud as if to a friend. The aloud version is the paraphrase. Rewrite the workbook column from that.'),
  H4('Failure: A student\'s portfolio piece is impressive-looking but unable to be defended.'),
  bullet('Recovery: Two questions — "What does this sentence mean?" and "Why is this sentence here?" If they can\'t answer either, the sentence gets rewritten in their own words.'),
  H4('Failure: The Field Map exercise runs over and portfolio build is at risk.'),
  bullet('Recovery: At 1:55, name the time aloud. "Five minutes. Wrap the third pass even if it is rough. We MUST advance the portfolio piece — the portfolio is what your Day 3 outreach attaches to."'),

  callout('AI literacy thread (Day 2 callout, ~90 seconds)', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: '"Every paper title AI gave you today needs to be verified. AI hallucinates citations confidently. The Field Map is only as good as the sources you actually opened. This is non-negotiable — if you send a Day 3 email referencing a paper that doesn\'t exist, the recipient will dismiss everything you say next."', font: FONT_BODY, size: 22 })],
    }),
  ]),
  pb(),
]);

const day2 = () => ([
  H1('DAY 2 — Field Onboarding (180 min)'),
  p('Theme: Lesson 2 as the depth lesson. The technique that turned Brian from zero to AIA-panel-ready in 18 months, taught at full strength. Portfolio piece advances to v0.5 by close.', { italics: true }),

  H2('Learning objectives'),
  num('Students can name the upgraded Field Map prompt and explain why it is sharper than a "summarize this field for me" prompt.'),
  num('Students have completed a Field Map artifact: 10 vocabulary words with paraphrases, 5 papers, 3 open questions, 2 methodological debates, 1 "I-am-not-faking" sentence.'),
  num('Students have run Keshav\'s three-pass method on one paper from their Field Map and named the open question it raises.'),
  num('Students have advanced their portfolio piece from scaffold (Day 1) to v0.5 (Day 2). Defendable for 30 seconds aloud.'),
  num('Each student has identified the named candidate (postdoc or co-author) they will research and reach out to on Day 3.'),

  H2('Materials needed'),
  bullet('Same as Day 1.'),
  bullet('Whiteboard with a "vocabulary words audited" tally for visible momentum.'),

  H2('Minute-by-minute agenda (180 min)'),
  day2Agenda(),

  H2('Segment notes'),

  H3('0:00–0:08 · Warm open'),
  p('No round the room. Brian names today\'s stakes plainly:'),
  quote('"Yesterday we set up tutor mode and your personal prompting moves. Today we use them to do something nobody taught me how to do in undergrad — onboard into a field in days, not years. The PHATE prompt I am about to walk you through is the closest thing to a magic move I have. By 2:00 you will have a Field Map for your field. By 2:55 your portfolio piece is at v0.5."'),

  H3('0:08–0:25 · Story — Brian\'s comp-bio → AIA case (operational)'),
  p('Brian tells the comp-bio → AIA story. The intro session named it; here it gets operationalized at full length.'),
  H4('The story discipline'),
  bullet('Open with the gap: zero background in computational biology, no comp-bio paper read end to end.'),
  bullet('The first three weeks: what Brian read, what he asked AI for, what he was still faking in lab meetings.'),
  bullet('The PHATE prompt as the turning point: when Brian started asking for the bottleneck and citation map instead of summaries.'),
  bullet('The 18-month outcome: AIA panel, only undergrad among PhDs and professors.'),
  bullet('Honest about the gaps: most of Brian\'s onboardings were reactive. The PHATE prompt is the exception, not the rule. This lesson is about making the exception the default.'),

  ...day2Lesson2(),

  H3('2:00–2:10 · Break (10 min)'),
  p('Hard 10.'),

  ...day2PortfolioBuild(),
]);

// ═════════════════════════════════════════════════════════════════
// DAY 3 — Positioning + The First Move (180 min)
// ═════════════════════════════════════════════════════════════════

const day3Agenda = () => agendaTable([
  ['0:00–0:08', 'Warm open', 'Day 3 frame', 'One sentence: today we send.'],
  ['0:08–1:45', 'Lesson 4', 'Positioning (7-part structure)', 'A→G. Including 60-min exercise: candidate research + mock Q&A + draft + audit.'],
  ['1:45–1:55', 'Break', '10 minutes', 'Hard 10.'],
  ['1:55–2:35', 'Send', 'Live outreach sends + Brian reviews', 'Every approved email sent during session. Mark the whiteboard.'],
  ['2:35–2:50', 'Build', 'Portfolio finalize to v0.7', 'Defendable for 60 seconds without notes.'],
  ['2:50–2:55', 'Record', 'Final 60-second demo video', 'Same prompt as Day 1. The change is observable.'],
  ['2:55–3:00', 'Close', '30-day handoff', 'Hand each student the 30-Day Action Plan. End on time.'],
]);

const day3Lesson4 = () => ([
  H2('LESSON 4 — Positioning (97 min block, 0:08–1:45)'),
  p('Once you know enough to be useful in the room, AI compresses the pre-outreach and pre-meeting intelligence gathering that turns "I\'d love to learn from you" into "I read your work; here is the question that came out of it." 7-part structure. All times below are within the 97-minute block.', { italics: true }),

  H3('A. The principle (3 min)'),
  p('Positioning is what turns learning into a life. AI does not replace your judgment — it amplifies the judgment you bring. The two moves: (1) deep candidate research so your outreach is specific not generic, and (2) mock Q&A so you walk into the meeting having already anticipated the hard questions. The goal is a meeting that earns the next meeting.'),

  H3('B. Brian\'s receipts — two strong ones (8 min)'),

  H4('Receipt 1 — The Stanford Professor Outreach (January 2026)'),
  p('Brian was preparing for a Stanford visit and wanted to meet three named professors in the entrepreneurship and technology faculty.'),
  quote('"I want to write an email to reach out to these professors. Chuck Easly, Riitta Katila, Tom Byers... My goal is to have some good questions for each of them that connect with an area of their work or background. Guide me and then write an email I can send to each of them"'),
  p('Outcome: Three researched professor profiles came back — recent work, what they are publicly writing about, where their interests overlapped with Brian\'s background. AI then drafted three emails Brian could iterate on, each with a tailored question that connected the professor\'s work to Brian\'s actual experience.'),
  H4('Why this receipt is strong'),
  p('The "guide me, then write for me" sequence is the teachable move. Brian asked AI to do the research FIRST and then draft from that research — not to draft cold and then add personalization later.'),

  H4('Receipt 2 — The Identity Reframe (Late 2025, consulting business)'),
  p('Brian was in a pricing conversation with Claude about consulting work. The output was reading like a freelancer\'s pricing structure. Brian typed one sentence:'),
  quote('"I\'m a smaller Palantir, not a freelancer"'),
  p('Outcome: Claude restructured the entire pricing and positioning output around the new identity. The deliverables, the language, the price floors — everything downstream changed because one sentence of human judgment was inserted at the right moment.'),
  H4('Why this receipt is strong'),
  p('Positioning is upstream of every output. One sentence of strategic clarity from the human re-wires what AI produces from that moment forward. This is the lesson against thinking of AI as a replacement for your own judgment.'),

  H3('C. Where Brian fell short (4 min)'),
  bullet('Brian researched career paths and industries before applications, but rarely researched individual people deeply before specific meetings. The Stanford prep was the exception, not the rule.'),
  bullet('Brian almost never ran mock Q&A before high-stakes pitches. He should have. The audits showed multiple pitch conversations where a 10-minute AI mock would have surfaced the objection that actually came.'),
  bullet('Brian almost never asked AI to anticipate the tough questions a skeptical investor, researcher, or PI might bring. He went in unprepped on the failure modes.'),
  bullet('Brian used AI to draft outreach but did not always use AI to research the recipient deeply BEFORE drafting. The draft-first-then-personalize pattern is weaker than research-first-then-draft.'),

  H3('D. The researched best practice (10 min)'),
  p('Five recommendations grounded in network science, cold-outreach data, and pre-meeting prep methodology.'),

  H4('Recommendation 1: Be a Giver, with discipline'),
  p('Adam Grant\'s "Give and Take" (2013) shows that givers — people who add value before extracting — occupy both the top and bottom of the performance distribution. The difference: successful givers protect their time, align giving with high-value impact, and build reputational capital. For students: lead with what you noticed about the recipient\'s work, not with what you want from them. But also: do not chase silence; build on signal. Source: Grant (2013), Knowledge@Wharton.'),

  H4('Recommendation 2: Match cold-email research to the data'),
  p('Cold-outreach benchmarks across millions of B2B and academic emails: average reply rates of 5–10%, with personalized subject lines driving up to a 133% lift. Subject lines of 36–50 characters or 2–4 words perform best. Specificity ("Question about your 2025 PHATE paper") consistently beats generic ("Question about your work"). Sources: Belkins (2025); Instantly cold-email benchmarks; Backlinko outreach study.'),

  H4('Recommendation 3: For academic outreach, target co-authors and postdocs'),
  p('Princeton\'s Correspondents on Undergraduate Research and the UNC Office for Undergraduate Research converge on the same advice: form emails to senior PIs get ignored; specific, paper-grounded emails to co-authors and postdocs convert at much higher rates. The Field Map from Day 2 is what makes this targeting possible. Source: Princeton PCUR (2025); UNC OUR.'),

  H4('Recommendation 4: Use the Pyramid Principle to structure the ask'),
  p('Barbara Minto\'s Pyramid Principle, foundational at McKinsey, structures communication as conclusion → supporting evidence → detail. For a cold email: the ask comes after the specific reason (named paper + observation) but BEFORE the long explanation. Inverts the natural instinct to "build up to" the ask. Source: Minto pyramid principle in MBB practice.'),

  H4('Recommendation 5: Run mock Q&A — deliberate practice applied to conversations'),
  p('Mock-interview research consistently finds candidates who run rehearsed Q&A sessions outperform candidates who only review materials. For cold outreach: BEFORE you send, ask AI to predict the 5 hard responses the recipient might bring. BEFORE the meeting, run a 5-minute mock with AI playing the recipient. Source: Berkeley Career Engagement; Case Western Career Center.'),

  callout('Quick caveat: Dorie Clark and "personal branding" literature', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: 'Dorie Clark\'s "Stand Out" is one of the higher-quality books in the personal-branding space, but the genre as a whole is positioning-coded — it rewards confident self-promotion in ways that can mis-fire for students. Borrow Clark\'s emphasis on a distinctive point of view; skip the branding-as-performance framing. The positioning that works for students is specificity grounded in real work, not personal-branding-as-aesthetic.', font: FONT_BODY, size: 22 })],
    }),
  ]),

  H3('E. Worked example — Brian\'s Stanford prep, expanded (5 min)'),
  p('Brian projects the Stanford prep sequence in full. Three steps. The order matters.'),
  H4('Step 1 — Guide me before write for me'),
  quote('"I want to reach out to [NAMED PROFESSOR], [ROLE] at [INSTITUTION]. Search their public writing, recent talks, and recent papers from the last 3 years. Give me: the 3 most specific things they care about right now, the 1 thing they\'re likely tired of hearing about, and the 1 angle no one in my position is bringing them. Cite your sources."'),
  H4('Step 2 — Mock Q&A before drafting'),
  quote('"Now play the professor receiving a cold email from a Yale CS undergrad with a comp-bio background. I am going to draft an email asking for a 15-min call. Before I draft: name the 5 questions you (as the professor) would ask in your head while reading my email. The questions I should be prepared to answer if I get the call."'),
  H4('Step 3 — Draft, then audit'),
  quote('"Here is my draft. Score it on 4 dimensions: specificity (1–5), honesty (1–5), respect-for-time (1–5), and \'does this read like AI wrote it\' (1–5, lower is better). For each score below 4, name the single sentence to change."'),
  p('This is the move. Research first. Anticipate the questions next. Draft last. Audit before send.'),

  H3('F. Student exercise — Research, mock, draft, audit (60 min)'),

  H4('Minute-by-minute inside the exercise'),
  bullet('0–15 min: Each student runs Step 1 (Candidate Research) on the named candidate they brought from Day 2. They verify what AI returns by opening source links.'),
  bullet('15–25 min: Each student runs Step 2 (Mock Q&A) — AI plays the recipient and predicts 5 hard questions. The student writes one-sentence answers in the workbook to each predicted question. This is the rehearsal that earns the next meeting.'),
  bullet('25–45 min: Each student drafts the email using one template from Appendix C. Subject line 5–9 words. Under 150 words total. First sentence does not start with "I." One ask.'),
  bullet('45–55 min: Each student runs Step 3 (Audit). They act on every score below 4. Specifically, sentences that score "reads-like-AI" above 1 get rewritten in the student\'s voice.'),
  bullet('55–60 min: Each student brings the draft to Brian. Brian reads every draft. No email leaves the room until Brian has read it.'),

  H4('Hard rules during the exercise'),
  bullet('No email leaves the room until Brian has read it.'),
  bullet('Athletic moment if pacing slips: "We don\'t leave the start blocks until the gun. Hold."'),

  H3('G. The artifact (captured during exercise + live send)'),
  p('Each student leaves Day 3 with:'),
  bullet('One sent email — at least one cold outreach email left the student\'s outbox during the session.'),
  bullet('A Mock Q&A prep sheet with 5 predicted questions and one-sentence answers. Reusable for the meeting that comes from the email.'),
  bullet('An audited draft saved in the workbook with the audit scores marked.'),
]);

const day3SendBuild = () => ([
  H2('Send — live, in room (40 min, 1:55–2:35)'),
  p('Every approved email gets sent during the session. Mark the whiteboard for visible momentum. The room feels different by the 5th send.'),
  bullet('If a student\'s send anxiety is high, pair them with a student who already sent. Athletic move: "You\'ve done harder things. Hit send."'),
  bullet('Realistic outcome framing: most students will not get a reply during the session. A few will. The point is the sent email, not the reply during workshop.'),
  bullet('Track: how many emails sent, how many replies arrive during workshop (rare but powerful when they do).'),

  H2('Portfolio piece — finalize to v0.7 (15 min, 2:35–2:50)'),
  p('v0.5 → v0.7. Defendable scaffold the student can talk through for 60 seconds without notes. v1.0 happens during the 30-day plan, not today.'),
  bullet('Audit: any sentence the student cannot defend gets rewritten on the spot or cut.'),
  bullet('Filename and location are clean — Brian audits the shared folder for messy filenames before any student records.'),
  bullet('At least one element of the Field Map (vocabulary word or open question) must appear in the v0.7 piece.'),

  H2('Final 60-second demo video (5 min, 2:50–2:55)'),
  p('Same prompt as Day 1: "Tell me what you\'re working on and how you\'re using AI to think about it." 60 seconds. One take.'),
  bullet('Upload to the same shared folder, named with "_FINAL" suffix.'),
  bullet('Brian does not coach the content. The change between Day 1 and Day 3 is the most parent-legible artifact. If Brian coaches the final take, the comparison loses its meaning.'),

  H2('30-day handoff (5 min, 2:55–3:00)'),
  p('Hand each student the printed Thirty_Day_Action_Plan.docx. No round-the-room. One line from Brian:'),
  quote('"Six months from now, the students who do the 30-day plan will not be recognizable to the students who didn\'t. I will not be the difference. The reps will. Show up for them like you showed up here."'),
  p('End on time. Do not extend.'),

  H2('Differentiation notes'),
  H4('For the 16-year-old'),
  bullet('Candidate research: prioritize a postdoc, grad student, or alumni-of-their-school over a famous PI. Reply rate is what matters.'),
  bullet('Email: 100–120 words. Tighter than older students.'),
  bullet('Mock Q&A: 3 predicted questions is fine. Quality of answers matters more than quantity.'),
  H4('For the 22-year-old'),
  bullet('Candidate research: include one peer-level outreach (potential collaborator, not just learning ask).'),
  bullet('Email: still under 150 words. The temptation to over-explain is the killer at this age.'),
  bullet('Mock Q&A: all 5 predicted questions with substantive one-paragraph answers each.'),

  H2('Mentor circulation cues'),
  bullet('0:00–0:08 — front of room.'),
  bullet('0:08–1:45 — front of room for the lesson; circulate during the 60-min exercise. Highest leverage is the audit step (45–55 min inside the exercise) and the draft review (55–60 min).'),
  bullet('1:55–2:35 — front of room. Lead the sends. Mark the whiteboard.'),
  bullet('2:35–2:50 — full circulation. The defend-it-aloud check is the polish step.'),
  bullet('2:50–2:55 — front of room. Watch the upload pipeline.'),
  bullet('2:55–3:00 — front of room. Close on time.'),

  H2('End-of-day deliverable check'),
  H4('Three-outcome status by close of Day 3'),
  bullet('Email sent — at least one cold outreach email left every student\'s outbox.'),
  bullet('Meeting on calendar — track in real time. Realistic: 0–3 meetings scheduled during workshop; more in the 30-day window.'),
  bullet('Portfolio piece — v0.7 in cohort folder, defendable for 60 seconds without notes.'),
  bullet('Demo video — Day 1 baseline and Day 3 final both uploaded.'),

  H2('Common failure modes + recovery'),
  H4('Failure: A student\'s candidate has no public email.'),
  bullet('Recovery: Outreach Toolkit decision flowchart — LinkedIn message (tight first line), Twitter/X DM after a real public exchange, or the department contact form with the named addressee.'),
  H4('Failure: A student is paralyzed at the send moment.'),
  bullet('Recovery: Pair-send. Stand next to them. Read the email out loud one more time. Hit send together. The first send unlocks the rest.'),
  H4('Failure: An email is bouncing back.'),
  bullet('Recovery: Find-email patterns from Outreach Toolkit — university directory, Hunter.io free tier, corresponding-author footer on a recent paper.'),
  H4('Failure: Portfolio piece relies on AI prose the student cannot defend.'),
  bullet('Recovery: Two questions — "What does this sentence mean?" and "Why is this sentence here?" If they can\'t answer either, the sentence gets rewritten in their own words.'),
  H4('Failure: The Lesson 4 exercise runs over and the live send is at risk.'),
  bullet('Recovery: Cut the portfolio finalize segment from 15 min to 8. The send + the video are non-negotiable; the portfolio scaffold can survive 7 minutes shorter.'),

  callout('AI literacy thread (Day 3 callout, right before send)', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: '"AI helped you research the recipient. AI did not write the email. If your email reads like AI wrote it, the recipient will treat it like AI wrote it — meaning, they will ignore it. The whole workshop is built so what you send is recognizably you. Don\'t lose that in the last 20 minutes."', font: FONT_BODY, size: 22 })],
    }),
  ]),
  pb(),
]);

const day3 = () => ([
  H1('DAY 3 — Positioning + The First Move (180 min)'),
  p('Theme: Lesson 4. Real outreach drafted, reviewed, sent during workshop. Final demo video records the change. 30-day plan handed off.', { italics: true }),

  H2('Learning objectives'),
  num('Students can name the three steps of the positioning sequence (guide me → mock Q&A → draft and audit) and explain why each comes in that order.'),
  num('Students have run all three steps on their named candidate from Day 2 and produced a Mock Q&A prep sheet reusable for the meeting.'),
  num('Students have drafted, reviewed, and SENT at least one real outreach email during the session.'),
  num('Students have advanced their portfolio piece to v0.7 — defendable for 60 seconds without notes.'),
  num('Students have a final 60-second demo video uploaded and the printed 30-Day Action Plan in hand.'),

  H2('Materials needed'),
  bullet('Same as Days 1 and 2.'),
  bullet('Printed Thirty_Day_Action_Plan.docx, one per student.'),
  bullet('Whiteboard with a "sends" column for visible momentum.'),
  bullet('A backup plan for students whose top candidate has no public email — see Outreach Toolkit.'),

  H2('Minute-by-minute agenda (180 min)'),
  day3Agenda(),

  H2('Segment notes'),

  H3('0:00–0:08 · Warm open'),
  p('No round the room. Brian names the stakes plainly:'),
  quote('"Today is the day you send. Not draft. Send. By the time you walk out of this room, your name is in the inbox of someone who can change your next 12 months. The honest version: most of you will not get a reply during the session. A few will. The point is the sent email, not the reply during workshop. The replies land in the next 14 days."'),

  ...day3Lesson4(),

  H3('1:45–1:55 · Break (10 min)'),
  p('Hard 10.'),

  ...day3SendBuild(),
]);

// ═════════════════════════════════════════════════════════════════
// APPENDICES
// ═════════════════════════════════════════════════════════════════

const appendixA = () => ([
  H1('Appendix A — Prompt patterns library'),
  p('The prompt patterns Brian references across the workshop. Organized by lesson. Each pattern has the skeleton and a worked example.'),

  H2('Lesson 1 — AI as tutor, not ghostwriter'),

  H3('A1. The Resistance Prompt (the headline pattern from Brian\'s Receipt 1)'),
  quote('"I am working on this [task]. I want you to help me learn the concepts to excel on this. Let\'s go [step by step / problem by problem] and help guide my thinking, give some resistance to giving me the answer and let your approach be inspired by neuroscience and educational psychologically proven teaching techniques. Here is my first attempt at [the first part]."'),
  p('The four parts: role assignment, process directive, friction request, pedagogical frame. All four matter.'),

  H3('A2. The "expose my ignorance" prompt'),
  quote('"I\'m going to [produce X]. Before I start, ask me 5 questions that expose the parts of [topic] I don\'t actually understand. Don\'t give me the answers. Wait for mine."'),

  H3('A3. The "teach me, then test me" prompt'),
  quote('"Teach me [concept] in three layers: a one-sentence headline, a three-paragraph explanation, and a worked example I have to complete. After I complete the example, quiz me on whether I actually understood the headline."'),

  H3('A4. The opposing argument prompt'),
  quote('"I\'m arguing [position]. Build the strongest possible version of the opposing argument, in 4 paragraphs. Don\'t soften it. I\'ll respond after."'),

  H2('Lesson 2 — Field Onboarding'),

  H3('A5. The Field Map prompt (upgraded from PHATE Receipt)'),
  quote('"You are an expert in [FIELD]. I am onboarding into this field over the next 30 days. Do a deep research pass and return: (1) the 10 vocabulary words I will hear most often and need to know — one sentence definition + one concrete example each. (2) The 5 most-cited papers from the last 3 years and the names of their first and last authors. (3) The 3 open questions those papers name but do not solve. (4) The 2 methodological debates currently active in the field. (5) The 1 sentence I would say to a senior researcher in this field to prove I am not faking. Cite your sources."'),

  H3('A6. The Keshav three-pass prompt'),
  quote('"I am going to run Keshav\'s three-pass method on this paper. Pass 1: I will read title, abstract, intro, headings, conclusions. Ask me 3 questions that test whether I understood the paper\'s contribution. Pass 2: I will read figures and body. Ask me 3 questions that test whether I understood the method. Pass 3: I will read fully. Ask me 1 question that tests whether I can identify a weak point. Don\'t give answers — wait for mine."'),

  H3('A7. The adversarial advisor prompt'),
  quote('"You are the toughest advisor in [field]. I will paste a paper. Don\'t summarize. Quiz me section by section. After each section, ask 2 questions that test real understanding vs. skimming. Don\'t give me the answers — wait for mine. At the end, tell me which sections I faked."'),

  H3('A8. The logged-wall tutoring prompt'),
  quote('"Today I hit a wall when [describe the moment of confusion]. Walk me through the underlying concept so the wall doesn\'t happen tomorrow. Use [bridge anchor from my Personal Prompting Profile]. End with one question to check whether I actually got it."'),

  H2('Lesson 3 — Personalized prompting'),

  H3('A9. The bridge-anchor declaration (top-of-prompt)'),
  quote('"Before you explain [concept]: I already understand [thing A], I already understand [thing B], and I have done [thing C]. Start ABOVE that floor."'),

  H3('A10. The three-explanations prompt'),
  quote('"Explain [concept] in three different ways. First, from first principles. Second, through an analogy to [thing I already know — pick from my bridge anchors]. Third, as a worked example with small numbers. Don\'t tell me which one you think is best. After I write my own one-paragraph explanation, quiz me on whether I understood or just paraphrased."'),

  H3('A11. The retention-check prompt'),
  quote('"You taught me [concept] yesterday using [the explanation that transferred]. Today, without restating the concept, ask me three questions that test whether it stuck. If I fail any, teach me again in a different way and tell me which one you switched to."'),

  H2('Lesson 4 — Positioning + outreach'),

  H3('A12. The candidate research prompt (Brian\'s Stanford Receipt)'),
  quote('"I want to reach out to [NAME], [ROLE] at [INSTITUTION]. Search their public writing, recent talks, and recent papers from the last 3 years. Give me: the 3 most specific things they care about right now, the 1 thing they\'re likely tired of hearing about, and the 1 angle no one in my position is bringing them. Cite your sources."'),

  H3('A13. The mock-Q&A prompt'),
  quote('"Play [NAMED RECIPIENT] receiving a cold email from a [my status] with a [my background]. Before I draft my email: name the 5 questions you (as the recipient) would ask in your head while reading my email. The questions I should be prepared to answer if I get the call."'),

  H3('A14. The personalization audit prompt'),
  quote('"Here\'s my draft email to [NAME]. Score it on 4 dimensions: specificity (1–5), honesty (1–5), respect-for-time (1–5), and \'does this read like AI wrote it\' (1–5, lower is better). For each score below 4, name the single sentence to change."'),

  H3('A15. The post-meeting follow-up prompt'),
  quote('"I just met with [NAME]. Here\'s what they said: [paste notes]. Write me a follow-up that does three things: thanks them for one specific point, names what I\'m going to act on, and asks one follow-up question that earns a second meeting."'),

  H3('A16. The identity reframe prompt (Brian\'s Receipt 5)'),
  p('One sentence inserted into any pricing, positioning, or pitch conversation:'),
  quote('"I\'m a [strategic identity, not a category]." Example: "I\'m a smaller Palantir, not a freelancer."'),
  p('Watch the downstream output restructure around the new identity.'),
  pb(),
]);

const appendixB = () => ([
  H1('Appendix B — Field onboarding playbook (full 30-day version)'),
  p('A standalone reference students keep after the workshop. The Lesson 2 method written out so a student can run it on a new field. In the 3-day format, students execute Step 1 fully and a compressed Step 3 on Day 2; the full sequence below is what they execute during the 30-day plan and beyond.'),

  H2('Step 1 — Map the field (Days 1–3)'),
  bullet('Run prompt A5 (Field Map) on the field. Save 10 words with paraphrases, 5 papers, 3 open questions, 2 debates, 1 "I-am-not-faking" sentence.'),
  bullet('Verify every paper title returned by AI by opening the source link. Hallucinations are common.'),
  bullet('Save the Field Map as a structured artifact (Forte CODE: Capture, Organize, Distill, Express).'),

  H2('Step 2 — Find the people (Days 4–7)'),
  bullet('From the most-cited 5 papers: list every author, including co-authors. Senior PIs rarely reply. Co-authors and postdocs reply at significantly higher rates.'),
  bullet('For each candidate, find: their lab page, Google Scholar, LinkedIn or Twitter, and one recent public statement.'),
  bullet('Filter to 10 candidates ranked by: (1) reply likelihood, (2) overlap with the student\'s actual interest, (3) accessibility.'),

  H2('Step 3 — Read adversarially (Days 8–14)'),
  bullet('Pick 3 papers — one foundational, one recent, one outlier. Run prompt A6 (Keshav three-pass) and then A7 (adversarial advisor) on each.'),
  bullet('After each, log: vocabulary gaps, methodological choices to question, open questions, citations to chase next.'),
  bullet('Write a 300-word "what I now understand about [field]" entry. This is portfolio gold.'),

  H2('Step 4 — Build one small thing (Days 15–21)'),
  bullet('Pick the smallest thing in the field a student could build, summarize, analyze, or critique without claiming expertise.'),
  bullet('Build it using Lesson 1 patterns (Resistance Prompt). The student must be able to defend every paragraph or line of code.'),
  bullet('Share with one peer. Iterate once.'),

  H2('Step 5 — Reach out (Days 22–28)'),
  bullet('Pick the top 3 candidates from Step 2. Run prompt A12 (candidate research) on each.'),
  bullet('Run prompt A13 (mock Q&A) on each candidate before drafting.'),
  bullet('Draft 3 emails using the Outreach Toolkit templates. Audit with prompt A14.'),
  bullet('Send all three within 48 hours.'),

  H2('Step 6 — Log walls and compound (Days 29+)'),
  bullet('Every wall the student hits becomes a logged tutoring prompt (A8).'),
  bullet('Every reply received becomes a follow-up using A15.'),
  bullet('Repeat steps 4 and 5 monthly. By month 3, the student is unrecognizable.'),

  callout('Honest about what compounds and when', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: 'In the 3-day workshop, students execute Steps 1 and parts of 3 and 5. The 30-Day Action Plan is the path to the full method. Internal results (vocabulary, defensible understanding, the first reply in the inbox) show up fast. Visible external results (named projects, internships, panels) are a 3–6 month horizon.', font: FONT_BODY, size: 22 })],
    }),
  ]),
  pb(),
]);

const appendixC = () => ([
  H1('Appendix C — Outreach templates + decision flowchart'),
  p('Compressed reference for Day 3 of the workshop. The full library lives in Outreach_Toolkit.md.'),

  H2('Decision: Who to reach out to first'),
  bullet('Research field → a postdoc or grad student on a paper they read, not the PI. Replies at 5–10× the rate of senior PIs (per Princeton PCUR and UNC OUR guides).'),
  bullet('Creative or industry field → a recent operator (someone who took the role in the last 3 years).'),
  bullet('Student is unsure → an alumnus of their school in the field. Lowest friction.'),

  H2('Decision: Channel'),
  bullet('Public email available → email. Always first.'),
  bullet('No public email, active on LinkedIn → LinkedIn message, tight first line.'),
  bullet('No public email, active on Twitter/X with a recent post → reply to the post first, then DM after a real exchange.'),
  bullet('None of the above → department or company contact form, addressed to the specific person.'),

  H2('Subject line evidence base'),
  p('Across millions of B2B and academic cold emails: 2–4 word subject lines or 36–50 character subject lines outperform longer ones. Specificity drives a ~133% lift over generic openers (Belkins 2025; Backlinko outreach study).'),

  H2('Template family — by scenario'),

  H3('C1. "I read your paper" engagement'),
  p('Subject: Question about your [year] paper on [topic]'),
  p('Hi Dr. [Last name],'),
  p('I read your [year] paper on [specific topic] this week as part of a workshop I\'m in. The part that stuck with me was [specific section / claim / methodological choice]. I tried [small experiment / sketched a version] and ran into [specific question].'),
  p('Would you be open to a 15-minute call in the next two weeks? I\'d like to ask one or two questions that won\'t fit in an email.'),
  p('Thanks for your time —'),
  p('[Student name]'),
  p('[Rising senior, [school], working on [portfolio link]]'),

  H3('C2. Informational interview (industry)'),
  p('Subject: 15 minutes to ask one question?'),
  p('Hi [First name],'),
  p('I saw your [specific recent thing — talk, post, hire, project]. I\'m a [student status] looking to [specific direction], and the angle you took on [specific aspect] is the closest I\'ve found to what I\'m trying to figure out.'),
  p('One question, 15 minutes: [the question, named clearly]. If now isn\'t the right moment, no need to reply — I\'ll keep watching your work.'),
  p('[Student name] · [Portfolio link]'),

  H3('C3. Internship inquiry'),
  p('Subject: Internship interest — [specific team/project]'),
  p('Hi [First name],'),
  p('I noticed [team / company / lab] is working on [specific named project]. I\'m a [student status] with [portfolio piece] that overlaps with what you\'re doing on [specific overlap]. I\'m available [dates/duration] and would love to contribute to [specific named task].'),
  p('Happy to send any work sample that\'s useful. Even a 10-minute call to learn what you\'d need from someone in this role would be valuable.'),
  p('[Student name] · [Portfolio link]'),

  H3('C4. Follow-up after meeting'),
  p('Subject: Thanks + one follow-up'),
  p('Hi [First name],'),
  p('Thank you for [specific thing they did or said]. The point about [specific takeaway] is the one I\'m going to act on first — [exactly what the student will do, with a date].'),
  p('One follow-up: [the question that earns a second meeting].'),
  p('I\'ll send an update once I\'ve [acted on the takeaway].'),
  p('[Student name]'),

  H2('Subject line patterns that get replies'),
  bullet('Question about your [year] paper on [topic]'),
  bullet('15 minutes to ask one question?'),
  bullet('Internship interest — [specific team/project]'),
  bullet('Following up: [one specific thing]'),
  bullet('A small thing I tried after reading [their work]'),
  bullet('[Shared school] \'[year], working on [field]'),

  H2('What kills the first impression — the short list'),
  bullet('"I would love to learn from you." — vague.'),
  bullet('"I attached my resume." — wrong move for engagement.'),
  bullet('"In the rapidly evolving landscape of…" — sounds AI-written.'),
  bullet('Asking for a meeting before the first sentence has earned attention.'),
  bullet('Any subject line that starts with "Quick question."'),
  pb(),
]);

const appendixD = () => ([
  H1('Appendix D — Open decisions Brian needs to lock before Cohort 1'),
  p('These are the only items in this guide that block delivery. Lock all five before T-7.'),

  H2('Decision 1 — Claude.ai workaround for 16- and 17-year-olds'),
  p('Claude.ai requires users to be 18+. For students under 18, Brian has two acceptable options. Pick one before Pre-Workshop Prep goes out.'),
  bullet('Option A: Brian projects his Claude.ai session for all demos. Students under 18 watch but do not log in. They use ChatGPT (13+) and Gemini (13+ with parent consent in some regions) for their own hands-on work.'),
  bullet('Option B: Parent-of-record account. Parent creates the Claude.ai account, signs consent, and authorizes student use on the parent\'s device for the workshop.'),
  bullet('Recommendation: Option A for the pilot. Less admin friction.'),

  H2('Decision 2 — The shared cohort workspace'),
  bullet('Option A: Notion workspace, page per student.'),
  bullet('Option B: Google Drive folder, subfolder per student. (Recommended for the pilot.)'),
  bullet('Option C: Each student owns their own folder, Brian gets edit access.'),

  H2('Decision 3 — The demo video pipeline'),
  bullet('Option A: Phones record, AirDrop / share to Brian\'s laptop, Brian uploads.'),
  bullet('Option B: Loom on laptops.'),
  bullet('Option C: Phones record, student uploads directly via Drive mobile app. (Recommended.) Option A as backup.'),

  H2('Decision 4 — The pre-workshop reading or video'),
  bullet('Option A: Brian\'s own intro session recording.'),
  bullet('Option B: One short essay — Keshav, "How to Read a Paper."'),
  bullet('Option C: A 5-minute video Brian records specifically for prep — "The one mental shift before Day 1." (Recommended.)'),

  H2('Decision 5 — Marketing language alignment'),
  p('The 3-day × 3-hour format delivers: at least one sent outreach email during workshop, meetings booking during workshop and the 30-day window, portfolio piece advanced to v0.7 (v1.0 in the 30-day plan), demo video pair. Marketing should match the actual deliverable shape.'),
  bullet('Recommendation: Lead with "your first real outreach SENT during the workshop + at least one meeting on the calendar within 14 days." Honest. Defensible. Distinct from every other AI-for-students product.'),

  callout('Why these matter', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: 'Decision 5 is the high-stakes alignment item. Brian must brief the registration page and any parent-facing copy before sending the Pre-Workshop Prep Guide. The workshop will succeed on its own terms; aligning expectations is the prerequisite to that success being legible.', font: FONT_BODY, size: 22 })],
    }),
  ]),
  pb(),
]);

// ───────── Appendix E — Research bibliography ─────────

const sourceEntry = (label, claim, application) => ([
  new Paragraph({
    spacing: { before: 160, after: 60 },
    children: [new TextRun({ text: label, font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
  }),
  new Paragraph({
    spacing: { after: 40, line: 280 },
    children: [
      new TextRun({ text: 'What they argue: ', font: FONT_BODY, size: 22, bold: true }),
      new TextRun({ text: claim, font: FONT_BODY, size: 22 }),
    ],
  }),
  new Paragraph({
    spacing: { after: 100, line: 280 },
    children: [
      new TextRun({ text: 'How it informs the lesson: ', font: FONT_BODY, size: 22, bold: true }),
      new TextRun({ text: application, font: FONT_BODY, size: 22 }),
    ],
  }),
]);

const appendixE = () => ([
  H1('Appendix E — Research bibliography'),
  p('Every source cited across the four lessons. Each entry: what the source argues, and how it informs the best practice for that lesson. Where Brian could not find a strong source for a specific claim, the entry says so.'),

  H2('Lesson 1 — AI as Tutor'),

  ...sourceEntry(
    'Ericsson, K. A. (2008). "Deliberate Practice and Acquisition of Expert Performance: A General Overview." Academic Emergency Medicine, 15(11), 988–994.',
    'Expert performance is acquired through deliberate practice — targeted training at the edge of current ability with immediate feedback, focused on specific weaknesses rather than general repetition.',
    'A "Resistance Prompt" is closer to deliberate practice than a "produce-for-me" prompt: it targets a specific weakness, requires the student to attempt before feedback, and produces immediate corrective guidance.'
  ),

  ...sourceEntry(
    'Bjork, R. A. & Bjork, E. L. — Bjork Learning and Forgetting Lab (ongoing). "Desirable Difficulties" framework.',
    'Learning conditions that feel harder during practice — retrieval practice, spacing, interleaving — produce stronger long-term retention and transfer than easier study conditions.',
    'The friction in a tutor-style prompt is what makes the learning stick. Students who feel the prompt is "harder" because AI is refusing to give the answer are experiencing the desirable difficulty that produces retention.'
  ),

  ...sourceEntry(
    'Roediger, H. L. & Karpicke, J. D. (2006). "Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention." Psychological Science, 17(3), 249–255.',
    'Repeatedly retrieving information from memory (testing) produces dramatically better long-term retention than equivalent time spent re-studying — the testing effect.',
    'Lesson 1 builds retrieval into every prompt sequence: AI asks questions, students answer in writing, AI quizzes again. The writing is the retrieval that makes the learning stick.'
  ),

  ...sourceEntry(
    'Anthropic. Prompt Engineering Interactive Tutorial (ongoing, github.com/anthropics/prompt-eng-interactive-tutorial).',
    'Role-prompting via a system message significantly improves domain-specific performance. Setting the AI as "an experienced tutor" steers behavior more effectively than generic instructions.',
    'The four-part Resistance Prompt opens with role assignment specifically because Anthropic\'s own documentation flags it as the highest-leverage prompting move.'
  ),

  ...sourceEntry(
    'Chang, E. Y. (2023). "Prompting Large Language Models With the Socratic Method." arxiv:2303.08769.',
    'Socratic multi-turn questioning by LLMs produces stronger user reasoning than single-shot answers. The dialog structure matters.',
    'The Resistance Prompt explicitly requests multi-turn dialogue rather than a final answer. The Socratic structure is the technique.'
  ),

  ...sourceEntry(
    'Bananote (2024). "Feynman Technique 2.0: Using AI Chat for Self-Teaching."',
    'The Feynman Technique — explain it in your own words as if to a non-expert — can be ported into LLM prompting workflows by asking the model to flag where the user\'s explanation breaks down.',
    'After each AI exchange in Lesson 1, students write a one-paragraph explanation in their own words and submit it for AI to flag gaps. The Feynman loop.'
  ),

  H2('Lesson 2 — Field Onboarding'),

  ...sourceEntry(
    'Keshav, S. (2007). "How to Read a Paper." ACM SIGCOMM Computer Communication Review, 37(3), 83–84.',
    'Read papers in three passes: bird\'s-eye (5–10 min), content (without details), full depth. Each pass has specific goals; most readers waste time by starting at sentence one.',
    'Lesson 2\'s adversarial-read exercise uses Keshav\'s three-pass method directly, with AI playing the toughest advisor at each pass.'
  ),

  ...sourceEntry(
    'Forte, T. (2022). "Building a Second Brain: A Proven Method to Organize Your Digital Life and Unlock Your Creative Potential."',
    'Knowledge held only in the head decays; knowledge captured in a structured external artifact compounds. The CODE method (Capture, Organize, Distill, Express) operationalizes this.',
    'The Field Map artifact is the external structure. Without it, the onboarding sits in the student\'s working memory and disappears within a week.'
  ),

  ...sourceEntry(
    'T-shaped skills profile literature — SkillBrew (2024), Anshad Ameenza (2024), European Conference on Knowledge Management (2024).',
    'T-shaped knowledge — broad across many adjacent areas, deep in one — outperforms either pure-specialist or pure-generalist profiles for navigating dynamic fields.',
    'The Field Map builds horizontal breadth fast; the adversarial-read deepens one vertical bar. Both are taught in Lesson 2 with the T-frame named explicitly.'
  ),

  ...sourceEntry(
    'Pautasso, M. (2013). "Ten Simple Rules for Writing a Literature Review." PLOS Computational Biology.',
    'Literature reviews succeed when they are structured around questions, not topics; when they snowball from foundational papers; and when they identify open problems explicitly.',
    'The Field Map prompt asks specifically for the open questions the papers name but do not solve — Pautasso\'s "structured around questions" principle applied to onboarding.'
  ),

  ...sourceEntry(
    'Karpathy, A. (researchpooler / Research Lei tooling; github.com/karpathy/researchpooler).',
    'Literature review is much harder than it should be. Treating papers as nodes in a citation graph — not isolated documents — accelerates discovery dramatically.',
    'The "citation map" component of the Field Map prompt operationalizes Karpathy\'s graph-of-papers instinct. Students ask AI for the citation network around their target paper, not just a summary.'
  ),

  ...sourceEntry(
    'Princeton Correspondents on Undergraduate Research (2025). "Cracking Cold Emails: Reaching Out to Professors in a Way that Works."',
    'Generic form emails to senior PIs are ignored. Specific, paper-grounded emails to co-authors and postdocs convert at significantly higher rates.',
    'The Field Map\'s "name every author" step feeds directly into Lesson 4\'s outreach. The candidate is a postdoc found in the citation network, not the famous PI on the front page.'
  ),

  H2('Lesson 3 — Personalized Prompting'),

  ...sourceEntry(
    'Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). "Learning Styles: Concepts and Evidence." Psychological Science in the Public Interest, 9(3), 105–119.',
    'Despite widespread popular belief, there is no adequate evidence base to justify incorporating learning-styles assessments into general educational practice.',
    'Lesson 3 explicitly debunks the learning-styles framing on Day 1. The replacement framing — prompting moves grounded in cognitive load and metacognition — is built on what the research actually supports.'
  ),

  ...sourceEntry(
    'Riener, C. & Willingham, D. (2010). "The Myth of Learning Styles." Change: The Magazine of Higher Learning, 42(5), 32–35.',
    'There is no credible evidence that learning styles exist. People have preferences; matching instruction to those preferences does not improve learning.',
    'Brian uses Willingham by name in the room when a student insists they are "a visual learner." The redirect is to prompting moves, not to a learning-styles label.'
  ),

  ...sourceEntry(
    'Sweller, J. (1988, 1994). Cognitive Load Theory. Educational Psychology Review.',
    'Working memory has limited capacity. For novices, worked examples reduce extraneous cognitive load and let learners build the schemas that later problem-solving requires.',
    'Lesson 3\'s three-explanations prompt asks specifically for a worked example with small numbers as one of the three modes. Sweller\'s recommendation operationalized.'
  ),

  ...sourceEntry(
    'Tanner, K. D. (2012). "Promoting Student Metacognition." CBE—Life Sciences Education, 11(2), 113–120.',
    'Students who actively monitor their own understanding — planning, monitoring, evaluating — learn deeper and transfer better. Specific question prompts can scaffold these moves.',
    'Lesson 3\'s retrieval-check step ("close the AI window, write what you understood") and the "did I understand or paraphrase" question both come from Tanner\'s metacognitive question prompts.'
  ),

  ...sourceEntry(
    'Khan Academy (2024). Khanmigo Interests feature; J-PAL evaluation of Khanmigo (2024).',
    'AI tutors that personalize via the learner\'s declared prior interests (not via learning-styles categorization) produce engagement gains and mastery gains comparable to human tutors.',
    'Lesson 3\'s "bridge anchor" move — declaring prior knowledge at the top of every prompt — is the Khanmigo Interests pattern ported to general LLM use.'
  ),

  H2('Lesson 4 — Positioning'),

  ...sourceEntry(
    'Grant, A. (2013). "Give and Take: A Revolutionary Approach to Success." Viking.',
    'Givers — people who add value before extracting — occupy both the top and bottom of the performance distribution. Successful givers protect their time, align giving with high-value impact, and build reputational capital.',
    'Lesson 4 frames cold outreach as a giver move: lead with what you noticed about the recipient\'s work, not with what you want from them. But also: do not chase silence; build on signal.'
  ),

  ...sourceEntry(
    'Minto, B. (1985). "The Pyramid Principle: Logic in Writing and Thinking."',
    'Communication is clearer when structured as conclusion → supporting evidence → detail, inverting the natural narrative tendency.',
    'Lesson 4\'s email structure puts the ask after the specific reason (named paper + observation) but before the long explanation. Pyramid Principle applied to cold outreach.'
  ),

  ...sourceEntry(
    'Belkins (2025). "B2B Cold Email Subject Lines and Engagement: 2025 Study." Backlinko outreach study (multiple years).',
    'Across millions of cold emails: average reply rates of 5–10%. Subject lines of 2–4 words (or 36–50 characters) outperform longer ones. Personalized subject lines drive a ~133% lift in reply rates.',
    'Lesson 4 teaches the 5–9-word subject line and the specificity rules grounded in this benchmark data, not in opinion.'
  ),

  ...sourceEntry(
    'Berkeley Career Engagement & Case Western Career Center. Mock-interview guides.',
    'Candidates who run multiple rehearsed mock-interview sessions outperform candidates who only review materials. The rehearsal is what produces the actual performance.',
    'Lesson 4\'s mock-Q&A step — AI plays the recipient and predicts the 5 hard questions before the student drafts — is mock-interview deliberate practice applied to cold outreach.'
  ),

  ...sourceEntry(
    'UNC Office for Undergraduate Research. "Tips for Writing an Email to Faculty about Research." Princeton Correspondents on Undergraduate Research (2025).',
    'Successful undergraduate outreach emails demonstrate genuine familiarity with the professor\'s actual research, name a specific paper or finding, and make one small ask.',
    'Lesson 4\'s outreach template (Appendix C, Template C1) mirrors UNC and Princeton\'s guidance directly — specific paper, specific observation, 15-minute ask.'
  ),

  ...sourceEntry(
    'Clark, D. (2015). "Stand Out: How to Find Your Breakthrough Idea and Build a Following Around It."',
    'Distinctive positioning rewards a specific point of view backed by substantive work; "thought leadership" requires the substance, not the performance.',
    'Lesson 4 borrows Clark\'s emphasis on a distinctive point of view (the "1 angle no one in my position is bringing" prompt). Flag: personal-branding literature as a genre skews toward performance — students should take the substance, skip the aesthetic.'
  ),
  pb(),
]);

// ───────── Build full document ─────────
const sections = [{
  properties: {
    page: {
      size: { width: 12240, height: 15840 },
      margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
    },
  },
  headers: {
    default: new Header({
      children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({
          text: 'Compounding Intelligence  ·  Facilitator Guide  ·  Cohort 1 (Pilot v1, 3-day × 3-hour format)',
          font: FONT_HEAD, size: 16, color: NAVY,
        })],
      })],
    }),
  },
  footers: {
    default: new Footer({
      children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [
          new TextRun({ text: 'Page ', font: FONT_BODY, size: 16, color: SLATE }),
          new TextRun({ children: [PageNumber.CURRENT], font: FONT_BODY, size: 16, color: SLATE }),
        ],
      })],
    }),
  },
  children: [
    ...titlePage3Day(),
    ...workshopAtAGlance(),
    ...prepChecklist(),
    ...threeOutcomeScorecard(),
    ...day1(),
    ...day2(),
    ...day3(),
    ...appendixA(),
    ...appendixB(),
    ...appendixC(),
    ...appendixD(),
    ...appendixE(),
  ],
}];

const doc = new Document({
  creator: 'Brian Tshilengi Di Bassinga',
  title: 'Compounding Intelligence — Facilitator Guide (Cohort 1, Pilot v1, 3-day × 3-hour format)',
  styles: {
    default: { document: { run: { font: FONT_BODY, size: 22 } } },
    paragraphStyles: [
      {
        id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: FONT_HEAD, color: NAVY },
        paragraph: { spacing: { before: 320, after: 200 }, outlineLevel: 0 },
      },
      {
        id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: FONT_HEAD, color: NAVY },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 },
      },
      {
        id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: FONT_HEAD, color: NAVY },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: 'bullets',
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
          { level: 1, format: LevelFormat.BULLET, text: '◦', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 1440, hanging: 360 } } } },
        ],
      },
      {
        reference: 'numbers',
        levels: [
          { level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
        ],
      },
    ],
  },
  sections,
});

const OUT = path.join(__dirname, '..', 'Facilitator_Guide.docx');
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(OUT, buffer);
  console.log('Wrote', OUT, buffer.length, 'bytes');
});
