# Text-to-visual audit

*Images of Me, Somewhere*: review document on the development branch. It is not published on the live site.

**Status: audit and research complete. Concepts are proposals for discussion. Nothing in this document has been implemented.**

Authorship: the project, its data, writing, drawings, diary and creative direction are Liza Panna Sas's. This document is technical and design assistance from Claude Code. Every concept below is a *proposed alternative* for her to evaluate. None of them is a decision.

Scope: every visible sentence on the page (static text, captions, legends, SVG labels), every sentence that interaction makes visible (route panels, audit panels, dialogs) and the screen-reader-only text. The text was extracted from the rendered page with Playwright at 1440 px, with all sections opened. The sentence numbers T1–T168 refer to that extraction.

---

## 0. Summary

| | words |
|---|---|
| Static visible prose and labels, all six chapters | **1,614** |
| Text drawn inside the SVGs (133 labels) | 262 |
| Text that appears on interaction (route, audit and dialogs) | ~600, much of it repeated |

The quantity of prose is not the main problem. **Repetition** is. Five caveats carry most of the explanatory weight, and each is stated many times in slightly different words:

| Caveat family | What it protects against | Times stated (≈) |
|---|---|---|
| **C1 record ≠ camera** | Reading 13 dots as 13 cameras | 11 (T21, T23–24 hidden, T26–27, T40–41, T134–135, T139, T150–151, T155, dialog note) |
| **C2 no record ≠ no camera** | Reading empty sections as camera-free | 13 (five route-panel lines, T54–55, three audit-panel lines, the return line, T127, the SVG text "not recorded", dialog) |
| **C3 place ≠ time** | Reading the walk as one trip | 7 (T22, T28, T33–34 on four panels) |
| **C4 schematic, no exact positions** | Reading positions as locations | 6 (T35–36, T112–114, T127, dialog) |
| **C5 the audit is not a census** | Reading 70 as all cameras | 4 (T17, T128, T143, T157) |

Every one of these caveats is *accurate and necessary*, and none should be dropped. What can change is **where they live**. Today they live in sentences near the graphic. They can live *in the mark itself*, defined once in a key that stays with the reader:

- a dot drawn as a ring is a moment, not an object;
- a dashed line is an unplaced position;
- a box is "looked, nothing new";
- an absent line is an unrecorded journey.

Then the caveat sentences become redundant. This is the single largest prose reduction available, and it needs no new chart type. It builds on the graphic vocabulary the site already has.

**Estimated removal if the recommended concept in each section is chosen: about 840 of 1,614 words (−52%)**, plus most of the repeated interaction text. Sections 6 and 7 itemise this. Narrative voice (the opening lines, the diary excerpts, the ending) is **not** counted as removable. It is the author's writing, not explanation.

---

## 1. Method

For each sentence:

- **Job**: what it does. **N** = narrative or voice. **D** = data statement. **C** = caveat (C1–C5 above). **I** = interaction instruction. **L** = label. **M** = method.
- **Also carried by**: where the same information is already stated or shown.
- **Verdict**:
  - **KEEP-V**: the author's voice; not mine to remove.
  - **KEEP-A**: needed for accuracy; it may be shortened or moved, but its content must survive.
  - **FOLD**: the content can move into a mark, a label or the key.
  - **CUT**: redundant where it stands.
  - **AFFORD**: replace with a visible affordance; the instruction becomes unnecessary.
- **Visual carrier**: what would carry the information instead.

Where the public dataset and the original research records may differ, the item is **flagged**, not resolved (see §8).

---

## 2. Sentence-level audit

### 01 · Opening (176 words)

