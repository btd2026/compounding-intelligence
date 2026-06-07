// Build Student_Workbook.docx — 2 days × 90 min (Cohort 1 pilot v1)
const fs = require('fs');
const path = require('path');
const H = require('./facilitator_guide.js');
const {
  NAVY, GOLD, SLATE, LIGHT_NAVY, RULE, FONT_BODY, FONT_HEAD, FONT_DISPLAY,
  blank, pb, p, r, runs, H1, H2, H3, H4,
  bullet, bulletRich, num, callout, quote, headerBand,
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  WidthType, ShadingType, PageNumber, PageBreak,
} = H;

const writeLines = (count = 4) => {
  const lines = [];
  for (let i = 0; i < count; i++) {
    lines.push(new Paragraph({
      spacing: { before: 200, after: 0 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } },
      children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })],
    }));
  }
  return lines;
};

const worksheetBox = (titleText, body) => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 8, color: NAVY };
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: 9360, type: WidthType.DXA },
        borders: { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder },
        margins: { top: 200, bottom: 200, left: 240, right: 240 },
        children: [
          new Paragraph({
            spacing: { after: 120 },
            children: [new TextRun({ text: titleText, font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
          }),
          ...body,
        ],
      })],
    })],
  });
};

const checkbox = (text) => new Paragraph({
  spacing: { after: 80, line: 280 },
  children: [
    new TextRun({ text: '☐  ', font: FONT_BODY, size: 24, color: NAVY }),
    new TextRun({ text, font: FONT_BODY, size: 22 }),
  ],
});

const vocabTable = () => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: RULE };
  const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
  const row = new TableRow({
    tableHeader: true,
    children: [
      ['Word', 1700],
      ['AI definition (1 sentence)', 3800],
      ['My paraphrase / example', 3860],
    ].map(([t, w]) => new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders,
      shading: { fill: NAVY, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [new Paragraph({ children: [new TextRun({ text: t, font: FONT_HEAD, size: 20, bold: true, color: 'FFFFFF' })] })],
    })),
  });
  const blankRows = [];
  for (let i = 0; i < 10; i++) {
    blankRows.push(new TableRow({
      children: [
        ['', 1700],
        ['', 3800],
        ['', 3860],
      ].map(([t, w]) => new TableCell({
        width: { size: w, type: WidthType.DXA },
        borders,
        margins: { top: 140, bottom: 140, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: t, font: FONT_BODY, size: 22 })] })],
      })),
    }));
  }
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [1700, 3800, 3860],
    rows: [row, ...blankRows],
  });
};

const sendLogTable = () => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: RULE };
  const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
  const row = new TableRow({
    tableHeader: true,
    children: [
      ['Sent to', 2400],
      ['Channel', 1300],
      ['Subject line used', 3000],
      ['Time sent', 1200],
      ['Reply?', 1460],
    ].map(([t, w]) => new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders,
      shading: { fill: NAVY, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 100, right: 100 },
      children: [new Paragraph({ children: [new TextRun({ text: t, font: FONT_HEAD, size: 18, bold: true, color: 'FFFFFF' })] })],
    })),
  });
  const blankRows = [];
  for (let i = 0; i < 4; i++) {
    blankRows.push(new TableRow({
      children: [
        ['', 2400],
        ['', 1300],
        ['', 3000],
        ['', 1200],
        ['', 1460],
      ].map(([t, w]) => new TableCell({
        width: { size: w, type: WidthType.DXA },
        borders,
        margins: { top: 160, bottom: 160, left: 100, right: 100 },
        children: [new Paragraph({ children: [new TextRun({ text: t, font: FONT_BODY, size: 22 })] })],
      })),
    }));
  }
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2400, 1300, 3000, 1200, 1460],
    rows: [row, ...blankRows],
  });
};

