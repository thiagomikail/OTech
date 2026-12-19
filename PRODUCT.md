# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

OT Workbench (otechnology.vercel.app) hosts several independent tools by Thiago Mikail. This file covers the surface at `/ia/`.

`/ia/` serves a WhatsApp group of engineers who graduated from the Universidade Federal de Itajubá (Unifei) and now live in the United States. Graduation years run from the 1970s to today. Most are senior and very successful: executives, founders, engineers and leaders at large companies. They read on a phone first, usually from a WhatsApp link, between meetings. They are skeptical of hype and of consulting jargon, and generous with peers from their own school.

The job: in a few minutes, tell how they use AI (personally and at work), see what the rest of the group does, and arrive at the group conversation on 13 Jan 2027 with something to say and someone to talk to.

## Product Purpose

The group started trading AI use cases in the chat. The page collects those cases in a structured way so the conversation on 13 Jan 2027 is productive. Success: most active members send at least one case before 11 Jan 2027, and the conversation runs from a synthesis (recurring themes, the most ambitious cases, pairs of people who should talk, an agenda) instead of from zero.

## Positioning

Free text in, structure out. Nobody fills a form: a person writes or pastes how they use AI, Gemini proposes a classification, the person corrects it and saves. Cases are classified on the BCG "Deploy, Reshape, Invent" scale, which this audience recognizes. Everyone sees every case. The page belongs to the group, not to a vendor or a consultancy.

## Operating Context

- Entry is a link shared in the WhatsApp group plus a group code. No login.
- Phone first, desktop second. Portuguese (pt-BR) throughout.
- Collection opens 26 Dec 2026, reminder 6 Jan 2027, closes and synthesis runs 11 Jan 2027, conversation 13 Jan 2027.
- The synthesis must also exist as a PDF and as slides for the conversation itself.

## Capabilities and Constraints

- Anonymous by default; name is optional. No IP, e-mail or tracking cookie is stored.
- Classification fields: context (personal / work / both), function, BCG level (deploy / reshape / invent), scale (me / team / company / customers), maturity (testing / daily / at scale with measured result), tools, result only if stated, willing to talk.
- The model never invents numbers or results; a result appears only when the person wrote one.
- Data lives in schema `ia` of the Postgres used by Bancada (Supabase). Gemini runs only server-side, in `api/ia.ts`.
- Organizer actions (synthesis) need an admin code kept in Vercel env vars.
- Seeding: Thiago writes his own cases first. Nothing is copied from the WhatsApp group, which is restricted.

## Brand Commitments

- Lives inside OT Workbench but is its own surface, for an audience outside OT engineering.
- Voice: direct, warm among peers, Brazilian Portuguese, no consulting jargon, no hype.

## Evidence on Hand

- No cases yet. The first ones will be Thiago's own. Never fabricate cases, members, companies or numbers on the live page. Demo data in tests and comps must be labeled synthetic.
- Unifei is the school's real name. Its symbol (gear, E, lightning bolt), supplied by the organizer on 18 Dec 2026, is redrawn as SVG in `src/ia/components/Marca.tsx` and keeps its own colors. Wherever it appears large it carries the line "Iniciativa de ex-alunos, sem vínculo oficial com a universidade." The wordmark is not reproduced.

## Product Principles

1. Writing a case takes under three minutes on a phone.
2. The person owns the classification; the model only proposes.
3. Show the group to itself: the collective picture is the reward for contributing.
4. Never invent: no fabricated numbers, results or participants.
5. Everything points at 13 Jan 2027.

## Accessibility & Inclusion

Readers span four decades of age: generous type sizes, strong contrast, large touch targets, no meaning carried by color alone.