| T | w | Text (abridged) | Job | Also carried by | Verdict | Visual carrier |
|---|---|---|---|---|---|---|
| 1 | 13 | AN INTERACTIVE DATA VISUALIZATION BASED ON A PERSONAL FIELD STUDY · BUDAPEST · 2026 | L | – | KEEP, shorten? | – |
| 2 | 4 | Images of Me, Somewhere | L | – | KEEP-V | – |
| 3 | 17 | For 30 days, I documented the cameras that entered my attention… | N/M | T9–11 | KEEP-V | – |
| 4 | 14 | Then I returned to my familiar route… looking on purpose. | N/M | T14–16 | KEEP-V | – |
| 5 | 10 | I was photographing cameras that might have been photographing me. | N | – | KEEP-V | – |
| 6 | 7 | MY USUAL ROUTE TO WORK · BUDAPEST | L | – | KEEP | – |
| 7–8 | 8 | 30 days / The diary · noticing by chance | L | – | KEEP | becomes the label of a 30-day strip |
| 9 | 6 | 16 September to 15 October 2026. | D | the date strip in 03 | FOLD | the end dates of a 30-cell day strip |
| 10 | 27 | Whenever I noticed a camera, or remembered one, I logged… | M | T3; the dialog fields | FOLD | an animated strip: dots drop onto days, so "whenever" is shown |
| 11 | 15 | I logged these moments wherever they happened, and I didn't travel the route every day. | M | 03 By where; T50–52 | FOLD | 8 grey dashed dots fall *beside* the route, not onto it |
| 12–13 | 7 | 1 afternoon / Looking again · on purpose | L | – | KEEP | label of a single-cell strip |
| 14 | 3 | 16 October 2026. | D | 04 | FOLD | the date on that cell |
| 15 | 16 | I went along the same route and back, deliberately looking… | M | T4, T97 | FOLD | a single sweep along the route, with ticks |
| 16 | 16 | I wanted to see what would come into view… | N | T4 | KEEP-V or CUT | the author's choice |
| 17 | 13 | I noted what I found; it was not a census of every camera. | C5 | T128, T143, T157 | FOLD | stated once, in the key: "tick = a camera I found" |

### 02 · First pass (278 words, plus the panel text)

| T | w | Text (abridged) | Job | Also carried by | Verdict | Visual carrier |
|---|---|---|---|---|---|---|
| 18–19 | 8 | 02 · First pass / What caught my attention | L | – | KEEP | – |
| 20 | 10 | Here I walk the route from home to the office. | N | the walker figure | CUT | the walker *is* this sentence |
| 21 | 27 | Each dot is one camera record… all 13, whether commuting or not… | C1/D | T25–27; the key | FOLD | the key ("ring = one moment I noticed") plus a running count 0→13 |
| 22 | 12 | The map arranges them by place, although they come from different days. | C3 | T28, T33–34 | FOLD | the date strip lights the scattered days (see 02-A) |
| 23–24 | 29 | (hidden duplicate of T26–27) | C1 | T26–27 | **CUT** | duplicate markup; it is still read out by screen readers |
| 25 | 6 | ONE DOT = ONE CAMERA RECORD | L | – | KEEP | the key |
| 26 | 12 | Each record documents a moment when I noticed or remembered a camera. | C1 | T21 | FOLD | the key glyph |
| 27 | 17 | The same camera may appear in multiple records… | C1 | T40–45 | FOLD | the "one camera, three records" convergence is the visual proof |
| 28 | 13 | The figure marks where we are in the story, not one continuous trip. | C3 | T22, T34 | CUT | see 02-A |
| 29–31 | 11 | Section 9 of 9 / name / "4 camera records here" | L/D | the dots | KEEP (short) | – |
| 32 | 10 | Diary dates 16 Sep – 15 Oct · this section | L | – | KEEP | – |
| 33 | 10 | This section's camera records were made on N different days. | C3/D | the strip itself | CUT | the lit dates on the strip show N |
| 34 | 9 | Moving along the route is not moving through time. | C3 | T22, T28 | FOLD | 02-A: as the walker moves, the strip's lit days jump non-monotonically |
| 35 | 6 | Schematic: order of places, not distances. | C4 | – | KEEP-A, short | a key line under the route |
| 36 | 15 | Dots sit in the section where I recorded them… | C4 | T113 | FOLD | the key: dots drawn on a *band* per section, not a point |
| 37 | 13 | Scroll to move along the route, or use the arrows and section buttons. | I | the visible controls | AFFORD | the controls are visible; cue scrolling with a first-frame motion |
| 38 | 10 | Select a dot or a date to read the record. | I | cursor and hover states | AFFORD | a hover ring; a first-visit pulse on one dot |
| 39 | 10 | Near home · why several dots can be one camera | L | – | shorten | – |
| 40–41 | 5 | One camera. Three camera records. | D/C1 | – | KEEP | the headline of the convergence graphic |
| 42–43 | 19 | I kept noticing the same camera… something different each time… | N | the three excerpts | CUT or KEEP-V | the three excerpts show it |
| 44 | 4 | Paraphrased from my diary. | M | – | KEEP-A | – |
| 45 | 22 | The other two records near home, on 7 and 10 October, stay separate dots… | C1/M | – | KEEP-A, shorten | two rings *outside* the convergence bracket, drawn unjoined |

