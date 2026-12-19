---
name: Casos de IA da turma (/ia/)
description: A drawing sheet the Unifei alumni draw together. Vellum, ink, a title block, and sticky notes held with masking tape.
colors:
  vegetal: "#eaf0ee"
  vegetal-deep: "#e1e9e6"
  desk: "#c4cdca"
  ink: "#111416"
  ink-secondary: "#343c41"
  ink-tertiary: "#535d63"
  paper: "#fbfdfc"
  revision-red: "#c8221b"
  note-work: "#ffe36e"
  note-personal: "#bfe3c6"
  note-both: "#ffb08a"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(44px, 4.9vw, 74px)"
    fontWeight: 760
    lineHeight: 0.9
    letterSpacing: "0.004em"
    fontVariation: "'wdth' 64"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 38px)"
    fontWeight: 700
    lineHeight: 1.12
    fontVariation: "'wdth' 82"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 760
    lineHeight: 1
    fontVariation: "'wdth' 68"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "10.5px"
    fontWeight: 650
    letterSpacing: "0.07em"
    fontVariation: "'wdth' 76"
  field-title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    letterSpacing: "0.09em"
    fontVariation: "'wdth' 76"
rounded:
  none: "0px"
  balloon: "13px"
spacing:
  grid-minor: "24px"
  grid-major: "120px"
  sheet-margin: "26px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.vegetal}"
    rounded: "{rounded.none}"
    padding: "14px 22px"
    height: "52px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 22px"
  segment-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.vegetal}"
    rounded: "{rounded.none}"
    padding: "7px 12px"
    height: "40px"
  note-work:
    backgroundColor: "{colors.note-work}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "22px 12px 12px"
  title-block-cell:
    backgroundColor: "{colors.vegetal}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "6px 10px 8px"
---

# Design System: Casos de IA da turma (/ia/)

Scope: this file covers the `/ia/` surface (`ia/index.html`, `src/ia/`). The rest of OT Workbench (FMEA, PetriPLC, Yield, Mercado) follows `src/theme.css`, the ISA-101 HMI look, and is not governed here.

## Overview

**Creative North Star: "A Prancha da Turma"**

The page is one engineering drawing sheet, ABNT/ISO style, on vellum, that the whole group draws together. Everything an engineer of any decade recognizes from the drafting room is here and does a job: the double border with zone letters in the margin, the title block (carimbo) that holds the totals, the revision table that lists the latest cases, dimension lines that are the board's axes, balloons that number each case like items in a bill of materials. The cases themselves are sticky notes held on with masking tape, the way a real team works on a real drawing.

It refuses the AI-dashboard default (dark cards, gradients, glowing stat tiles) and the startup form page (white, blue, a card with a shadow). Color is earned: the ground is cool vellum, the linework is ink, the notes carry the only fields of color, and red appears only where a drafter would put it, on a revision.

**Key Characteristics:**
- Cool vellum ground with a 24px minor and 120px major drafting grid.
- Ink-black linework: 2px for borders that frame, 1px for cells, dashed for scale divisions.
- Archivo at narrow width, uppercase, for every drafting label and heading; normal width for reading.
- Square corners everywhere except balloons.
- Sticky notes are the only lifted objects; everything else lies flat on the sheet.

## Colors

Vellum and ink, three note colors, one revision red.

