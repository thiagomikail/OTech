---
name: OTech (Operational Technology)
description: "Two separate visual worlds in one repo. The /ia/ surface is a drafting sheet on vellum; the home page (index.html) is a white product page split into Plant and Home. Token keys prefixed home- belong to the home page only; unprefixed keys belong to /ia/ only."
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
  home-ink: "#0d1b2a"
  home-ink-secondary: "#425466"
  home-ink-tertiary: "#64748a"
  home-line: "#e3e8ee"
  home-line-strong: "#d1d9e2"
  home-ground: "#ffffff"
  home-wash: "#f6f9fc"
  home-plant: "#2f6bbf"
  home-plant-deep: "#1f4f93"
  home-amber: "#e0a000"
  home-amber-deep: "#b37f00"
  home-amber-ink: "#6e4e00"
  home-amber-wash: "#fdf5df"
  home-on-amber: "#1d1400"
  home-risk-high: "#d4331f"
  home-risk-medium: "#e8890c"
  home-risk-low: "#1f8a52"
  home-risk-low-ink: "#17693e"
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
  home-display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.2vw, 66px)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  home-headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 46px)"
    fontWeight: 650
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  home-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  home-lede:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  home-body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  home-label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.04em"
  home-figure:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 450
    fontFeature: "'tnum'"
rounded:
  none: "0px"
  balloon: "13px"
  home-inset: "8px"
  home-frame: "10px"
  home-card: "14px"
  home-phone: "22px"
  home-pill: "999px"
spacing:
  grid-minor: "24px"
  grid-major: "120px"
  sheet-margin: "26px"
  home-gutter: "24px"
  home-gutter-phone: "18px"
  home-card-gap: "20px"
  home-card-pad: "28px"
  home-division-top: "88px"
  home-division-bottom: "96px"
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
  home-button-primary:
    backgroundColor: "{colors.home-plant}"
    textColor: "{colors.home-ground}"
    rounded: "{rounded.home-pill}"
    padding: "0 18px"
    height: "44px"
  home-button-primary-hover:
    backgroundColor: "{colors.home-plant-deep}"
  home-button-home:
    backgroundColor: "{colors.home-amber}"
    textColor: "{colors.home-on-amber}"
    rounded: "{rounded.home-pill}"
    padding: "0 18px"
    height: "44px"
  home-button-home-hover:
    backgroundColor: "{colors.home-amber-deep}"
  home-button-quiet:
    backgroundColor: "{colors.home-ground}"
    textColor: "{colors.home-ink}"
    rounded: "{rounded.home-pill}"
    padding: "0 18px"
    height: "44px"
  home-button-small:
    padding: "0 15px"
    height: "38px"
  home-product-frame:
    backgroundColor: "{colors.home-ground}"
    textColor: "{colors.home-ink}"
    rounded: "{rounded.home-frame}"
  home-product-frame-bar:
    backgroundColor: "{colors.home-wash}"
    textColor: "{colors.home-ink}"
    padding: "0 14px"
    height: "38px"
  home-tool-card:
    backgroundColor: "{colors.home-ground}"
    textColor: "{colors.home-ink}"
    rounded: "{rounded.home-card}"
    padding: "28px"
  home-split-plant:
    backgroundColor: "{colors.home-plant}"
    textColor: "{colors.home-ground}"
    rounded: "{rounded.home-frame}"
    padding: "16px 18px 18px"
  home-split-home:
    backgroundColor: "{colors.home-amber}"
    textColor: "{colors.home-on-amber}"
    rounded: "{rounded.home-frame}"
    padding: "16px 18px 18px"
  home-private-badge:
    backgroundColor: "{colors.home-ink}"
    textColor: "{colors.home-ground}"
    rounded: "{rounded.home-pill}"
    padding: "2px 10px 2px 8px"
  home-spec-chip:
    backgroundColor: "{colors.home-wash}"
    textColor: "{colors.home-ink-secondary}"
    rounded: "{rounded.home-pill}"
    padding: "3px 10px"
---

<!-- This file holds two separate visual worlds. They share a repo, nothing else: no colors, no type, no components. -->

Two systems live here, each scoped to its own files:

| World | Files | Token keys | North Star |
|---|---|---|---|
| `/ia/` surface | `ia/index.html`, `src/ia/` | unprefixed (`ink`, `vegetal`, `note-work`...) | "A Prancha da Turma" |
| Home page | `index.html`, `src/home/` | prefixed `home-` | "The Tools, Shown Working" |

Never use a token from one world on the other. The `/ia/` card on the home page is drawn in home tokens; the home page's Plant blue never appears inside `/ia/`.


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

---

# Design System: Home (index.html)

Scope: the Operational Technology home page (`index.html`, `src/home/home.css`, `src/home/main.ts`, self-hosted Geist and Geist Mono in `src/home/fonts/`). It replaced the earlier dark-terrain home look on 18 dec 2026; nothing from that look carries over. The individual tools (FMEA, PetriPLC, Yield, Mercado) keep their own HMI theme in `src/theme.css` and are not governed here. All tokens in this part are the `home-` keys of the frontmatter.

