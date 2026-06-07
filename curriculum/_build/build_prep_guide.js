// Build Pre_Workshop_Prep_Guide.docx — outputs ../Pre_Workshop_Prep_Guide.docx
const fs = require('fs');
const path = require('path');
const H = require('./facilitator_guide.js');
const {
  NAVY, GOLD, SLATE, LIGHT_NAVY, RULE, FONT_BODY, FONT_HEAD, FONT_DISPLAY,
  blank, pb, p, r, H1, H2, H3, H4,
  bullet, num, callout, quote, headerBand,
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  WidthType, ShadingType, PageNumber,
} = H;

const checkbox = (text) => new Paragraph({
  spacing: { after: 100, line: 280 },
  children: [
    new TextRun({ text: '☐  ', font: FONT_BODY, size: 24, color: NAVY }),
    new TextRun({ text, font: FONT_BODY, size: 22 }),
  ],
});

const logisticsBox = () => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 8, color: NAVY };
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3000, 6360],
    rows: [
      ['Cohort', 'Cohort 1 — Pilot v1'],
      ['Dates', 'June 12 and June 13, 2026  ·  Friday + Saturday'],
      ['Time', '90 minutes per day (exact daily start/end confirmed in registration email)'],
      ['Location', 'See registration email (cohort venue confirmed by T-5)'],
      ['Facilitator', 'Brian Tshilengi Di Bassinga'],
      ['Contact', 'See registration confirmation email'],
    ].map(([k, v]) => new TableRow({
      children: [
        new TableCell({
          width: { size: 3000, type: WidthType.DXA },
          borders: { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder },
          shading: { fill: 'F4E4A1', type: ShadingType.CLEAR },
          margins: { top: 120, bottom: 120, left: 160, right: 160 },
          children: [new Paragraph({ children: [new TextRun({ text: k, font: FONT_HEAD, size: 22, bold: true, color: NAVY })] })],
        }),
        new TableCell({
          width: { size: 6360, type: WidthType.DXA },
          borders: { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder },
          margins: { top: 120, bottom: 120, left: 160, right: 160 },
          children: [new Paragraph({ children: [new TextRun({ text: v, font: FONT_BODY, size: 22 })] })],
        }),
      ],
    })),
  });
};