### Primary
- **Ink** (#111416): all linework, text, primary buttons, active segments.
- **Revision Red** (#c8221b): revision clouds, delta markers, error text. Nothing else.

### Neutral
- **Vegetal** (#eaf0ee): the sheet, title block cells, tables.
- **Vegetal Deep** (#e1e9e6): reserved for pressed surfaces.
- **Desk** (#c4cdca): the table the sheet lies on, around the sheet.
- **Paper** (#fbfdfc): writing surfaces (the case textarea, the original text quote, hovered controls).
- **Ink Secondary** (#343c41) and **Ink Tertiary** (#535d63): body copy and cell labels.

### Notes
- **Work Yellow** (#ffe36e), **Personal Green** (#bfe3c6), **Both Orange** (#ffb08a): the context of a case. Always paired with a text label or swatch legend, never color alone.

### The Unifei mark
- **Gear Gray** (#a2aaad), **Unifei Navy** (#013a70), **Bolt Red** (#d92a1d): only inside the Unifei symbol, never as page colors.

### Named Rules
**The Revision Rule.** Red is the drafter's revision pen: it marks what changed (a new case, an error), and appears nowhere decorative.

**The Field of Color Rule.** Color lives in whole notes, never in thin accents on gray.

## Typography

**Display, body and label font:** Archivo (variable, wght 100–900, wdth 62–125), self-hosted in `src/ia/fonts/`. One family; width does the work a second face would do elsewhere: narrow and uppercase is the drafter's lettering, normal width is reading.

### Hierarchy
- **Display** (760, clamp 44–74px, line-height 0.9, wdth 64, uppercase): the sheet titles only ("IA pra quem tem mais atos que palavras", "Síntese para 13 jan 2027").
- **Headline** (700, clamp 26–38px, wdth 82): the synthesis headline sentence.
- **Title** (760, 22px, wdth 68, uppercase): level bands (Invent, Reshape, Deploy).
- **Body** (400, 17px, 1.5): copy, measure capped at 40–64ch.
- **Field title** (700, 13px, tracking 0.09em, wdth 76, uppercase, 1.5px ink rule beneath): section heads such as "Novo caso" and "Lista de casos".
- **Label** (650, 10.5px, tracking 0.07em, wdth 76, uppercase, ink tertiary): title block and table cell labels.
- Numbers are always tabular.

## Layout

- The sheet: max 1560px, 30px padding, a 26px margin band holding zone letters A–H (top) and 1–6 (side), inner border 2px ink.
- Inside, two independent columns on desktop: left holds the title and the new-case form, right holds the revisions table and the board, so the board starts right under the revisions whatever the title's height. The tools board, the list and the title block span below, the title block right-aligned.
- Board: a vertical dimension line (Nível), three level bands, four scale columns, a horizontal dimension line (Escala). Up to four notes per cell, then a "+N casos" link to the list.
- Under 1100px: single column. Under 720px: zones hidden, the board becomes three level strips with two notes per row, labels per scale inside each strip.
- Slides: 16:9 sheets sized with container units (cqi), each with margin zones and a mini title block.

## Elevation & Depth

Flat by default: the sheet lies on the desk with one soft shadow, and nothing on the sheet casts a shadow except notes and the detail panel.

**Shadow Vocabulary**
- `0 1px 1px rgb(17 20 22 / 0.14), 0 7px 12px -5px rgb(17 20 22 / 0.32)`: a note lying taped on the sheet.
- `0 14px 20px -8px rgb(17 20 22 / 0.38)`: a note lifted on hover.
- `0 24px 48px -24px rgb(17 20 22 / 0.35)`: the sheet on the desk.
- `-18px 0 40px -18px rgb(17 20 22 / 0.4)`: the detail panel laid over the sheet.

## Shapes

Square corners on every control, cell, note and sheet. Balloons are the only rounded form (full pill, 1.5px ink stroke). Delta markers are triangles. Tape is a translucent rectangle rotated −4°. Notes rotate between −2.1° and +2.1°, derived from the case id so a note always sits the same way.

## Components

- **Primary button:** ink block, vegetal text, uppercase at wdth 84, 52px tall. Hover lightens to #2b3337; disabled turns into a dashed outline in ink tertiary (it reads "not yet", not "broken").
- **Segments:** 1.5px ink outline, 40px tall; active fills ink. Used for level, scale, context, maturity and filters.
- **Title block (carimbo):** a grid of ink-ruled cells, each with a label above a value. It holds the page totals, and it is also the correction form for a new case.
- **Sticky note (signature):** context color, tape, balloon with the item number, area label, title. When a case is pinned it drops in, the tape lands, and a red revision cloud draws around it with a delta marker carrying the item number.
- **Revision table:** Rev / Descrição / Data, latest four cases.
- **Case list:** the bill of materials, every case in arrival order.
- **The Unifei mark (signature):** the school symbol redrawn as SVG (`Marca.tsx`) so its parts can move. It appears in the header as "Detalhe A" with dash-dot centerlines and a balloon, on the gate, in the title block's logo cell, and on the slide cover. Motion: once on load, the gear spins up over 1100ms and settles; the bolt then falls along its own axis (ease-in, 390ms), and on impact the disc flashes, six sparks fly from the tip and the gear jolts. Each time a case is pinned, the gear indexes one tooth (45°) and the bolt strikes again; tapping the mark does the same. While the mark is on screen the gear turns once every 90s. With reduced motion it does not move at all.
- **Tools board (Quadro 2):** a title-block row of four figures, then ranked bars drawn as ink fills on a hairline track with a 1.5px ink baseline, count at the end, a dark tooltip on hover or focus listing the case items and models. Tool bars are buttons that filter the cases board; the active one inverts to ink. Single series, ink only: no categorical color.
- **Detail panel:** slides in from the right (from the bottom on phones), non-blocking, Escape closes.

## Do's and Don'ts

**Do:**
- Draw every structure as linework a drafter would draw: borders, dimension lines, title block, balloons.
- Keep notes as the only fields of color, and label every color in text.
- Use red only for revisions and errors (the bolt inside the Unifei mark is the school's own color, not a page red).
- Label synthetic demo data as such; the live page shows only real cases.

**Don't:**
- Don't add cards, gradients, glass, glowing tiles or rounded panels.
- Don't use kickers or eyebrow labels above headings.
- Don't put a decorative grid on surfaces that are not the sheet.
- Don't let a note's color carry meaning without its text label.