**Route panel text (dynamic, 9 sections):** "No camera record here. That doesn't mean there was no camera." appears five times. Each time the reader scrolls past an empty section, C2 is stated again. **Proposal:** draw empty sections as an *open* band (outline only) and define this once in the key ("open band = nothing recorded, not nothing there"). The panel then says only "No record." (3 words in place of 11, five times.)

### 03 · The diary (434 words)

| T | w | Text (abridged) | Job | Also carried by | Verdict | Visual carrier |
|---|---|---|---|---|---|---|
| 46–47 | 8 | 03 · The diary / Thirty days, twenty-one entries | L | – | KEEP | – |
| 48 | 18 | When I started… cameras I noticed wherever I went… | M (the narrowing) | – | FOLD | 03-A / 03-B: the off-route dots exist only in the first days, *visible* in the arrangement |
| 49 | 38 | As the diary grew, I narrowed the project to one fixed route… | M | T15, T131 | FOLD, keep one clause of voice | the change in recording practice drawn on the timeline |
| 50 | 11 | The diary keeps all 21 camera records… | D | the 21 dots | CUT | a count label "21" |
| 51 | 9 | Thirteen were made on the route I eventually chose. | D | – | FOLD | the "on my route" lane, labelled 13 |
| 52 | 17 | The other eight were made elsewhere… aren't included in the comparison. | D/M | T64 | FOLD | the "elsewhere" lane, labelled 8, drawn grey and dashed (the existing "not compared" encoding) |
| 53 | 7 | Select any dot to read the record. | I | T38 | AFFORD | – |
| 54–55 | 21 | A blank day means I recorded nothing… doesn't mean I saw no cameras… | C2 | route panels | FOLD | the key: "open day = nothing recorded" (the same glyph as in 02) |
| 56 | 19 | 27 September: from this date I also noted the route section… | M | – | KEEP-A, as an annotation | a ruled line on the timeline; the visual change is the evidence |
| 57 | 21 | One main reaction per record, in the categories I used at the time. | M | – | KEEP-A, shorten | – |
| 58 | 13 | A moment under "what I did" could also have come with a feeling. | C | – | KEEP-A | a footnote mark on the band |
| 59–61 | 12 | band labels | L | – | KEEP | – |
| 62–63 | 7 | Away from my route / Three moments elsewhere | L | – | KEEP | – |
| 64 | 17 | Eight of the 21… away from my route, so they aren't on the map. | D | T52 | CUT | already shown by the lane in 03-A |
| 65 | 23 | Three show the range of what noticing did… | N | the three excerpts | shorten | – |
| 66–67 | 8 | Paraphrased… Places are kept general. | M | – | KEEP-A | – |
| 68 | 4 | Same elevator, two moments | L | – | KEEP | – |
| 69–71 | 28 | Once, I looked up and stopped… Later, remembering… hold back… | N | T79, T84 (sequences) | **CUT one of the two** | see 03-C: the notation states this sequence once |
| 72–76 | 37 | the PRE-001 date, tag, excerpt | N (excerpt) | – | KEEP-V | – |
| 77–78 | 32 | A later recollection… not one of the 21 camera records. | C/M | – | KEEP-A, shorten to ~12 words | drawn *outside* the 30-day frame, at the left |
| 79 | 9 | I was doing something → looked up → stopped | D | T69 | FOLD | notation strip (03-C) |
| 80–83 | 35 | the E-006 date, tag, diary scan caption | N/M | – | KEEP-V | – |
| 84 | 8 | remembered the camera → held back before starting | D | T71 | FOLD | notation strip (03-C) |
| 85 | 5 | Two moments, not a pattern. | C | – | KEEP-A | – |
| 86 | 26 | Of the 21 records, three show that noticing changed what I did… | D | the matrix | FOLD | the three filled dots highlighted in the matrix |

### 04 · Look Again (388 words, plus the panel text)

