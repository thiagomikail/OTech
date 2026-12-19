---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/home"]
---

# Home (index.html)

Scope: the OT Workbench home page, renamed "Operational Technology". Mode: Persuade.
Audience: managers and leaders first (proof that Thiago builds working digital tools), engineers second.
Job: understand in seconds what the tools are, see which serve the plant and which serve home, open one.
Language: English (Mercado and /ia/ cards say they are in Portuguese).
Constraints: Bancada is a showcase only, marked private, no link to the real app. /ia/ needs an invite code. Keep data-testids home-petri, home-fmea, home-yield, home-mercado. Keep the PetriPLC safety note. CSP: self-hosted fonts only.
Quality bar: Stripe (user's pick, 18 dec 2026): dense, organized, product visuals and diagrams carry the page.

## Direction contract

THESIS: The category standard, played straight: a product page whose proof is the tools themselves, drawn as live miniature interfaces. It refuses the dark 3D hero and the generic icon-card grid.

OWN-WORLD: White ground, deep navy ink #0d1b2a, slate secondary. Two division colors taken from the existing logo: Plant blue #2f6bbf and Home amber #e0a000, used as whole tag fields, section rules and the overview bar, never as thin accents. Geist for text, Geist Mono only for code and figures. Soft layered shadows, 10px radius product frames, hairline dividers.

STORY: The visitor reads one line on what this is, sees the split (four plant tools, two home tools) as a bar, scans each group's product visuals, and opens a tool. Bancada reads as real but private.

FIRST VIEWPORT: Left: headline, one sentence, primary button "Explore the tools" and secondary "See the home apps" (amended 18 dec 2026: privacy is stated on the Bancada card itself; the secondary action should lead to both home apps). Right: a layered stack of three product frames (Petri net, FMEA table, Yield score). Under it, full width (on phones, directly under the actions), the division bar: Plant 4 | Home 2, each segment a link.

FORM: canon (the usual), chosen by the user on the decision page after one re-roll. seed:dc1c5b80fab6da25

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
