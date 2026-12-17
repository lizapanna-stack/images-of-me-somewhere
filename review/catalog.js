/* Review catalog: every opportunity, every alternative, the exact existing sentences each one
   replaces (T-numbers from review/AUDIT.md), and the verified works behind each proposal.
   Read by the review page (index.html) and by the in-context host (site.html).
   Review material only: nothing here is part of the live site. */
window.RV_CATALOG = (function () {
  'use strict';

  /* ---------- verified works: facts only as far as the linked sources state them ---------- */
  const REFS = {
    kawara: {
      title: 'I WENT', maker: 'On Kawara', year: '1968–79', kind: 'Conceptual art · daily maps',
      links: [['Art Basel catalogue entry (2007 edition)', 'https://www.artbasel.com/catalog/artwork/67611/On-Kawara-I-WENT'], ['Kraków Witkin Gallery', 'https://www.krakowwitkingallery.com/artwork/i-went/'], ['On Kawara, Wikipedia', 'https://en.wikipedia.org/wiki/On_Kawara']],
      what: 'Every day from June 1968 to September 1979, Kawara traced where he went in red ballpoint on a photocopied map, marking his starting point with a dot. The maps were cropped to one size and kept in binders. The 2007 edition stamps the date at the bottom of each map.',
      mechanism: 'One map per day, always at the same size. Because the frame repeats, the day becomes the unit and the path becomes what changes. Time is the order of the pages, and place is what is drawn on each page.',
      principle: 'Give each day its own small, identical route, so that "different days" is shown by repetition and needs no sentence.',
      not: 'No red line, no traced path, no map imagery. Only the site’s own schematic route, at small size, with its own rings.'
    },
    posavec: {
      title: 'Writing Without Words (sentence drawings)', maker: 'Stefanie Posavec', year: 'MA project 2006; published c. 2008', kind: 'Information design',
      links: [['Artist’s project page', 'https://www.stefanieposavec.com/writing-without-words'], ['MAS Context, issue 15', 'https://www.mascontext.com/issues/15-visibility-fall-12/writing-without-words/']],
      what: 'Posavec hand-counted Kerouac’s On the Road. In the sentence drawings, a line turns right after each sentence and its length is scaled by the number of words.',
      mechanism: 'One continuous line whose turns are produced by the data. Structure you could not see in the text (here, rhythm) becomes the shape of a path.',
      principle: 'Let one line whose turns are produced by the records show that the route’s order and the diary’s order are different.',
      not: 'No organic branching, no colour coding. A straight-segment trace in ink, on the site’s grid.'
    },
    cage: {
      title: '4′33″ (In Proportional Notation)', maker: 'John Cage', year: '1952/1953', kind: 'Graphic score · MoMA collection',
      links: [['MoMA collection record', 'https://www.moma.org/collection/works/163616'], ['MoMA exhibition: There Will Never Be Silence', 'https://www.moma.org/calendar/exhibitions/1386']],
      what: 'The earliest surviving score of Cage’s "silent piece", ink on paper. MoMA notes that the lost original used conventional notation for three periods of silence, while this version is a series of vertical lines in proportional space.',
      mechanism: 'Silence is notated as precisely as sound. The duration of "nothing" is drawn and measured, so absence becomes a positive, readable mark.',
      principle: 'Give "nothing recorded" and "held back" their own drawn marks, with the same care as the marks for what happened.',
      not: 'No musical staves or clefs as decoration, and no imitation of the score’s page. Only the principle that an absence is notated.'
    },
    cardew: {
      title: 'Treatise', maker: 'Cornelius Cardew', year: '1963–67', kind: 'Graphic score',
      links: [['Treatise (music), Wikipedia', 'https://en.wikipedia.org/wiki/Treatise_(music)'], ['Tempo: "Cardew’s Treatise: mainly the visual aspects"', 'https://cambridge.org/core/journals/tempo/article/cardews-treatise-mainly-the-visual-aspects/0F50D840074D13B082186D8EBC588845']],
      what: '193 pages of lines, symbols and geometric shapes, published with no explicit instructions to performers.',
      mechanism: 'Readers learn the notation from the marks themselves. Meaning comes from consistent use, not from explanation.',
      principle: 'Use each glyph consistently enough that it can be learned once from the key and then read everywhere without repeating the caveat.',
      not: 'Nothing visual is taken. Only the idea of a notation that is learned from its marks.'
    },
    sunkim: {
      title: 'Future Base and related drawings', maker: 'Christine Sun Kim', year: '2016', kind: 'Drawing · notation',
      links: [['Whitney Museum verbal description: Future Base, 2016', 'https://whitney.org/media/61490'], ['Poets & Writers: Ghost(ed) Notes', 'https://www.pw.org/content/the_written_image_ghosted_notes_0']],
      what: 'Drawings that bring together elements of musical notation, graphic notation, ASL and ASL glossing. Future Base traces the path a hand makes to sign "future". In Ghost(ed) Notes (2024) the staffs have four lines instead of five, following how ASL is signed.',
      mechanism: 'One notation system is borrowed and changed so that it can record an experience it was never designed for.',
      principle: 'A notation can be bent to record behaviour (looking up, stopping, holding back) rather than sound.',
      not: 'No charcoal, no handwriting imitation, no staff lines as ornament. The only handwriting on the site stays the author’s own diary.'
    },
    mccloud: {
      title: 'Understanding Comics, ch. 3 "Blood in the Gutter"', maker: 'Scott McCloud', year: '1993', kind: 'Theory of sequential art',
      links: [['EBSCO Research Starter', 'https://www.ebsco.com/research-starters/literature-and-writing/understanding-comics-invisible-art-scott-mccloud'], ['Columbia Libraries, Comics in the Curriculum', 'https://exhibitions.library.columbia.edu/exhibits/show/comics/item/4153']],
      what: 'McCloud names the space between panels the gutter, and the reader’s act of joining separate panels into one event "closure".',
      mechanism: 'The reader supplies what happens between frames. An empty frame is read as an event that did not happen.',
      principle: 'Show the action that did not happen as an empty frame in a sequence, so the reader does the closing.',
      not: 'No comic drawing style, speech bubbles or panel decoration. Hairline frames and typed labels only.'
    },
    perec: {
      title: 'An Attempt at Exhausting a Place in Paris', maker: 'Georges Perec', year: 'written October 1974; Cause Commune 1975', kind: 'Literature · observation',
      links: [['Wikipedia', 'https://en.wikipedia.org/wiki/An_Attempt_at_Exhausting_a_Place_in_Paris'], ['Bloomberg CityLab', 'https://www.bloomberg.com/news/articles/2019-12-20/when-writer-georges-perec-tried-to-exhaust-paris']],
      what: 'Over three days at Place Saint-Sulpice, Perec listed what usually goes unnoticed (the "infra-ordinary"). The text is divided into dated and timed sessions, each at a fixed observation point.',
      mechanism: 'Deliberate, exhaustive noticing, set down as a dated log. The form of the log (date, time, place, list) carries the method.',
      principle: 'Present the diary as a dated log whose columns are the method, so the change in what was logged can be seen.',
      not: 'No literary listing, and no new text written in the author’s voice. The ledger uses the dataset’s own fields only.'
    },
    darboven: {
      title: 'Kulturgeschichte 1880–1983', maker: 'Hanne Darboven', year: '1980–83', kind: 'Installation · calendar writing',
      links: [['Artforum: "Deep in numbers"', 'https://www.artforum.com/features/hanne-darboven-deep-in-numbers-214136/'], ['Afterall One Work (MIT Press)', 'https://mitpressbookstore.mit.edu/book/9781846380501']],
      what: '1,590 works on paper and 19 objects. Throughout her practice Darboven built daily sequences from calendar dates, writing time out by hand.',
      mechanism: 'The calendar is the structure, not a label: each day holds a place whether or not anything happens in it.',
      principle: 'Every one of the 30 days keeps its row or cell, so an empty day is visibly empty rather than missing.',
      not: 'No numeral writing, no grids of handwriting. The site’s typed dates only.'
    },
    huebler: {
      title: 'Duration Piece #11, Bradford, Massachusetts', maker: 'Douglas Huebler', year: '1969', kind: 'Conceptual art · photography',
      links: [['The Met collection record', 'https://www.metmuseum.org/art/collection/search/285230']],
      what: 'Twelve photographs of a snow-laden bush, taken from a fixed position at fifteen-minute intervals.',
      mechanism: 'Fix the frame and let time pass at a stated interval, so that change shows as accumulation.',
      principle: 'Replay the 30 days at a fixed pace in one fixed frame, so the change in where records were made shows as accumulation.',
      not: 'No photographs. The fixed frame is the site’s own calendar.'
    },
    klett: {
      title: 'Rephotographic Survey Project', maker: 'Mark Klett, Ellen Manchester, JoAnn Verburg et al.', year: '1977–79', kind: 'Photography · repeat survey',
      links: [['Yale University Library', 'https://collections.library.yale.edu/catalog/2001466'], ['National Gallery of Art', 'https://www.nga.gov/stories/articles/mark-kletts-rephotography-american-west']],
      what: 'The project relocated the exact vantage points of 19th-century survey photographs of the American West and photographed them again. It covered 122 sites, published as Second View (1984).',
      mechanism: 'When the frame is held constant, the reader trusts that "this is the same place", and every difference is read as a difference in time.',
      principle: 'Hold one camera’s place constant and repeat it three times, so the only things that vary are the date and what she noticed.',
      not: 'No photographs and no before/after imagery. The repeated frame is a short stretch of the schematic route.'
    },
    ruscha: {
      title: 'Every Building on the Sunset Strip', maker: 'Ed Ruscha', year: '1966', kind: 'Artist’s book',
      links: [['MoMA collection record', 'https://www.moma.org/collection/works/146931'], ['Getty: Ruscha, "Almost Too Hot to Handle"', 'https://www.getty.edu/publications/ruscha/artist/7/'], ['Art Institute of Chicago', 'https://www.artic.edu/artworks/238542/every-building-on-the-sunset-strip']],
      what: 'An accordion-fold book, nearly 25 feet long when open, made from photographs taken with an automated camera in the back of a pickup truck. It shows both sides of a stretch of Sunset Boulevard in one continuous strip.',
      mechanism: 'A route becomes one continuous object, and two recordings of it are held against one shared spine.',
      principle: 'Draw the tram stretch once, with the outward record on one side of the track and the return on the other. Two passes over the same stretch, one spine.',
      not: 'No photographic strip and no imitation of the book’s layout. The track line, fields and ticks already used on the site.'
    },
    neurath: {
      title: 'Isotype (International System of Typographic Picture Education)', maker: 'Otto Neurath, Marie Neurath and the Isotype Institute', year: '1920s–1970s', kind: 'Information design',
      links: [['University of Reading, Marie Neurath Collection', 'https://collections.reading.ac.uk/special-collections/collections/marie-neurath-collection/'], ['Isotype (picture language), Wikipedia', 'https://en.wikipedia.org/wiki/Isotype_(picture_language)']],
      what: 'Quantities are shown by repeating one standard symbol, often chunked into groups of five or ten, never by enlarging the symbol.',
      mechanism: 'Repetition makes a count both countable and honest. Each mark means one fixed unit, and different units never share a symbol.',
      principle: 'A ring for a moment and a tick for a camera, each repeated and grouped in tens. The two are never scaled against each other.',
      not: 'No pictograms. Ring and tick are the only symbols.'
    },
    deardata: {
      title: 'Dear Data', maker: 'Giorgia Lupi and Stefanie Posavec', year: '2014–15; MoMA collection', kind: 'Hand-drawn data postcards',
      links: [['MoMA: Dear Data', 'https://www.moma.org/collection/works/215813'], ['MoMA: Week 42, A Week of Laughter', 'https://www.moma.org/collection/works/216767']],
      what: 'Fifty-two weeks of postcards, each with a drawing of personal data on the front and a detailed key on the back.',
      mechanism: 'The drawing is not interrupted by explanation. The key sits apart, and the reader learns it once and turns back to the drawing.',
      principle: 'Move the caveats from the paragraphs into one key that stays with the drawing, and let the drawing carry them.',
      not: 'No hand-drawn style and no colour. The key is typed, like the rest of the site.'
    },
    nyclu: {
      title: 'NYC Surveillance Camera Project / "Who’s Watching?"', maker: 'New York Civil Liberties Union', year: '1998; report 2006', kind: 'Advocacy research · walking survey',
      links: [['NYCLU report (PDF)', 'https://assets.nyclu.org/publications/nyclu_pub_whos_watching.pdf'], ['ACLU press release', 'https://www.aclu.org/press-releases/nyclu-report-documents-rapid-proliferation-video-surveillance-cameras']],
      what: 'The 1998 survey counted 2,397 cameras visible from street level in Manhattan. The 2006 follow-up counted 4,176 below 14th Street, against 769 in 1998.',
      mechanism: 'The method is written into the unit: "visible from street level". The number is bounded by how it was found.',
      principle: 'Label the ticks by method ("found by looking"), so the "not a census" caveat lives in the unit itself.',
      not: 'No maps of camera locations. The project does not reconstruct positions.'
    },
    amnesty: {
      title: 'Decode Surveillance NYC', maker: 'Amnesty International (Crisis Evidence Lab and volunteers)', year: '2021', kind: 'Open-source investigation',
      links: [['Methodology', 'https://www.amnesty.org/en/documents/amr51/5205/2022/en/'], ['Ban the Scan: Inside the NYPD’s Surveillance Machine', 'https://banthescan.amnesty.org/decode/'], ['GIJN case study', 'https://gijn.org/stories/how-thousands-of-volunteers-amnesty-international-mapped-new-yorks-15000-police-surveillance-cameras/']],
      what: 'Volunteers tagged cameras in Street View images of intersections, with three volunteers per intersection. The June 2021 release counted 15,280 cameras at intersections in Manhattan, Brooklyn and the Bronx.',
      mechanism: 'The count is always given with its scope ("at intersections"), and it grows as the method extends. It is a found count, not a total.',
      principle: 'Show the audit as a running count that fills a scoped container (the cameras found that afternoon), not as a share of a known total.',
      not: 'No heat maps and no density shading.'
    },
    sccp: {
      title: 'Surveillance Camera Players walking tours', maker: 'Bill Brown / Surveillance Camera Players', year: 'from 2000', kind: 'Activism · walking tours and maps',
      links: [['The Nation: "Insecurity Cameras"', 'https://www.thenation.com/?p=74277'], ['USC Scalar: SCOWTs', 'https://scalar.usc.edu/nehvectors/fuentes/surveillance-camera-players-out-door-walking-tours-scowts']],
      what: 'Free walking tours of surveillance cameras in New York neighbourhoods, with self-made maps (one midtown tour map listed 129 cameras within a 24-block area).',
      mechanism: 'The walk itself is the survey. A tour reveals cameras in the order in which a walker meets them.',
      principle: 'Reveal the audit in walking order, section by section, as it was found. This is already the site’s structure; the proposals keep it.',
      not: 'No maps of camera positions.'
    },
    calle: {
      title: 'The Shadow (La Filature)', maker: 'Sophie Calle', year: '1981', kind: 'Conceptual art · photography and text',
      links: [['Perrotin: La Filature', 'https://www.perrotin.com/fr/artists/Sophie_Calle/1/la-filature/6687'], ['Hyperallergic: "Following Sophie Calle"', 'https://hyperallergic.com/305869/following-sophie-calle/']],
      what: 'In April 1981 Calle had a detective hired to follow her through Paris for a day. His clinical, time-stamped report and photographs are shown beside her own diary of the same day.',
      mechanism: 'Two records of the same day, made in two different modes of attention, sit side by side and are never merged. The difference between them is the work.',
      principle: 'Keep the diary and the audit as two separate records of the same route. Let the reader move between them rather than reading one as a fraction of the other.',
      not: 'No photographs of the author and no surveillance imagery. Only the two existing mark systems.'
    },
    blink: {
      title: 'Blink comparator (discovery of Pluto)', maker: 'Clyde Tombaugh, Lowell Observatory', year: '1930', kind: 'Scientific instrument · visual method',
      links: [['Smithsonian National Air and Space Museum', 'https://airandspace.si.edu/stories/editorial/finding-pluto-blink-comparator'], ['APS News: This Month in Physics History', 'https://www.aps.org/apsnews/2009/03/tombaugh-discovery-pluto-1930']],
      what: 'Two photographic plates of the same patch of sky, taken days apart (23 and 29 January 1930), were shown alternately in one view. Anything that differed appeared to jump.',
      mechanism: 'Alternation instead of overlay. The shared frame stays still and the difference shows itself as change.',
      principle: 'Show the diary and the audit on the same route, one at a time, in the same place. Where they differ, the marks jump.',
      not: 'Nothing visual. Only the method of comparison.'
    },
    magid: {
      title: 'Evidence Locker', maker: 'Jill Magid', year: '2004', kind: 'Conceptual art · CCTV, Liverpool',
      links: [['Artist’s project page', 'https://jillmagid.com/projects/evidence-locker-2'], ['Jill Magid, Wikipedia', 'https://en.wikipedia.org/wiki/Jill_Magid']],
      what: 'A collaboration with Liverpool’s City Watch. Unless requested as evidence, footage was erased after 31 days, so Magid filed 31 Subject Access Request forms, each describing when and how an incident happened, and received the footage of herself.',
      mechanism: 'The surveillance image exists for the subject only through a formal request, and only for a limited time.',
      principle: 'The image the camera may have made is not available to the author. It can be shown as an unfilled frame, without inventing its content.',
      not: 'No CCTV imagery, no staged footage, no request forms.'
    },
    paglen: {
      title: 'Invisible Images (Your Pictures Are Looking at You)', maker: 'Trevor Paglen', year: '2016', kind: 'Essay · The New Inquiry',
      links: [['The New Inquiry (author page)', 'https://thenewinquiry.com/author/trevor-paglen/'], ['Essay PDF (Altman Siegel)', 'https://altmansiegel.com/usr/documents/press/download_url/301/2016_tp_new_inquiry.pdf']],
      what: 'Argues that human visual culture has become a special case within a much larger body of images made by machines for other machines, images that people do not see.',
      mechanism: 'Names a class of images defined by the fact that no one looks at them.',
      principle: 'The ending can show the limit of what she can see without depicting what lies beyond it.',
      not: 'No machine-vision overlays or detection boxes.'
    },
    farocki: {
      title: 'Eye/Machine I–III', maker: 'Harun Farocki', year: '2001–03', kind: 'Video installation',
      links: [['MoMA collection record', 'https://www.moma.org/collection/works/147861'], ['Farocki, "Phantom Images" / operational images (e-flux)', 'https://www.e-flux.com/journal/59/61130/operational-images/']],
      what: 'The trilogy is built around "operational images": images that are part of a process (targeting, inspection) rather than made to be looked at.',
      mechanism: 'Shows that an image can exist and act without ever being seen.',
      principle: 'Supports the ending’s distinction: the camera is visible, but its images are not.',
      not: 'No footage and no operational imagery.'
    },
    steyerl: {
      title: 'How Not to Be Seen: A Fucking Didactic Educational .MOV File', maker: 'Hito Steyerl', year: '2013', kind: 'Video · MoMA collection',
      links: [['MoMA collection record', 'https://www.moma.org/collection/works/181784'], ['MoMA Inside/Out', 'https://www.moma.org/explore/inside_out/2014/06/18/hito-steyerls-how-not-to-be-seen-a-fucking-didactic-educational-mov-file/']],
      what: 'A video "lesson" built around resolution targets used to calibrate photographic and aerial imaging. Its premise is that whatever resolution fails to capture is invisible.',
      mechanism: 'Treats visibility as a matter of an apparatus’s limits, not of what exists.',
      principle: 'Supports drawing each absence as the limit of a record ("not recorded") rather than as "no camera".',
      not: 'No video imagery, targets or humour borrowed.'
    },
    onuoha: {
      title: 'The Library of Missing Datasets', maker: 'Mimi Onuoha', year: '2016', kind: 'Installation · data',
      links: [['"The Power of Absence" (Sherman & Klein 2024)', 'https://arxiv.org/html/2405.05420v1'], ['Indeterminacy: on missing datasets', 'https://indeterminacy.ac.uk/?p=2668']],
      what: 'A file cabinet of empty folders, each labelled with a dataset that does not exist but arguably should. "Missing" implies both a lack and an ought.',
      mechanism: 'Gives absence a container and a label. An empty folder is a fact about the record, not about the world.',
      principle: 'Label empty containers precisely: "not recorded" is a fact about the diary, never "no camera".',
      not: 'No filing-cabinet imagery.'
    },
    acconci: {
      title: 'Following Piece', maker: 'Vito Acconci', year: '1969', kind: 'Performance · documentation',
      links: [['MoMA collection record (with map)', 'https://www.moma.org/collection/works/146947'], ['The Met', 'https://www.metmuseum.org/art/collection/search/283737']],
      what: 'Over 3–25 October 1969 in New York, Acconci followed randomly chosen passers-by until each entered a private place. The documentation (texts, photographs, diagrams, a map) became the work.',
      mechanism: 'A walk exists afterwards only as its documentation. The record is the work, and it is explicitly incomplete.',
      principle: 'The opening can show the route being assembled from records, rather than describing it.',
      not: 'No following, no photographs of people.'
    },
    rauschenberg: {
      title: 'Erased de Kooning Drawing', maker: 'Robert Rauschenberg', year: '1953', kind: 'Drawing, erased · SFMOMA collection (98.298)',
      links: [['SFMOMA essay and research materials', 'https://www.sfmoma.org/artwork/98.298/essay/erased-de-kooning-drawing/'], ['SFMOMA: Rauschenberg’s accounts of the making', 'https://www.sfmoma.org/artwork/98.298/research-materials/document/EDeK_98.298_047/']],
      what: 'Rauschenberg asked de Kooning for a drawing in order to erase it. The erased sheet, with a label lettered by Jasper Johns, is the work. SFMOMA’s infrared study (2010) shows traces of the figures underneath.',
      mechanism: 'An act that removes leaves a record of the removal. Absence is not blank: it is a documented, bounded event, and the label states what the sheet held.',
      principle: 'For 6 B: the withheld action leaves no trace of its own; the only mark on its line is the record of not doing it.',
      not: 'No erasure effect, no smudged or rubbed graphics.'
    },
    whiteread: {
      title: 'House', maker: 'Rachel Whiteread', year: '1993', kind: 'Sculpture · Artangel commission, London',
      links: [['Artangel: House', 'https://www.artangel.org.uk/house'], ['Tate: Rachel Whiteread exhibition guide', 'https://www.tate.org.uk/whats-on/tate-britain/rachel-whiteread/exhibition-guide']],
      what: 'A concrete cast of the inside of a terraced house in east London, made before the walls were removed. It stood for about 80 days (25 October 1993 – 11 January 1994).',
      mechanism: 'Negative space is made solid and precise. The empty interior, never seen as a thing, becomes the object; its edges are exact.',
      principle: 'For 6 A and 6 C: the empty zone before the moment is drawn with the same exact edges as the filled one, so the reader reads it as a shape, not as missing data.',
      not: 'No casting, solids or architectural imagery.'
    },
    fa: {
      title: 'Synchronisation (methodology)', maker: 'Forensic Architecture', year: 'ongoing', kind: 'Research agency · method',
      links: [['FA methodology: synchronisation', 'https://forensic-architecture.org/methodology/synchronisation'], ['FA methodology: situated testimony', 'https://forensic-architecture.org/methodology/situated-testimony']],
      what: 'Establishes the exact relationship between recordings from different sources, using a shared timeline or model as the master frame.',
      mechanism: 'Different records are aligned to one shared frame without merging them.',
      principle: 'The route is this project’s master frame. Records stay in their own lanes and are aligned to it, never pooled.',
      not: 'No 3D models, no forensic visual language.'
    }
  };

  /* research papers (verified in the earlier audit, review/AUDIT.md §3) */
  const PAPERS = {
    heer: ['Heer & Robertson 2007, Animated Transitions in Statistical Data Graphics', 'https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf'],
    tversky: ['Tversky, Morrison & Bétrancourt 2002, Animation: can it facilitate?', 'https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf'],
    segel: ['Segel & Heer 2010, Narrative Visualization', 'https://homes.cs.washington.edu/~jheer/files/narrative.pdf'],
    hullman: ['Hullman & Diakopoulos 2011, Visualization Rhetoric', 'https://mucollective.northwestern.edu/files/2011-VisRhetoric-InfoVis.pdf'],
    bostock: ['Bostock, Object Constancy', 'https://bost.ocks.org/mike/constancy'],
    songszafir: ['Song & Szafir 2019, Where’s My Data? Evaluating Visualizations with Missing Data (IEEE TVCG 25:1)', 'https://cmci.colorado.edu/visualab/MissingData'],
    gleicher: ['Gleicher et al. 2011, Visual comparison for information visualization (Information Visualization 10:4)', 'https://par.nsf.gov/servlets/purl/10062070'],
    simons: ['Simons & Chabris 1999, Gorillas in our midst (Perception 28)', 'https://journals.sagepub.com/doi/10.1068/p281059']
  };

  /* ---------- the opportunities ----------
     replaces: { t, sel, text | re | el, with? }
       sel  : where to look   text: exact sentence   re: pattern (dynamic text)   el: the whole element
       with : the text that stands in its place in this alternative (if any) */
  const K1 = '.two-keys .key:nth-child(1) p:last-child', K2 = '.two-keys .key:nth-child(2) p:last-child';

  /* ---------- integrated narrative: one version of the whole page ----------
     o = the chapter module it belongs to (a reviewer can keep that chapter original: site.html?keep=o2,o9)
     e = only in these ending versions */
  const INT_REPLACES = [
    // 01 · opening: the dates move into the two time strips; every sentence of voice and method stays
    { o: 'o1', t: 'T9', sel: K1, text: '16 September to 15 October 2026.' },
    { o: 'o1', t: 'T14', sel: K2, text: '16 October 2026.' },
    // 02 · first pass: the strip shows that the records come from different days
    { o: 'o2', t: 'T22', sel: '#first-pass .chapter-lede', text: 'The map arranges them by place, although they come from different days.' },
    { o: 'o2', t: 'T33', sel: '#strip-note', re: 'This section’s camera records were made on \\d+ different days?\\. ' },
    // notation: the hidden duplicate of the dot key
    { o: 'o3', t: 'T23–24', sel: '#first-pass .key-flow', el: true },
    // one camera, three records
    { o: 'o4', t: 'T45', sel: '.moving .moving-foot', text: 'The other two records near home, on 7 and 10 October, stay separate dots: my notes don’t link them to this camera.' },
    { o: 'o4', t: 'drawing', sel: '.moving .sketch-camera', el: true },
    // 03 · the diary: the calendar becomes the first state of the stepper; its caption and the 27 Sep note move into it
    { o: 'o5', t: 'T50', sel: '#diary .chapter-head', text: 'The diary keeps all 21 camera records from those thirty days.' },
    { o: 'o5', t: 'T51', sel: '#diary .chapter-head', text: 'Thirteen were made on the route I eventually chose.' },
    { o: 'o5', t: 'calendar', sel: '#diary .calendar-fig', el: true },
    // elevator: the notation replaces the arrow sequences
    { o: 'o6', t: 'T70', sel: '.elevator .elevator-lede', text: 'This happened before I started keeping the diary.' },
    { o: 'o6', t: 'T79', sel: '.moment-recollection .sequence', el: true },
    { o: 'o6', t: 'T84', sel: '.elevator-pair .moment:nth-child(2) .sequence', el: true },
    // 04 · the gate: her question, one bridging sentence, the heading, the button
    { o: 'o7', t: 'T94', sel: '.gate-body', text: 'For thirty days, I wrote down the moments when a camera caught my eye as I went about my day.' },
    { o: 'o7', t: 'T95', sel: '.gate-body', text: 'That told me what I happened to notice.', with: 'The diary told me what I happened to notice.' },
    { o: 'o7', t: 'T97', sel: '.gate-body', text: 'On 16 October, I went back along the same route and looked for cameras on purpose.' },
    { o: 'o7', t: 'T99', sel: '#gate-instruction', text: ' This opens the audit and continues the story.' },
    // the audit reveal: no running total; the return count and the undocumented way back are drawn on the route
    { o: 'o8', t: 'tally', sel: '#look-tally', el: true },
    { o: 'o8', t: 'T118', sel: '.audit-how', text: ' The group links in the journey above open the same details.' },
    // tram: the diagram already says what the prose repeats
    { o: 'o9', t: 'T123', sel: '.tram-intro', text: ' The diagram shows what I could see from the tram in each direction.' },
    { o: 'o9', t: 'T124–125', sel: '.tram-intro', text: ' On the way out, I recorded counts by stretch. On the way back, I recorded only a total.' },
    { o: 'o9', t: 'T126–127', sel: '.tram-foot', text: 'One tick is one camera. Because I kept only one total on the return ride, those 25 have no recorded positions. ' },
    // 05 · the difference: the unit frames carry the units; the reading moves onto the figure (desktop)
    { o: 'o10', t: 'T132–133', sel: '#difference .chapter-lede', text: ' Over thirty days, I recorded the moments when a camera caught my eye. On 16 October, I went back and searched for them.' },
    { o: 'o10', t: 'T134–135', sel: '#difference .chapter-lede', text: ' The diary counts camera records. The audit counts distinct cameras.' },
    { o: 'o10', t: 'T150–151', sel: '.number-split > p', el: true },
    { o: 'o10', t: 'T155–156', sel: '.compare-cap', text: 'One dot is one camera record, and several records can be about the same camera. One tick is one camera I recorded during the audit. ' },
    { o: 'o10', t: 'T152–153', sel: '#compare-read', el: true },
    // 06 · ending versions
    { o: 'o11', t: 'T160–161', sel: '.ending-first', el: true, e: [2, 3] },
    { o: 'o11', t: 'T162–163', sel: '.closing-red', el: true, e: [3] }
  ];
  const INT = [
    ['inta', 'Integrated · ending 1', 1, 'The whole page with the refined modules. Ending 1 keeps all three closing passages and adds one composition: her camera drawing beside an empty frame.'],
    ['intb', 'Integrated · ending 2', 2, 'The same page. Ending 2 drops "This project began with cameras. It became a study of attention." (a summary) and keeps the red couplet, the composition and the last sentence.'],
    ['intc', 'Integrated · ending 3', 3, 'The same page. Ending 3 keeps only the composition and her last sentence: "I can photograph a camera. I cannot see the images it may have made of me."']
  ];

  /* ---------- V3: the integrated narrative after the author's selections ----------
     c = only when this alternative of 6, 9 or 11 is in view */
  const V3_REPLACES = [
    // 01 · A refined: the dates and what the strips show move into the strips; her method sentence and voice stay
    { o: 'o1', t: 'T9', sel: K1, text: '16 September to 15 October 2026.' },
    { o: 'o1', t: 'T11', sel: K1, text: ' I logged these moments wherever they happened, and I didn’t travel the route every day.' },
    { o: 'o1', t: 'T14', sel: K2, text: '16 October 2026.' },
    { o: 'o1', t: 'T15', sel: K2, text: ' I went along the same route and back, deliberately looking for cameras I hadn’t noticed before.' },
    // 02 · O2 and O3: the live site, unchanged
    // one camera, three records: the drawing becomes the source of the three lines
    { o: 'o4', t: 'T42–43', sel: '.moving .moving-lede', el: true },
    { o: 'o4', t: 'T45', sel: '.moving .moving-foot', text: ' The other two records near home, on 7 and 10 October, stay separate dots: my notes don’t link them to this camera.' },
    { o: 'o4', t: 'drawing', sel: '.moving .sketch-camera', el: true },
    // 03 · the ledger takes the calendar's place; its caption and the 27 Sep note move into the ledger
    { o: 'o5', t: 'calendar', sel: '#diary .calendar-fig', el: true },
    // elevator
    { o: 'o6', t: 'T71', sel: '.elevator .elevator-lede', text: ' Later, remembering the camera was enough for me to hold back before I started.' },
    { o: 'o6', c: ['a', 'c'], t: 'T79', sel: '.moment-recollection .sequence', el: true },
    { o: 'o6', c: ['a', 'c'], t: 'T84', sel: '.elevator-pair .moment:nth-child(2) .sequence', el: true },
    // 04 · the gate: one sentence with its subject, the fold, the button
    { o: 'o7', t: 'T94', sel: '.gate-body', text: 'For thirty days, I wrote down the moments when a camera caught my eye as I went about my day. ' },
    { o: 'o7', t: 'T95–96', sel: '.gate-body', text: 'That told me what I happened to notice. It couldn’t tell me what I’d passed without seeing.', with: 'My diary recorded what I noticed, not what I missed.' },
    { o: 'o7', t: 'T97', sel: '.gate-body', text: ' On 16 October, I went back along the same route and looked for cameras on purpose.' },
    { o: 'o7', t: 'T98–99', sel: '#gate-instruction', el: true },
    // the audit: a ruler replaces the running sentence
    { o: 'o8', t: 'tally', sel: '#look-tally', re: 'Revealed so far: .*' },
    { o: 'o8', t: 'T106', sel: '#journey-look .stage-note', el: true },
    { o: 'o8', t: '×3 panel', sel: '#look-recorded', text: ' That doesn’t mean there was no camera.' },
    // tram
    { o: 'o9', c: ['a'], t: 'T120–128', sel: '#tram', el: true },
    { o: 'o9', c: ['b'], t: 'T124–125', sel: '.tram-intro', text: ' On the way out, I recorded counts by stretch. On the way back, I recorded only a total.' },
    { o: 'o9', c: ['b'], t: 'T126–127', sel: '.tram-foot', text: 'One tick is one camera. Because I kept only one total on the return ride, those 25 have no recorded positions. ' },
    { o: 'o9', c: ['b'], t: 'diagram', sel: '#tram-graphic', el: true },
    // 05 · the difference
    { o: 'o10', t: 'T134–135', sel: '#difference .chapter-lede', text: ' The diary counts camera records. The audit counts distinct cameras.' },
    { o: 'o10', t: 'T139', sel: '.numbers .number:nth-child(1) .method', text: ' A camera could appear in more than one record.' },
    { o: 'o10', t: 'split', sel: '#entry-split', el: true },
    { o: 'o10', t: 'T150–151', sel: '.number-split > p', el: true }
  ];
  const V3_ALTS = [
    { id: 'v3', tab: 'V3', name: 'The whole page', choice: { o6: 'a', o9: 'a', o11: 'a' }, anchor: '.opening', open: false,
      idea: 'The whole page with your selections: 1 A refined; 2 and 3 as on the live site; 4 A with the drawing as the source; 5 B refined; 7 A corrected; 8 A; 10 A strengthened. For 6, 9 and 11 it shows the first new alternative; the tabs after it show each alternative in place.' },
    { id: 'v3o6a', tab: '6 A', name: 'Aligned on the moment', choice: { o6: 'a', o9: 'a', o11: 'a' }, anchor: '.elevator', open: false,
      idea: 'Both moments are aligned on one dotted rule: the moment the camera came to mind. 1 May: a line already under way, with no beginning, ends at the rule. 18 Sep: nothing before the rule. After it, both are empty. The difference between interruption and anticipation lies entirely before the moment.' },
    { id: 'v3o6b', tab: '6 B', name: 'The only mark', choice: { o6: 'b', o9: 'a', o11: 'a' }, anchor: '.elevator', open: false,
      idea: 'Each column gets a line for what I did, at the same height. On 1 May it is under way and stops; the account below it was written later. On 18 Sep the line holds no action, only my handwriting: the record is the one mark the withheld action left.' },
    { id: 'v3o6c', tab: '6 C', name: 'Words in register', choice: { o6: 'c', o9: 'a', o11: 'a' }, anchor: '.elevator', open: false,
      idea: 'No drawn marks. The two existing sequences are set in one table, aligned on "the moment". Under "before", 1 May has "I was doing something"; 18 Sep has white space. The empty cell is the action that never began.' },
    { id: 'v3o9a', tab: '9 A', name: 'Into the audit', choice: { o6: 'a', o9: 'a', o11: 'a' }, anchor: '#journey-look', open: true,
      idea: 'No tram section. Its essentials go into the audit route: the three outbound stretches are already there, and at the last step the 25 counted coming back appear as one boxed count under a bracket over the whole tram stretch, with "rest of the way back: not recorded". The ruler above carries the same. G-007 to G-010 still open their records.' },
    { id: 'v3o9b', tab: '9 B', name: 'Counted, and knowing where', choice: { o6: 'a', o9: 'b', o11: 'a' }, anchor: '#tram', open: true,
      idea: 'One track, drawn once. Both rides were counted from the right-hand window, so they faced opposite sides of the street: going out above the track, coming back below (an inference, labelled as such). A bracket under each count shows how precisely I know where: three short brackets going out, one bracket for the whole stretch coming back. The 25 sit in a dashed field, “somewhere along the whole stretch”.' },
    { id: 'v3o11a', tab: '11 A', name: 'Inside its view', choice: { o6: 'a', o9: 'a', o11: 'a' }, anchor: '#ending', open: true,
      idea: 'My drawing of a camera, small, beside the last sentence. Two hairlines open from its lens. The only thing inside its field is the sentence: "I cannot see the images it may have made of me."' },
    { id: 'v3o11b', tab: '11 B', name: 'Two directions', choice: { o6: 'a', o9: 'a', o11: 'b' }, anchor: '#ending', open: true,
      idea: 'Two lines between "me" and "the cameras". From me to them, a solid arrow that arrives and carries the site’s rings and ticks: what I recorded. From them to me, a dotted line that ends before it reaches me: what they may have recorded, out of my reach.' },
    { id: 'v3o11c', tab: '11 C', name: 'Seventy, and a row I cannot fill', choice: { o6: 'a', o9: 'a', o11: 'c' }, anchor: '#ending', open: true,
      idea: 'The 70 ticks of 16 October, in tens: cameras I found and counted. Under them, a dotted row of the same length that holds nothing: images of me any of them may have made, “not known to me”. The count exists in one direction only.' }
  ];

  const V3_KEEPS = 'Every handwritten excerpt and drawing, the chapter order, chapters 02 (first pass and date strip) exactly as on the live site, the three moving cards, the matrix, the three moments elsewhere, the records table, all record and group pop-ups, every interaction instruction that is still needed, and every sentence that carries method or a caveat not shown elsewhere.';
  const V3_DETAIL = {
    v3: { refs: ['fa', 'calle', 'onuoha'], papers: ['gleicher', 'songszafir', 'hullman'],
      why: 'Each graphic carries a relation the prose used to explain: 30 days against one more day (01), one drawing as the source of three records (02), a log whose columns empty and whose rule is dated (03), a walk that grows a ruler (04), two layers on one route (05). Text that only restated a graphic is removed; text that carries voice, method or a caveat stays.',
      motion: 'Four transitions, each started by the reader or by reaching it once: the records arriving in the opening strip (≈2 s, once), the three lines drawing from the camera (02, once), the diary days receding when you press Look Again (0.6 s), and the three layers of chapter 05 (buttons). Under reduced motion every state is shown without transition.',
      risk: 'All new wording is a proposal for your decision: “My diary recorded what I noticed, not what I missed.”, the ledger foot, the three captions of chapter 05, the ruler key and the tram inference note. Nothing is a percentage or ratio of 13 and 70.',
      keeps: V3_KEEPS },
    v3o6a: { refs: ['whiteread', 'cage'], papers: [], why: 'Interruption and anticipation differ only in what precedes the moment. Aligning on the moment makes that the one visible difference; the right half is identical because both ended in not acting.', motion: 'None.', risk: 'The fading line must not read as a duration; the key says “Order only”. Proposed key wording.', keeps: 'The lede’s first two sentences (T69–70), the recollection with its PRE-001 tag and caption, the E-006 scan and transcription, the foot.' },
    v3o6b: { refs: ['rauschenberg', 'magid'], papers: [], why: 'It joins the two distinctions she asked to keep: interruption versus anticipation (a line that stops, a line that never holds an action) and recollection versus record (the 1 May account sits under its line, written later; the 18 Sep handwriting sits on its line, written that day).', motion: 'None.', risk: 'The scan is moved, not altered. The column key is proposed wording and may be too long; it can be cut to its last sentence.', keeps: 'Both sequences, all documents and captions.' },
    v3o6c: { refs: ['whiteread', 'perec'], papers: [], why: 'Only the words already on the site, set in register. The empty “before” cell of 18 Sep is the absent action, framed by the cell above it.', motion: 'None.', risk: 'Closest to the original; the least graphic of the three.', keeps: 'All documents; the sequence words move into the table.' },
    v3o9a: { refs: ['nyclu', 'onuoha'], papers: ['songszafir'], why: 'What the tram section adds beyond the route is one fact: the return was counted, not located. That fact is drawn where the route is: a whole-stretch bracket and a boxed count, kept off the line. Missing positions are labelled as missing, never shown as zero.', motion: 'Appears at the last step of the walk.', risk: 'Removes the tram drawing and its stop names. The right-hand window is still in the G-007 to G-010 pop-ups.', keeps: 'All four tram groups and their records, the counts, the return caveat.' },
    v3o9b: { refs: ['fa', 'ruscha'], papers: ['songszafir', 'gleicher'], why: 'The asymmetry is between counting and knowing where. Bracket width is the precision of location: three short brackets going out, one long one coming back. The two sides of the street follow from “right-hand window” in both directions; the figure says this is an inference.', motion: 'None.', risk: 'Medium: the sides of the street are inferred, not recorded. If you prefer not to show an inference, the bands can be labelled only “going out” and “coming back”.', keeps: 'The heading, T122, T123, T128 and all group records.' },
    v3o11a: { refs: ['farocki', 'paglen', 'magid'], papers: [], why: 'Documentary evidence of a camera (my drawing) without its view. Its field holds no image, only the sentence about not seeing it.', motion: 'None.', risk: 'The field lines must stay faint so they do not become a surveillance cone. The drawing appears a third time on the page (02, 05, 06).', keeps: 'All ending text.' },
    v3o11b: { refs: ['calle', 'steyerl'], papers: [], why: 'The asymmetry of visibility as structure: one direction carries the site’s marks (a record exists); the other is drawn but ends before it reaches me. No image is shown or implied; “if any” is kept.', motion: 'None.', risk: 'Diagrams of direction can feel schematic; this is the most explanatory of the three.', keeps: 'All ending text.' },
    v3o11c: { refs: ['onuoha', 'magid'], papers: [], why: 'Inventory as structure: what I can count (70 cameras) against what I cannot (their images of me). The empty row has a precise function and a precise label.', motion: 'None.', risk: 'The equal row length could be read as one image per camera; the label “if any” and “not known to me” must stay.', keeps: 'All ending text.' }
  };

  /* ================= V4: after the author's V3 decisions ================= */
  const V4_REPLACES = V3_REPLACES.filter((r) => !['o9'].includes(r.o) && !['T79', 'T84', 'T139'].includes(r.t)).concat([
    // 05: the numbers move to their layers; the same sentence as V3 goes from under 13 (the drawing on the route shows it)
    { o: 'o10', t: 'T139', sel: '.rv4-n13 .method', text: ' A camera could appear in more than one record.' },
    // 05: the units now stand beside their layers; the caption keeps the caveat about the two totals
    { o: 'o10', t: 'T154–156', sel: '.compare-cap', text: 'The same route, with both records on it for the first time. One dot is one camera record, and several records can be about the same camera. One tick is one camera I recorded during the audit. ' },
    // 04 · tram, F: one figure; the sentences it now shows go
    { o: 'o9', c: ['f'], t: 'T124–125', sel: '.tram-intro', text: ' The diagram shows what I could see from the tram in each direction. On the way out, I recorded counts by stretch. On the way back, I recorded only a total.' },
    { o: 'o9', c: ['f'], t: 'diagram', sel: '#tram-graphic', el: true },
    { o: 'o9', c: ['f'], t: 'T126–128', sel: '.tram-foot', el: true },
    // 04 · tram, R: the standalone section goes; its data stays in the audit route, the ruler, chapter 05 and G-007 to G-010
    { o: 'o9', c: ['r'], t: 'T120–128', sel: '#tram', el: true }
  ]);
  const V4_KEEPS = 'Everything you settled in V3, unchanged: 01 A, 02 and 03 as on the live site, 02 A with the drawing as the source of the three lines, the ledger, the gate with “My diary recorded what I noticed, not what I missed.”, the ruler. Every handwritten excerpt, the recollection and its caption, the matrix, the records table, all record and group pop-ups, and every sentence carrying a caveat.';
  const V4_ALTS = [
    { id: 'v4', tab: 'V4', name: 'The whole page', choice: { o9: 'f' }, anchor: '.opening', open: false,
      idea: 'Your decisions applied together. 6 A refined: the documents sit inside the alignment. Tram: one new figure, the same ticks in two states. 05: the two numbers stand against their own layer of the route; the drawing there is mirrored. Ending: your photograph, with the closing sentence and credit under it. Labels trimmed where a graphic already says the same.',
      refs: [], papers: [],
      why: 'Each graphic now has one job. 02: which records are one camera. 03: when and where I recorded (ledger), and what came before the moment (elevator). 04: how much of the route I found, and how precisely each count is placed. 05: where each method found things, under two numbers that name their units. 06: the phenomenon in the world.',
      motion: 'As V3. The tram figure and the photograph have none.',
      risk: 'Proposed wording for your decision: the ledger annotation, the tram caption and labels, “show alone”, “one camera, three records”, “Order only: I recorded no durations.” The overlay on the photograph was tested and not used (see V4.md).',
      keeps: V4_KEEPS },
    { id: 'v4t', tab: 'V4, no tram section', name: 'Without the tram section', choice: { o9: 'r' }, anchor: '#journey-look', open: true,
      idea: 'The same page without the standalone tram section. What it showed remains in three places: the audit route (7 · 1 · 13 going out, and the “Coming back” step), the ruler (“back”: 25 under one bracket), and chapter 05, where the 25 lie loose over the tram stretch.',
      refs: [], papers: [],
      why: 'A shorter page. The difference in how precisely the two rides were recorded is still visible where the audit is told.',
      motion: 'As V4.', risk: 'Loses the heading and the one sentence that the rides were counted from the right-hand window; that detail stays in the G-007 to G-010 pop-ups.', keeps: V4_KEEPS }
  ];

  /* ================= Final: the author's final selections on V4 ================= */
  const O2B = [{ o: 'o2', t: 'T22', sel: '#first-pass .chapter-lede', text: 'The map arranges them by place, although they come from different days.' }, { o: 'o2', t: 'T28', sel: '#journey-first .stage-note', el: true }, { o: 'o2', t: 'T33', sel: '#strip-note', re: 'This section’s camera records were made on \\d+ different days?\\.' }, { o: 'o2', t: 'T34', sel: '#strip-note', text: 'Moving along the route is not moving through time.' }];
  const O9B = [{ o: 'o9', t: 'T122–125', sel: '.tram-intro', el: true, with: 'Counted from inside tram 4/6: going out above the track, coming back below.' }, { o: 'o9', t: 'T126–128', sel: '.tram-foot', el: true }];
  const FINAL_ALT = { id: 'final', tab: 'Final', name: 'The whole page', choice: { o2: 'b', o9: 'b' }, anchor: '.opening', open: false, refs: [], papers: [],
    idea: 'Your final selections, assembled: 1 A, 2 B (one route per day), 3 as on the live site, 4 A, 5 B refined, 6 A refined, 7 A corrected, 8 A, 9 B (one track, two passes), 10 the V4 comparison, 11 your new photograph with the closing sentence on its open lower-right wall.',
    why: 'Each graphic has one job; nothing settled is reopened.', motion: 'As V4.', risk: 'For your final visual approval.', keeps: V4_KEEPS };
  FINAL_ALT.replaces = V4_REPLACES.filter((r) => !r.c).concat(O2B, O9B);

  const OPPS = [
    {
      id: 'o1', chapter: '01 · Opening', title: 'The two methods', anchor: '.two-keys', open: false,
      question: 'The two key paragraphs explain how the diary and the afternoon were recorded. Can the two keys show this instead?',
      alts: [
        { id: 'o1a', name: 'Two strips', refs: ['darboven', 'neurath', 'nyclu'], papers: ['tversky'],
          idea: 'Under "30 days", a strip of 30 day cells. The 21 records arrive on their days: rings on the route line, grey dashed rings beside it. Under "1 afternoon", a single cell that fills with 70 ticks in tens.',
          why: 'The dates, "whenever", "wherever" and "not every day" are all visible in the strip: blank days stay blank and away records sit off the line. The tick is named by its method ("found by looking"), so "not a census" is part of the unit.',
          motion: 'The rings appear day by day (≈2 s) the first time the keys come into view. Static under reduced motion.',
          risk: 'Low. Only dates and counts already in the data. The 70 ticks carry no positions here.',
          replaces: [
            { t: 'T9', sel: K1, text: '16 September to 15 October 2026.' },
            { t: 'T10', sel: K1, text: 'Whenever I noticed a camera, or remembered one, I logged the moment: where I was, what I was doing, and how I reacted, when I could tell.' },
            { t: 'T11', sel: K1, text: 'I logged these moments wherever they happened, and I didn’t travel the route every day.' },
            { t: 'T14', sel: K2, text: '16 October 2026.' },
            { t: 'T15', sel: K2, text: 'I went along the same route and back, deliberately looking for cameras I hadn’t noticed before.' },
            { t: 'T17', sel: K2, text: 'I noted what I found; it was not a census of every camera.' }
          ], keeps: 'T16 stays as the one line of voice ("I wanted to see what would come into view…").' },
        { id: 'o1b', name: 'The route assembles itself', refs: ['acconci', 'kawara'], papers: ['heer', 'tversky'],
          idea: 'The opening route drawing becomes a short sequence. A date counter runs from 16 Sep to 15 Oct, and each record lands on its section (or in an "away" field). The counter then jumps to 16 Oct, ticks appear below the line section by section, and the 25 from the tram back arrive as one bracketed block.',
          why: 'The reader watches the two methods happen on the same line, one slowly over 30 days and one in a single pass, before reading anything. The motion matches the subject: time really passes.',
          motion: '≈9 s in total, once on entering the view, with a Replay control. Under reduced motion the final state is shown.',
          risk: 'Medium. A single sweep could suggest every tick has a position. Mitigated by drawing the 4 unplaced ticks dashed and the 25 as one block, exactly as in chapter 04.',
          replaces: [
            { t: 'T9', sel: K1, text: '16 September to 15 October 2026.' },
            { t: 'T10', sel: K1, text: 'Whenever I noticed a camera, or remembered one, I logged the moment: where I was, what I was doing, and how I reacted, when I could tell.' },
            { t: 'T11', sel: K1, text: 'I logged these moments wherever they happened, and I didn’t travel the route every day.' },
            { t: 'T14', sel: K2, text: '16 October 2026.' },
            { t: 'T15', sel: K2, text: 'I went along the same route and back, deliberately looking for cameras I hadn’t noticed before.' },
            { t: 'T17', sel: K2, text: 'I noted what I found; it was not a census of every camera.' }
          ], keeps: 'T16 stays.' },
        { id: 'o1c', name: 'Glyph key only', refs: ['deardata', 'cardew'], papers: [],
          idea: 'Each paragraph is reduced to the mark it introduces: a ring with "a moment I noticed or remembered a camera" and the dates, a tick with "a camera I found by looking" and the date. Nothing moves.',
          why: 'The most restrained option. The rest of the site then reads these two marks without further explanation.',
          motion: 'None.', risk: 'Low. "Wherever" and "not every day" are no longer stated here; chapter 03 shows them.',
          replaces: [
            { t: 'T9–T11', sel: K1, el: true, with: 'a moment I noticed or remembered a camera · 16 Sep – 15 Oct 2026' },
            { t: 'T14–T17', sel: K2, el: true, with: 'a camera I found by looking · 16 Oct 2026' }
          ], keeps: 'Nothing else changes.' }
      ]
    },
    {
      id: 'o2', chapter: '02 · First pass', title: 'Place is not time', anchor: '#journey-first', open: false,
      question: 'The walk orders the records by place, but they come from different days. This is said four times (T22, T28 and T33–34 on every step). Note: the date strip already lights the section’s days; the sentences repeat what the strip shows.',
      alts: [
        { id: 'o2a', name: 'Time trace', refs: ['posavec', 'kawara'], papers: ['heer'],
          idea: 'Under the date strip, a small grid: nine rows (the sections, home at the top) by 30 days. Each on-route record is a ring at its section and day. As the walker moves, one line connects the rings in walking order, and it jumps back and forth across the days.',
          why: 'The line goes forward in place while it zigzags in time. "Moving along the route is not moving through time" becomes a shape.',
          motion: 'The trace grows with the walker (scroll-driven, like the existing journey). It is static and complete under reduced motion.',
          risk: 'Low. It uses only section and date, and connects rings in route order, which is an order, not a trip.',
          replaces: [
            { t: 'T22', sel: '#first-pass .chapter-lede', text: 'The map arranges them by place, although they come from different days.' },
            { t: 'T28', sel: '#journey-first .stage-note', el: true },
            { t: 'T33', sel: '#strip-note', re: 'This section’s camera records were made on \\d+ different days?\\.' },
            { t: 'T34', sel: '#strip-note', text: 'Moving along the route is not moving through time.' }
          ], keeps: 'The strip and its lit days stay as they are.' },
        { id: 'o2b', name: 'One route per day', refs: ['kawara', 'darboven'], papers: [],
          idea: 'Above the walk, a row of twelve identical miniature routes, one for each diary day with an on-route record, each showing only that day’s rings. Selecting one opens that day’s records.',
          why: 'Repetition of the same frame does the work: each miniature is "a day", so the main map below reads as all days folded onto one route.',
          motion: 'None. Hovering or focusing a miniature lights the same records on the main map.',
          risk: 'Low. Days without an on-route record are not drawn, and the row is labelled as "days with a record on the route".',
          replaces: [
            { t: 'T22', sel: '#first-pass .chapter-lede', text: 'The map arranges them by place, although they come from different days.' },
            { t: 'T28', sel: '#journey-first .stage-note', el: true },
            { t: 'T33', sel: '#strip-note', re: 'This section’s camera records were made on \\d+ different days?\\.' },
            { t: 'T34', sel: '#strip-note', text: 'Moving along the route is not moving through time.' }
          ], keeps: 'The date strip stays.' }
      ]
    },
    {
      id: 'o3', chapter: '02 · First pass', title: 'One key instead of repeated caveats', anchor: '#journey-first', open: false,
      question: '"One record is not one camera" and "no record is not no camera" are explained in the lede, the key, a hidden duplicate, the figure note and on every empty section. Can the marks carry them?',
      alts: [
        { id: 'o3a', name: 'Open bands and one key', refs: ['deardata', 'onuoha', 'steyerl'], papers: ['hullman'],
          idea: 'Sections with no record get a dashed outline band on the map, an empty container. The key defines three marks once: the ring (a moment, not a camera), the dashed band (nothing recorded, not nothing there) and the schematic line (order, not distance).',
          why: 'The caveat sits on the mark, where misreading would happen, and the panel only needs to say "No record."',
          motion: 'None.', risk: 'Low. The key carries the same three caveats, in fewer words.',
          replaces: [
            { t: 'T21', sel: '#first-pass .chapter-lede', text: 'Each dot is one camera record made at a place on it: all 13, whether I was commuting or there for another reason, and however I noticed.' },
            { t: 'T23–24', sel: '#first-pass .key-flow', el: true },
            { t: 'T26–27', sel: '#legend-first .lg-key-text', el: true },
            { t: 'T35–38', sel: '#first-pass > .figure-note', el: true },
            { t: '×5 panel', sel: '#sec-count', text: 'No camera record here. That doesn’t mean there was no camera.', with: 'No record.' }
          ], keeps: 'The label "ONE DOT = ONE CAMERA RECORD" stays.' },
        { id: 'o3b', name: 'Typed rests', refs: ['cage', 'cardew'], papers: [],
          idea: 'Where nothing was recorded, a short typed dash sits on the line at the height of the rings, as a rest. The key reads "— nothing recorded here".',
          why: 'Typographic rather than spatial: the absence is a written mark in the row of records, measured like the rings.',
          motion: 'None.', risk: 'Low. A dash may be read as "zero"; the key says "nothing recorded".',
          replaces: [
            { t: 'T21', sel: '#first-pass .chapter-lede', text: 'Each dot is one camera record made at a place on it: all 13, whether I was commuting or there for another reason, and however I noticed.' },
            { t: 'T23–24', sel: '#first-pass .key-flow', el: true },
            { t: 'T26–27', sel: '#legend-first .lg-key-text', el: true },
            { t: 'T35–38', sel: '#first-pass > .figure-note', el: true },
            { t: '×5 panel', sel: '#sec-count', text: 'No camera record here. That doesn’t mean there was no camera.', with: '— No record.' }
          ], keeps: 'Same as A.' }
      ]
    },
    {
      id: 'o4', chapter: '02 · First pass', title: 'One camera, three records', anchor: '.moving', open: false,
      question: 'The three cards already tell the story. Can the relation "three moments → one camera" be drawn, so the lede and most of the footnote can go?',
      alts: [
        { id: 'o4a', name: 'Convergence', refs: ['neurath', 'fa'], papers: ['bostock'],
          idea: 'A 30-day axis with the five near-home rings on their dates. Three leaders run from the 16, 20 and 30 Sep rings to a single tick (one camera). The 7 and 10 Oct rings stay unjoined, labelled "not linked in my notes".',
          why: 'It uses the site’s own grammar (ring = moment, tick = camera) to show many-to-one, and shows the two unlinked records as visibly unlinked.',
          motion: 'The three leaders draw in once, in date order.', risk: 'Low. It reproduces the author’s own linking and nothing more.',
          replaces: [
            { t: 'T42–43', sel: '.moving .moving-lede', el: true },
            { t: 'T45', sel: '.moving .moving-foot', text: 'The other two records near home, on 7 and 10 October, stay separate dots: my notes don’t link them to this camera.' }
          ], keeps: 'The cards and "Paraphrased from my diary." stay.' },
        { id: 'o4b', name: 'Same place, three returns', refs: ['klett', 'huebler'], papers: [],
          idea: 'The three cards are restacked as three identical strips of the near-home stretch, the ring always at the same spot. Only the date and the diary note change from row to row.',
          why: 'Holding the frame constant makes "the same camera" self-evident. Change appears only in what she noticed.',
          motion: 'None.', risk: 'Low. The ring’s position within the stretch is schematic and identical by design, which is stated in the key line.',
          replaces: [
            { t: 'T42–43', sel: '.moving .moving-lede', el: true }
          ], keeps: 'The footnote stays.' }
      ]
    },
    {
      id: 'o5', chapter: '03 · The diary', title: 'The diary and its narrowing', anchor: '#diary', open: false,
      question: 'The lede explains that the study started citywide and narrowed to the route; the calendar caption explains blank days. The data itself shows both: all 8 away records fall on 16–19 Sep. No decision date may be invented.',
      alts: [
        { id: 'o5a', name: 'Four arrangements', refs: ['fa'], papers: ['heer', 'bostock'],
          idea: 'The 21 rings move between four arrangements: by day; by day in two lanes (away / on my route); the same with the 27 Sep method change and the E-016 handwriting in place; and onto the route.',
          why: 'Object constancy: the same 21 marks are re-sorted, so the reader sees the away lane stop filling after 19 Sep, without being told.',
          motion: 'A staged transition between arrangements (about 0.7 s), plus "Replay the 30 days". Instant under reduced motion.',
          risk: 'Medium. The arrangement must not read 19 Sep as a decision. It says only "last record away from my route" (a fact).',
          replaces: [
            { t: 'T48', sel: '#diary .chapter-head', text: 'When I started this project, I thought I’d document the cameras I noticed wherever I went in Budapest.' },
            { t: 'T50', sel: '#diary .chapter-head', text: 'The diary keeps all 21 camera records from those thirty days.' },
            { t: 'T51', sel: '#diary .chapter-head', text: 'Thirteen were made on the route I eventually chose.' },
            { t: 'T52', sel: '#diary .chapter-head', text: 'The other eight were made elsewhere in Budapest and aren’t included in the comparison with the audit.' },
            { t: 'T53', sel: '#diary .chapter-head', text: 'Select any dot to read the record.' },
            { t: 'calendar', sel: '#diary .calendar-fig', el: true },
            { t: 'T64', sel: '.away-lede', text: 'Eight of the 21 camera records happened away from my route, so they aren’t on the map.' }
          ], keeps: 'T49 (why the route was chosen) stays: it is reasoning, not data. The 27 Sep note moves into the graphic unchanged.' },
        { id: 'o5b', name: 'The ledger', refs: ['perec', 'darboven'], papers: [],
          idea: 'The diary as a typed log: 30 rows, one per day, so blank days keep their place. Two columns, "away" and "on my route", hold the rings, followed by section, how noticed and reaction. A rule marks 27 Sep.',
          why: 'The away column visibly empties after 19 Sep, and blank rows are blank days. The log form shows the method change as a change in the log.',
          motion: 'None. Rows are buttons that open the record.',
          risk: 'Low. Uses only public fields. It does not show what was or wasn’t written before 27 Sep (open question Q3); the rule repeats the existing note.',
          replaces: [
            { t: 'T48', sel: '#diary .chapter-head', text: 'When I started this project, I thought I’d document the cameras I noticed wherever I went in Budapest.' },
            { t: 'T50', sel: '#diary .chapter-head', text: 'The diary keeps all 21 camera records from those thirty days.' },
            { t: 'T51', sel: '#diary .chapter-head', text: 'Thirteen were made on the route I eventually chose.' },
            { t: 'T52', sel: '#diary .chapter-head', text: 'The other eight were made elsewhere in Budapest and aren’t included in the comparison with the audit.' },
            { t: 'T53', sel: '#diary .chapter-head', text: 'Select any dot to read the record.' },
            { t: 'calendar', sel: '#diary .calendar-fig', el: true },
            { t: 'T64', sel: '.away-lede', text: 'Eight of the 21 camera records happened away from my route, so they aren’t on the map.' }
          ], keeps: 'T49 stays.' },
        { id: 'o5c', name: 'Thirty days, replayed', refs: ['huebler', 'darboven'], papers: ['tversky'],
          idea: 'The existing calendar stays and gains "Play the 30 days". Days fill one by one, and two typed tallies grow underneath: "on my route" and "away". The away tally stops growing on 19 Sep while the days keep coming.',
          why: 'The fixed frame and the stated pace make the change in recording practice something the reader sees happen.',
          motion: '30 days in about 6 s, on request only. Static complete calendar otherwise.',
          risk: 'Low. The tallies are counts of records, labelled as such.',
          replaces: [
            { t: 'T48', sel: '#diary .chapter-head', text: 'When I started this project, I thought I’d document the cameras I noticed wherever I went in Budapest.' },
            { t: 'T50', sel: '#diary .chapter-head', text: 'The diary keeps all 21 camera records from those thirty days.' },
            { t: 'T51', sel: '#diary .chapter-head', text: 'Thirteen were made on the route I eventually chose.' },
            { t: 'T52', sel: '#diary .chapter-head', text: 'The other eight were made elsewhere in Budapest and aren’t included in the comparison with the audit.' },
            { t: 'T54–55', sel: '#diary .calendar-fig figcaption', text: 'A blank day means I recorded nothing that day. It doesn’t mean I saw no cameras or didn’t travel.', with: 'blank = nothing recorded' }
          ], keeps: 'T49 and the calendar stay.' }
      ]
    },
    {
      id: 'o6', chapter: '03 · The diary', title: 'Same elevator, two moments', anchor: '.elevator', open: false,
      question: 'The lede and the two arrow sequences say the same thing twice. The moments are about an action stopped and an action withheld, which is hard to draw and easy to over-explain.',
      alts: [
        { id: 'o6a', name: 'Two lines, one rest', refs: ['cage', 'sunkim'], papers: [],
          idea: 'Two parallel typed lines of the same length. 1 May: a solid stretch ("doing something"), a mark ("looked up"), a double bar ("stopped"). 18 Sep: a mark ("remembered"), then the line is not drawn, only a bracket ("held back before starting"). Labelled "order, not duration".',
          why: 'The withheld action becomes a measured gap in a line, notated as precisely as the action in the first line.',
          motion: 'None.', risk: 'Low, but the gap must not be read as a duration; the label says so.',
          replaces: [
            { t: 'T69–71', sel: '.elevator .elevator-lede', el: true },
            { t: 'T79', sel: '.moment-recollection .sequence', el: true },
            { t: 'T84', sel: '.elevator-pair .moment:nth-child(2) .sequence', el: true }
          ], keeps: 'The recollection, the diary scan, the PRE-001 caveat and the foot stay.' },
        { id: 'o6b', name: 'The empty frame', refs: ['mccloud'], papers: [],
          idea: 'Two rows of hairline frames. 1 May: [doing something] [looked up] [stopped]. 18 Sep: [remembered the camera] and an empty dashed frame, labelled "not done".',
          why: 'Closure: the reader fills the frame that never happened, which is exactly the content of E-006.',
          motion: 'None.', risk: 'Low. The empty frame is labelled, so nothing is invented.',
          replaces: [
            { t: 'T69–71', sel: '.elevator .elevator-lede', el: true },
            { t: 'T79', sel: '.moment-recollection .sequence', el: true },
            { t: 'T84', sel: '.elevator-pair .moment:nth-child(2) .sequence', el: true }
          ], keeps: 'Same as A.' }
      ]
    },
    {
      id: 'o7', chapter: '04 · Look Again', title: 'The gate', anchor: '#look-gate', open: false,
      question: 'Four sentences retell the diary and the instruction explains the button. The E-016 handwriting just above already asks the turning question.',
      alts: [
        { id: 'o7a', name: 'Thirty days fold into one afternoon', refs: ['huebler'], papers: ['tversky', 'heer'],
          idea: 'Above the button, the diary’s 30-day strip with its rings. Pressing Look Again folds the strip into one cell, "16 Oct", before the audit opens.',
          why: 'The change of method (time-spread noticing → one deliberate pass) is a real change in time, so the motion is congruent with it.',
          motion: '≈0.8 s fold on press. Instant under reduced motion.', risk: 'Low.',
          replaces: [
            { t: 'T94', sel: '.gate-body', text: 'For thirty days, I wrote down the moments when a camera caught my eye as I went about my day.' },
            { t: 'T95', sel: '.gate-body', text: 'That told me what I happened to notice.' },
            { t: 'T97', sel: '.gate-body', text: 'On 16 October, I went back along the same route and looked for cameras on purpose.' },
            { t: 'T98–99', sel: '#gate-instruction', el: true }
          ], keeps: 'T96 stays: "It couldn’t tell me what I’d passed without seeing." The instruction stays available to screen readers.' },
        { id: 'o7b', name: 'Her question is the hinge', refs: ['perec'], papers: ['segel'],
          idea: 'The gate text is removed. The E-016 diary scan moves directly above the button, so the last handwritten line, "Is that still noticing by chance?", leads straight into "Look Again →".',
          why: 'The author’s own question does the work of four explanatory sentences.',
          motion: 'None.', risk: 'Low. It reorders existing material only.',
          replaces: [
            { t: 'T94–T97', sel: '.gate-body', el: true },
            { t: 'T98–99', sel: '#gate-instruction', el: true }
          ], keeps: 'The heading and the scan with its transcription stay.' },
        { id: 'o7c', name: 'Heading, one line, button', refs: [], papers: [],
          idea: 'Only the heading, T96 and the button remain.', why: 'Control option: how little is needed.', motion: 'None.', risk: 'Low.',
          replaces: [
            { t: 'T94', sel: '.gate-body', text: 'For thirty days, I wrote down the moments when a camera caught my eye as I went about my day.' },
            { t: 'T95', sel: '.gate-body', text: 'That told me what I happened to notice.' },
            { t: 'T97', sel: '.gate-body', text: 'On 16 October, I went back along the same route and looked for cameras on purpose.' },
            { t: 'T98–99', sel: '#gate-instruction', el: true }
          ], keeps: 'T96.' }
      ]
    },
    {
      id: 'o8', chapter: '04 · Look Again', title: 'Revealing the audit, and its absences', anchor: '#journey-look', open: true,
      question: 'A sentence-long tally changes at each step, and "That doesn’t mean there was no camera." recurs three times. The way back is described in a sentence that is the section’s most important caveat.',
      alts: [
        { id: 'o8a', name: 'A ruler of found cameras', refs: ['amnesty', 'neurath', 'nyclu'], papers: [],
          idea: 'The tally becomes a ruler: 70 faint slots in tens, which fill with ink as each section is revealed. The unplaced four fill dashed, and the 25 from the tram back fill as one bracketed block. It is labelled "cameras found that afternoon".',
          why: 'The count is shown as a container being filled by the walk, with the scope in its label, not as a share of all cameras.',
          motion: 'Slots fill with the walker.', risk: 'Low. The container is "found that afternoon" and is explicitly not all cameras.',
          replaces: [
            { t: 'tally ×9', sel: '#look-tally', re: 'Revealed so far: .*' },
            { t: 'T106', sel: '#journey-look .stage-note', el: true },
            { t: '×3 panel', sel: '#look-recorded', text: ' That doesn’t mean there was no camera.' }
          ], keeps: 'The panel’s group lines and the return sentence stay.' },
        { id: 'o8b', name: 'Section ledger', refs: ['sccp', 'perec'], papers: [],
          idea: 'Beside the route, a small typed ledger of the sections in walking order. Each row fills with that section’s ticks, or a box (looked, nothing new), as the walker reaches it, with the "not placed" row and the "tram back" row at the end.',
          why: 'Walking order made into a list: the reader sees the audit accumulate as a survey in the order it was made.',
          motion: 'Rows fill with the walker.', risk: 'Low.',
          replaces: [
            { t: 'tally ×9', sel: '#look-tally', re: 'Revealed so far: .*' },
            { t: 'T106', sel: '#journey-look .stage-note', el: true },
            { t: '×3 panel', sel: '#look-recorded', text: ' That doesn’t mean there was no camera.' }
          ], keeps: 'The return sentence stays.' },
        { id: 'o8c', name: 'Absences drawn', refs: ['onuoha', 'steyerl', 'cage'], papers: ['hullman'],
          idea: 'At the last step the way back is drawn: a second, thin line under the route only along the tram stretch, with the 25 as one block. Everywhere else the return line is simply not drawn, labelled once "rest of the way back: not recorded". The "nothing new" boxes keep only their glyph.',
          why: 'Three different absences, three different marks: the empty band, the box and the missing line. The return caveat becomes visible.',
          motion: 'The return line draws in at the last step.', risk: 'Medium. Must not suggest the return was the same route; only the tram stretch is drawn.',
          replaces: [
            { t: 'return', sel: '#look-recorded', text: 'Apart from the tram, my way back isn’t in my records: it is neither a zero nor part of the 70.' },
            { t: '×3 panel', sel: '#look-recorded', text: ' That doesn’t mean there was no camera.' }
          ], keeps: 'The tally and the figure note stay. The return sentence remains as the screen-reader label of the drawn line.' }
      ]
    },
    {
      id: 'o9', chapter: '04 · Look Again', title: 'The tram, both directions', anchor: '#tram', open: true,
      question: 'The diagram already states "counted by stretch", "one total", "one tick = one camera" and "Individual locations not recorded". The intro and foot say it again.',
      alts: [
        { id: 'o9a', name: 'The diagram speaks', refs: ['nyclu'], papers: ['hullman'],
          idea: 'The diagram is unchanged. The intro is reduced to one scope line, and the foot is removed.',
          why: 'Every removed sentence is already a label inside the diagram.', motion: 'None.', risk: 'Low.',
          replaces: [
            { t: 'T122–125', sel: '.tram-intro', el: true, with: 'Counted from inside tram 4/6, both directions.' },
            { t: 'T126–128', sel: '.tram-foot', el: true }
          ], keeps: 'All diagram labels.' },
        { id: 'o9b', name: 'One track, two passes', refs: ['ruscha', 'fa'], papers: [],
          idea: 'The two rides are redrawn around one shared track. The outward fields (7 · 1 · 13) sit above it, and the return field (25, one undivided block) below it, its arrow pointing back. The bridge crosses both.',
          why: 'It is the same stretch recorded twice, in two ways. The shared spine makes "same place, different method" immediate.',
          motion: 'None.', risk: 'Low. The return field spans the whole stretch with no subdivision.',
          replaces: [
            { t: 'T122–125', sel: '.tram-intro', el: true, with: 'Counted from inside tram 4/6: going out above the track, coming back below.' },
            { t: 'T126–128', sel: '.tram-foot', el: true }
          ], keeps: 'The data and labels, re-laid out.' }
      ]
    },
    {
      id: 'o10', chapter: '05 · The difference', title: '13 and 70', anchor: '#difference', open: true,
      question: 'The chapter restates the units in the lede, both methods, the split, a sentence under the split, and the caption. 13 and 70 must never look like parts of one quantity.',
      alts: [
        { id: 'o10a', name: 'Two frames, two units', refs: ['neurath', 'calle'], papers: ['hullman'],
          idea: 'Under each number, its own frame of marks. 13: three rings joined by a bracket to one tick ("one camera"), then 10 loose rings. 70: ticks in rows of ten, with the 4 unplaced dashed. The frames have different shapes and no shared baseline.',
          why: 'Units are shown, not explained. Different symbols in separate frames cannot be read as a fraction.',
          motion: 'None.', risk: 'Lowest of the three. T143 and T157 stay as text.',
          replaces: [
            { t: 'T134', sel: '#difference .chapter-lede', text: 'The diary counts camera records.' },
            { t: 'T135', sel: '#difference .chapter-lede', text: 'The audit counts distinct cameras.' },
            { t: 'T139', sel: '.numbers .number:nth-child(1) .method', text: 'A camera could appear in more than one record.' },
            { t: 'split', sel: '#entry-split', el: true },
            { t: 'T150–151', sel: '.number-split > p', el: true }
          ], keeps: 'T138, T142, T143 (not every camera), T157 (13 is not a share of 70).' },
        { id: 'o10b', name: 'Blink, don’t overlay', refs: ['blink', 'calle'], papers: ['heer'],
          idea: 'The route comparison shows one record at a time: "the diary" or "the afternoon", in the same frame. A Blink control alternates them; where they differ, the marks jump.',
          why: 'The two records are never superimposed, so they cannot be summed or compared as parts. The shared frame makes the spatial difference (ends vs middle) pop.',
          motion: 'Alternation every 1.4 s on request; manual toggle otherwise. Reduced motion: manual only.',
          risk: 'Low. Loses at-a-glance co-presence; the table remains for side-by-side reading.',
          replaces: [
            { t: 'T154', sel: '.compare-cap', text: 'The same route, with both records on it for the first time.', with: 'The same route, one record at a time.' },
            { t: 'T155', sel: '.compare-cap', text: 'One dot is one camera record, and several records can be about the same camera.' },
            { t: 'T156', sel: '.compare-cap', text: 'One tick is one camera I recorded during the audit.' },
            { t: 'T152–153', sel: '#compare-read', el: true }
          ], keeps: 'T157.' },
        { id: 'o10c', name: 'Annotated overlay', refs: ['fa'], papers: ['hullman', 'segel'],
          idea: 'The existing overlay stays, with two light brackets: over the ends, "the diary gathers here"; over tram, station and walk, "found most here".',
          why: 'The two-sentence reading becomes two short labels on the figure. This is an interpretive frame, so it is the author’s call.',
          motion: 'None.', risk: 'Medium. Annotation is rhetoric (Hullman & Diakopoulos). It states the author’s reading, not a statistic.',
          replaces: [
            { t: 'T152–153', sel: '#compare-read', el: true },
            { t: 'T155', sel: '.compare-cap', text: 'One dot is one camera record, and several records can be about the same camera.' },
            { t: 'T156', sel: '.compare-cap', text: 'One tick is one camera I recorded during the audit.' }
          ], keeps: 'T154, T157.' }
      ]
    },
    {
      id: 'o11', chapter: '06 · Ending', title: 'The ending', anchor: '#ending', open: true,
      question: 'The ending is the author’s voice and no sentence is proposed for removal. The question is whether anything visual belongs here at all.',
      alts: [
        { id: 'o11a', name: 'The empty route', refs: ['acconci'], papers: ['segel'],
          idea: 'Above "Take the same route again", the bare route: line, stops, home and office, no marks, the walker at home.',
          why: 'It closes the martini glass: the reader is handed the unmarked route for their own first pass.',
          motion: 'None.', risk: 'Low.', replaces: [], keeps: 'All ending text.' },
        { id: 'o11b', name: 'The frame she cannot see', refs: ['magid', 'paglen', 'farocki'], papers: [],
          idea: 'Under "I cannot see the images it may have made of me.", one empty hairline frame in a camera’s proportion, with corner marks and no content.',
          why: 'It gives the unseen image a place without depicting or implying any footage.',
          motion: 'None.', risk: 'Medium. It must not suggest that footage exists. It sits directly under "may have made" and has no label.',
          replaces: [], keeps: 'All ending text.' }
      ]
    },
    {
      id: 'final', chapter: 'All chapters · final', title: 'Integrated version, final', anchor: '.opening', open: false, integrated: true, v3: true, v4: true, files: ['v3', 'o2', 'o9', 'v4'],
      modules: [['o1', '01 Opening strips'], ['o2', '02 One route per day'], ['o4', '02 One camera'], ['o5', '03 Ledger'], ['o6', '03 Elevator'], ['o7', '04 Gate'], ['o8', '04 Ruler'], ['o9', '04 Tram'], ['o10', '05 Difference'], ['o11', '06 Ending']],
      question: 'Your final selections, applied together, for your visual approval. Any chapter can be switched back to the live site below.',
      alts: [FINAL_ALT]
    },
    {
      id: 'v4', chapter: 'All chapters · V4 (superseded)', title: 'Integrated narrative, V4', anchor: '.opening', open: false, integrated: true, v3: true, v4: true, files: ['v3', 'v4'],
      modules: [['o1', '01 Opening strips'], ['o4', '02 One camera'], ['o5', '03 Ledger'], ['o6', '03 Elevator'], ['o7', '04 Gate'], ['o8', '04 Ruler'], ['o9', '04 Tram'], ['o10', '05 Difference'], ['o11', '06 Ending']],
      question: 'Your V3 decisions, applied. The second tab is the same page without the standalone tram section, for comparison. Any chapter can be switched back to the live site below.',
      alts: V4_ALTS.map((a) => Object.assign({}, a, { replaces: V4_REPLACES.filter((r) => !r.c || r.c.includes(a.choice[r.o])) }))
    },
    {
      id: 'v3', chapter: 'All chapters · V3 (superseded)', title: 'Integrated narrative, V3', anchor: '.opening', open: false, integrated: true, v3: true,
      modules: [['o1', '01 Opening strips'], ['o4', '02 One camera'], ['o5', '03 Ledger'], ['o6', '03 Elevator'], ['o7', '04 Gate'], ['o8', '04 Ruler'], ['o9', '04 Tram'], ['o10', '05 Difference'], ['o11', '06 Ending']],
      question: 'Your selections from the creative-direction review, applied together. 2 and 3 are the live site. For 6, 9 and 11, each tab shows one new alternative in place on the same page. Any chapter can be switched back to the live site below.',
      alts: V3_ALTS.map((a) => {
        const key = (o) => a.choice[o];
        return Object.assign({ refs: [], papers: [], why: '', motion: '', risk: '', keeps: '' }, V3_DETAIL[a.id] || {}, a, {
          replaces: V3_REPLACES.filter((r) => !r.c || r.c.includes(key(r.o)))
        });
      })
    },
    {
      id: 'int', chapter: 'All chapters · V2 (superseded)', title: 'Integrated narrative, V2', anchor: '#top', open: false, integrated: true,
      question: 'One review version of the whole page, with the refined modules from the creative-direction review applied together. Each chapter can be switched back to the original. The three versions differ only in the ending.',
      alts: INT.map(([id, name, ending, idea]) => ({
        id, name, refs: [], papers: [], ending,
        idea,
        why: 'The page is mostly subtracted, not added to. A mark is introduced where it is first needed and labelled there. Each recurring element shows a new relationship. Where a refined idea did not hold up, the original stays (see INTEGRATED.md).',
        motion: 'Three transitions, all started by the reader: the diary stepper (03), the walk along the route (02, 04) and Look Again. Nothing plays on its own. Under reduced motion every state is shown without transition.',
        risk: 'Proposed wording is marked as such; it is the author’s decision. Two choices of the author are still open: whether the camera drawing may stand for the camera near home, and whether a photograph replaces it in the ending.',
        replaces: INT_REPLACES.filter((r) => !r.e || r.e.includes(ending)),
        keeps: 'Every handwritten excerpt and drawing, the chapter order, the noticing × reaction matrix, the three moments elsewhere, the tram diagram, the records table, all interaction instructions, and every sentence that carries method or a caveat not shown elsewhere.'
      }))
    }
  ];

  return { REFS, PAPERS, OPPS };
})();
