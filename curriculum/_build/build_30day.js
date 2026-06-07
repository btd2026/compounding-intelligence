// Build Thirty_Day_Action_Plan.docx → ../Thirty_Day_Action_Plan.docx
const fs = require('fs');
const path = require('path');
const H = require('./facilitator_guide.js');
const {
  NAVY, GOLD, SLATE, LIGHT_NAVY, RULE, FONT_BODY, FONT_HEAD, FONT_DISPLAY,
  blank, pb, p, r, H1, H2, H3, H4,
  bullet, num, callout, quote, headerBand,
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  WidthType, ShadingType, PageNumber, PageBreak,
} = H;

const writeLines = (count = 3) => {
  const out = [];
  for (let i = 0; i < count; i++) {
    out.push(new Paragraph({
      spacing: { before: 200, after: 0 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: RULE, space: 1 } },
      children: [new TextRun({ text: ' ', font: FONT_BODY, size: 22 })],
    }));
  }
  return out;
};

const checkbox = (text) => new Paragraph({
  spacing: { after: 100, line: 280 },
  children: [
    new TextRun({ text: '☐  ', font: FONT_BODY, size: 24, color: NAVY }),
    new TextRun({ text, font: FONT_BODY, size: 22 }),
  ],
});

const weekBox = (label, intentText, actionsText, checkInText) => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 12, color: NAVY };
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: 9360, type: WidthType.DXA },
        borders: { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder },
        margins: { top: 220, bottom: 220, left: 260, right: 260 },
        children: [
          new Paragraph({
            spacing: { after: 100 },
            children: [new TextRun({ text: label, font: FONT_HEAD, size: 28, bold: true, color: NAVY })],
          }),
          new Paragraph({
            spacing: { after: 160 },
            children: [new TextRun({ text: intentText, font: FONT_BODY, size: 22, italics: true, color: SLATE })],
          }),
          new Paragraph({
            spacing: { after: 80 },
            children: [new TextRun({ text: 'Actions', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
          }),
          ...actionsText.map((t) => new Paragraph({
            spacing: { after: 100, line: 280 },
            children: [
              new TextRun({ text: '☐  ', font: FONT_BODY, size: 24, color: NAVY }),
              new TextRun({ text: t, font: FONT_BODY, size: 22 }),
            ],
          })),
          new Paragraph({
            spacing: { before: 160, after: 80 },
            children: [new TextRun({ text: 'End-of-week check-in (write the answer in your workbook)', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
          }),
          new Paragraph({
            spacing: { after: 0, line: 280 },
            children: [new TextRun({ text: checkInText, font: FONT_BODY, size: 22, italics: true })],
          }),
        ],
      })],
    })],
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
        children: [new TextRun({ text: 'Compounding Intelligence  ·  30-Day Action Plan', font: FONT_HEAD, size: 16, color: NAVY })],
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
      children: [new TextRun({ text: 'THIRTY-DAY ACTION PLAN', font: FONT_HEAD, size: 36, bold: true, color: NAVY })],
    }),
    new Paragraph({
      spacing: { after: 240 },
      children: [new TextRun({ text: 'After the workshop. Before the next field.', font: FONT_BODY, size: 22, italics: true, color: SLATE })],
    }),

    H2('Why a 30-day plan, not a 12-week one'),
    p('Thirty days is one cohort cycle. Long enough for the loop to compound; short enough that you can hold the plan in your head. The point is not to "finish" anything in 30 days. The point is to make the second send easier than the first, the third easier than the second, and by day 30 to be a person who reaches out as a habit.'),
    p('Each week below has one intent, a small set of actions, and one check-in question. Answer the check-in in your Student Workbook so the loop is visible to you in 6 months.'),

    H2('The frame'),
    bullet('Day 0 was the workshop. You already sent your first cold outreach email. You already shipped a portfolio scaffold. Those were the hardest reps.'),
    bullet('Day 1 of the 30 starts the morning after Day 2 of the workshop. The compounding is now between you and the calendar.'),
    bullet('At 2 days × 90 minutes, the workshop seeded the loop. The 30-day plan is where the first meeting gets booked, where the portfolio scaffold becomes v1.0, and where the follow-ups happen.'),
    bullet('You are aiming for: 3 more outreach sends, 1–2 booked meetings, your portfolio piece at v1.0, and a clear answer to "what do I want the next 30 days to look like."'),
    bullet('You will not hit all of it. You will hit more than you expect. The reps matter more than the receipts.'),
    pb(),

    H1('Week 1 — Send three more'),
    weekBox(
      'Week 1  ·  Send three more',
      'You sent one during the workshop. This week you send three more, using the same method. Speed is the point — the second send is the one that proves to you that you can do this without Brian in the room.',
      [
        'Build a candidate list of 4–6 more people in your field. Use the Lesson 2 method from the workshop (paper authors, postdocs, recent operators, alumni-of-your-school).',
        'Pick the next three. Run prompt A10 (candidate research) on each.',
        'Draft each email using one of the six templates in the Outreach Toolkit. Under 150 words each.',
        'Audit each draft with prompt A11. Act on every score below 4.',
        'Send all three by end of Sunday. Log each send in §4 of the workbook.',
        'If you get a reply, send a calendar invite within 24 hours.',
      ],
      'What was different about send #2 compared to send #1? What was easier? What was harder?'
    ),
    pb(),

    H1('Week 2 — Follow up and take meetings'),
    weekBox(
      'Week 2  ·  Follow up + take meetings',
      'If any of the four sends from Week 1 (or the workshop) booked a meeting — take it. If any did not reply, follow up once with something new. Do not chase silence; build on signal.',
      [
        'Take every booked meeting this week. Reread the recipient\'s work the day before.',
        'For every send that did not reply: one follow-up by end of Wednesday. Add something new — see Outreach Toolkit "Follow-up cadence."',
        'After every meeting, send Template 4 (follow-up after meeting) within 24 hours. Specific takeaway, specific next action.',
        'Update your portfolio piece based on what you learned in the meeting. One sentence of change minimum.',
        'Tell one person (a friend, a mentor, your workbook) what you learned in the meeting.',
      ],
      'Name one thing a real person told you this week that you would not have known otherwise.'
    ),
    pb(),

    H1('Week 3 — Build on the conversations'),
    weekBox(
      'Week 3  ·  Build on the conversations',
      'By now the conversations (if you got any) have created openings — a person to introduce you to someone else, a question they asked you to investigate, a resource they pointed you to. This week you act on at least one opening. If no conversations happened yet, this is the week your portfolio piece advances to v1.0.',
      [
        'Pick one specific opening from a Week 2 conversation OR one specific gap in your portfolio piece. Name it in your workbook.',
        'Act on it within the week. If it is "talk to X," send the outreach. If it is "read Y," read Y and run prompt A5 (adversarial read).',
        'Advance your portfolio piece to v1.0 — the workshop ended at v0.7. v1.0 means: defendable, linkable, attachable to a college or internship application as-is.',
        'Run prompt A4 (vocabulary list) on any new sub-area the conversations opened up. Add 10 new words to your vocabulary log.',
        'If a person from Week 1 or 2 has not replied, send one more follow-up only if you have new evidence (portfolio update, related work). Otherwise let it go.',
      ],
      'What does your portfolio piece look like now compared to Day 2 of the workshop? Be specific.'
    ),
    pb(),

    H1('Week 4 — Review, reflect, plan the next 30'),
    weekBox(
      'Week 4  ·  Review, reflect, plan the next 30',
      'Stop pushing. Sit with what changed. The next 30 days starts only after you have answered honestly: what worked, what did not, and what is the next field move.',
      [
        'Watch your Day 1 baseline video and your Day 2 final video back to back. Write one paragraph about the difference.',
        'Count: emails sent (workshop + Weeks 1–3), replies received, meetings taken, portfolio versions shipped. Write the numbers in your workbook.',
        'Identify the single thing that compounded the fastest — the move that paid off more than you expected.',
        'Identify the single thing that did not compound — the move you should drop.',
        'Plan the next 30 days. One goal, one weekly cadence, one specific Week 5 action.',
      ],
      'What do you want to be true about you 30 days from now that is not true today? Be specific. Make it small enough that you can name the first action.'
    ),
    pb(),

    H1('The 30-day scoreboard'),
    p('Fill this in at the end of Day 30. Save it. Compare it to where you were on Day 0 of the workshop.'),
    blank(),
    H3('By the numbers'),
    p('Cold outreach emails sent (workshop + 30 days):'),
    ...writeLines(1),
    p('Replies received:'),
    ...writeLines(1),
    p('Meetings taken (real meetings, not "promised follow-up"):'),
    ...writeLines(1),
    p('Portfolio piece versions shipped:'),
    ...writeLines(1),
    p('New people added to my "field" rolodex:'),
    ...writeLines(1),

    H3('Reflection'),
    p('What is one thing I can do now that I could not do on Day 1 of the workshop?'),
    ...writeLines(3),
    p('What is the single most replyable move I made — the one I will do again next month?'),
    ...writeLines(3),
    p('What is the field move I am ready to make in the next 30 days that I was not ready to make on Day 30 today?'),
    ...writeLines(3),
    pb(),

    H1('Honest expectations'),
    p('Some students will hit every target above. Most will hit half. A few will hit one. None of those outcomes invalidates the plan — they reveal where your loop has friction and where it does not. The plan is for you to find your own bottleneck, not to perform output for anyone else.'),
    H3('What success at Day 30 actually looks like — three honest versions'),
    H4('Floor (you absolutely can do this)'),
    bullet('3 more outreach sends.'),
    bullet('1 reply, or 1 follow-up update logged.'),
    bullet('Portfolio piece still exists and you can still defend it.'),
    bullet('You answered the Week 4 check-in.'),
    H4('Realistic (most of the cohort will land here)'),
    bullet('4–6 more outreach sends.'),
    bullet('1–2 meetings taken.'),
    bullet('Portfolio piece at v1.1, with one piece of evidence added from a meeting.'),
    bullet('A clear named direction for the next 30 days.'),
    H4('Ceiling (rare but real)'),
    bullet('8+ outreach sends, 3+ meetings, a project commitment or internship conversation that came out of the cohort.'),
    bullet('A new portfolio piece (v2.0) addressing something you did not know existed on Day 0.'),
    bullet('A version of yourself that surprises you when you read your Day 0 baseline video.'),
    blank(),
    p('Wherever you land — show up for Week 5. The loop is the work.'),
    blank(),
    blank(),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 400, after: 100 },
      children: [new TextRun({ text: 'The reps compound. Even when you cannot see it.', font: FONT_DISPLAY, size: 32, italics: true, color: NAVY })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: '— Brian', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
    }),
  ],
}];

const doc = new Document({
  creator: 'Brian Tshilengi Di Bassinga',
  title: 'Compounding Intelligence — 30-Day Action Plan',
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

const OUT = path.join(__dirname, '..', 'Thirty_Day_Action_Plan.docx');
Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(OUT, buffer);
  console.log('Wrote', OUT, buffer.length, 'bytes');
});