const titlePage = () => ([
  headerBand(),
  blank(), blank(),
  new Paragraph({
    spacing: { before: 600, after: 200 },
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: 'STUDENT WORKBOOK', font: FONT_HEAD, size: 44, bold: true, color: NAVY })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    children: [new TextRun({ text: 'Cohort 1 — Pilot · 2 days × 90 minutes', font: FONT_HEAD, size: 24, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 800 },
    children: [new TextRun({ text: '3 hours. Real reps. Receipts.', font: FONT_BODY, size: 24, italics: true, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 400, after: 80 },
    children: [new TextRun({ text: 'This workbook belongs to', font: FONT_BODY, size: 22, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 4 } },
    children: [new TextRun({ text: '                                                                                                ', font: FONT_BODY, size: 28 })],
  }),
  blank(),
  blank(),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 600, after: 0 },
    children: [new TextRun({ text: 'A note before you start', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
  }),
  p('You have 3 hours of facilitated time across two days. The next 30 days carry the rest. Use this workbook for both — fill in what fits during the workshop, come back and finish during the 30-day plan. If you cannot defend a sentence out loud, it does not belong on the page.', { italics: true }),
  pb(),
]);

const howToUse = () => ([
  H1('How to use this workbook'),
  p('Two days, two sections. The format is tight — every section is calibrated to the time it will actually get in the room. After the workshop, you finish the open sections during the 30-day plan.'),
  H3('The three artifacts you are working toward'),
  num('A real first move SENT — at least one cold outreach email leaves your outbox during Day 2. The booked meeting (the original ambition) is a 30-day-plan outcome.'),
  num('A portfolio piece STARTED — defendable scaffold by end of Day 2, finished during the 30 days.'),
  num('A 60-second demo video — baseline on Day 1, final on Day 2. Comparable.'),
  H3('A note on AI inside this workbook'),
  p('Use AI to think while you fill these pages. Do not paste AI output as your answer. The rule: if you cannot defend a sentence out loud, it does not belong on the page.'),
  H3('If you fall behind in the room'),
  p('It happens. Skip ahead, finish the day\'s prompts, come back during the breath break or the 30-day plan. The reps matter more than the order.'),
  pb(),
]);

// ── DAY 1 — 90 min ──
const day1 = () => ([
  new Paragraph({
    spacing: { before: 0, after: 200 },
    alignment: AlignmentType.LEFT,
    border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 4 } },
    children: [new TextRun({ text: 'DAY 1  ·  Foundation (90 minutes)', font: FONT_HEAD, size: 38, bold: true, color: NAVY })],
  }),
  p('Today: the mental shift, the diagnostic, the field commit, the first scaffold, the baseline video.', { italics: true }),

  H2('§1  ·  The field you want to enter'),
  p('Write this in one specific sentence. Not "I want to do tech." Specific.'),
  ...writeLines(3),
  blank(),
  p('Why this field — and not the broader version of it?'),
  ...writeLines(3),
  pb(),

  H2('§2  ·  Personalized prompting diagnostic'),
  p('Pick one concept you have heard of but do not fully understand yet. Run each prompt below in the LLM Brian points you to. Notice which response makes your brain do the most work and feels closest to real understanding.'),
  H4('Prompt 2a — Visual-leaning'),
  quote('"Explain [concept] using a diagram I can sketch in 30 seconds. Give me the labeled parts in the order I should draw them."'),
  H4('Prompt 2b — Auditory-leaning'),
  quote('"Explain [concept] as a 60-second monologue I could record and re-listen to. No bullet points."'),
  H4('Prompt 2c — Analogical'),
  quote('"Teach me [concept] by starting with a process I already know — sports, music, cooking, gaming — then build the technical concept on top."'),
  H4('Prompt 2d — Example-driven'),
  quote('"Give me three worked examples of [concept], from simplest to hardest. Don\'t state the rule until after the third example."'),
  blank(),
  p('Which response felt closest to real understanding (not the prettiest one)?'),
  ...writeLines(2),
  H4('Save the ONE prompt pattern you will use for the rest of the workshop'),
  p('Adapt the skeleton in your own words. This is the one you will use on Day 2 when you onboard into your field.'),
  ...writeLines(5),
  pb(),

  H2('§3  ·  Portfolio piece — first scaffold'),
  p('Pick the shape. The shape will change. That is fine. Pick something today so you can start.'),
  worksheetBox('Choose one (mark the box)', [
    checkbox('A research summary — 1 paragraph naming an open question in my field, with 2–3 sentences on why it matters.'),
    checkbox('A working prototype — a small script, screen, or build that does one specific thing.'),
    checkbox('A creative case study — a paragraph case study with a working title and central question.'),
    checkbox('A data analysis — a chart or table with one annotation and a method note.'),
    checkbox('Other (describe in one sentence):'),
    new Paragraph({
      spacing: { before: 100, after: 200 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } },
      children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })],
    }),
  ]),
  blank(),
  p('Working title or central question (1–2 sentences)'),
  ...writeLines(3),
  blank(),
  p('File path or link to your scaffold in the cohort folder'),
  ...writeLines(2),
  blank(),
  callout('Scaffold bar by end of Day 1', [
    new Paragraph({
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text: 'Defendable for 30 seconds aloud. Not finished. Not impressive. Real. v1.0 happens in the 30-day plan.', font: FONT_BODY, size: 22 })],
    }),
  ]),
  pb(),

  H2('§4  ·  End of Day 1 checkpoint'),
  worksheetBox('Mark what is true', [
    checkbox('I chose a specific field. I can say it out loud in one sentence.'),
    checkbox('I saved one prompt pattern I will actually use.'),
    checkbox('I started a portfolio scaffold. The draft lives in the shared folder.'),
    checkbox('I recorded my Day 1 baseline demo video and uploaded it.'),
  ]),
  blank(),
  p('One sentence: what stuck the most from Day 1?'),
  ...writeLines(2),
  blank(),
  p('Who is the one candidate I will research before Day 2? (Have a name or a description ready.)'),
  ...writeLines(2),
  pb(),
]);