const sections = [{
  properties: {
    page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } },
  },
  headers: {
    default: new Header({
      children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: 'Compounding Intelligence  ·  Pre-Workshop Prep', font: FONT_HEAD, size: 16, color: NAVY })],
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
    headerBand(),
    blank(),
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: 'PRE-WORKSHOP PREP GUIDE', font: FONT_HEAD, size: 36, bold: true, color: NAVY })],
    }),
    new Paragraph({
      spacing: { after: 240 },
      children: [new TextRun({ text: 'Read this once. Bring the right gear. Show up rested.', font: FONT_BODY, size: 22, italics: true, color: SLATE })],
    }),

    H2('Read this first'),
    p('This is the only thing you need to read before Day 1. It is one page of doing, one page of accounts, and one page of context. The format is tight — 2 days × 90 minutes = 3 hours total. If you do the actions on this page, the first 20 minutes of Day 1 will feel like home court instead of a tryout.'),
    p('A note on tone: this is a workshop for 16-to-22-year-olds who are about to spend 3 hours in a room with peers across two days. The room will be small. The reps will be real. You do not need to prepare anything to "look smart." You need to show up ready to work.'),

    H2('What to bring'),
    bullet('Your laptop. Whatever you already have. Mac, PC, or Chromebook — all fine.'),
    bullet('Your laptop charger. Each day is 90 minutes and the second half is hands-on. Plan for power.'),
    bullet('Headphones with a mic. Wired or wireless.'),
    bullet('A reusable water bottle. There is one 5-minute break per day at the 45-minute mark.'),
    bullet('Your phone (charged) — used as your recording device for the demo videos.'),
    bullet('A notebook and pen if you think better on paper. The workbook is printed and handed to you on Day 1; this is just extra.'),
    bullet('Optional snack. The break is 5 minutes — fast.'),

    H2('Accounts to create at home'),
    p('Set these up before you arrive. Each one takes 2 minutes. Doing all of them in the room on Day 1 burns 30 minutes that should be spent on the work.'),
    checkbox('Gmail account (or confirm you can log in to your existing one). All workshop materials go to this address.'),
    checkbox('ChatGPT — free tier is fine. Free tier is age 13+. Sign in once before Day 1 so you are not stuck at the login wall.'),
    checkbox('Claude.ai — age 18+. If you are 18 or older, create an account. If you are 16 or 17, do NOT create your own account; Brian will walk the room through the workaround on Day 1 (see "If you are under 18" below).'),
    checkbox('Gemini (Google AI) — age 13+. Sign in with your Gmail. Useful as a second LLM for comparison work.'),
    checkbox('Perplexity — free tier is fine. Sign in with Google.'),
    checkbox('A working folder for your portfolio piece — Google Drive (preferred) or Notion. Brian will share a cohort folder on Day 1; you need to be signed in to accept the invite.'),

    H3('If you are under 18'),
    p('Claude.ai requires users to be 18 or older. If you are 16 or 17, the workshop still works for you. Two acceptable options — Brian will confirm which one Cohort 1 uses in the registration email:'),
    bullet('Option A: You use ChatGPT and Gemini for your own work. Brian will project his Claude.ai session for the demos so you see how it differs.'),
    bullet('Option B: A parent creates a Claude.ai account and authorizes you to use it on their device during the workshop. This requires a short consent step from the parent.'),
    p('You will be told which option Cohort 1 is using before Day 1. Do not stress about this — it is solved.'),

    H2('Pre-workshop reading or video (10 minutes max)'),
    p('Brian will send one short item (a 5-minute video or one short essay) in the registration email about 5 days before Day 1. Watch or read it once. Do not take notes. The point is to have the same mental anchor as the rest of the cohort by the time Day 1 starts.'),

    H2('What "field" should you be thinking about?'),
    p('On Day 1, you will commit to a specific field, topic, or skill for the workshop. By the end of Day 2, you will have reached out to a real person in that field. Think about this before you arrive. At 90 minutes per day, walking in without a candidate field costs the room time you need — please bring one.'),
    H3('If you already know what you are interested in'),
    bullet('Go specific. "Tech" is not a field. "Computational biology" is a field. "Single-cell RNA-seq" is a sub-field. Get to the most specific version that you can name in one sentence — and you can adjust on Day 1.'),
    H3('If you do not know yet'),
    p('You are not behind. Three options Brian will walk through on Day 1:'),
    num('Pick the class you complained least about this year. There is a research version of it.'),
    num('Pick a person whose work makes you jealous. Their field is your starting field.'),
    num('Pick the thing you secretly nerd out about that you do not list on applications. That counts.'),
    p('If none of these clicks before Day 1, do not force it. Walk in open. The first 90 minutes are designed to land you in a field by the break.'),

    H2('The Day 1 baseline demo video'),
    p('At the end of Day 1, every student records a 60-second video that says, in their own words: what they are working on and how they are using AI to think about it. One take. No retakes. This is the BASELINE — the starting line.'),
    p('At the end of Day 2, you record again. The two videos get watched back-to-back. The change is the most parent-legible artifact the workshop produces. This is also the only piece of the workshop your parents are likely to see — assume Day 2 you will be on a phone screen at a kitchen table.'),
    H3('What to wear'),
    p('Whatever you would wear to a casual coffee with a teacher you respect. Not a job interview, not pajamas. Comfortable enough to work in for 90 minutes and presentable enough that you do not regret it on the Day 2 video.'),
    H3('A note on the video'),
    p('Brian does not coach the content of either video. You will not be told what to say. The point of recording on Day 1 before any of the teaching has landed is that the comparison is honest. Trust the format.'),

    callout('Logistics', [
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: 'Quick reference. The registration email has the final venue and exact times.', font: FONT_BODY, size: 22 })] }),
    ], NAVY, 'F4E4A1'),
    blank(),
    logisticsBox(),
    blank(),

    H2('One last thing'),
    p('You signed up for this. That already puts you ahead of most students in your cohort year. The workshop is not a test. It is a place to do reps that compound. Show up rested, show up curious, show up ready to be honest about what you do and do not know.'),
    p('See you on Day 1.'),
    blank(),
    new Paragraph({
      spacing: { before: 200 },
      children: [new TextRun({ text: '— Brian', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
    }),
  ],
}];

const doc = new Document({
  creator: 'Brian Tshilengi Di Bassinga',
  title: 'Compounding Intelligence — Pre-Workshop Prep Guide',
  styles: {
    default: { document: { run: { font: FONT_BODY, size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: FONT_HEAD, color: NAVY },
        paragraph: { spacing: { before: 320, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: FONT_HEAD, color: NAVY },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: FONT_HEAD, color: NAVY },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 } },
    ],
  },
  numbering: {
    config: [
      { reference: 'bullets',
        levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: 'numbers',
        levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ],
  },
  sections,
});

const OUT = path.join(__dirname, '..', 'Pre_Workshop_Prep_Guide.docx');
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(OUT, buffer);
  console.log('Wrote', OUT, buffer.length, 'bytes');
});