| T | w | Text (abridged) | Job | Also carried by | Verdict | Visual carrier |
|---|---|---|---|---|---|---|
| 87–91 | 50 | the E-016 diary scan and caption | N (excerpt) | – | KEEP-V | – |
| 92–93 | 11 | 04 · Look Again / I went back to look for cameras. | L/N | – | KEEP | – |
| 94–96 | 37 | For thirty days, I wrote down… couldn't tell me what I'd passed without seeing. | N/M | T3, T131–133 | shorten to T96 | 04-A: the 30-day strip folds into one afternoon |
| 97 | 16 | On 16 October, I went back… | D | T14–15, T101 | CUT | – |
| 98–99 | 20 | Select Look Again to see… This opens the audit… | I | the button | AFFORD | the button and its state |
| 100 | 5 | The audit is open below. (screen reader only) | I | – | KEEP-A | accessibility |
| 101–102 | 12 | 16 October 2026 · the audit / What I found when I looked | L | – | KEEP | – |
| 103–105 | 17 | the key: tick / dashed / box | L | – | KEEP | the key |
| 106 | 13 | Only what I found on 16 October, revealed as I reach each section. | M | the animation | CUT | the reveal itself |
| 107–111 | – | panel lines per group | D | – | KEEP (data) | – |
| 112–114 | 14 | Schematic. Marks sit under the section… No exact camera positions. | C4 | T35–36 | CUT if 02's key persists | the shared key |
| 115 | 5 | The 14 groups I recorded | L | – | KEEP | – |
| 116–118 | 36 | Each of the 70 belongs to one of 14 groups. Open the list… The group links… | D/I | – | shorten to 0–8 words | – |
| 119 | 6 | All 14 groups, as a list | L | – | KEEP | – |
| 120–121 | 10 | Tram 4/6 · both directions / Counting cameras from the tram | L | – | KEEP | – |
| 122–125 | 50 | For this part… counted from inside tram 4/6… by stretch… only a total. | M | the SVG headers ("counted by stretch", "one total") | CUT, except 8 words of scope | the diagram already says it (see 04-C) |
| 126 | 5 | One tick is one camera. | L | the SVG label | CUT | already in the SVG |
| 127 | 16 | Because I kept only one total on the return ride, those 25 have no recorded positions. | C4 | the SVG "Individual locations not recorded" | CUT | already in the SVG |
| 128 | 13 | This is one part of the audit, not a map of every camera. | C5 | T17, T143 | FOLD | the key |

**Audit panel text (dynamic):** "Revealed so far: X of 70 cameras · Y of 14 groups" changes nine times. **Proposal:** a 70-cell tick ruler that fills as the reader moves (04-B), giving the count without the sentence. "I looked here and found nothing new. That doesn't mean there was no camera." appears three times; it becomes the box glyph plus "Looked · nothing new" (3 words). The return line "…neither a zero nor part of the 70" is the most important caveat in the section. It is **KEEP-A**, but it can be *drawn* as an absent return line with one label (04-D).

### 05 · The difference (280 words)

| T | w | Text (abridged) | Job | Also carried by | Verdict | Visual carrier |
|---|---|---|---|---|---|---|
| 129–130 | 15 | 05 · The difference / What I noticed by chance… | L | – | KEEP | – |
| 131 | 7 | Same route, two ways of paying attention. | N | – | KEEP-V | – |
| 132–133 | 23 | Over thirty days… On 16 October, I went back… | M | T3–4, T94–97 (the third time) | CUT | – |
| 134–135 | 10 | The diary counts camera records. The audit counts distinct cameras. | C1 | T137, T141 | FOLD | the unit glyph beside each number |
| 136–141 | 10 | 13 / 13 Camera records / 70 / 70 Cameras | D | – | KEEP | – |
| 138–139 | 23 | Moments on my route… A camera could appear in more than one record. | C1 | T21, T27 | shorten to "moments, not cameras" | – |
| 142 | 16 | Distinct cameras I hadn't noticed before… | D | – | KEEP-A ⚑ | see §8, flag F2 |
| 143 | 9 | Not a count of every camera on the route. | C5 | T17, T128 | KEEP-A, the *one* place C5 is stated in full | – |
| 144–149 | 46 | One camera, three records… 10 other records… 3 + 10 = 13 | D/C1 | 02 near-home graphic | FOLD | reuse the 02 convergence glyph; the arithmetic becomes visual grouping |
| 150–151 | 13 | Each dot is one camera record. A dot is not a separate camera. | C1 | T134, T139 | **CUT** | the fourth statement within this section |
| 152–153 | 43 | My diary gathers at the two ends… Looking on purpose, I found the most along the tram… | D (reading) | the overlay | shorten, or annotate on the figure | see 05-B; an interpretive claim, so the author decides |
| 154 | 12 | The same route, with both records on it for the first time. | L | – | KEEP | – |
| 155–156 | 25 | One dot is one camera record… One tick is one camera… | C1 | T134–135 | CUT | the key |
| 157 | 25 | The two totals count different things: 13 is not a share of 70… | C1/C5 | – | **KEEP-A** | the single most important sentence on the page; a visual alone must not replace it |
| 158 | 6 | The same records as a table | L | – | KEEP | accessibility |

