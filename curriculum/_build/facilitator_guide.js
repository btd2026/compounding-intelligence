// Facilitator Guide — Compounding Intelligence (Cohort 1, pilot v1)
// Build: node facilitator_guide.js → Facilitator_Guide.docx

const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, ExternalHyperlink,
  TabStopType, TabStopPosition,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  PageNumber, PageBreak,
} = require('docx');

// ───────── Brand palette ─────────
const NAVY = '0F2D5F';
const GOLD = 'FFD700';
const SOFT_GOLD = 'F4E4A1';
const SLATE = '4A4A4A';
const LIGHT_NAVY = 'D5DCE8';
const RULE = '999999';

const FONT_BODY = 'Georgia';
const FONT_HEAD = 'Montserrat'; // falls back gracefully
const FONT_DISPLAY = 'Bodoni Moda'; // title pages; falls back to Playfair / serif

// ───────── Helpers ─────────
const blank = () => new Paragraph({ children: [new TextRun('')] });
const pb = () => new Paragraph({ children: [new PageBreak()] });

const p = (text, opts = {}) =>
  new Paragraph({
    spacing: { after: 120, line: 300 },
    alignment: opts.align || AlignmentType.LEFT,
    children: [new TextRun({
      text,
      font: opts.font || FONT_BODY,
      size: opts.size || 22, // 11pt
      bold: opts.bold || false,
      italics: opts.italics || false,
      color: opts.color || '000000',
    })],
  });

const runs = (children, opts = {}) =>
  new Paragraph({
    spacing: { after: 120, line: 300 },
    alignment: opts.align || AlignmentType.LEFT,
    children,
  });

const r = (text, opts = {}) => new TextRun({
  text,
  font: opts.font || FONT_BODY,
  size: opts.size || 22,
  bold: opts.bold || false,
  italics: opts.italics || false,
  color: opts.color || '000000',
});

const H1 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_1,
  spacing: { before: 320, after: 200 },
  children: [new TextRun({ text, font: FONT_HEAD, size: 36, bold: true, color: NAVY })],
});

const H2 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_2,
  spacing: { before: 280, after: 160 },
  children: [new TextRun({ text, font: FONT_HEAD, size: 28, bold: true, color: NAVY })],
});

const H3 = (text) => new Paragraph({
  heading: HeadingLevel.HEADING_3,
  spacing: { before: 200, after: 100 },
  children: [new TextRun({ text, font: FONT_HEAD, size: 24, bold: true, color: NAVY })],
});

const H4 = (text) => new Paragraph({
  spacing: { before: 160, after: 80 },
  children: [new TextRun({ text, font: FONT_HEAD, size: 22, bold: true, color: SLATE })],
});

const bullet = (text, level = 0) =>
  new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: 80, line: 280 },
    children: [new TextRun({ text, font: FONT_BODY, size: 22 })],
  });

const bulletRich = (children, level = 0) =>
  new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: 80, line: 280 },
    children,
  });

const num = (text, level = 0) =>
  new Paragraph({
    numbering: { reference: 'numbers', level },
    spacing: { after: 80, line: 280 },
    children: [new TextRun({ text, font: FONT_BODY, size: 22 })],
  });

const callout = (label, body, color = NAVY, fill = LIGHT_NAVY) => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 4, color };
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: 9360, type: WidthType.DXA },
        borders: { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder },
        shading: { fill, type: ShadingType.CLEAR },
        margins: { top: 160, bottom: 160, left: 200, right: 200 },
        children: [
          new Paragraph({
            spacing: { after: 80 },
            children: [new TextRun({ text: label, font: FONT_HEAD, size: 20, bold: true, color: NAVY })],
          }),
          ...(Array.isArray(body) ? body : [new Paragraph({
            spacing: { after: 0, line: 280 },
            children: [new TextRun({ text: body, font: FONT_BODY, size: 22 })],
          })]),
        ],
      })],
    })],
  });
};

const quote = (text) => new Paragraph({
  spacing: { before: 120, after: 120, line: 300 },
  indent: { left: 720, right: 720 },
  border: { left: { style: BorderStyle.SINGLE, size: 18, color: GOLD, space: 12 } },
  children: [new TextRun({ text, font: FONT_BODY, size: 22, italics: true, color: SLATE })],
});