// ── DAY 2 — 90 min ──
const day2 = () => ([
  new Paragraph({
    spacing: { before: 0, after: 200 },
    alignment: AlignmentType.LEFT,
    border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 4 } },
    children: [new TextRun({ text: 'DAY 2  ·  Onboarding + The First Move (90 minutes)', font: FONT_HEAD, size: 38, bold: true, color: NAVY })],
  }),
  p('Today: a compressed onboarding pass, the four pieces of a strong cold email, the live send, the portfolio finalize, the final video, the 30-day handoff.', { italics: true }),

  H2('§1  ·  Vocabulary + open questions (combined)'),
  p('Run the prompts below on your field. 10 words is the bar. The paraphrase column is where understanding happens — AI defines, you paraphrase in your own language.'),
  H4('Vocabulary prompt'),
  quote('"You\'re a senior researcher in [FIELD]. If a first-year student walked into your lab tomorrow, what are the 10 words they\'d hear most and not understand? One sentence definition + one concrete example each."'),
  blank(),
  vocabTable(),
  blank(),
  H4('Open-question prompt'),
  quote('"Find the most-cited paper from the last 3 years in [FIELD]. Don\'t summarize it. Tell me: what are 2 open questions the paper names but does not solve?"'),
  blank(),
  p('Open question 1 (1–2 sentences in your own words)'),
  ...writeLines(3),
  p('Open question 2 (1–2 sentences in your own words)'),
  ...writeLines(3),
  pb(),

  H2('§2  ·  Candidate — deep research'),
  p('Use prompt A10 to research the one candidate you brought to Day 2 (or pick one now from the open-question paper above — the second author or postdoc is usually the right move).'),
  H4('Name and role'),
  ...writeLines(1),
  H4('Recent specific work — paper, project, talk, or post (name it)'),
  ...writeLines(3),
  H4('The 3 most specific things they care about right now'),
  ...writeLines(4),
  H4('One thing they are likely tired of hearing about'),
  ...writeLines(2),
  H4('My honest hook — why my outreach could matter to them'),
  ...writeLines(3),
  pb(),

  H2('§3  ·  Email draft'),
  p('Use one template from the Outreach Toolkit. Tight subject line (5–9 words). Under 150 words total. First sentence does not start with "I". One ask.'),
  H4('Subject line'),
  ...writeLines(1),
  H4('Body'),
  ...writeLines(14),
  blank(),
  p('Audit yourself before Brian reads it. Cross out:'),
  bullet('Any sentence that flatters without being specific.'),
  bullet('Any sentence that starts with "I am passionate about."'),
  bullet('Any sentence that reads like AI wrote it.'),
  bullet('Any ask bigger than "15 minutes" or "one question."'),
  pb(),

  H2('§4  ·  Send log'),
  p('Mark each send as it happens. Keep tracking replies after the workshop — this page is the start of your 30-day log.'),
  blank(),
  sendLogTable(),
  pb(),

  H2('§5  ·  Portfolio scaffold — finalize'),
  worksheetBox('v0.7 checks (workshop bar)', [
    checkbox('I can defend every sentence of this scaffold out loud, without notes.'),
    checkbox('There is no AI-written prose I cannot explain.'),
    checkbox('The filename and folder location are clean.'),
    checkbox('At least one vocabulary word from §1 is used correctly.'),
    checkbox('At least one open question from §1 is referenced.'),
  ]),
  blank(),
  H4('Where it lives (link or path)'),
  ...writeLines(2),
  H4('Working title'),
  ...writeLines(1),
  H4('The 60-second version (write the version you would say aloud)'),
  ...writeLines(8),
  pb(),

  H2('§6  ·  30-day plan — Week 1 action'),
  p('You are receiving the printed 30-Day Action Plan now. Commit to your single Week 1 action — the one thing you will do in the next 7 days no matter what.'),
  H4('My Week 1 action'),
  ...writeLines(3),
  H4('Why this one first'),
  ...writeLines(3),
  H4('The first date or block of time I am protecting for it'),
  ...writeLines(1),
  pb(),
]);