### 06 · Ending (58 words)

| T | w | Text | Verdict |
|---|---|---|---|
| 160–165 | 42 | This project began with cameras… I cannot see the images it may have made of me. | **KEEP-V**. This is the author's closing voice; no visual proposal replaces it |
| 166 | 3 | Privacy & authorship | KEEP |
| 167–168 | 12 | Take the same route again. See what catches your eye this time. | KEEP-V; it could pair with 06-A |

### Dialogs (app.js)

| Text | Times | Verdict |
|---|---|---|
| "Paraphrased from my diary." | each record | KEEP-A |
| "One camera record is one moment of noticing, not one camera." | each day card | FOLD: the ring glyph beside the heading |
| "Cameras I noticed for the first time that afternoon, one tick each. No exact positions were recorded." | each group dialog | shorten to "No exact positions." |

### Screen-reader and SVG text

- **T23–24** is a visually hidden duplicate of T26–27; screen readers hear it twice. **CUT** (an accessibility bug as much as a prose issue).
- The SVG labels (262 words) are mostly place names and counts, so they are not prose. Two notes:
  - "4 · near home or the walk, not placed" and "Individual locations / not recorded" are exactly the kind of in-graphic annotation the research supports (§3, P3). They are the model for the rest.
  - The LOBBY and ELEVATOR labels collide in the prototype (a known flaw).

---

## 3. Research → principles for this project

Sources checked during this session are linked. Items marked † are from my background knowledge and were not re-verified here; they should be checked before being cited publicly.