// Two-column timing table for agendas
const agendaTable = (rows) => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: RULE };
  const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
  const header = new TableRow({
    tableHeader: true,
    children: [
      ['Time', 1100],
      ['Format', 1500],
      ['Segment', 3000],
      ['What happens', 3760],
    ].map(([t, w]) => new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders,
      shading: { fill: NAVY, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: t, font: FONT_HEAD, size: 20, bold: true, color: 'FFFFFF' })],
      })],
    })),
  });

  const body = rows.map((row, idx) => new TableRow({
    children: row.map((cellText, ci) => {
      const widths = [1100, 1500, 3000, 3760];
      return new TableCell({
        width: { size: widths[ci], type: WidthType.DXA },
        borders,
        shading: idx % 2 === 0 ? { fill: 'F7F8FB', type: ShadingType.CLEAR } : { fill: 'FFFFFF', type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({
          spacing: { after: 0, line: 260 },
          children: [new TextRun({ text: cellText, font: FONT_BODY, size: 20 })],
        })],
      });
    }),
  }));

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [1100, 1500, 3000, 3760],
    rows: [header, ...body],
  });
};

// Scorecard table for the front matter
const scorecardTable = () => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: RULE };
  const borders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };
  const header = new TableRow({
    tableHeader: true,
    children: [
      ['Student name', 2360],
      ['Meeting booked', 1750],
      ['Portfolio piece', 1750],
      ['Demo video', 1750],
      ['Notes', 1750],
    ].map(([t, w]) => new TableCell({
      width: { size: w, type: WidthType.DXA },
      borders,
      shading: { fill: NAVY, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      children: [new Paragraph({
        children: [new TextRun({ text: t, font: FONT_HEAD, size: 18, bold: true, color: 'FFFFFF' })],
      })],
    })),
  });

  const blankRows = [];
  for (let i = 1; i <= 15; i++) {
    blankRows.push(new TableRow({
      children: [
        ['', 2360],
        ['☐', 1750],
        ['☐', 1750],
        ['☐', 1750],
        ['', 1750],
      ].map(([t, w]) => new TableCell({
        width: { size: w, type: WidthType.DXA },
        borders,
        margins: { top: 100, bottom: 100, left: 120, right: 120 },
        children: [new Paragraph({
          children: [new TextRun({ text: t, font: FONT_BODY, size: 22 })],
        })],
      })),
    }));
  }

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2360, 1750, 1750, 1750, 1750],
    rows: [header, ...blankRows],
  });
};

// ───────── Title page ─────────
const headerBand = () => {
  const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: NAVY };
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: 9360, type: WidthType.DXA },
        borders: { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder },
        shading: { fill: NAVY, type: ShadingType.CLEAR },
        margins: { top: 280, bottom: 280, left: 280, right: 280 },
        children: [
          new Paragraph({
            spacing: { after: 80 },
            children: [new TextRun({
              text: 'Compounding Intelligence',
              font: FONT_DISPLAY, size: 56, italics: true, color: 'FFFFFF',
            })],
          }),
          new Paragraph({
            children: [new TextRun({
              text: 'Stop using AI to catch up. Start using it to outsmart the room.',
              font: FONT_BODY, size: 22, italics: true, color: GOLD,
            })],
          }),
        ],
      })],
    })],
  });
};

const titlePage = () => ([
  headerBand(),
  blank(),
  blank(),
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
    spacing: { after: 400 },
    children: [new TextRun({ text: '3 days × 3 hours · 10–15 students · ages 16–22', font: FONT_BODY, size: 22, italics: true, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 800, after: 100 },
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
    spacing: { after: 400 },
    children: [new TextRun({ text: 'Yale AI Symposium panelist — computational biology research', font: FONT_BODY, size: 20, color: SLATE })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 600 },
    children: [new TextRun({ text: 'Cohort 1 starts June 12, 2026', font: FONT_HEAD, size: 22, bold: true, color: NAVY })],
  }),
  pb(),
]);

module.exports = {
  // exports for chunked building
  NAVY, GOLD, SOFT_GOLD, SLATE, LIGHT_NAVY, RULE,
  FONT_BODY, FONT_HEAD, FONT_DISPLAY,
  blank, pb, p, runs, r, H1, H2, H3, H4,
  bullet, bulletRich, num, callout, quote,
  agendaTable, scorecardTable, headerBand, titlePage,
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, ExternalHyperlink,
  TabStopType, TabStopPosition,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  PageNumber, PageBreak,
};
