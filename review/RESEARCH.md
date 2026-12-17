# Research dossier · design alternatives

Companion to `review/index.html` (the comparison page) and `review/AUDIT.md` (the sentence-level text audit).
Generated from `review/catalog.js`, which is the single source for the comparison page. Edit the catalog, not this file.

**Status.** Proposals for discussion on the development branch. Nothing here is integrated into the live site.

**Authorship.** The project, its research question, data, diary, drawings and handwriting are Liza Panna Sas’s.
The alternatives below are design proposals drafted with Claude Code as technical and research assistance, for her review; creative direction and every final decision remain hers.

**How to read a reference.** Each work is listed with: *the work* (what it is, from its documentation), *how it works* (its communication mechanism),
*principle* (what is carried over), and *not taken* (what is deliberately not borrowed, so that no style is imitated). Links go to museum records, archives, publishers or the makers’ own documentation.

## Contents

1. [The two methods](#o1) · 01 · Opening · A Two strips / B The route assembles itself / C Glyph key only
2. [Place is not time](#o2) · 02 · First pass · A Time trace / B One route per day
3. [One key instead of repeated caveats](#o3) · 02 · First pass · A Open bands and one key / B Typed rests
4. [One camera, three records](#o4) · 02 · First pass · A Convergence / B Same place, three returns
5. [The diary and its narrowing](#o5) · 03 · The diary · A Four arrangements / B The ledger / C Thirty days, replayed
6. [Same elevator, two moments](#o6) · 03 · The diary · A Two lines, one rest / B The empty frame
7. [The gate](#o7) · 04 · Look Again · A Thirty days fold into one afternoon / B Her question is the hinge / C Heading, one line, button
8. [Revealing the audit, and its absences](#o8) · 04 · Look Again · A A ruler of found cameras / B Section ledger / C Absences drawn
9. [The tram, both directions](#o9) · 04 · Look Again · A The diagram speaks / B One track, two passes
10. [13 and 70](#o10) · 05 · The difference · A Two frames, two units / B Blink, don’t overlay / C Annotated overlay
11. [The ending](#o11) · 06 · Ending · A The empty route / B The frame she cannot see
12. [Round 2 · Targeted research for the integrated version](#round2): verified through search indexes only

## <a id="o1"></a>01 · Opening · The two methods

The two key paragraphs explain how the diary and the afternoon were recorded. Can the two keys show this instead?

### A · Two strips

Under "30 days", a strip of 30 day cells. The 21 records arrive on their days: rings on the route line, grey dashed rings beside it. Under "1 afternoon", a single cell that fills with 70 ticks in tens.

- **Why it fits:** The dates, "whenever", "wherever" and "not every day" are all visible in the strip: blank days stay blank and away records sit off the line. The tick is named by its method ("found by looking"), so "not a census" is part of the unit.
- **Movement:** The rings appear day by day (≈2 s) the first time the keys come into view. Static under reduced motion.
- **Risk:** Low. Only dates and counts already in the data. The 70 ticks carry no positions here.
- **Replaces:** T9, T10, T11, T14, T15, T17
- **Keeps:** T16 stays as the one line of voice ("I wanted to see what would come into view…").
- **Works:** [Kulturgeschichte 1880–1983](#ref-darboven), [Isotype (International System of Typographic Picture Education)](#ref-neurath), [NYC Surveillance Camera Project / "Who’s Watching?"](#ref-nyclu)
- **Papers:** [Tversky, Morrison & Bétrancourt 2002, Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)

### B · The route assembles itself

The opening route drawing becomes a short sequence. A date counter runs from 16 Sep to 15 Oct, and each record lands on its section (or in an "away" field). The counter then jumps to 16 Oct, ticks appear below the line section by section, and the 25 from the tram back arrive as one bracketed block.

- **Why it fits:** The reader watches the two methods happen on the same line, one slowly over 30 days and one in a single pass, before reading anything. The motion matches the subject: time really passes.
- **Movement:** ≈9 s in total, once on entering the view, with a Replay control. Under reduced motion the final state is shown.
- **Risk:** Medium. A single sweep could suggest every tick has a position. Mitigated by drawing the 4 unplaced ticks dashed and the 25 as one block, exactly as in chapter 04.
- **Replaces:** T9, T10, T11, T14, T15, T17
- **Keeps:** T16 stays.
- **Works:** [Following Piece](#ref-acconci), [I WENT](#ref-kawara)
- **Papers:** [Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf); [Tversky, Morrison & Bétrancourt 2002, Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)

### C · Glyph key only

Each paragraph is reduced to the mark it introduces: a ring with "a moment I noticed or remembered a camera" and the dates, a tick with "a camera I found by looking" and the date. Nothing moves.

- **Why it fits:** The most restrained option. The rest of the site then reads these two marks without further explanation.
- **Movement:** None.
- **Risk:** Low. "Wherever" and "not every day" are no longer stated here; chapter 03 shows them.
- **Replaces:** T9–T11, T14–T17
- **Keeps:** Nothing else changes.
- **Works:** [Dear Data](#ref-deardata), [Treatise](#ref-cardew)

## <a id="o2"></a>02 · First pass · Place is not time

The walk orders the records by place, but they come from different days. This is said four times (T22, T28 and T33–34 on every step). Note: the date strip already lights the section’s days; the sentences repeat what the strip shows.

### A · Time trace

Under the date strip, a small grid: nine rows (the sections, home at the top) by 30 days. Each on-route record is a ring at its section and day. As the walker moves, one line connects the rings in walking order, and it jumps back and forth across the days.

- **Why it fits:** The line goes forward in place while it zigzags in time. "Moving along the route is not moving through time" becomes a shape.
- **Movement:** The trace grows with the walker (scroll-driven, like the existing journey). It is static and complete under reduced motion.
- **Risk:** Low. It uses only section and date, and connects rings in route order, which is an order, not a trip.
- **Replaces:** T22, T28, T33, T34
- **Keeps:** The strip and its lit days stay as they are.
- **Works:** [Writing Without Words (sentence drawings)](#ref-posavec), [I WENT](#ref-kawara)
- **Papers:** [Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)

### B · One route per day

Above the walk, a row of twelve identical miniature routes, one for each diary day with an on-route record, each showing only that day’s rings. Selecting one opens that day’s records.

- **Why it fits:** Repetition of the same frame does the work: each miniature is "a day", so the main map below reads as all days folded onto one route.
- **Movement:** None. Hovering or focusing a miniature lights the same records on the main map.
- **Risk:** Low. Days without an on-route record are not drawn, and the row is labelled as "days with a record on the route".
- **Replaces:** T22, T28, T33, T34
- **Keeps:** The date strip stays.
- **Works:** [I WENT](#ref-kawara), [Kulturgeschichte 1880–1983](#ref-darboven)

## <a id="o3"></a>02 · First pass · One key instead of repeated caveats

"One record is not one camera" and "no record is not no camera" are explained in the lede, the key, a hidden duplicate, the figure note and on every empty section. Can the marks carry them?

### A · Open bands and one key

Sections with no record get a dashed outline band on the map, an empty container. The key defines three marks once: the ring (a moment, not a camera), the dashed band (nothing recorded, not nothing there) and the schematic line (order, not distance).

- **Why it fits:** The caveat sits on the mark, where misreading would happen, and the panel only needs to say "No record."
- **Movement:** None.
- **Risk:** Low. The key carries the same three caveats, in fewer words.
- **Replaces:** T21, T23–24, T26–27, T35–38, ×5 panel
- **Keeps:** The label "ONE DOT = ONE CAMERA RECORD" stays.
- **Works:** [Dear Data](#ref-deardata), [The Library of Missing Datasets](#ref-onuoha), [How Not to Be Seen: A Fucking Didactic Educational .MOV File](#ref-steyerl)
- **Papers:** [Hullman & Diakopoulos 2011, Visualization Rhetoric](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf)

### B · Typed rests

Where nothing was recorded, a short typed dash sits on the line at the height of the rings, as a rest. The key reads "— nothing recorded here".

- **Why it fits:** Typographic rather than spatial: the absence is a written mark in the row of records, measured like the rings.
- **Movement:** None.
- **Risk:** Low. A dash may be read as "zero"; the key says "nothing recorded".
- **Replaces:** T21, T23–24, T26–27, T35–38, ×5 panel
- **Keeps:** Same as A.
- **Works:** [4′33″ (In Proportional Notation)](#ref-cage), [Treatise](#ref-cardew)

## <a id="o4"></a>02 · First pass · One camera, three records

The three cards already tell the story. Can the relation "three moments → one camera" be drawn, so the lede and most of the footnote can go?

### A · Convergence

A 30-day axis with the five near-home rings on their dates. Three leaders run from the 16, 20 and 30 Sep rings to a single tick (one camera). The 7 and 10 Oct rings stay unjoined, labelled "not linked in my notes".

- **Why it fits:** It uses the site’s own grammar (ring = moment, tick = camera) to show many-to-one, and shows the two unlinked records as visibly unlinked.
- **Movement:** The three leaders draw in once, in date order.
- **Risk:** Low. It reproduces the author’s own linking and nothing more.
- **Replaces:** T42–43, T45
- **Keeps:** The cards and "Paraphrased from my diary." stay.
- **Works:** [Isotype (International System of Typographic Picture Education)](#ref-neurath), [Synchronisation (methodology)](#ref-fa)
- **Papers:** [Bostock, Object Constancy](https://bost.ocks.org/mike/constancy)

### B · Same place, three returns

The three cards are restacked as three identical strips of the near-home stretch, the ring always at the same spot. Only the date and the diary note change from row to row.

- **Why it fits:** Holding the frame constant makes "the same camera" self-evident. Change appears only in what she noticed.
- **Movement:** None.
- **Risk:** Low. The ring’s position within the stretch is schematic and identical by design, which is stated in the key line.
- **Replaces:** T42–43
- **Keeps:** The footnote stays.
- **Works:** [Rephotographic Survey Project](#ref-klett), [Duration Piece #11, Bradford, Massachusetts](#ref-huebler)

## <a id="o5"></a>03 · The diary · The diary and its narrowing

The lede explains that the study started citywide and narrowed to the route; the calendar caption explains blank days. The data itself shows both: all 8 away records fall on 16–19 Sep. No decision date may be invented.

### A · Four arrangements

The 21 rings move between four arrangements: by day; by day in two lanes (away / on my route); the same with the 27 Sep method change and the E-016 handwriting in place; and onto the route.

- **Why it fits:** Object constancy: the same 21 marks are re-sorted, so the reader sees the away lane stop filling after 19 Sep, without being told.
- **Movement:** A staged transition between arrangements (about 0.7 s), plus "Replay the 30 days". Instant under reduced motion.
- **Risk:** Medium. The arrangement must not read 19 Sep as a decision. It says only "last record away from my route" (a fact).
- **Replaces:** T48, T50, T51, T52, T53, calendar, T64
- **Keeps:** T49 (why the route was chosen) stays: it is reasoning, not data. The 27 Sep note moves into the graphic unchanged.
- **Works:** [Synchronisation (methodology)](#ref-fa)
- **Papers:** [Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf); [Bostock, Object Constancy](https://bost.ocks.org/mike/constancy)

### B · The ledger

The diary as a typed log: 30 rows, one per day, so blank days keep their place. Two columns, "away" and "on my route", hold the rings, followed by section, how noticed and reaction. A rule marks 27 Sep.

- **Why it fits:** The away column visibly empties after 19 Sep, and blank rows are blank days. The log form shows the method change as a change in the log.
- **Movement:** None. Rows are buttons that open the record.
- **Risk:** Low. Uses only public fields. It does not show what was or wasn’t written before 27 Sep (open question Q3); the rule repeats the existing note.
- **Replaces:** T48, T50, T51, T52, T53, calendar, T64
- **Keeps:** T49 stays.
- **Works:** [An Attempt at Exhausting a Place in Paris](#ref-perec), [Kulturgeschichte 1880–1983](#ref-darboven)

### C · Thirty days, replayed

The existing calendar stays and gains "Play the 30 days". Days fill one by one, and two typed tallies grow underneath: "on my route" and "away". The away tally stops growing on 19 Sep while the days keep coming.

- **Why it fits:** The fixed frame and the stated pace make the change in recording practice something the reader sees happen.
- **Movement:** 30 days in about 6 s, on request only. Static complete calendar otherwise.
- **Risk:** Low. The tallies are counts of records, labelled as such.
- **Replaces:** T48, T50, T51, T52, T54–55
- **Keeps:** T49 and the calendar stay.
- **Works:** [Duration Piece #11, Bradford, Massachusetts](#ref-huebler), [Kulturgeschichte 1880–1983](#ref-darboven)
- **Papers:** [Tversky, Morrison & Bétrancourt 2002, Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)

## <a id="o6"></a>03 · The diary · Same elevator, two moments

The lede and the two arrow sequences say the same thing twice. The moments are about an action stopped and an action withheld, which is hard to draw and easy to over-explain.

### A · Two lines, one rest

Two parallel typed lines of the same length. 1 May: a solid stretch ("doing something"), a mark ("looked up"), a double bar ("stopped"). 18 Sep: a mark ("remembered"), then the line is not drawn, only a bracket ("held back before starting"). Labelled "order, not duration".

- **Why it fits:** The withheld action becomes a measured gap in a line, notated as precisely as the action in the first line.
- **Movement:** None.
- **Risk:** Low, but the gap must not be read as a duration; the label says so.
- **Replaces:** T69–71, T79, T84
- **Keeps:** The recollection, the diary scan, the PRE-001 caveat and the foot stay.
- **Works:** [4′33″ (In Proportional Notation)](#ref-cage), [Future Base and related drawings](#ref-sunkim)

### B · The empty frame

Two rows of hairline frames. 1 May: [doing something] [looked up] [stopped]. 18 Sep: [remembered the camera] and an empty dashed frame, labelled "not done".

- **Why it fits:** Closure: the reader fills the frame that never happened, which is exactly the content of E-006.
- **Movement:** None.
- **Risk:** Low. The empty frame is labelled, so nothing is invented.
- **Replaces:** T69–71, T79, T84
- **Keeps:** Same as A.
- **Works:** [Understanding Comics, ch. 3 "Blood in the Gutter"](#ref-mccloud)

## <a id="o7"></a>04 · Look Again · The gate

Four sentences retell the diary and the instruction explains the button. The E-016 handwriting just above already asks the turning question.

### A · Thirty days fold into one afternoon

Above the button, the diary’s 30-day strip with its rings. Pressing Look Again folds the strip into one cell, "16 Oct", before the audit opens.

- **Why it fits:** The change of method (time-spread noticing → one deliberate pass) is a real change in time, so the motion is congruent with it.
- **Movement:** ≈0.8 s fold on press. Instant under reduced motion.
- **Risk:** Low.
- **Replaces:** T94, T95, T97, T98–99
- **Keeps:** T96 stays: "It couldn’t tell me what I’d passed without seeing." The instruction stays available to screen readers.
- **Works:** [Duration Piece #11, Bradford, Massachusetts](#ref-huebler)
- **Papers:** [Tversky, Morrison & Bétrancourt 2002, Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf); [Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)

### B · Her question is the hinge

The gate text is removed. The E-016 diary scan moves directly above the button, so the last handwritten line, "Is that still noticing by chance?", leads straight into "Look Again →".

- **Why it fits:** The author’s own question does the work of four explanatory sentences.
- **Movement:** None.
- **Risk:** Low. It reorders existing material only.
- **Replaces:** T94–T97, T98–99
- **Keeps:** The heading and the scan with its transcription stay.
- **Works:** [An Attempt at Exhausting a Place in Paris](#ref-perec)
- **Papers:** [Segel & Heer 2010, Narrative Visualization](https://homes.cs.washington.edu/~jheer/files/narrative.pdf)

### C · Heading, one line, button

Only the heading, T96 and the button remain.

- **Why it fits:** Control option: how little is needed.
- **Movement:** None.
- **Risk:** Low.
- **Replaces:** T94, T95, T97, T98–99
- **Keeps:** T96.

## <a id="o8"></a>04 · Look Again · Revealing the audit, and its absences

A sentence-long tally changes at each step, and "That doesn’t mean there was no camera." recurs three times. The way back is described in a sentence that is the section’s most important caveat.

### A · A ruler of found cameras

The tally becomes a ruler: 70 faint slots in tens, which fill with ink as each section is revealed. The unplaced four fill dashed, and the 25 from the tram back fill as one bracketed block. It is labelled "cameras found that afternoon".

- **Why it fits:** The count is shown as a container being filled by the walk, with the scope in its label, not as a share of all cameras.
- **Movement:** Slots fill with the walker.
- **Risk:** Low. The container is "found that afternoon" and is explicitly not all cameras.
- **Replaces:** tally ×9, T106, ×3 panel
- **Keeps:** The panel’s group lines and the return sentence stay.
- **Works:** [Decode Surveillance NYC](#ref-amnesty), [Isotype (International System of Typographic Picture Education)](#ref-neurath), [NYC Surveillance Camera Project / "Who’s Watching?"](#ref-nyclu)

### B · Section ledger

Beside the route, a small typed ledger of the sections in walking order. Each row fills with that section’s ticks, or a box (looked, nothing new), as the walker reaches it, with the "not placed" row and the "tram back" row at the end.

- **Why it fits:** Walking order made into a list: the reader sees the audit accumulate as a survey in the order it was made.
- **Movement:** Rows fill with the walker.
- **Risk:** Low.
- **Replaces:** tally ×9, T106, ×3 panel
- **Keeps:** The return sentence stays.
- **Works:** [Surveillance Camera Players walking tours](#ref-sccp), [An Attempt at Exhausting a Place in Paris](#ref-perec)

### C · Absences drawn

At the last step the way back is drawn: a second, thin line under the route only along the tram stretch, with the 25 as one block. Everywhere else the return line is simply not drawn, labelled once "rest of the way back: not recorded". The "nothing new" boxes keep only their glyph.

- **Why it fits:** Three different absences, three different marks: the empty band, the box and the missing line. The return caveat becomes visible.
- **Movement:** The return line draws in at the last step.
- **Risk:** Medium. Must not suggest the return was the same route; only the tram stretch is drawn.
- **Replaces:** return, ×3 panel
- **Keeps:** The tally and the figure note stay. The return sentence remains as the screen-reader label of the drawn line.
- **Works:** [The Library of Missing Datasets](#ref-onuoha), [How Not to Be Seen: A Fucking Didactic Educational .MOV File](#ref-steyerl), [4′33″ (In Proportional Notation)](#ref-cage)
- **Papers:** [Hullman & Diakopoulos 2011, Visualization Rhetoric](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf)

## <a id="o9"></a>04 · Look Again · The tram, both directions

The diagram already states "counted by stretch", "one total", "one tick = one camera" and "Individual locations not recorded". The intro and foot say it again.

### A · The diagram speaks

The diagram is unchanged. The intro is reduced to one scope line, and the foot is removed.

- **Why it fits:** Every removed sentence is already a label inside the diagram.
- **Movement:** None.
- **Risk:** Low.
- **Replaces:** T122–125, T126–128
- **Keeps:** All diagram labels.
- **Works:** [NYC Surveillance Camera Project / "Who’s Watching?"](#ref-nyclu)
- **Papers:** [Hullman & Diakopoulos 2011, Visualization Rhetoric](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf)

### B · One track, two passes

The two rides are redrawn around one shared track. The outward fields (7 · 1 · 13) sit above it, and the return field (25, one undivided block) below it, its arrow pointing back. The bridge crosses both.

- **Why it fits:** It is the same stretch recorded twice, in two ways. The shared spine makes "same place, different method" immediate.
- **Movement:** None.
- **Risk:** Low. The return field spans the whole stretch with no subdivision.
- **Replaces:** T122–125, T126–128
- **Keeps:** The data and labels, re-laid out.
- **Works:** [Every Building on the Sunset Strip](#ref-ruscha), [Synchronisation (methodology)](#ref-fa)

## <a id="o10"></a>05 · The difference · 13 and 70

The chapter restates the units in the lede, both methods, the split, a sentence under the split, and the caption. 13 and 70 must never look like parts of one quantity.

### A · Two frames, two units

Under each number, its own frame of marks. 13: three rings joined by a bracket to one tick ("one camera"), then 10 loose rings. 70: ticks in rows of ten, with the 4 unplaced dashed. The frames have different shapes and no shared baseline.

- **Why it fits:** Units are shown, not explained. Different symbols in separate frames cannot be read as a fraction.
- **Movement:** None.
- **Risk:** Lowest of the three. T143 and T157 stay as text.
- **Replaces:** T134, T135, T139, split, T150–151
- **Keeps:** T138, T142, T143 (not every camera), T157 (13 is not a share of 70).
- **Works:** [Isotype (International System of Typographic Picture Education)](#ref-neurath), [The Shadow (La Filature)](#ref-calle)
- **Papers:** [Hullman & Diakopoulos 2011, Visualization Rhetoric](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf)

### B · Blink, don’t overlay

The route comparison shows one record at a time: "the diary" or "the afternoon", in the same frame. A Blink control alternates them; where they differ, the marks jump.

- **Why it fits:** The two records are never superimposed, so they cannot be summed or compared as parts. The shared frame makes the spatial difference (ends vs middle) pop.
- **Movement:** Alternation every 1.4 s on request; manual toggle otherwise. Reduced motion: manual only.
- **Risk:** Low. Loses at-a-glance co-presence; the table remains for side-by-side reading.
- **Replaces:** T154, T155, T156, T152–153
- **Keeps:** T157.
- **Works:** [Blink comparator (discovery of Pluto)](#ref-blink), [The Shadow (La Filature)](#ref-calle)
- **Papers:** [Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)

### C · Annotated overlay

The existing overlay stays, with two light brackets: over the ends, "the diary gathers here"; over tram, station and walk, "found most here".

- **Why it fits:** The two-sentence reading becomes two short labels on the figure. This is an interpretive frame, so it is the author’s call.
- **Movement:** None.
- **Risk:** Medium. Annotation is rhetoric (Hullman & Diakopoulos). It states the author’s reading, not a statistic.
- **Replaces:** T152–153, T155, T156
- **Keeps:** T154, T157.
- **Works:** [Synchronisation (methodology)](#ref-fa)
- **Papers:** [Hullman & Diakopoulos 2011, Visualization Rhetoric](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf); [Segel & Heer 2010, Narrative Visualization](https://homes.cs.washington.edu/~jheer/files/narrative.pdf)

## <a id="o11"></a>06 · Ending · The ending

The ending is the author’s voice and no sentence is proposed for removal. The question is whether anything visual belongs here at all.

### A · The empty route

Above "Take the same route again", the bare route: line, stops, home and office, no marks, the walker at home.

- **Why it fits:** It closes the martini glass: the reader is handed the unmarked route for their own first pass.
- **Movement:** None.
- **Risk:** Low.
- **Replaces:** no text (adds a graphic only)
- **Keeps:** All ending text.
- **Works:** [Following Piece](#ref-acconci)
- **Papers:** [Segel & Heer 2010, Narrative Visualization](https://homes.cs.washington.edu/~jheer/files/narrative.pdf)

### B · The frame she cannot see

Under "I cannot see the images it may have made of me.", one empty hairline frame in a camera’s proportion, with corner marks and no content.

- **Why it fits:** It gives the unseen image a place without depicting or implying any footage.
- **Movement:** None.
- **Risk:** Medium. It must not suggest that footage exists. It sits directly under "may have made" and has no label.
- **Replaces:** no text (adds a graphic only)
- **Keeps:** All ending text.
- **Works:** [Evidence Locker](#ref-magid), [Invisible Images (Your Pictures Are Looking at You)](#ref-paglen), [Eye/Machine I–III](#ref-farocki)

## Works

### <a id="ref-kawara"></a>I WENT

On Kawara · 1968–79 · Conceptual art · daily maps

- **The work:** Every day from June 1968 to September 1979, Kawara traced where he went in red ballpoint on a photocopied map, marking his starting point with a dot. The maps were cropped to one size and kept in binders. The 2007 edition stamps the date at the bottom of each map.
- **How it works:** One map per day, always at the same size. Because the frame repeats, the day becomes the unit and the path becomes what changes. Time is the order of the pages, and place is what is drawn on each page.
- **Principle:** Give each day its own small, identical route, so that "different days" is shown by repetition and needs no sentence.
- **Not taken:** No red line, no traced path, no map imagery. Only the site’s own schematic route, at small size, with its own rings.
- **Sources:** [Art Basel catalogue entry (2007 edition)](https://www.artbasel.com/catalog/artwork/67611/On-Kawara-I-WENT) · [Kraków Witkin Gallery](https://www.krakowwitkingallery.com/artwork/i-went/) · [On Kawara, Wikipedia](https://en.wikipedia.org/wiki/On_Kawara)
- **Used in:** The two methods B; Place is not time A; Place is not time B

### <a id="ref-posavec"></a>Writing Without Words (sentence drawings)

Stefanie Posavec · MA project 2006; published c. 2008 · Information design

- **The work:** Posavec hand-counted Kerouac’s On the Road. In the sentence drawings, a line turns right after each sentence and its length is scaled by the number of words.
- **How it works:** One continuous line whose turns are produced by the data. Structure you could not see in the text (here, rhythm) becomes the shape of a path.
- **Principle:** Let one line whose turns are produced by the records show that the route’s order and the diary’s order are different.
- **Not taken:** No organic branching, no colour coding. A straight-segment trace in ink, on the site’s grid.
- **Sources:** [Artist’s project page](https://www.stefanieposavec.com/writing-without-words) · [MAS Context, issue 15](https://www.mascontext.com/issues/15-visibility-fall-12/writing-without-words/)
- **Used in:** Place is not time A

### <a id="ref-cage"></a>4′33″ (In Proportional Notation)

John Cage · 1952/1953 · Graphic score · MoMA collection

- **The work:** The earliest surviving score of Cage’s "silent piece", ink on paper. MoMA notes that the lost original used conventional notation for three periods of silence, while this version is a series of vertical lines in proportional space.
- **How it works:** Silence is notated as precisely as sound. The duration of "nothing" is drawn and measured, so absence becomes a positive, readable mark.
- **Principle:** Give "nothing recorded" and "held back" their own drawn marks, with the same care as the marks for what happened.
- **Not taken:** No musical staves or clefs as decoration, and no imitation of the score’s page. Only the principle that an absence is notated.
- **Sources:** [MoMA collection record](https://www.moma.org/collection/works/163616) · [MoMA exhibition: There Will Never Be Silence](https://www.moma.org/calendar/exhibitions/1386)
- **Used in:** One key instead of repeated caveats B; Same elevator, two moments A; Revealing the audit, and its absences C

### <a id="ref-cardew"></a>Treatise

Cornelius Cardew · 1963–67 · Graphic score

- **The work:** 193 pages of lines, symbols and geometric shapes, published with no explicit instructions to performers.
- **How it works:** Readers learn the notation from the marks themselves. Meaning comes from consistent use, not from explanation.
- **Principle:** Use each glyph consistently enough that it can be learned once from the key and then read everywhere without repeating the caveat.
- **Not taken:** Nothing visual is taken. Only the idea of a notation that is learned from its marks.
- **Sources:** [Treatise (music), Wikipedia](https://en.wikipedia.org/wiki/Treatise_(music)) · [Tempo: "Cardew’s Treatise: mainly the visual aspects"](https://cambridge.org/core/journals/tempo/article/cardews-treatise-mainly-the-visual-aspects/0F50D840074D13B082186D8EBC588845)
- **Used in:** The two methods C; One key instead of repeated caveats B

### <a id="ref-sunkim"></a>Future Base and related drawings

Christine Sun Kim · 2016 · Drawing · notation

- **The work:** Drawings that bring together elements of musical notation, graphic notation, ASL and ASL glossing. Future Base traces the path a hand makes to sign "future". In Ghost(ed) Notes (2024) the staffs have four lines instead of five, following how ASL is signed.
- **How it works:** One notation system is borrowed and changed so that it can record an experience it was never designed for.
- **Principle:** A notation can be bent to record behaviour (looking up, stopping, holding back) rather than sound.
- **Not taken:** No charcoal, no handwriting imitation, no staff lines as ornament. The only handwriting on the site stays the author’s own diary.
- **Sources:** [Whitney Museum verbal description: Future Base, 2016](https://whitney.org/media/61490) · [Poets & Writers: Ghost(ed) Notes](https://www.pw.org/content/the_written_image_ghosted_notes_0)
- **Used in:** Same elevator, two moments A

### <a id="ref-mccloud"></a>Understanding Comics, ch. 3 "Blood in the Gutter"

Scott McCloud · 1993 · Theory of sequential art

- **The work:** McCloud names the space between panels the gutter, and the reader’s act of joining separate panels into one event "closure".
- **How it works:** The reader supplies what happens between frames. An empty frame is read as an event that did not happen.
- **Principle:** Show the action that did not happen as an empty frame in a sequence, so the reader does the closing.
- **Not taken:** No comic drawing style, speech bubbles or panel decoration. Hairline frames and typed labels only.
- **Sources:** [EBSCO Research Starter](https://www.ebsco.com/research-starters/literature-and-writing/understanding-comics-invisible-art-scott-mccloud) · [Columbia Libraries, Comics in the Curriculum](https://exhibitions.library.columbia.edu/exhibits/show/comics/item/4153)
- **Used in:** Same elevator, two moments B

### <a id="ref-perec"></a>An Attempt at Exhausting a Place in Paris

Georges Perec · written October 1974; Cause Commune 1975 · Literature · observation

- **The work:** Over three days at Place Saint-Sulpice, Perec listed what usually goes unnoticed (the "infra-ordinary"). The text is divided into dated and timed sessions, each at a fixed observation point.
- **How it works:** Deliberate, exhaustive noticing, set down as a dated log. The form of the log (date, time, place, list) carries the method.
- **Principle:** Present the diary as a dated log whose columns are the method, so the change in what was logged can be seen.
- **Not taken:** No literary listing, and no new text written in the author’s voice. The ledger uses the dataset’s own fields only.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/An_Attempt_at_Exhausting_a_Place_in_Paris) · [Bloomberg CityLab](https://www.bloomberg.com/news/articles/2019-12-20/when-writer-georges-perec-tried-to-exhaust-paris)
- **Used in:** The diary and its narrowing B; The gate B; Revealing the audit, and its absences B

### <a id="ref-darboven"></a>Kulturgeschichte 1880–1983

Hanne Darboven · 1980–83 · Installation · calendar writing

- **The work:** 1,590 works on paper and 19 objects. Throughout her practice Darboven built daily sequences from calendar dates, writing time out by hand.
- **How it works:** The calendar is the structure, not a label: each day holds a place whether or not anything happens in it.
- **Principle:** Every one of the 30 days keeps its row or cell, so an empty day is visibly empty rather than missing.
- **Not taken:** No numeral writing, no grids of handwriting. The site’s typed dates only.
- **Sources:** [Artforum: "Deep in numbers"](https://www.artforum.com/features/hanne-darboven-deep-in-numbers-214136/) · [Afterall One Work (MIT Press)](https://mitpressbookstore.mit.edu/book/9781846380501)
- **Used in:** The two methods A; Place is not time B; The diary and its narrowing B; The diary and its narrowing C

### <a id="ref-huebler"></a>Duration Piece #11, Bradford, Massachusetts

Douglas Huebler · 1969 · Conceptual art · photography

- **The work:** Twelve photographs of a snow-laden bush, taken from a fixed position at fifteen-minute intervals.
- **How it works:** Fix the frame and let time pass at a stated interval, so that change shows as accumulation.
- **Principle:** Replay the 30 days at a fixed pace in one fixed frame, so the change in where records were made shows as accumulation.
- **Not taken:** No photographs. The fixed frame is the site’s own calendar.
- **Sources:** [The Met collection record](https://www.metmuseum.org/art/collection/search/285230)
- **Used in:** One camera, three records B; The diary and its narrowing C; The gate A

### <a id="ref-klett"></a>Rephotographic Survey Project

Mark Klett, Ellen Manchester, JoAnn Verburg et al. · 1977–79 · Photography · repeat survey

- **The work:** The project relocated the exact vantage points of 19th-century survey photographs of the American West and photographed them again. It covered 122 sites, published as Second View (1984).
- **How it works:** When the frame is held constant, the reader trusts that "this is the same place", and every difference is read as a difference in time.
- **Principle:** Hold one camera’s place constant and repeat it three times, so the only things that vary are the date and what she noticed.
- **Not taken:** No photographs and no before/after imagery. The repeated frame is a short stretch of the schematic route.
- **Sources:** [Yale University Library](https://collections.library.yale.edu/catalog/2001466) · [National Gallery of Art](https://www.nga.gov/stories/articles/mark-kletts-rephotography-american-west)
- **Used in:** One camera, three records B

### <a id="ref-ruscha"></a>Every Building on the Sunset Strip

Ed Ruscha · 1966 · Artist’s book

- **The work:** An accordion-fold book, nearly 25 feet long when open, made from photographs taken with an automated camera in the back of a pickup truck. It shows both sides of a stretch of Sunset Boulevard in one continuous strip.
- **How it works:** A route becomes one continuous object, and two recordings of it are held against one shared spine.
- **Principle:** Draw the tram stretch once, with the outward record on one side of the track and the return on the other. Two passes over the same stretch, one spine.
- **Not taken:** No photographic strip and no imitation of the book’s layout. The track line, fields and ticks already used on the site.
- **Sources:** [MoMA collection record](https://www.moma.org/collection/works/146931) · [Getty: Ruscha, "Almost Too Hot to Handle"](https://www.getty.edu/publications/ruscha/artist/7/) · [Art Institute of Chicago](https://www.artic.edu/artworks/238542/every-building-on-the-sunset-strip)
- **Used in:** The tram, both directions B

### <a id="ref-neurath"></a>Isotype (International System of Typographic Picture Education)

Otto Neurath, Marie Neurath and the Isotype Institute · 1920s–1970s · Information design

- **The work:** Quantities are shown by repeating one standard symbol, often chunked into groups of five or ten, never by enlarging the symbol.
- **How it works:** Repetition makes a count both countable and honest. Each mark means one fixed unit, and different units never share a symbol.
- **Principle:** A ring for a moment and a tick for a camera, each repeated and grouped in tens. The two are never scaled against each other.
- **Not taken:** No pictograms. Ring and tick are the only symbols.
- **Sources:** [University of Reading, Marie Neurath Collection](https://collections.reading.ac.uk/special-collections/collections/marie-neurath-collection/) · [Isotype (picture language), Wikipedia](https://en.wikipedia.org/wiki/Isotype_(picture_language))
- **Used in:** The two methods A; One camera, three records A; Revealing the audit, and its absences A; 13 and 70 A

### <a id="ref-deardata"></a>Dear Data

Giorgia Lupi and Stefanie Posavec · 2014–15; MoMA collection · Hand-drawn data postcards

- **The work:** Fifty-two weeks of postcards, each with a drawing of personal data on the front and a detailed key on the back.
- **How it works:** The drawing is not interrupted by explanation. The key sits apart, and the reader learns it once and turns back to the drawing.
- **Principle:** Move the caveats from the paragraphs into one key that stays with the drawing, and let the drawing carry them.
- **Not taken:** No hand-drawn style and no colour. The key is typed, like the rest of the site.
- **Sources:** [MoMA: Dear Data](https://www.moma.org/collection/works/215813) · [MoMA: Week 42, A Week of Laughter](https://www.moma.org/collection/works/216767)
- **Used in:** The two methods C; One key instead of repeated caveats A

### <a id="ref-nyclu"></a>NYC Surveillance Camera Project / "Who’s Watching?"

New York Civil Liberties Union · 1998; report 2006 · Advocacy research · walking survey

- **The work:** The 1998 survey counted 2,397 cameras visible from street level in Manhattan. The 2006 follow-up counted 4,176 below 14th Street, against 769 in 1998.
- **How it works:** The method is written into the unit: "visible from street level". The number is bounded by how it was found.
- **Principle:** Label the ticks by method ("found by looking"), so the "not a census" caveat lives in the unit itself.
- **Not taken:** No maps of camera locations. The project does not reconstruct positions.
- **Sources:** [NYCLU report (PDF)](https://assets.nyclu.org/publications/nyclu_pub_whos_watching.pdf) · [ACLU press release](https://www.aclu.org/press-releases/nyclu-report-documents-rapid-proliferation-video-surveillance-cameras)
- **Used in:** The two methods A; Revealing the audit, and its absences A; The tram, both directions A

### <a id="ref-amnesty"></a>Decode Surveillance NYC

Amnesty International (Crisis Evidence Lab and volunteers) · 2021 · Open-source investigation

- **The work:** Volunteers tagged cameras in Street View images of intersections, with three volunteers per intersection. The June 2021 release counted 15,280 cameras at intersections in Manhattan, Brooklyn and the Bronx.
- **How it works:** The count is always given with its scope ("at intersections"), and it grows as the method extends. It is a found count, not a total.
- **Principle:** Show the audit as a running count that fills a scoped container (the cameras found that afternoon), not as a share of a known total.
- **Not taken:** No heat maps and no density shading.
- **Sources:** [Methodology](https://www.amnesty.org/en/documents/amr51/5205/2022/en/) · [Ban the Scan: Inside the NYPD’s Surveillance Machine](https://banthescan.amnesty.org/decode/) · [GIJN case study](https://gijn.org/stories/how-thousands-of-volunteers-amnesty-international-mapped-new-yorks-15000-police-surveillance-cameras/)
- **Used in:** Revealing the audit, and its absences A

### <a id="ref-sccp"></a>Surveillance Camera Players walking tours

Bill Brown / Surveillance Camera Players · from 2000 · Activism · walking tours and maps

- **The work:** Free walking tours of surveillance cameras in New York neighbourhoods, with self-made maps (one midtown tour map listed 129 cameras within a 24-block area).
- **How it works:** The walk itself is the survey. A tour reveals cameras in the order in which a walker meets them.
- **Principle:** Reveal the audit in walking order, section by section, as it was found. This is already the site’s structure; the proposals keep it.
- **Not taken:** No maps of camera positions.
- **Sources:** [The Nation: "Insecurity Cameras"](https://www.thenation.com/?p=74277) · [USC Scalar: SCOWTs](https://scalar.usc.edu/nehvectors/fuentes/surveillance-camera-players-out-door-walking-tours-scowts)
- **Used in:** Revealing the audit, and its absences B

### <a id="ref-calle"></a>The Shadow (La Filature)

Sophie Calle · 1981 · Conceptual art · photography and text

- **The work:** In April 1981 Calle had a detective hired to follow her through Paris for a day. His clinical, time-stamped report and photographs are shown beside her own diary of the same day.
- **How it works:** Two records of the same day, made in two different modes of attention, sit side by side and are never merged. The difference between them is the work.
- **Principle:** Keep the diary and the audit as two separate records of the same route. Let the reader move between them rather than reading one as a fraction of the other.
- **Not taken:** No photographs of the author and no surveillance imagery. Only the two existing mark systems.
- **Sources:** [Perrotin: La Filature](https://www.perrotin.com/fr/artists/Sophie_Calle/1/la-filature/6687) · [Hyperallergic: "Following Sophie Calle"](https://hyperallergic.com/305869/following-sophie-calle/)
- **Used in:** 13 and 70 A; 13 and 70 B

### <a id="ref-blink"></a>Blink comparator (discovery of Pluto)

Clyde Tombaugh, Lowell Observatory · 1930 · Scientific instrument · visual method

- **The work:** Two photographic plates of the same patch of sky, taken days apart (23 and 29 January 1930), were shown alternately in one view. Anything that differed appeared to jump.
- **How it works:** Alternation instead of overlay. The shared frame stays still and the difference shows itself as change.
- **Principle:** Show the diary and the audit on the same route, one at a time, in the same place. Where they differ, the marks jump.
- **Not taken:** Nothing visual. Only the method of comparison.
- **Sources:** [Smithsonian National Air and Space Museum](https://airandspace.si.edu/stories/editorial/finding-pluto-blink-comparator) · [APS News: This Month in Physics History](https://www.aps.org/apsnews/2009/03/tombaugh-discovery-pluto-1930)
- **Used in:** 13 and 70 B

### <a id="ref-magid"></a>Evidence Locker

Jill Magid · 2004 · Conceptual art · CCTV, Liverpool

- **The work:** A collaboration with Liverpool’s City Watch. Unless requested as evidence, footage was erased after 31 days, so Magid filed 31 Subject Access Request forms, each describing when and how an incident happened, and received the footage of herself.
- **How it works:** The surveillance image exists for the subject only through a formal request, and only for a limited time.
- **Principle:** The image the camera may have made is not available to the author. It can be shown as an unfilled frame, without inventing its content.
- **Not taken:** No CCTV imagery, no staged footage, no request forms.
- **Sources:** [Artist’s project page](https://jillmagid.com/projects/evidence-locker-2) · [Jill Magid, Wikipedia](https://en.wikipedia.org/wiki/Jill_Magid)
- **Used in:** The ending B

### <a id="ref-paglen"></a>Invisible Images (Your Pictures Are Looking at You)

Trevor Paglen · 2016 · Essay · The New Inquiry

- **The work:** Argues that human visual culture has become a special case within a much larger body of images made by machines for other machines, images that people do not see.
- **How it works:** Names a class of images defined by the fact that no one looks at them.
- **Principle:** The ending can show the limit of what she can see without depicting what lies beyond it.
- **Not taken:** No machine-vision overlays or detection boxes.
- **Sources:** [The New Inquiry (author page)](https://thenewinquiry.com/author/trevor-paglen/) · [Essay PDF (Altman Siegel)](https://altmansiegel.com/usr/documents/press/download_url/301/2016_tp_new_inquiry.pdf)
- **Used in:** The ending B

### <a id="ref-farocki"></a>Eye/Machine I–III

Harun Farocki · 2001–03 · Video installation

- **The work:** The trilogy is built around "operational images": images that are part of a process (targeting, inspection) rather than made to be looked at.
- **How it works:** Shows that an image can exist and act without ever being seen.
- **Principle:** Supports the ending’s distinction: the camera is visible, but its images are not.
- **Not taken:** No footage and no operational imagery.
- **Sources:** [MoMA collection record](https://www.moma.org/collection/works/147861) · [Farocki, "Phantom Images" / operational images (e-flux)](https://www.e-flux.com/journal/59/61130/operational-images/)
- **Used in:** The ending B

### <a id="ref-steyerl"></a>How Not to Be Seen: A Fucking Didactic Educational .MOV File

Hito Steyerl · 2013 · Video · MoMA collection

- **The work:** A video "lesson" built around resolution targets used to calibrate photographic and aerial imaging. Its premise is that whatever resolution fails to capture is invisible.
- **How it works:** Treats visibility as a matter of an apparatus’s limits, not of what exists.
- **Principle:** Supports drawing each absence as the limit of a record ("not recorded") rather than as "no camera".
- **Not taken:** No video imagery, targets or humour borrowed.
- **Sources:** [MoMA collection record](https://www.moma.org/collection/works/181784) · [MoMA Inside/Out](https://www.moma.org/explore/inside_out/2014/06/18/hito-steyerls-how-not-to-be-seen-a-fucking-didactic-educational-mov-file/)
- **Used in:** One key instead of repeated caveats A; Revealing the audit, and its absences C

### <a id="ref-onuoha"></a>The Library of Missing Datasets

Mimi Onuoha · 2016 · Installation · data

- **The work:** A file cabinet of empty folders, each labelled with a dataset that does not exist but arguably should. "Missing" implies both a lack and an ought.
- **How it works:** Gives absence a container and a label. An empty folder is a fact about the record, not about the world.
- **Principle:** Label empty containers precisely: "not recorded" is a fact about the diary, never "no camera".
- **Not taken:** No filing-cabinet imagery.
- **Sources:** ["The Power of Absence" (Sherman & Klein 2024)](https://arxiv.org/html/2405.05420v1) · [Indeterminacy: on missing datasets](https://indeterminacy.ac.uk/?p=2668)
- **Used in:** One key instead of repeated caveats A; Revealing the audit, and its absences C

### <a id="ref-acconci"></a>Following Piece

Vito Acconci · 1969 · Performance · documentation

- **The work:** Over 3–25 October 1969 in New York, Acconci followed randomly chosen passers-by until each entered a private place. The documentation (texts, photographs, diagrams, a map) became the work.
- **How it works:** A walk exists afterwards only as its documentation. The record is the work, and it is explicitly incomplete.
- **Principle:** The opening can show the route being assembled from records, rather than describing it.
- **Not taken:** No following, no photographs of people.
- **Sources:** [MoMA collection record (with map)](https://www.moma.org/collection/works/146947) · [The Met](https://www.metmuseum.org/art/collection/search/283737)
- **Used in:** The two methods B; The ending A

### <a id="ref-fa"></a>Synchronisation (methodology)

Forensic Architecture · ongoing · Research agency · method

- **The work:** Establishes the exact relationship between recordings from different sources, using a shared timeline or model as the master frame.
- **How it works:** Different records are aligned to one shared frame without merging them.
- **Principle:** The route is this project’s master frame. Records stay in their own lanes and are aligned to it, never pooled.
- **Not taken:** No 3D models, no forensic visual language.
- **Sources:** [FA methodology: synchronisation](https://forensic-architecture.org/methodology/synchronisation) · [FA methodology: situated testimony](https://forensic-architecture.org/methodology/situated-testimony)
- **Used in:** One camera, three records A; The diary and its narrowing A; The tram, both directions B; 13 and 70 C

## Papers

- [Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)
- [Tversky, Morrison & Bétrancourt 2002, Animation: can it facilitate?](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)
- [Segel & Heer 2010, Narrative Visualization](https://homes.cs.washington.edu/~jheer/files/narrative.pdf)
- [Hullman & Diakopoulos 2011, Visualization Rhetoric](https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf)
- [Bostock, Object Constancy](https://bost.ocks.org/mike/constancy)
- [Simons & Chabris 1999, Gorillas in our midst (Perception 28)](https://journals.sagepub.com/doi/10.1068/p281059)

---

## <a id="round2"></a>Round 2 · Targeted research for the integrated version (17 Dec 2026)

**Verification status.** The network policy of this working session blocked the primary sites of most of these projects (flowingdata.com, pitchinteractive.com, giorgialupi.com, source.opennews.org, datawrapper.de, medium.com), and nytimes.com refused automated reading. Each entry below was therefore checked **only against search-engine index results** (titles, dates, publishers and summary text). The primary page was not read in this session. Before any of these appear in public text, the author or a session with access should open the primary page. Nothing visual is taken from any of them.

"Direct" marks a work about the same problem. "Analogical" marks one that shares a structure but not the subject.

| Work | Maker, publisher, date (as indexed) | Topic | Kind | What it challenges in our concepts |
|---|---|---|---|---|
| A Day in the Life of Americans | Nathan Yau, FlowingData, Dec 2015 | Persistent identity; movement between states | Direct | Yau shows one dot per simulated person moving between activities, and notes that a single dot is hard to follow, so static views accompany the animation. **Challenge to O5:** a record's movement between arrangements must be followable without motion. The stepper therefore keeps every stage readable as a still, and hover/focus lights the same record in every view. |
| You Draw It: How Family Income Predicts Children's College Chances | Gregor Aisch, Amanda Cox, Kevin Quealy, The Upshot (NYT), May 2015 | Meaningful reveal; reader participation | Direct | The reader commits to an expectation before the data is shown. **Challenge to O7:** a reveal is meaningful when the reader has done something first. Our gate asks the reader only to press a button. Her handwritten question ("Is that still noticing by chance?") supplies the expectation instead. We did not add a guessing interaction, because it would turn the audit into a quiz about counts. |
| Out of Sight, Out of Mind | Pitch Interactive, 2013 | Incomplete and contested categories | Direct | Each victim of a strike is one mark. The work was criticised (e.g. on Lawfare) for how it handled the "other" and uncertain categories. **Challenge to O3/O8:** the category for "unknown" needs as much care as the known ones. This is why the five absences each get their own mark and label, and why the 25 return cameras are never spread along the route. |
| The Stories Behind a Line | Federica Fragapane with Alex Piacentini, 2018 | Autobiographical routes; qualitative records on a line | Direct | Six asylum seekers' routes are drawn as lines with stops that open personal accounts. **Challenge to O2/O4:** the route can carry the personal record without becoming a map. Our schematic route keeps order and not distance, and the records open as text, not as positions. |
| Tracking Transience | Hasan Elahi, since c. 2002 | Self-surveillance; the asymmetry of who holds the image | Analogical | Elahi publishes his own location and images in reply to being watched. **Challenge to O11:** an ending can show what *she* holds (her drawing or photograph) and leave what others may hold as an empty place, without simulating it. |
| Connecting with the Dots | Jacob Harris, Source (OpenNews), c. Jan 2015 | Dots that stand for people or events; empathy | Direct (details unverified) | The essay argues that a dot standing for a person must be handled with care. **Challenge to O1/O10:** a ring is a *moment*, not a camera and not a person, so the unit is named where it first appears and again only where the two units meet. |
| How to deal with missing data in line charts | Datawrapper Academy | Gaps versus interpolation | Direct | The advice is to leave gaps rather than connect across missing values, and to mark estimates differently. **Challenge to O2/O6:** a connecting line implies continuity. We dropped the "time trace" line (O2-A) and drew no line for the action that did not begin (O6). |
| Data Humanism, the Revolution Will Be Visualized | Giorgia Lupi, Print, 2017 | Small, personal, imperfect data | Direct | Lupi argues for context, imperfection and small data. **Challenge to the whole page:** keep the handwriting and the uncertainty visible rather than cleaning them into a chart. |
| Hand-drawn data journalism | Mona Chalabi (e.g. as discussed in the Data Journalism Handbook chapter "Sketching with Data", and in press interviews) | Making uncertainty visible by hand | Analogical | A hand-drawn mark signals that it is approximate. **Challenge to O4/O11:** her ink drawing can be the referent precisely because it does not claim photographic precision. |
| What's Really Warming the World? | Eric Roston and Blacki Migliozzi, Bloomberg, June 2015 | Sequential reveal by scrolling | Direct (contested) | Each factor is ruled out in turn before the answer appears. **Challenge to O8:** a reveal in steps can feel like a proof. Our walk reveals what she found section by section. We removed the running total ("Revealed so far: X of 70"), which read as progress towards a complete census. |

**Where we found no strong precedent.** We found no established project that shows a personal dataset's **scope narrowing** (a study that changes what it records part-way through) as part of the visualization. O5 combines two general ideas instead: one record that stays itself across views (Yau), and no line where nothing was recorded (Datawrapper's guidance on gaps). This is stated here so it is not presented as an established technique.

**Not cited.** The claim that Nicholas Felton's 2010 Annual Report drew on his father's records could not be confirmed in this round and is not used.

## Round 3 · focused on 6, 9, 10 and 11 (V3)

The references, the mechanism taken from each and the verification status are in [V3.md §6](V3.md#6-focused-research-round-3-6-9-10-11). Two new works were added to the catalog: Rauschenberg, *Erased de Kooning Drawing* (SFMOMA), for 6 B; and Whiteread, *House* (Artangel, Tate), for 6 A and 6 C. Two new papers were added: Song & Szafir 2019, on drawing missing values as missing, for 8 and 9; and Gleicher et al. 2011, on comparison by juxtaposition, superposition and explicit encoding, for 10. Where only search summaries could be reached from this environment, V3.md says so.
