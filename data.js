/*
 * Curated browser dataset for Images of Me, Somewhere.
 * Built by hand from my 30-day diary log (version of 15 Nov 2026) and my 16 October audit records.
 * Deliberately excluded: field notes, reaction notes, activity text, photo file names,
 * home address, venue names near home, workplace name, and every workbook column not listed here.
 * Further reduced for privacy (Dec 2026): clock times are given only as a part of the day
 * (morning <12:00, midday <14:00, afternoon <18:00, evening <22:00, night); companions are not named;
 * health details, a regular venue and identifying landmarks near home are generalized.
 * Record ids are chronological, so they give the order of records within a day.
 * "summary" and "doing" texts are short paraphrases of my own diary notes, written for this site;
 * summaries are labelled as paraphrases in the interface.
 */
window.IOMS = (function () {
  const sections = [
    { id: 'S01', name: 'Near home', short: 'Near home', w: 1.1, mode: 'walk' },
    { id: 'S02', name: 'Walk to Mechwart liget', short: 'Walk', w: 0.9, mode: 'walk' },
    { id: 'S03', name: 'Tram 4/6, Mechwart liget to Nyugati pályaudvar', short: 'Tram 4/6', w: 3.9, mode: 'tram',
      parts: [ { id: 'before', name: 'before Margaret Bridge', a: 0, b: 0.42 },
               { id: 'bridge', name: 'on Margaret Bridge', a: 0.42, b: 0.58 },
               { id: 'pest', name: 'Pest side, towards Nyugati', a: 0.58, b: 1 } ] },
    { id: 'S04', name: 'Transfer at Nyugati pályaudvar', short: 'Transfer', w: 0.75, mode: 'transfer' },
    { id: 'S05', name: 'M3 to Dózsa György út', short: 'M3', w: 1.3, mode: 'metro' },
    { id: 'S06', name: 'Dózsa György út station', short: 'Station', w: 0.9, mode: 'walk' },
    { id: 'S07', name: 'Walk to the office', short: 'Walk', w: 0.9, mode: 'walk' },
    { id: 'S08', name: 'Office entrance and lobby', short: 'Lobby', w: 0.7, mode: 'inside' },
    { id: 'S09', name: 'Office elevator area', short: 'Elevator', w: 0.7, mode: 'inside' }
  ];

  // Landmarks: t is a position within a section (0 = start, 1 = end). Order of places only, not distance.
  const landmarks = [
    { name: 'Mechwart liget', section: 'S03', t: 0 },
    { name: 'Margaret Bridge', section: 'S03', t: 0.5, bridge: true },
    { name: 'Jászai Mari tér', section: 'S03', t: 0.66, row: 2 },
    { name: 'Nyugati pályaudvar', section: 'S04', t: 0 },
    { name: 'Dózsa György út', section: 'S06', t: 0 },
    { name: 'Office', section: 'S08', t: 0 }
  ];

  // Original reaction and notice categories are preserved exactly.
  const ACTION_REACTIONS = ['Stopped / inhibited action', 'Inspected / photographed camera'];

  // 21 diary entries, 16 Sep – 15 Oct 2026. part = part of the day. section = route section from DAILY_LOG (null = elsewhere).
  // journey: 'out' = standard commute Home → Office, 'home' = standard commute Office → Home, null = not a commute.
  const entries = [
    { id: 'E-001', doing: 'Walking with someone close to me', date: '2026-09-16', part: 'midday', section: null, place: 'A street in Buda', setting: 'Street', journey: null, mode: 'Accidental', reaction: 'No noticeable reaction', frame: 'Probably yes' },
    { id: 'E-002', doing: 'Walking with someone close to me', date: '2026-09-16', part: 'midday', section: null, place: 'A street in Buda', setting: 'Street', journey: null, mode: 'Active scanning', reaction: 'No noticeable reaction', frame: 'Probably yes' },
    { id: 'E-003', doing: 'Looking at the buildings', date: '2026-09-16', part: 'evening', section: null, place: 'A street in the city centre', setting: 'Street', journey: null, mode: 'Accidental', reaction: 'Self-conscious / tense', frame: 'Unclear', away: 1,
      awayTitle: 'Watched for watching',
      awayInk: [{"src":"assets/ink/e003-away.webp","w":1360,"h":590,"text":"I was admiring the buildings on a busy street and took a photo of a surv. camera. As I was taking the photo, a security guard came over and paid extra attention to me, of course I became a bit tense."}],
      summary: "I was admiring the buildings on a busy street and took a photo of a surv. camera. As I was taking the photo, a security guard came over and paid extra attention to me, of course I became a bit tense." },
    { id: 'E-004', doing: 'At an exhibition, looking at the paintings', date: '2026-09-16', part: 'evening', section: null, place: 'An exhibition in the city centre', setting: 'Cultural venue', journey: null, mode: 'Accidental', reaction: 'Stopped / inhibited action', frame: 'Probably yes', away: 2,
      awayTitle: 'I stopped',
      awayInk: [{"src":"assets/ink/e004-away.webp","w":1360,"h":830,"text":"At an exhibition I was being silly and affectionate with my bf. When I noticed a camera on the wall. I stopped what I was doing."}],
      summary: "At an exhibition I was being silly and affectionate with my bf. When I noticed a camera on the wall. I stopped what I was doing." },
    { id: 'E-005', doing: 'Walking home', date: '2026-09-16', part: 'evening', section: 'S01', place: 'Near home', setting: 'Residential street', journey: null, mode: 'Accidental', reaction: 'Inspected / photographed camera', frame: 'Probably no', movingCamera: 1, handwritten: 'e005', moveNote: 'I notice it, and stop to watch it turn.',
      summary: "Walking home, I noticed a camera I had passed many times without ever seeing it. It turned as the cars went by, and I stopped to watch it." },
    { id: 'E-006', date: '2026-09-18', part: 'morning', section: 'S09', place: 'Office elevator', setting: 'Workplace', journey: 'out', mode: 'Expected / remembered', reaction: 'Stopped / inhibited action', frame: 'Probably yes', handwritten: 'e006' },
    { id: 'E-007', doing: 'Walking with someone close to me', date: '2026-09-18', part: 'afternoon', section: null, place: 'A street in Pest', setting: 'Street', journey: null, mode: 'Accidental', reaction: 'Unsure / hard to separate', frame: 'Unclear' },
    { id: 'E-008', doing: 'Still walking with someone close to me', date: '2026-09-18', part: 'afternoon', section: null, place: 'A street in Pest', setting: 'Street', journey: null, mode: 'Accidental', reaction: 'Self-conscious / tense', frame: 'Probably yes' },
    { id: 'E-009', doing: 'Ordering a drink at the bar', date: '2026-09-18', part: 'night', section: null, place: 'A bar', setting: 'Bar', journey: null, mode: 'Accidental', reaction: 'Self-conscious / tense', frame: 'Probably yes', away: 3,
      awayTitle: 'It reminded me of something',
      awayInk: [{"src":"assets/ink/e009a-away.webp","w":1360,"h":749,"text":"Ordering a drink in a bar, I noticed a small camera behind the bartender. I looked straight into it, almost suspiciously."},{"src":"assets/ink/e009b-away.webp","w":1360,"h":640,"text":"It immediately reminded me of working in a bar, where I would sing, dance and draw silly things whenever I thought no one was watching."},{"src":"assets/ink/e009c-away.webp","w":1360,"h":625,"text":"Remembering the camera above me made these innocent moments suddenly feel exposed and embarrassing."}],
      summary: "Ordering a drink in a bar, I noticed a small camera behind the bartender. I looked straight into it, almost suspiciously. It immediately reminded me of working in a bar, where I would sing, dance and draw silly things whenever I thought no one was watching. Remembering the camera above me made these innocent moments suddenly feel exposed and embarrassing." },
    { id: 'E-010', doing: 'An evening walk with someone close to me', date: '2026-09-19', part: 'evening', section: null, place: 'An evening walk in the Castle District', setting: 'Outdoors', journey: null, mode: 'Accidental', reaction: 'Unsure / hard to separate', frame: 'Unclear' },
    { id: 'E-011', doing: 'Going out for brunch', date: '2026-09-20', part: 'morning', section: 'S01', place: 'Near home', setting: 'Residential street', journey: null, mode: 'Expected / remembered', reaction: 'Self-conscious / tense', frame: 'Probably yes', movingCamera: 2, handwritten: 'e011', moveNote: 'I wonder whether it is pointed at me.',
      summary: "This time I already knew it was there. Because it moved I started to wonder whether it was pointed at me rather than at the street, and I felt a bit self-conscious. I couldn’t know for sure what it was actually doing." },
    { id: 'E-012', doing: 'Leaving work', date: '2026-09-24', part: 'afternoon', section: 'S08', place: 'Office lobby', setting: 'Workplace', journey: 'home', mode: 'Expected / remembered', reaction: 'No noticeable reaction', frame: 'Probably no' },
    { id: 'E-013', doing: 'Going to get lunch', date: '2026-09-28', part: 'morning', section: 'S09', place: 'Office elevator area', setting: 'Workplace', journey: null, mode: 'Accidental', reaction: 'No noticeable reaction', frame: 'Probably yes',
      reviewNote: 'Recorded in the office elevator area. There is a camera inside the cabin and a separate one in the small lobby outside it; this entry is not confirmed as the camera inside the cabin.' },
    { id: 'E-014', doing: 'Going home', date: '2026-09-28', part: 'afternoon', section: 'S06', place: 'Dózsa György út, underpass', setting: 'Station', journey: 'home', mode: 'Accidental', reaction: 'No noticeable reaction', frame: 'Probably yes' },
    { id: 'E-015', doing: 'Going down for a coffee', date: '2026-09-30', part: 'morning', section: 'S01', place: 'Near home', setting: 'Residential street', journey: null, mode: 'Accidental', reaction: 'Amused / curious', frame: 'Probably yes', movingCamera: 3, handwritten: 'e015', moveNote: 'I see two lenses in one housing.',
      summary: "This is the moving camera I mentioned twice, and now I noticed that it was not just one, but two cameras in one. Does that count as a new camera? It is called Hikvision TandemVu, I looked it up." },
    { id: 'E-016', doing: 'Waiting for the tram', date: '2026-10-01', part: 'afternoon', section: 'S03', at: 1.0, place: 'Nyugati pályaudvar, tram stop', setting: 'Tram stop', journey: 'home', mode: 'Accidental', reaction: 'Amused / curious', frame: 'Unclear', handwritten: 'e016' },
    { id: 'E-017', doing: 'Looking at my phone', date: '2026-10-02', part: 'afternoon', section: 'S09', place: 'Office elevator', setting: 'Workplace', journey: null, mode: 'Expected / remembered', reaction: 'Unsure / hard to separate', frame: 'Probably yes' },
    { id: 'E-018', doing: 'Walking home from the shop', date: '2026-10-07', part: 'morning', section: 'S01', place: 'Near home', setting: 'Residential street', journey: null, mode: 'Accidental', reaction: 'Unsure / hard to separate', frame: 'Probably no' },
    { id: 'E-019', date: '2026-10-10', part: 'afternoon', section: 'S01', place: 'Near home', setting: 'Residential street', journey: null, mode: 'Expected / remembered', reaction: 'Amused / curious', frame: 'Probably yes' },
    { id: 'E-020', doing: 'Sitting on the tram, looking out of the window', date: '2026-10-13', part: 'morning', section: 'S03', at: 0.66, place: 'Jászai Mari tér, from the tram', setting: 'Tram', journey: 'out', mode: 'Accidental', reaction: 'No noticeable reaction', frame: 'Probably no' },
    { id: 'E-021', doing: 'Going down to get a snack', date: '2026-10-15', part: 'morning', section: 'S09', place: 'Office elevator', setting: 'Workplace', journey: null, mode: 'Expected / remembered', reaction: 'Unsure / hard to separate', frame: 'Probably yes' }
  ];

  // PRE-001: before the study, not one of the 21.
  const pre001 = { id: 'PRE-001', date: '2026-05-01', place: 'Office elevator', mode: 'Accidental', reaction: 'Stopped / inhibited action' };

  // Handwritten passages photographed from my original diary (E-006, E-016). Transcripts for accessibility.
  // PRE-001 is a later recollection and is shown as typed text, not as an image.
  const handwriting = {
    e005: { src: 'assets/ink/e005-moving-camera.webp', w: 1360, h: 449, lines: ["Walking home, I noticed a camera I had passed many times without ever seeing it. It turned as the cars went by, and I stopped to watch it."] },
    e011: { src: 'assets/ink/e011-moving-camera.webp', w: 1360, h: 620, lines: ["This time I already knew it was there. Because it moved I started to wonder whether it was pointed at me rather than at the street, and I felt a bit self-conscious. I couldn’t know for sure what it was actually doing."] },
    e015: { src: 'assets/ink/e015-moving-camera.webp', w: 1360, h: 625, lines: ["This is the moving camera I mentioned twice, and now I noticed that it was not just one, but two cameras in one. Does that count as a new camera? It is called Hikvision TandemVu, I looked it up."] },
    e006: { src: 'assets/ink/e006-elevator-september.png', w: 1436, h: 185,
      lines: ['I did not do anything because I remembered there was a camera'] },
    e016: { src: 'assets/ink/e016-tram-stop-reflection.png', w: 1664, h: 810,
      lines: ['I was just waiting for the tram.', 'I’d never noticed a camera at any of these stops before.', 'Now I keep spotting them without even meaning to.', 'Is that still noticing by chance?'] }
  };

  // 14 audit groups, 16 Oct 2026 afternoon. count = cameras recorded in the group.
  // place: where the group sits. 'S01|S02' = cannot be assigned to one of two adjacent sections.
  const audit = [
    { id: 'G-001', section: 'S01', count: 1, view: 'On foot, outward', where: 'Near home: at a business entrance' },
    { id: 'G-002', section: 'S01', count: 1, view: 'On foot, outward', where: 'Near home: on a residential street' },
    { id: 'G-003', section: 'S01', count: 1, view: 'On foot, outward', where: 'Near home: a second camera at the same entrance as G-001' },
    { id: 'G-004', section: 'S01|S02', count: 2, view: 'On foot, outward', where: 'A large building’s entrance and façade', note: 'Near home or on the walk to Mechwart liget. Not placed in one section.' },
    { id: 'G-005', section: 'S01|S02', count: 1, view: 'On foot, outward', where: 'A business entrance or the façade next to it', note: 'Borderline: I was not sure it was a camera. Near home or on the walk to Mechwart liget.' },
    { id: 'G-006', section: 'S01|S02', count: 1, view: 'On foot, outward', where: 'Above a shop entrance: two lenses in one housing, counted once', note: 'Near home or on the walk to Mechwart liget.' },
    { id: 'G-007', section: 'S03', part: 'before', count: 7, view: 'Tram, right-hand window, outward', where: 'Before Margaret Bridge' },
    { id: 'G-008', section: 'S03', part: 'bridge', count: 1, view: 'Tram, right-hand window, outward', where: 'On Margaret Bridge' },
    { id: 'G-009', section: 'S03', part: 'pest', count: 13, view: 'Tram, right-hand window, outward', where: 'Pest side, approaching Nyugati pályaudvar' },
    { id: 'G-010', section: 'S03', part: 'return', count: 25, view: 'Tram, right-hand window, coming back', where: 'Nyugati pályaudvar to Mechwart liget, one total for the whole stretch', note: 'Recorded as one total for the whole stretch. Not split by place.' },
    { id: 'G-011', section: 'S06', count: 7, view: 'On foot, in the underpass', where: 'Dózsa György út, metro underpass' },
    { id: 'G-012', section: 'S07', count: 6, view: 'On foot, street level', where: 'On the walk from the station to the office' },
    { id: 'G-013', section: 'S08', count: 1, view: 'Inside, ground floor', where: 'Ground floor, before the elevator', note: 'Not assumed to be the familiar elevator camera.' },
    { id: 'G-014', section: 'S06', count: 3, view: 'On foot, going down to the platform', where: 'Above the tracks at Dózsa György út', note: 'Noticed unexpectedly while going down to the platform. Direction not recorded.' }
  ];

  // What the audit records say about sections with no new cameras.
  const sectionStates = {
    S04: 'looked',  // looked at the transfer, nothing new
    S05: 'looked',  // looked inside the train, nothing new
    S09: 'looked'   // looked in the elevator cabin, nothing new (familiar camera, not recounted)
  };

  return { sections, landmarks, entries, pre001, handwriting, audit, sectionStates, ACTION_REACTIONS,
    essayUrl: 'https://punkt.hu/2026/08/08/smile-youre-on-camera-az-operativ-kep-es-a-fotografia-uj-horizontja/' };
})();