**P1. A caveat belongs on the mark, not next to it.**
Hullman and Diakopoulos show that framing works at four levels: data, visual, annotation and interactivity. Omissions and additions at each level change what readers conclude ([Visualization Rhetoric, InfoVis 2011](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf); [IEEE](https://ieeexplore.ieee.org/document/6064988)). In this project the caveats *are* the framing. A caveat in a paragraph below the chart is read after the chart has already been read. → Encode C1–C5 in mark shape: ring, dash, box, open band, absent line. State each one once, in a key that stays in view.

**P2. Absence must be drawn, not only declared.**
Mimi Onuoha's *Library of Missing Datasets* (2016) treats gaps as a subject in their own right. The word "missing" carries both a lack and an "ought" ([summary, indeterminacy.ac.uk](https://indeterminacy.ac.uk/?p=2668); [Sherman & Klein 2024, "The Power of Absence"](https://arxiv.org/html/2405.05420v1)). This project has three *different* absences, and today all three are expressed in the same sentence ("doesn't mean there was no camera"):
- (a) a section with no diary record;
- (b) a section looked at with nothing new found (box);
- (c) a journey not recorded at all (the walk back).

→ Give each its own glyph: open band, box, no line at all. The reader learns the difference once, in the key, and sees it everywhere.

**P3. Animate only what the reader must track.**
Tversky, Morrison and Bétrancourt found that animation's apparent benefits mostly disappear against equivalent static graphics. They argue it helps when it conveys *change over time or reorientation* and fits the concept (the congruence principle) ([IJHCS 2002](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)). Heer and Robertson found that animated transitions between statistical graphics improve object tracking, and that simple *staging* was preferred ([InfoVis 2007](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)). → Animate only where the *same 21 records* change arrangement (by day → by where → on the route), or where time really passes (30 days → one afternoon). Never animate decoratively. Always provide a static end state and honour `prefers-reduced-motion`.

**P4. Author-driven first, then open.**
Segel and Heer's "martini glass": a narrow authored sequence that opens into free exploration ([Narrative Visualization, InfoVis 2010](https://homes.cs.washington.edu/~jheer/files/narrative.pdf)). The site already has this shape: chapters, then the overlay and the table. → Instructions ("select a dot…") belong only at the opening of the glass. Inside the narrative, affordances (hover rings, a first-visit pulse) replace instructions.

**P5. Notation for actions that did not happen.**
Graphic scores such as Cardew's *Treatise* (1963–67, 193 pages, with no performance instructions) show that a notation system can carry meaning a reader learns from the marks themselves ([overview](https://en.wikipedia.org/wiki/Treatise_(music))). Music notation has a symbol for silence (the rest) that is *as precise as a note*. The elevator moments are about withheld action: stopping and holding back. → A rest-like mark in a two-line "score" of the two elevator moments. This is offered as a structural idea from notation in general. It does not imitate Cardew's or any artist's visual style.

**P6. Never let two counts share an axis they do not share.**
This is the user's own constraint on 13 vs 70, supported by P1: the risk is in the visual frame (a bar chart, a fraction or proportional areas), not only in the words. → Each number gets its *own* unit glyph, at its own scale, in a separate frame, with no shared baseline. T157 stays as text.

**P7. Small multiples over sequences when comparison matters.**† (Tufte; Bostock's object constancy, 2012.) Where the reader must compare (the elevator moments, the two tram directions), side by side beats animation.

**P8. Hand-made marks as evidence of method.**† Lupi and Posavec's *Dear Data* (2016) treats the drawing as the record. The project's diary scans already play this role. → Keep the scans as the primary evidence, and let the data graphics point *to* them (leaders, as in E-016), rather than describing them in prose.

**P9. Inattentional blindness is the premise, not a finding.**† (Simons & Chabris 1999.) The site should *let the reader experience* missing things (the 04 reveal), not claim a statistical effect. That matches the user's constraint on fabricated attention scores.

---

## 4. Concepts per section

Each concept is assessed for:
- **accuracy risk**: could it be misread?
- **words removed**: T-numbers;
- **identity fit**: uses only the existing type, monochrome palette and marks;
- **phone**: works at 390 px;
- **effort**: S (small), M (medium) or L (large).

### 01 · Opening

**01-A · Two strips (recommended).** Under the two key numbers, draw:
- a 30-cell day strip, on which the 21 records drop in by date (13 rings onto the route line, 8 grey dashed rings beside it);
- a single cell for 16 Oct, with 70 short ticks.

It replaces T9–11, T14–15 and T17, which the strips show. Risk: low; it shows only counts and dates already in the data. Removes ~80 words. Phone: yes, as a stacked layout. Effort: M.

**01-B · Route as title page.** The route draws itself. Over about 3 s the 13 rings arrive at their sections in date order, then one sweep places the ticks. Removes the same text as 01-A. Risk: medium. A single sweep could imply the audit placed every tick, but 4 + 25 are unplaced, so it would need the dashed and unplaced treatment. Effort: L.

**01-C · Minimal key.** Keep the prose and add only the glyph key: ring = a moment I noticed; tick = a camera I found. Removes ~25 words. Effort: S.

### 02 · First pass

**02-A · Date strip as the time-axis (recommended).** As the walker moves through each section, the 30-day strip lights *that section's dates*. The lit days jump back and forth as the walker moves forward, which demonstrates that "moving along the route is not moving through time" without saying it. It removes T22, T28, T33–34 (four panels) and T20. Risk: low. Effort: S–M; the strip already exists.

**02-B · One key, open bands.** A persistent key (ring, open band, schematic) replaces T21, T26–27, T35–36 and the fivefold "No camera record here…". Removes ~85 words, plus 30 words of repeated panel text. Effort: S. **Can be combined with 02-A.**

**02-C · Convergence for "one camera, three records".** Three rings on separate dates joined by leaders to one camera glyph (the existing sketch-camera drawing). The two other near-home rings sit visibly *unjoined*. Removes T42–43 and shortens T45 to ~10 words. Effort: S.

### 03 · The diary

**03-A · Four arrangements (the draft chronology prototype, to be fixed).** The same 21 dots move: By day → By where → How I worked → Onto the route.
- The 27 Sep rule and the E-016 handwriting make the narrowing visible.
- The off-route dots stop after the first days. This is a *fact in the data*: all eight fall on 16–19 Sep.
- No decision date is invented. The only marked dates are 27 Sep (the documented recording change) and 16 Oct.

It removes T48–52, T54–55, T64 (much of T49 is kept as one clause of voice). Removes ~110 words. Risk: medium. "How I worked" must not imply the narrowing happened on 19 Sep (see §8, Q1). Effort: M; it exists as a draft.

**03-B · The notebook changes its ruling.** The diary drawn as ruled lines, one per day. Records before 27 Sep have entries without a "section" column; from 27 Sep a column appears, because the *form of the notebook* changed (T56). Off-route records are written in the margin. It shows the method change as a change in the recording form itself, which is more literal than 03-A and closer to the hand-drawn material. Removes about the same words. Risk: low, but it depends on what the original notebook actually looked like (Q3). It must not mimic the real page if the real page differs. Effort: M.

**03-C · Elevator as a two-line score (recommended for the elevator).** Two parallel staves of the same width, one per moment:
- PRE-001: *doing* ▬▬ *looks up* │ *stops* ‖
- E-006: *remembers* │ *rest* (𝄽-like held-back mark)

It replaces T69–71 and the sequences T79 and T84, about 45 words. The drawings and diary scans stay as the evidence. PRE-001 stays drawn *outside* the 30-day frame (the C for T77–78). Effort: S.

### 04 · Look Again

**04-A · Thirty days fold into one afternoon (recommended for the gate).** Pressing "Look again" collapses the 30-day strip into a single cell (16 Oct). This is a real temporal change, so P3 applies. Removes T94–95, T97–99 (about 65 words). T96 ("It couldn't tell me what I'd passed without seeing.") is kept as the one line of voice. Effort: S–M.

**04-B · The 70-cell ruler.** A ruler of 70 empty tick slots fills as each section is revealed. The 4 unplaced ticks fill dashed, and the 25 return ticks fill as a single block marked "one total". It replaces the nine "Revealed so far…" sentences. Risk: low. The ruler is labelled "cameras I found", not "cameras". Effort: S.

**04-C · Tram diagram without the intro.** The SVG already says "counted by stretch", "one total", "Individual locations not recorded" and "one tick = one camera". T122–127 (≈71 words) say it again. Keep an 8-word scope line ("Counted from inside tram 4/6, both directions."). Effort: S.

**04-D · The way back as an absent line.** Draw the return as *only* the tram stretch, with 25 ticks bracketed. The rest of the return is drawn as nothing: no dashes, no zero, labelled once with "not recorded". This is the strongest P2 example on the site. It keeps the return-line sentence as the screen-reader text. Effort: S.

### 05 · The difference

**05-A · Two frames, two units (recommended).**
- Frame 1: 13 rings, grouped as the 3-into-1 convergence glyph (from 02-C) + 10 loose rings, labelled "13 moments".
- Frame 2: 70 ticks in rows of 10, labelled "70 cameras I found".

There is no shared baseline and no proportional areas, and T157 stays verbatim underneath. It removes T132–135, T138–139 (shortened), T144–151 and T155–156. Removes ~150 words. Risk: the lowest of the options here, because it keeps the units visibly different. Effort: S–M.

**05-B · Annotated overlay.** On the existing overlay, two light brackets mark "the diary gathers here" (ends) and "found most here" (middle). T152–153 become two 4-word annotations on the figure. It is an interpretive framing, so **the author decides**. Effort: S.

**05-C · No comparison at all (control option).** Keep the two numbers apart on separate screens, with no shared visual, so the reader carries the difference. This is included as the most conservative choice under P6. Effort: S.

### 06 · Ending

**06-A · Rewind.** "Take the same route again" resets the route to an empty first frame, with the walker at home, so the reader starts the first pass again. No text is removed; the ending prose is the author's. Effort: S.

---

## 5. Cross-cutting proposals

1. **One persistent key** (a sticky strip at the bottom on desktop, a collapsible pill on phone) with six glyphs: ring, filled ring, grey dashed ring, tick, dashed tick, box, plus the two absence marks (open band and absent line). It is defined once and re-highlighted when a glyph first appears in a chapter.
2. **Remove the hidden duplicate** T23–24.
3. **One sentence per caveat on the whole page**, in the place where misreading is most likely:
   - C1 at the first dot (02);
   - C2 at the first empty section (02);
   - C3 at the strip (02);
   - C4 at the first schematic (02);
   - C5 at 05 (T143, T157).
4. **Affordances instead of instructions**: hover and focus rings, a first-visit pulse, a visible cursor change. Keyboard focus order is unchanged.
5. **Reduced motion**: every animated concept has a final static state, which is also what screen readers and printouts get.

---

## 6. Removal ledger (recommended combination)

| Section | Concepts | Sentences removed or folded | Words before | Words after (est.) |
|---|---|---|---|---|
| 01 | 01-A | T9–11, T14–15, T17 | 176 | ~95 |
| 02 | 02-A + 02-B + 02-C | T20–24, T26–28, T33–34, T36–38, T42–43, T45 shortened | 278 | ~95 |
| 03 | 03-A + 03-C | T48–55, T64, T69–71, T77–78 shortened, T79, T84, T86 | 434 | ~230 (diary excerpts retained) |
| 04 | 04-A + 04-B + 04-C + 04-D | T94–95, T97–99, T106, T112–114, T116–118, T122–128 | 388 | ~200 (E-016 scan caption retained) |
| 05 | 05-A | T132–135, T138–139 shortened, T144–151, T155–156 | 280 | ~115 |
| 06 | – | – | 58 | 58 |
| **Total** | | | **1,614** | **~790 (−51%)** |

Panel text: about 95 repeated words per full scroll are removed (five C2 lines, four C3 lines, nine tallies, three "nothing new" lines).

---

## 7. What the review environment will show

*Now built: see `review/index.html`, and the note at the end of this file. The plan as first written:*

- `review/index.html`: one page per section. On the left, the **current section** rendered from the real `index.html`, `app.js` and `data.js` (not a screenshot). On the right, each alternative, built as working code.
- A width toggle: **desktop 1440 / phone 390**, rendered at true size in an iframe, not scaled.
- In the current section, the sentences each alternative removes are shown with a strike-through overlay, with T-numbers and before/after word counts.
- Everything stays on the development branch, with no private material and no photographs that are not already on the site.

---

## 8. Flags and open questions (unchanged until the original records are checked)

- **F1 / Q1, the narrowing.** All 8 off-route records fall on 16–19 Sep. Did off-route logging stop by decision, or did no off-route moment happen after that? 03-A shows the distribution only and must not label 19 Sep as a decision.
- **F2, the 70 cameras as "distinct".** The author states all 70 are distinct, including across the tram directions. The source CSV qualifications and data plates 02–03 still say overlap is "unresolved" or "may include overlap". T142 and T157 depend on this. **Not resolved here; the original documentation takes precedence.**
- **Q3, journey details before 27 Sep.** Kept open. 03-B depends on it.
- **Commute direction (out/home)** for E-006, E-012, E-014, E-016 and E-020 is not in the CSV; its source is unverified.
- **Interpretive text (T152–153).** Whether to annotate it on the figure is the author's call.
- **Credit** for the Punkt essay and Ingrid's project: wording to be decided by the author.

---

## 9. Errata and notes added with the review environment

- **Erratum, concept 02-A.** The first-pass date strip on the current site already darkens the days of the section being walked. Concept 02-A (“light the section’s days”) therefore partly exists already. The review environment treats it that way: opportunity 2 (“Place is not time”) compares the existing strip with two different alternatives (a time trace and one route per day), and does not present the highlight as new.
- **The comparison is broader than section 4.** At the author’s request, the review environment does not limit itself to the recommended concepts. It covers 11 opportunities with 2–3 distinct alternatives each (26 in total), always beside the current version. Their rationale and sources are in `review/RESEARCH.md`, generated from `review/catalog.js`.
- **One change from the concepts above.** In opportunity 8, alternative C (“Absences drawn”) no longer removes T112–114. The caveat “no exact camera positions” stays, because the drawing alone could not carry it honestly.
- **Phone limitation.** In opportunity 10, alternative C (“Annotated overlay”), the left-hand brackets (“the diary gathers here”) are drawn only at desktop width. At phone width, the left margin holds the section names.
- **Display sizes.** Desktop is rendered at 1440 × 900 and phone at 390 × 844, inside the real page. The desktop frame is scaled to fit the window unless “Actual size” is chosen. The phone frame is always shown at actual size.


---

## 10. Updates after the creative-direction review (17 Dec 2026)

Section 8 is left as written. These updates are recorded in `review/CLARIFICATIONS.md`, which keeps the original documentation's wording beside each clarification:

- **F1 / Q1.** The narrowing was a conscious methodological decision (C4). Its date is still unresolved. 19 Sep remains only the date of the last record away from the route.
- **F2.** The author states that all 70 audit cameras were distinct and previously unnoticed, including across the two tram directions (C1). This is a dated clarification. The audit spreadsheet's "unresolved overlap" wording is kept as the historical record, and the documentation will be reconciled separately.
- **G-006 ≠ E-015 and G-013 ≠ E-012** (C2, C3).
- **Q3** and the commute-direction source stay open (C5).
- The integrated review version is documented in `review/INTEGRATED.md`. Its word counts replace the estimate in section 6 (~51–52% fewer words). That estimate was never a target.