const finalPages = () => ([
  new Paragraph({
    spacing: { before: 0, after: 200 },
    alignment: AlignmentType.LEFT,
    border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 4 } },
    children: [new TextRun({ text: 'Three artifacts inventory', font: FONT_HEAD, size: 38, bold: true, color: NAVY })],
  }),
  p('Mark what is true on the morning after Day 2. Be honest. The point is the loop, not the box-checking. Outcome #1 below is the workshop-time deliverable; outcomes #2 and #3 hand off cleanly to the 30-day plan.'),
  blank(),
  worksheetBox('Artifact 1 — A real first move (SENT during the workshop)', [
    checkbox('I sent at least one outreach email during the workshop.'),
    checkbox('I have logged the send in §4 of Day 2.'),
    checkbox('Reply (so far): __________________________________________'),
    checkbox('Meeting on the calendar: __________________________________'),
    new Paragraph({ spacing: { before: 120, after: 80 }, children: [new TextRun({ text: 'The meeting itself is a 30-day-plan outcome for most students. Keep this page open; update as replies come in.', font: FONT_BODY, size: 22, italics: true, color: SLATE })] }),
  ]),
  blank(),
  worksheetBox('Artifact 2 — A portfolio piece (STARTED — v1.0 in 30 days)', [
    checkbox('Scaffold exists. Link or file path in §5 of Day 2.'),
    checkbox('I can defend it for 60 seconds without notes.'),
    checkbox('I have a clear next iteration named for Week 1.'),
    new Paragraph({ spacing: { before: 120, after: 80 }, children: [new TextRun({ text: 'What v1.0 looks like for me (1–2 sentences):', font: FONT_BODY, size: 22, bold: true })] }),
    new Paragraph({ spacing: { before: 200, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } }, children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })] }),
    new Paragraph({ spacing: { before: 200, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } }, children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })] }),
  ]),
  blank(),
  worksheetBox('Artifact 3 — A 60-second demo video (both takes)', [
    checkbox('Day 1 baseline recorded and uploaded.'),
    checkbox('Day 2 final recorded and uploaded.'),
    checkbox('I have watched both back to back.'),
    new Paragraph({ spacing: { before: 120, after: 80 }, children: [new TextRun({ text: 'One thing I noticed about the difference between Day 1 me and Day 2 me:', font: FONT_BODY, size: 22, bold: true })] }),
    new Paragraph({ spacing: { before: 200, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } }, children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })] }),
    new Paragraph({ spacing: { before: 200, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } }, children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })] }),
  ]),
  pb(),

  new Paragraph({
    spacing: { before: 0, after: 200 },
    alignment: AlignmentType.LEFT,
    border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 4 } },
    children: [new TextRun({ text: 'Reflection — what changed', font: FONT_HEAD, size: 38, bold: true, color: NAVY })],
  }),
  p('These prompts are not for Brian, your parents, or a college essay reader. They are for you, six months from now, when the next field comes along.'),
  blank(),
  H3('What I used to do with AI'),
  ...writeLines(3),
  H3('What I do with AI now — name the specific move that changed'),
  ...writeLines(3),
  H3('The hardest moment of the workshop, and what I did with it'),
  ...writeLines(4),
  H3('What I am most curious about going into the next 30 days'),
  ...writeLines(3),
  H3('One specific thing I want to be true about me in 6 months'),
  ...writeLines(3),
  blank(), blank(),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 600, after: 200 },
    children: [new TextRun({ text: 'You are not finished. You are started.', font: FONT_DISPLAY, size: 36, italics: true, color: NAVY })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: 'The compounding is between you and the reps now.', font: FONT_BODY, size: 22, italics: true, color: SLATE })],
  }),
]);

const sections = [{
  properties: {
    page: { size: { width: 12240, height: 15840 }, margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } },
  },
  headers: {
    default: new Header({
      children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({
          text: 'Compounding Intelligence  ·  Student Workbook  ·  2 days × 90 min',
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
    ...titlePage(),
    ...howToUse(),
    ...day1(),
    ...day2(),
    ...finalPages(),
  ],
}];

const doc = new Document({
  creator: 'Brian Tshilengi Di Bassinga',
  title: 'Compounding Intelligence — Student Workbook (Cohort 1, 2-day format)',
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
      { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: 'numbers', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
    ],
  },
  sections,
});

const OUT = path.join(__dirname, '..', 'Student_Workbook.docx');
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(OUT, buffer);
  console.log('Wrote', OUT, buffer.length, 'bytes');
});