## Overview

**Creative North Star: "The Tools, Shown Working"**

A product page played straight, at the density of the category standard: the proof is the tools themselves, drawn as live miniature interfaces (a Petri net with a token in place, an FMEA table with action priorities, a combustion score ring, a code block, a trade track, three phone screens). The visitor reads one line, sees the split between plant tools and home apps as a proportional bar, scans each division's product visuals, and opens a tool.

The page is white with deep navy ink and slate secondaries. Two division colors, both taken from the existing logo, organize everything: Plant blue and Home amber. They appear as whole fields (the split bar segments, the 6px division rules, the buttons, the bancada mark), never as thin accents on gray. It refuses the dark 3D hero and the generic icon-card grid.

**Key Characteristics:**
- White ground, navy ink, one cool wash (#f6f9fc) for the hero fade, frame bars and the Home division.
- Two division colors as whole fields: Plant blue for industrial tools, Home amber for personal apps.
- Product visuals built in HTML, CSS and inline SVG, labeled as sample data; no screenshots, no stock imagery.
- Geist for all text; Geist Mono only for figures, codes and the code block, always tabular.
- Soft layered shadows on product frames only; cards sit flat on hairline borders.

## Colors

White and navy, slate for secondary text, two division fields, and a three-step risk scale that lives only inside the product visuals.

### Primary (divisions)
- **Plant Blue** (#2f6bbf): the Plant division. Primary buttons, the Plant split segment, the Plant division rule, the "Plant." word in its heading, the active Petri place and transition, focus rings, text selection. Hover deepens to **Plant Deep** (#1f4f93).
- **Home Amber** (#e0a000): the Home division. Home buttons, the Home split segment, the Home division rule, the bancada mark, done checkboxes and finished sets in the phone screens. Text on amber is **On Amber** (#1d1400). Hover deepens to **Amber Deep** (#b37f00), The "Home." word in its heading uses **Amber Heading** (#946800, 4.6:1 on the wash). The active split segment carries a 4px inner shadow at its foot.
- **Amber Ink** (#6e4e00) on **Amber Wash** (#fdf5df): the private note on the Bancada card and the dish card in its phones.

### Neutral
- **Navy Ink** (#0d1b2a): headings, primary text, the private badge, the code block ground.
- **Slate** (#425466): body copy, ledes, secondary values.
- **Slate Light** (#64748a): captions, table headers, footer, muted labels (4.5:1 on the wash, 4.8:1 on white).
- **Ground** (#ffffff) and **Wash** (#f6f9fc): the page and its one tint.
- **Hairline** (#e3e8ee) and **Hairline Strong** (#d1d9e2): dividers, card borders, the quiet button's inset ring, empty checkboxes and set bars.

### Risk scale (inside product visuals only)
- **High** (#d4331f), **Medium** (#e8890c), **Low** (#1f8a52, text #17693e on #e3f3ea): FMEA action-priority badges, meter fills, the Yield ring, positive figures. Every badge carries its letter (H, M, L) or a word; color never stands alone.

### Named Rules
**The Two Divisions Rule.** Blue means Plant and amber means Home, everywhere on the page; a color that is not one of the two divisions never marks a section, a button or a link.

**The Whole Field Rule.** A division color is a field (a bar segment, a 6px rule, a filled button, a mark), never a thin accent line or a tinted border on gray.

## Typography

**Text font:** Geist (variable, 100 to 900), self-hosted, falling back to ui-sans-serif and system-ui. **Figures font:** Geist Mono, only for numbers, identifiers, code and table values, always with tabular numerals. Headings run tight (negative tracking from -0.02em to -0.035em) at weight 650; nothing uses bold 700+ for headings.

### Hierarchy
- **Display** (650, clamp 40 to 66px, line-height 1.02, -0.035em, balanced): the hero headline only.
- **Headline** (650, clamp 32 to 46px, 1.05, -0.03em): division headings ("Plant. For industrial operations."), the first word in the division color.
- **Title** (650, 24px, 1.2, -0.02em, balanced): the one-line claim of each tool card.
- **Lede** (400, 19px, 1.55, max 34em, slate): the hero sentence; 17px on phones. Division intros run 18px.
- **Body** (400, 16px, 1.55): base; card copy runs 15.5px, slate, max 34em.
- **Tool name** (650, 15px, slate, with its 22px icon): the h3 above each claim.
- **Label** (600, 12px, uppercase, 0.04em, slate light): table headers and the "sample" tag only. Card part labels use 11px at 0.05em.
- **Figure** (Geist Mono 450, 12 to 13px, tabular): table values, frame bar identifiers, counts.

## Layout

- Container: max 1160px, 24px side padding (18px under 720px). Sticky nav 60px tall, translucent white with a hairline beneath; scroll padding 72px.
- Hero: 72px top padding, two columns (copy 1fr, stack 1.05fr, 56px gap). The stack is 420px tall: FMEA frame top right (78% wide), Petri frame bottom left (74%), Yield frame overlapping on the right (44%). The split bar follows 64px below, full width, columns 4fr and 2fr in proportion to tool count, 6px gap, top corners rounded only so it sits on the Plant division rule.
- Divisions: 88px top, 96px bottom padding, a 6px top rule in the division color. Head max 640px, 44px above the cards. Tool cards in a two-column grid with 20px gaps; a wide card spans both columns as copy 0.9fr and visual 1.1fr. A facts row of three closes the Plant division above a hairline.
- Under 960px: hero becomes one column, the stack shrinks to 380px, wide cards stack.
- Under 720px: the hero reorders to copy, split bar, then the stack; the stack becomes a static column without the Petri frame; the split segments stack and round fully; tool cards go to one column with 22px by 18px padding; the three phones become a horizontal snap scroller at 72% width each.

## Elevation & Depth

Flat cards on hairlines; shadow only where a product frame or phone is shown as an object.

**Shadow Vocabulary**
- `0 1px 2px rgba(13, 27, 42, 0.06), 0 8px 24px -6px rgba(13, 27, 42, 0.12)`: phones, and the stacked frames on phones.
- `0 2px 4px rgba(13, 27, 42, 0.06), 0 30px 60px -18px rgba(13, 27, 42, 0.28)`: the three layered frames in the hero stack.
- `0 1px 2px rgba(31, 79, 147, 0.3)`: the Plant primary button's contact shadow.
- `inset 0 0 0 1px #d1d9e2`: the quiet button's ring, in place of a border.

### Named Rules
**The Object Shadow Rule.** Only things shown as screens (hero frames, phones) cast a shadow; tool cards, frames inside cards and the split bar stay flat.

## Shapes

Rounded, never square, scaled to the object: 8px for inner panels (case parts, the case quote, nav links), 10px for product frames, the split segments and the private note, 14px for tool cards and phone inner cards, 22px for phones, full pills for buttons, chips, spec tags and the private badge. Badges inside tables use 5px. Division dots in the nav are 8px squares with 2px corners. Dividers are 1px hairlines; the only heavy line is the 6px division rule.

## Components

- **Buttons:** pills, 44px tall, 18px side padding, Geist 600 at 15px, a trailing arrow that slides 3px right on hover (0.25s, ease cubic-bezier(0.16, 1, 0.3, 1)). Primary is Plant blue, Home is amber with On Amber text, Quiet is white with a hairline ring and the wash on hover. Small variant: 38px, 15px padding, 14px text, used inside cards. Focus: 2px Plant blue outline, 3px offset.
- **Product frame (signature):** white, 1px hairline, 10px radius, clipped; a 38px wash bar on top with the tool name (13px, 600) and a muted mono identifier. Holds one live miniature: a Petri net in SVG, a mini table, a score ring, meters, a code block on navy, a case breakdown, a trade track. Each carries a "sample" tag or a note saying the data is illustrative.
- **Division split bar (signature):** two linked segments, Plant (4fr) and Home (2fr), each a whole color field with the division name, a tabular count ("4 tools", "2 apps") and the tool names. Hover brightens 7%.
- **Tool card:** white, 1px hairline, 14px radius, 28px padding. Order: icon and name, one-line claim, a sentence, spec tags, product frame, button. Plant cards tint their frame border to #d5e2f4.
- **Spec tags:** pills on the wash with a hairline inset ring, 12.5px, 500, slate.
- **Private badge and note:** a navy pill with a lock icon reading "Private" next to the tool name, plus an amber-wash note stating there is no public version. Used for Bancada, which is a showcase without a link.
- **Phone screens:** three 22px-radius white phones, 300px minimum, the middle one offset 18px down on desktop; each holds a home-app moment (dish, list, checklist, sets) and a caption.
- **Navigation:** sticky translucent bar with the logo and two links, each led by its division dot.

## Do's and Don'ts

### Do:
- **Do** show each tool as a working miniature of its real interface, labeled as sample data.
- **Do** mark every plant element in Plant blue (#2f6bbf) and every home element in Home amber (#e0a000), as whole fields.
- **Do** keep Geist Mono for figures, identifiers and code only, with tabular numerals.
- **Do** keep a text label on every risk color and every division color.
- **Do** state privacy on the card itself for a private app, and give it no link.

### Don't:
- **Don't** bring back the dark 3D hero or a grid of icon cards.
- **Don't** introduce a third accent color for sections, buttons or links.
- **Don't** use amber (#e0a000) or Amber Deep (#b37f00) for body-size text on white or wash; use Amber Ink (#6e4e00).
- **Don't** put shadows on tool cards or on frames inside cards.
- **Don't** use `/ia/` tokens (vellum, ink #111416, Archivo, square corners) on the home page, or home tokens inside `/ia/`.
