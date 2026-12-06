/* Question bank — Sciences, Unser Körper (Zyklus 4.1).
   Scope: the teacher's note for the test of 8.12 (Heft S. 3, 4, 7 unten, 8, 11 unten, 12 oben, 14 Mitte, 16)
   plus the sheet "Die Aufgaben unseres Skeletts". Wording is our own; facts follow the Heft and the Buch. */
(function () {
  'use strict';

  // ---- words: article, word, accepted variants, Romanian ----
  const T = {
    // regions
    kopf: { f: [['der', 'Kopf']], ro: 'capul' },
    rumpf: { f: [['der', 'Rumpf']], ro: 'trunchiul' },
    arme: { f: [['die', 'Arme'], ['der', 'Arm']], ro: 'brațele' },
    beine: { f: [['die', 'Beine'], ['das', 'Bein']], ro: 'picioarele' },
    // parts
    auge: { f: [['die', 'Augen'], ['das', 'Auge']], ro: 'ochii' },
    ohr: { f: [['die', 'Ohren'], ['das', 'Ohr']], ro: 'urechile' },
    nase: { f: [['die', 'Nase']], ro: 'nasul' },
    mund: { f: [['der', 'Mund']], ro: 'gura' },
    brust: { f: [['die', 'Brust']], ro: 'pieptul' },
    bauch: { f: [['der', 'Bauch']], ro: 'burta' },
    becken: { f: [['das', 'Becken'], ['die', 'Beckenknochen'], ['der', 'Beckenknochen']], ro: 'bazinul' },
    ruecken: { f: [['der', 'Rücken']], ro: 'spatele' },
    oberarm: { f: [['der', 'Oberarm']], ro: 'brațul (partea de sus)' },
    ellbogen: { f: [['der', 'Ellbogen'], ['der', 'Ellenbogen']], ro: 'cotul' },
    unterarm: { f: [['der', 'Unterarm']], ro: 'antebrațul' },
    handgelenk: { f: [['das', 'Handgelenk']], ro: 'încheietura mâinii' },
    hand: { f: [['die', 'Hand'], ['die', 'Hände']], ro: 'mâna' },
    finger: { f: [['die', 'Finger'], ['der', 'Finger']], ro: 'degetele' },
    oberschenkel: { f: [['der', 'Oberschenkel']], ro: 'coapsa' },
    knie: { f: [['das', 'Knie']], ro: 'genunchiul' },
    unterschenkel: { f: [['der', 'Unterschenkel']], ro: 'gamba (partea de jos a piciorului)' },
    fussgelenk: { f: [['das', 'Fußgelenk']], ro: 'glezna' },
    fuss: { f: [['der', 'Fuß'], ['die', 'Füße']], ro: 'laba piciorului' },
    ferse: { f: [['die', 'Ferse']], ro: 'călcâiul' },
    zehen: { f: [['die', 'Zehen'], ['der', 'Zeh'], ['die', 'Zehe']], ro: 'degetele de la picioare' },
    // bones
    schaedel: { f: [['der', 'Schädel'], ['die', 'Schädelknochen']], ro: 'craniul' },
    schluesselbein: { f: [['das', 'Schlüsselbein']], ro: 'clavicula' },
    rippen: { f: [['die', 'Rippen'], ['die', 'Rippe']], ro: 'coastele' },
    wirbelsaeule: { f: [['die', 'Wirbelsäule']], ro: 'coloana vertebrală' },
    oberarmknochen: { f: [['der', 'Oberarmknochen']], ro: 'humerusul (osul brațului)' },
    elle: { f: [['die', 'Elle']], ro: 'ulna (cubitusul)' },
    speiche: { f: [['die', 'Speiche']], ro: 'radiusul' },
    handknochen: { f: [['die', 'Handknochen']], ro: 'oasele mâinii' },
    fingerknochen: { f: [['die', 'Fingerknochen']], ro: 'oasele degetelor' },
    oberschenkelknochen: { f: [['der', 'Oberschenkelknochen'], ['der', 'Oberschenkel', 1]], ro: 'femurul (osul coapsei)' },
    schienbein: { f: [['das', 'Schienbein']], ro: 'tibia (fluierul piciorului)' },
    wadenbein: { f: [['das', 'Wadenbein']], ro: 'peroneul (fibula)' },
    fussknochen: { f: [['die', 'Fußknochen']], ro: 'oasele labei piciorului' },
    zehenknochen: { f: [['die', 'Zehenknochen']], ro: 'oasele degetelor de la picioare' },
    // organs
    gehirn: { f: [['das', 'Gehirn'], ['das', 'Hirn', 1]], ro: 'creierul' },
    lunge: { f: [['die', 'Lunge'], ['die', 'Lungen']], ro: 'plămânii' },
    herz: { f: [['das', 'Herz']], ro: 'inima' },
    magen: { f: [['der', 'Magen']], ro: 'stomacul' },
    darm: { f: [['der', 'Darm']], ro: 'intestinul' },
    haut: { f: [['die', 'Haut']], ro: 'pielea' },
    // spine
    wirbel: { f: [['der', 'Wirbel'], ['die', 'Wirbel']], ro: 'vertebra' },
    bandscheibe: { f: [['die', 'Bandscheibe'], ['die', 'Bandscheiben']], ro: 'discul intervertebral' },
    nervenstrang: { f: [['der', 'Nervenstrang']], ro: 'cordonul nervos (măduva spinării)' },
    nerv: { f: [['der', 'Nerv'], ['die', 'Nerven']], ro: 'nervul' },
  };
  const name = k => T[k].f[0][0] + ' ' + T[k].f[0][1];

  const TOPICS = [
    { id: 'reg', t: 'Körperregionen', ro: 'Regiunile corpului', page: 'Heft S. 3', icon: '🧍' },
    { id: 'ske', t: 'Unser Skelett', ro: 'Scheletul nostru', page: 'Heft S. 4', icon: '🦴' },
    { id: 'auf', t: 'Aufgaben des Skeletts', ro: 'Rolurile scheletului', page: 'Blatt „Die Aufgaben unseres Skeletts“', icon: '🛡️' },
    { id: 'org', t: 'Die Organe', ro: 'Organele', page: 'Heft S. 7 unten', icon: '🫀' },
    { id: 'fun', t: 'Was machen die Organe?', ro: 'Ce fac organele?', page: 'Heft S. 8', icon: '⚙️' },
    { id: 'gel', t: 'Die Gelenke', ro: 'Articulațiile', page: 'Heft S. 11 unten und S. 12 oben', icon: '🦵' },
    { id: 'wir', t: 'Die Wirbelsäule', ro: 'Coloana vertebrală', page: 'Heft S. 14 Mitte', icon: '🐛' },
    { id: 'mil', t: 'Milch und Fisch', ro: 'Lapte și pește', page: 'Heft S. 16', icon: '🥛' },
  ];

  const REGION_PARTS = {
    kopf: ['auge', 'ohr', 'nase', 'mund'],
    rumpf: ['brust', 'bauch', 'becken', 'ruecken'],
    arme: ['oberarm', 'ellbogen', 'unterarm', 'handgelenk', 'hand', 'finger'],
    beine: ['oberschenkel', 'knie', 'unterschenkel', 'schienbein', 'wadenbein', 'fussgelenk', 'fuss', 'ferse', 'zehen'],
  };
  const REGION_LABEL = { kopf: 'Kopf', rumpf: 'Rumpf', arme: 'Arme', beine: 'Beine' };
  const BONES = ['schaedel', 'schluesselbein', 'rippen', 'wirbelsaeule', 'oberarmknochen', 'elle', 'speiche', 'becken',
    'handknochen', 'fingerknochen', 'oberschenkelknochen', 'schienbein', 'wadenbein', 'fussknochen', 'zehenknochen'];
  const ORGANS = ['gehirn', 'lunge', 'herz', 'magen', 'darm', 'haut'];
  const SPINE = ['wirbel', 'bandscheibe', 'nervenstrang', 'nerv'];
  const BODY_DETAIL = ['auge', 'ohr', 'nase', 'mund', 'brust', 'bauch', 'oberarm', 'ellbogen', 'unterarm', 'handgelenk',
    'hand', 'finger', 'oberschenkel', 'knie', 'unterschenkel', 'fussgelenk', 'fuss', 'zehen'];

  const PLURAL = new Set(['auge', 'ohr', 'finger', 'zehen']);
  const Q = [];
  const add = q => { Q.push(q); return q; };

  /* ================= Körperregionen ================= */
  add({ id: 'reg-label4', topic: 'reg', type: 'label', fig: 'koerper', keys: ['kopf', 'rumpf', 'arme', 'beine'],
    q: 'Beschrifte die vier <b>Körperregionen</b>.', ro: 'Scrie numele celor patru regiuni ale corpului.' });
  add({ id: 'reg-open4', topic: 'reg', type: 'open', q: 'Nenne die vier <b>Körperregionen</b>.', ro: 'Numește cele patru regiuni ale corpului.',
    ideas: [{ l: 'der Kopf', re: /kopf/ }, { l: 'der Rumpf', re: /rumpf/ }, { l: 'die Arme', re: /\barm/ }, { l: 'die Beine', re: /\bbein/ }],
    model: 'Der Kopf, der Rumpf, die Arme und die Beine.' });
  Object.keys(REGION_PARTS).forEach(r => REGION_PARTS[r].forEach(p => add({
    id: 'reg-mc-' + p, topic: 'reg', type: 'mc', noShuffle: true,
    q: `Zu welcher Körperregion ${PLURAL.has(p) ? 'gehören' : 'gehört'} <b>${name(p)}</b>?`, ro: `Din ce regiune a corpului face parte ${T[p].ro}?`,
    opts: ['Kopf', 'Rumpf', 'Arme', 'Beine'], a: ['kopf', 'rumpf', 'arme', 'beine'].indexOf(r),
    ex: `${name(p)[0].toUpperCase() + name(p).slice(1)} ${PLURAL.has(p) ? 'gehören' : 'gehört'} zur Region <b>${REGION_LABEL[r]}</b>.`,
  })));
  [['brust', 'bauch', 'becken', 'ruecken'], ['auge', 'ohr', 'nase', 'mund']].forEach((set, i) => {
    const reg = i === 0 ? 'Rumpf' : 'Kopf';
    const wrong = i === 0 ? ['knie', 'ellbogen', 'nase', 'ferse'] : ['finger', 'bauch', 'zehen', 'handgelenk'];
    add({ id: 'reg-tick-' + reg, topic: 'reg', type: 'tick',
      q: `Kreuze alle Teile an, die zum <b>${reg}</b> gehören.`, ro: `Bifează toate părțile care aparțin de ${i === 0 ? 'trunchi' : 'cap'}.`,
      opts: set.concat(wrong).map(name), a: [0, 1, 2, 3],
      ex: `Zum ${reg} gehören: ${set.map(name).join(', ')}.` });
  });
  add({ id: 'reg-assign-1', topic: 'reg', type: 'assign', q: 'Ordne zu: Zu welcher Körperregion gehört das?', ro: 'Potrivește: din ce regiune face parte?',
    choices: ['Kopf', 'Rumpf', 'Arme', 'Beine'],
    rows: [['handgelenk', 'Arme'], ['ferse', 'Beine'], ['ruecken', 'Rumpf'], ['ohr', 'Kopf'], ['unterarm', 'Arme'], ['knie', 'Beine'], ['becken', 'Rumpf'], ['mund', 'Kopf']].map(([k, a]) => ({ t: name(k), a })) });
  add({ id: 'reg-assign-2', topic: 'reg', type: 'assign', q: 'Ordne zu: Zu welcher Körperregion gehört das?', ro: 'Potrivește: din ce regiune face parte?',
    choices: ['Kopf', 'Rumpf', 'Arme', 'Beine'],
    rows: [['ellbogen', 'Arme'], ['fussgelenk', 'Beine'], ['bauch', 'Rumpf'], ['nase', 'Kopf'], ['oberschenkel', 'Beine'], ['finger', 'Arme'], ['brust', 'Rumpf'], ['schienbein', 'Beine']].map(([k, a]) => ({ t: name(k), a })) });
  [['ellbogen', 'Was verbindet den <b>Oberarm</b> mit dem <b>Unterarm</b>?', 'Ce leagă brațul de antebraț?'],
   ['handgelenk', 'Was verbindet den <b>Unterarm</b> mit der <b>Hand</b>?', 'Ce leagă antebrațul de mână?'],
   ['knie', 'Was verbindet den <b>Oberschenkel</b> mit dem <b>Unterschenkel</b>?', 'Ce leagă coapsa de gambă?'],
   ['fussgelenk', 'Was verbindet den <b>Unterschenkel</b> mit dem <b>Fuß</b>?', 'Ce leagă gamba de laba piciorului?'],
   ['ferse', 'Wie heißt der hintere Teil des Fußes, auf dem du beim Gehen zuerst auftrittst?', 'Cum se numește partea din spate a piciorului, pe care calci prima dată când mergi?'],
  ].forEach(([k, q, ro]) => add({ id: 'reg-word-' + k, topic: 'reg', type: 'word', term: k, q, ro }));
  for (let i = 0; i < BODY_DETAIL.length; i += 6) {
    add({ id: 'reg-labeld-' + i, topic: 'reg', type: 'label', fig: 'koerper', keys: BODY_DETAIL.slice(i, i + 6),
      q: 'Beschrifte die Körperteile.', ro: 'Scrie numele părților corpului.' });
  }
  BODY_DETAIL.forEach(k => add({ id: 'reg-find-' + k, topic: 'reg', type: 'find', fig: 'koerper',
    keys: shuffleSeed(BODY_DETAIL.filter(x => x !== k), k).slice(0, 4).concat([k]), target: k,
    q: `Welche Nummer zeigt <b>${name(k)}</b>?`, ro: `Ce număr arată ${T[k].ro}?` }));

  /* ================= Skelett ================= */
  add({ id: 'ske-label-all', topic: 'ske', type: 'label', fig: 'skelett', keys: BONES.slice(), big: true,
    q: 'Beschrifte das Skelett (wie im Heft auf Seite 4).', ro: 'Scrie numele oaselor (ca în caiet, la pagina 4).' });
  add({ id: 'ske-label-top', topic: 'ske', type: 'label', fig: 'skelett', keys: ['schaedel', 'schluesselbein', 'rippen', 'wirbelsaeule', 'becken'],
    q: 'Beschrifte: Kopf und Rumpf.', ro: 'Scrie numele: cap și trunchi.' });
  add({ id: 'ske-label-arm', topic: 'ske', type: 'label', fig: 'skelett', keys: ['oberarmknochen', 'elle', 'speiche', 'handknochen', 'fingerknochen'],
    q: 'Beschrifte die Knochen im Arm.', ro: 'Scrie numele oaselor brațului.' });
  add({ id: 'ske-label-leg', topic: 'ske', type: 'label', fig: 'skelett', keys: ['oberschenkelknochen', 'schienbein', 'wadenbein', 'fussknochen', 'zehenknochen'],
    q: 'Beschrifte die Knochen im Bein.', ro: 'Scrie numele oaselor piciorului.' });
  BONES.forEach(k => {
    add({ id: 'ske-word-' + k, topic: 'ske', type: 'word', term: k, fig: 'skelett', keys: [k],
      q: 'Wie heißt dieser Knochen? (Nummer 1)', ro: 'Cum se numește acest os? (numărul 1)' });
    add({ id: 'ske-find-' + k, topic: 'ske', type: 'find', fig: 'skelett',
      keys: shuffleSeed(BONES.filter(x => x !== k), k).slice(0, 4).concat([k]), target: k,
      q: `Welche Nummer zeigt <b>${name(k)}</b>?`, ro: `Ce număr arată ${T[k].ro}?` });
  });
  add({ id: 'ske-mc-unterarm', topic: 'ske', type: 'mc', q: 'Welche zwei Knochen sind im <b>Unterarm</b>?', ro: 'Care sunt cele două oase din antebraț?',
    opts: ['die Elle und die Speiche', 'das Schienbein und das Wadenbein', 'das Schlüsselbein und die Rippen', 'der Oberarmknochen und die Elle'], a: 0,
    ex: 'Im Unterarm liegen <b>die Elle</b> und <b>die Speiche</b>. Die Speiche liegt auf der Seite vom Daumen.', exro: 'În antebraț sunt ulna și radiusul. Radiusul e pe partea degetului mare.' });
  add({ id: 'ske-mc-unterschenkel', topic: 'ske', type: 'mc', q: 'Welche zwei Knochen sind im <b>Unterschenkel</b>?', ro: 'Care sunt cele două oase din gambă?',
    opts: ['das Schienbein und das Wadenbein', 'die Elle und die Speiche', 'der Oberschenkelknochen und das Becken', 'die Fußknochen und die Zehenknochen'], a: 0,
    ex: 'Im Unterschenkel liegen <b>das Schienbein</b> (vorne innen, dick) und <b>das Wadenbein</b> (außen, dünn).', exro: 'În gambă sunt tibia (în față, groasă) și peroneul (în lateral, subțire).' });
  add({ id: 'ske-mc-oberarm', topic: 'ske', type: 'mc', q: 'Wie heißt der Knochen im <b>Oberarm</b>?', ro: 'Cum se numește osul din braț (partea de sus)?',
    opts: ['der Oberarmknochen', 'die Elle', 'das Schlüsselbein', 'der Oberschenkelknochen'], a: 0 });
  add({ id: 'ske-mc-groesster', topic: 'ske', type: 'mc', q: 'Welcher Knochen ist der <b>längste</b> Knochen im Körper?', ro: 'Care este cel mai lung os din corp?',
    opts: ['der Oberschenkelknochen', 'die Wirbelsäule', 'der Oberarmknochen', 'das Schienbein'], a: 0,
    ex: 'Der längste Knochen ist <b>der Oberschenkelknochen</b> (steht im Buch auf Seite 20).', exro: 'Cel mai lung os este femurul.' });
  add({ id: 'ske-tf-elle', topic: 'ske', type: 'tf', q: '<b>Die Elle</b> ist ein Knochen im Bein.', ro: 'Ulna este un os al piciorului.', a: false,
    ex: 'Falsch. Die Elle ist im <b>Unterarm</b>.', exro: 'Fals. Ulna este în antebraț.' });
  add({ id: 'ske-tf-schluessel', topic: 'ske', type: 'tf', q: '<b>Das Schlüsselbein</b> liegt zwischen Hals und Schulter.', ro: 'Clavicula este între gât și umăr.', a: true });
  add({ id: 'ske-tf-wade', topic: 'ske', type: 'tf', q: '<b>Das Wadenbein</b> ist ein Knochen im Oberarm.', ro: 'Peroneul este un os al brațului.', a: false,
    ex: 'Falsch. Das Wadenbein ist im <b>Unterschenkel</b>, neben dem Schienbein.', exro: 'Fals. Peroneul este în gambă, lângă tibie.' });

  /* ================= Aufgaben des Skeletts ================= */
  add({ id: 'auf-tick', topic: 'auf', type: 'tick', q: 'Was sind <b>Aufgaben des Skeletts</b>? Kreuze an.', ro: 'Care sunt rolurile scheletului? Bifează.',
    opts: ['Es stützt den Körper und trägt sein Gewicht.', 'Es schützt wichtige Organe.', 'Mit Muskeln und Gelenken macht es Bewegung möglich.', 'Es pumpt das Blut durch den Körper.', 'Es verdaut das Essen.'], a: [0, 1, 2],
    ex: 'Das Skelett <b>stützt</b>, <b>schützt</b> und hilft bei der <b>Bewegung</b>. Das Blut pumpt das Herz.', exro: 'Scheletul susține, protejează și ajută la mișcare. Sângele îl pompează inima.' });
  add({ id: 'auf-open', topic: 'auf', type: 'open', q: 'Nenne <b>zwei Aufgaben</b> des Skeletts.', ro: 'Numește două roluri ale scheletului.',
    ideas: [{ l: 'stützen / tragen', re: /stuetz|stutz|trag|haelt|halt|aufrecht|gewicht/ }, { l: 'schützen', re: /schuetz|schutz|schutz/ }],
    model: 'Das Skelett stützt den Körper und trägt sein Gewicht. Es schützt wichtige Organe.' });
  add({ id: 'auf-mc-schaedel', topic: 'auf', type: 'mc', q: 'Was schützen die <b>Schädelknochen</b>?', ro: 'Ce protejează oasele craniului?',
    opts: ['das Gehirn', 'das Herz', 'den Magen', 'die Lungen'], a: 0 });
  add({ id: 'auf-mc-brustkorb', topic: 'auf', type: 'mc', q: 'Was schützt der <b>Brustkorb</b> (die Rippen)?', ro: 'Ce protejează cutia toracică (coastele)?',
    opts: ['die Lungen und das Herz', 'das Gehirn', 'den Darm', 'die Haut'], a: 0 });
  add({ id: 'auf-mc-tragen', topic: 'auf', type: 'mc', q: 'Welche Knochen <b>tragen</b> den Oberkörper?', ro: 'Ce oase poartă partea de sus a corpului?',
    opts: ['die Beckenknochen und die Wirbelsäule', 'die Fingerknochen', 'die Elle und die Speiche', 'der Schädel'], a: 0 });
  add({ id: 'auf-mc-zahl', topic: 'auf', type: 'mc', q: 'Wie viele Knochen hat ein Erwachsener ungefähr?', ro: 'Câte oase are aproximativ un adult?',
    opts: ['206 (über 200)', '27', '600', '50'], a: 0,
    ex: 'Das Skelett hat <b>206</b> Knochen (im Buch: „über 200“). 27 Knochen hat die Hand, über 600 Muskeln hat der Körper.', exro: 'Scheletul are 206 oase. Mâna are 27 de oase, corpul are peste 600 de mușchi.' });
  add({ id: 'auf-assign', topic: 'auf', type: 'assign', q: 'Was schützt oder trägt welcher Knochen?', ro: 'Ce protejează sau ce poartă fiecare os?',
    choices: ['das Gehirn', 'Herz und Lungen', 'den Körper'],
    rows: [{ t: 'Die Schädelknochen schützen …', a: 'das Gehirn' }, { t: 'Die Rippen (der Brustkorb) schützen …', a: 'Herz und Lungen' }, { t: 'Das Becken und die Wirbelsäule tragen …', a: 'den Körper' }] });

  /* ================= Organe ================= */
  add({ id: 'org-label', topic: 'org', type: 'label', fig: 'organe', keys: ORGANS.slice(),
    q: 'Benenne die Organe.', ro: 'Numește organele.' });
  ORGANS.forEach(k => {
    add({ id: 'org-word-' + k, topic: 'org', type: 'word', term: k, fig: 'organe', keys: [k], q: 'Wie heißt dieses Organ? (Nummer 1)', ro: 'Cum se numește acest organ? (numărul 1)' });
    add({ id: 'org-find-' + k, topic: 'org', type: 'find', fig: 'organe', keys: shuffleSeed(ORGANS, k), target: k,
      q: `Welche Nummer zeigt <b>${name(k)}</b>?`, ro: `Ce număr arată ${T[k].ro}?` });
  });
  add({ id: 'org-mc-wort', topic: 'org', type: 'mc', q: 'Das Wort <b>„Organ“</b> kommt aus dem Griechischen. Was bedeutet es?', ro: 'Cuvântul „organ” vine din greacă. Ce înseamnă?',
    opts: ['Werkzeug', 'Knochen', 'Muskel', 'Blut'], a: 0 });
  add({ id: 'org-tick', topic: 'org', type: 'tick', q: 'Kreuze alle <b>Organe</b> an.', ro: 'Bifează toate organele.',
    opts: ['das Herz', 'die Haut', 'der Magen', 'das Gehirn', 'der Ellbogen', 'die Ferse', 'das Handgelenk'], a: [0, 1, 2, 3],
    ex: 'Herz, Haut, Magen und Gehirn sind Organe. Ellbogen, Ferse und Handgelenk sind Körperteile.', exro: 'Inima, pielea, stomacul și creierul sunt organe. Cotul, călcâiul și încheietura sunt părți ale corpului.' });
  add({ id: 'org-mc-kopf', topic: 'org', type: 'mc', q: 'Welches Organ liegt im <b>Kopf</b>?', ro: 'Ce organ se află în cap?', opts: ['das Gehirn', 'der Magen', 'das Herz', 'der Darm'], a: 0 });
  add({ id: 'org-mc-brust', topic: 'org', type: 'mc', q: 'Welche zwei Organe liegen in der <b>Brust</b>, geschützt von den Rippen?', ro: 'Ce două organe sunt în piept, protejate de coaste?',
    opts: ['das Herz und die Lungen', 'der Magen und der Darm', 'das Gehirn und die Haut', 'der Darm und das Herz'], a: 0 });
  add({ id: 'org-mc-bauch', topic: 'org', type: 'mc', q: 'Welche zwei Organe liegen im <b>Bauch</b>?', ro: 'Ce două organe sunt în burtă?',
    opts: ['der Magen und der Darm', 'das Herz und die Lungen', 'das Gehirn und das Herz', 'die Lungen und die Haut'], a: 0 });

  /* ================= Funktionen ================= */
  add({ id: 'fun-assign', topic: 'fun', type: 'assign', q: 'Welches Organ macht das?', ro: 'Ce organ face asta?',
    choices: ['das Herz', 'die Lunge', 'die Haut', 'das Gehirn'],
    rows: [{ t: 'Es bewegt (pumpt) das Blut durch den ganzen Körper.', a: 'das Herz' },
      { t: 'Hier nimmt das Blut frischen Sauerstoff auf.', a: 'die Lunge' },
      { t: 'Sie schützt den Körper vor Verletzungen, Infektionen, Kälte und Hitze.', a: 'die Haut' },
      { t: 'Es empfängt Informationen und erteilt Befehle.', a: 'das Gehirn' }] });
  add({ id: 'fun-assign-2', topic: 'fun', type: 'assign', q: 'Welches Organ ist gemeint?', ro: 'Despre ce organ este vorba?',
    choices: ['das Herz', 'die Lunge', 'die Haut', 'das Gehirn'],
    rows: [{ t: 'Es ist ein Muskel und so groß wie eine Faust.', a: 'das Herz' },
      { t: 'Sie ist das größte Organ.', a: 'die Haut' },
      { t: 'Es ist wie der Chef: Es gibt dem Körper Befehle.', a: 'das Gehirn' },
      { t: 'Dort bekommt das Blut frischen Sauerstoff.', a: 'die Lunge' }] });
  add({ id: 'fun-gap-herz', topic: 'fun', type: 'gap', q: 'Das Herz ist ein ___. Es ist so groß wie eine ___.', ro: 'Inima este un ___. Este mare cât un ___ (pumn).',
    gaps: [['Muskel'], ['Faust']] });
  add({ id: 'fun-gap-herz2', topic: 'fun', type: 'gap', q: 'Das Herz bewegt das ___ durch den Körper und versorgt ihn mit ___ und Sauerstoff.', ro: 'Inima mișcă ___ (sângele) prin corp și îl hrănește cu ___ (substanțe nutritive) și oxigen.',
    gaps: [['Blut'], ['Nährstoffen', 'Nährstoffe', 'Nährstoff']] });
  add({ id: 'fun-gap-lunge', topic: 'fun', type: 'gap', q: 'In der Lunge nimmt das Blut frischen ___ auf. Er wird dann im Körper verteilt.', ro: 'În plămâni sângele primește ___ (oxigen) proaspăt.',
    gaps: [['Sauerstoff']] });
  add({ id: 'fun-gap-haut', topic: 'fun', type: 'gap', q: 'Die Haut ist das ___ Organ.', ro: 'Pielea este cel mai ___ (mare) organ.', gaps: [['größte', 'grösste']] });
  add({ id: 'fun-gap-gehirn', topic: 'fun', type: 'gap', q: 'Das Gehirn empfängt ___ und erteilt ___.', ro: 'Creierul primește ___ (informații) și dă ___ (comenzi).',
    gaps: [['Informationen', 'Information', 'Infos'], ['Befehle', 'Befehlen']] });
  add({ id: 'fun-mc-groesste', topic: 'fun', type: 'mc', q: 'Welches ist das <b>größte</b> Organ?', ro: 'Care este cel mai mare organ?', opts: ['die Haut', 'das Herz', 'die Lunge', 'das Gehirn'], a: 0 });
  add({ id: 'fun-mc-faust', topic: 'fun', type: 'mc', q: 'Wie groß ist das <b>Herz</b> ungefähr?', ro: 'Cât de mare este inima, aproximativ?', opts: ['so groß wie eine Faust', 'so groß wie ein Fußball', 'so groß wie ein Fingernagel', 'so groß wie der Kopf'], a: 0 });
  add({ id: 'fun-tick-haut', topic: 'fun', type: 'tick', q: 'Wovor schützt die <b>Haut</b> den Körper? Kreuze an.', ro: 'De ce protejează pielea corpul? Bifează.',
    opts: ['vor Verletzungen', 'vor Infektionen', 'vor Kälte', 'vor Hitze', 'vor Hunger', 'vor Müdigkeit'], a: [0, 1, 2, 3] });
  add({ id: 'fun-tf-1', topic: 'fun', type: 'tf', q: 'Das <b>Gehirn</b> pumpt das Blut durch den Körper.', ro: 'Creierul pompează sângele prin corp.', a: false, ex: 'Falsch. Das macht das <b>Herz</b>. Das Gehirn empfängt Informationen und erteilt Befehle.' });
  add({ id: 'fun-tf-2', topic: 'fun', type: 'tf', q: 'Das <b>Herz</b> ist ein Muskel.', ro: 'Inima este un mușchi.', a: true });
  add({ id: 'fun-tf-3', topic: 'fun', type: 'tf', q: 'In der <b>Lunge</b> bekommt das Blut frischen Sauerstoff.', ro: 'În plămâni sângele primește oxigen proaspăt.', a: true });
  add({ id: 'fun-tf-4', topic: 'fun', type: 'tf', q: 'Die <b>Haut</b> ist das kleinste Organ.', ro: 'Pielea este cel mai mic organ.', a: false, ex: 'Falsch. Die Haut ist das <b>größte</b> Organ.' });
  add({ id: 'fun-open-herz', topic: 'fun', type: 'open', q: 'Was weißt du über das <b>Herz</b>? Wie groß ist es und was macht es?', ro: 'Ce știi despre inimă? Cât e de mare și ce face?',
    ideas: [{ l: 'ein Muskel', re: /muskel/ }, { l: 'so groß wie eine Faust', re: /faust/ }, { l: 'bewegt / pumpt das Blut', re: /blut/ },
      { l: 'Sauerstoff', re: /sauerstof/ }, { l: 'Nährstoffe', re: /n(ae|a)hrstof|nahrung/ }],
    model: 'Das Herz ist ein Muskel und so groß wie eine Faust. Es bewegt (pumpt) das Blut durch den ganzen Körper. So bekommen alle Körperteile Nährstoffe und Sauerstoff.' });
  add({ id: 'fun-open-lunge', topic: 'fun', type: 'open', q: 'Was ist die Aufgabe der <b>Lunge</b>?', ro: 'Care este rolul plămânilor?',
    ideas: [{ l: 'das Blut', re: /blut/ }, { l: 'frischer Sauerstoff', re: /sauerstof/ }, { l: 'nimmt auf', re: /nimmt|aufnehm|aufgenommen|auf\b|holt|bekommt|kriegt/ }],
    model: 'In der Lunge nimmt das Blut frischen Sauerstoff auf. Dieser Sauerstoff wird dann im ganzen Körper verteilt.' });
  add({ id: 'fun-open-haut', topic: 'fun', type: 'open', q: 'Wovor schützt die <b>Haut</b> den Körper?', ro: 'De ce protejează pielea corpul?',
    ideas: [{ l: 'Verletzungen', re: /verletz/ }, { l: 'Infektionen', re: /infekt|krankheit|keim|bakteri|viren|virus/ }, { l: 'Kälte', re: /k(ae|a)lt/ }, { l: 'Hitze', re: /hitze|heiss|w(ae|a)rme/ }],
    model: 'Die Haut ist das größte Organ. Sie schützt den Körper vor Verletzungen, Infektionen, Kälte und Hitze.' });
  add({ id: 'fun-open-gehirn', topic: 'fun', type: 'open', q: 'Was macht das <b>Gehirn</b>?', ro: 'Ce face creierul?',
    ideas: [{ l: 'empfängt Informationen', re: /information|infos?\b|nachricht|signal/ }, { l: 'erteilt Befehle', re: /befehl|kommando/ }],
    model: 'Das Gehirn empfängt Informationen und erteilt Befehle.' });

  /* ================= Gelenke ================= */
  add({ id: 'gel-open-arten', topic: 'gel', type: 'open', q: 'Wie heißen die <b>zwei wichtigsten Gelenkarten</b>?', ro: 'Cum se numesc cele mai importante două tipuri de articulații?',
    ideas: [{ l: 'das Kugelgelenk', re: /kugel/ }, { l: 'das Scharniergelenk', re: /scharnier|schanier|scharnir/ }],
    model: 'Das Kugelgelenk und das Scharniergelenk.' });
  add({ id: 'gel-fig-a', topic: 'gel', type: 'mc', fig: 'gelenke', noShuffle: true, q: 'Welche Gelenkart zeigt Bild <b>A</b>?', ro: 'Ce tip de articulație arată imaginea A?',
    opts: ['das Kugelgelenk', 'das Scharniergelenk'], a: 0, ex: 'Bild A: Eine Kugel sitzt in einer Pfanne. Der Knochen kann sich nach allen Seiten bewegen, auch im Kreis.', exro: 'Imaginea A: o bilă stă într-o cavitate. Osul se poate mișca în toate direcțiile, și în cerc.' });
  add({ id: 'gel-fig-b', topic: 'gel', type: 'mc', fig: 'gelenke', noShuffle: true, q: 'Welche Gelenkart zeigt Bild <b>B</b>?', ro: 'Ce tip de articulație arată imaginea B?',
    opts: ['das Kugelgelenk', 'das Scharniergelenk'], a: 1, ex: 'Bild B: Der Knochen bewegt sich nur hin und her, wie eine Tür.', exro: 'Imaginea B: osul se mișcă doar înainte și înapoi, ca o ușă.' });
  add({ id: 'gel-open-kugel', topic: 'gel', type: 'open', q: 'Wie bewegt sich ein <b>Kugelgelenk</b>? Nenne auch ein Beispiel.', ro: 'Cum se mișcă o articulație sferică? Dă și un exemplu.',
    ideas: [{ l: 'nach allen Seiten / im Kreis', re: /alle|kreis|rund|ueberall|jede richtung/ }, { l: 'Beispiel: Schulter oder Hüfte', re: /schulter|h(ue|u)fte/ }],
    model: 'Ein Kugelgelenk kann sich nach allen Seiten bewegen, auch im Kreis. Beispiele: die Schulter und die Hüfte.' });
  add({ id: 'gel-open-scharnier', topic: 'gel', type: 'open', q: 'Wie bewegt sich ein <b>Scharniergelenk</b>? Nenne auch ein Beispiel.', ro: 'Cum se mișcă o articulație în balama? Dă și un exemplu.',
    ideas: [{ l: 'nur nach vorn und zurück (hin und her)', re: /vor|zur(ue|u)ck|eine(r)? richtung|hin und her|beug|streck|t(ue|u)r|pendel/ }, { l: 'Beispiel: Knie oder Ellbogen', re: /knie|ellbogen|ellenbogen/ }],
    model: 'Ein Scharniergelenk bewegt sich nur in eine Richtung hin und her (nach vorn und zurück), wie eine Tür. Beispiele: das Knie und der Ellbogen.' });
  add({ id: 'gel-assign', topic: 'gel', type: 'assign', q: 'Welche Gelenkart findest du hier?', ro: 'Ce tip de articulație găsești aici?',
    choices: ['Kugelgelenk', 'Scharniergelenk', 'beides'],
    rows: [{ t: 'die Schulter', a: 'Kugelgelenk' }, { t: 'der Ellbogen', a: 'Scharniergelenk' }, { t: 'die Hüfte', a: 'Kugelgelenk' }, { t: 'die Finger', a: 'beides' }, { t: 'das Knie', a: 'Scharniergelenk' }] });
  [['Schulter', 'die', 0, 'umărul'], ['Ellbogen', 'der', 1, 'cotul'], ['Hüfte', 'die', 0, 'șoldul'], ['Knie', 'das', 1, 'genunchiul']].forEach(([w, art, a, ro]) =>
    add({ id: 'gel-mc-' + w, topic: 'gel', type: 'mc', noShuffle: true, q: `Welche Gelenkart hat ${art === 'das' ? 'das' : art} <b>${w}</b>?`, ro: `Ce tip de articulație are ${ro}?`,
      opts: ['Kugelgelenk', 'Scharniergelenk'], a,
      ex: a === 0 ? `${art[0].toUpperCase() + art.slice(1)} ${w}: <b>Kugelgelenk</b> – Bewegung nach allen Seiten, auch im Kreis.` : `${art[0].toUpperCase() + art.slice(1)} ${w}: <b>Scharniergelenk</b> – nur nach vorn und zurück.` }));
  add({ id: 'gel-mc-finger', topic: 'gel', type: 'mc', noShuffle: true, q: 'Welche Gelenke haben die <b>Finger</b>?', ro: 'Ce articulații au degetele?',
    opts: ['nur Kugelgelenke', 'nur Scharniergelenke', 'Kugelgelenke und Scharniergelenke'], a: 2,
    ex: 'Die Finger haben <b>beide</b> Gelenkarten: Kugel- und Scharniergelenke (so steht es im Heft).', exro: 'Degetele au ambele tipuri de articulații.' });
  add({ id: 'gel-mc-tuer', topic: 'gel', type: 'mc', noShuffle: true, q: 'Welches Gelenk bewegt sich wie eine <b>Tür</b> oder wie das <b>Pendel einer Uhr</b>: nur hin und her?', ro: 'Ce articulație se mișcă precum o ușă sau un pendul: doar înainte și înapoi?',
    opts: ['das Kugelgelenk', 'das Scharniergelenk'], a: 1 });
  add({ id: 'gel-mc-kreis', topic: 'gel', type: 'mc', noShuffle: true, q: 'Mit welchem Gelenk kannst du den Arm <b>im Kreis</b> drehen?', ro: 'Cu ce articulație poți roti brațul în cerc?',
    opts: ['mit dem Kugelgelenk in der Schulter', 'mit dem Scharniergelenk im Ellbogen'], a: 0 });
  add({ id: 'gel-tf-1', topic: 'gel', type: 'tf', q: 'Gelenke <b>verbinden</b> die Knochen miteinander.', ro: 'Articulațiile leagă oasele între ele.', a: true });
  add({ id: 'gel-tf-2', topic: 'gel', type: 'tf', q: 'Ein <b>Scharniergelenk</b> kann sich nach allen Seiten bewegen.', ro: 'O articulație în balama se poate mișca în toate direcțiile.', a: false,
    ex: 'Falsch. Das kann das <b>Kugelgelenk</b>. Das Scharniergelenk bewegt sich nur nach vorn und zurück.' });
  add({ id: 'gel-tf-3', topic: 'gel', type: 'tf', q: 'Das <b>Knie</b> ist ein Kugelgelenk.', ro: 'Genunchiul este o articulație sferică.', a: false, ex: 'Falsch. Das Knie ist ein <b>Scharniergelenk</b>.' });

  /* ================= Wirbelsäule ================= */
  add({ id: 'wir-label', topic: 'wir', type: 'label', fig: 'wirbel', keys: SPINE.slice(), q: 'Beschrifte die Abbildung.', ro: 'Scrie numele pe desen.' });
  SPINE.forEach(k => {
    add({ id: 'wir-word-' + k, topic: 'wir', type: 'word', term: k, fig: 'wirbel', keys: [k], q: 'Wie heißt das? (Nummer 1)', ro: 'Cum se numește? (numărul 1)' });
    add({ id: 'wir-find-' + k, topic: 'wir', type: 'find', fig: 'wirbel', keys: shuffleSeed(SPINE, k), target: k, q: `Welche Nummer zeigt <b>${name(k)}</b>?`, ro: `Ce număr arată ${T[k].ro}?` });
  });
  add({ id: 'wir-mc-zwischen', topic: 'wir', type: 'mc', q: 'Was liegt <b>zwischen</b> zwei Wirbeln?', ro: 'Ce se află între două vertebre?', opts: ['die Bandscheibe', 'der Nerv', 'die Rippe', 'der Muskel'], a: 0 });
  add({ id: 'wir-mc-stoss', topic: 'wir', type: 'mc', q: 'Was wirkt in der Wirbelsäule wie ein <b>Stoßdämpfer</b>?', ro: 'Ce funcționează ca un amortizor în coloana vertebrală?', opts: ['die Bandscheiben', 'die Nerven', 'der Schädel', 'die Rippen'], a: 0 });
  add({ id: 'wir-mc-verbindung', topic: 'wir', type: 'mc', q: 'Was ist die wichtigste <b>Verbindung zwischen dem Körper und dem Gehirn</b>?', ro: 'Care este cea mai importantă legătură dintre corp și creier?', opts: ['der Nervenstrang', 'die Bandscheibe', 'das Schlüsselbein', 'der Magen'], a: 0 });
  add({ id: 'wir-mc-knochen', topic: 'wir', type: 'mc', q: 'Wie heißen die vielen kleinen <b>Knochen</b> der Wirbelsäule?', ro: 'Cum se numesc oasele mici ale coloanei?', opts: ['die Wirbel', 'die Nerven', 'die Rippen', 'die Bandscheiben'], a: 0 });
  add({ id: 'wir-mc-nerv', topic: 'wir', type: 'mc', q: 'Was geht vom Nervenstrang in den ganzen Körper?', ro: 'Ce pleacă din cordonul nervos spre tot corpul?', opts: ['die Nerven', 'die Bandscheiben', 'die Wirbel', 'die Rippen'], a: 0 });

  /* ================= Milch und Fisch ================= */
  add({ id: 'mil-open', topic: 'mil', type: 'open', weight: 2, q: 'Warum sollten <b>Milch und Fisch</b> auf deinem Speiseplan stehen?', ro: 'De ce ar trebui să mănânci lapte și pește?',
    ideas: [{ l: 'für die Knochen', re: /knochen/ }, { l: 'Calcium', re: /[ck]al[czk]{1,2}i?um/ }, { l: 'Phosphor', re: /(ph|f)os(ph|f)or/ },
      { l: 'Eiweiße (Proteine)', re: /eiwei|protein/ }, { l: 'Härte (hart)', re: /h(ae|a)rt|fest/ }, { l: 'Biegsamkeit (biegsam)', re: /biegsam|biegbar|flexib|elastisch/ }],
    model: 'Weil unsere Knochen aus Calcium, Phosphor und Eiweißen (Proteinen) bestehen. Diese Stoffe sind in Milch und Fisch. Sie geben den Knochen Härte und Biegsamkeit.' });
  add({ id: 'mil-gap', topic: 'mil', type: 'gap', anyOrder: true, q: 'Die Knochen bestehen aus ___, ___ und ___.', ro: 'Oasele sunt făcute din ___, ___ și ___ (calciu, fosfor, proteine).',
    gaps: [['Calcium', 'Kalzium'], ['Phosphor'], ['Eiweißen', 'Eiweiße', 'Eiweiß', 'Proteinen', 'Proteine']] });
  add({ id: 'mil-gap-2', topic: 'mil', type: 'gap', q: 'Diese Stoffe geben den Knochen ___ und ___.', ro: 'Aceste substanțe dau oaselor ___ (duritate) și ___ (flexibilitate).',
    anyOrder: true, gaps: [['Härte', 'Haerte'], ['Biegsamkeit']] });
  add({ id: 'mil-tick-stoffe', topic: 'mil', type: 'tick', q: 'Woraus bestehen die Knochen? Kreuze an.', ro: 'Din ce sunt făcute oasele? Bifează.',
    opts: ['Calcium', 'Phosphor', 'Eiweiße (Proteine)', 'Zucker', 'Kohlensäure'], a: [0, 1, 2] });
  add({ id: 'mil-tick-essen', topic: 'mil', type: 'tick', q: 'In welchen Lebensmitteln sind diese Stoffe für die Knochen? Kreuze an.', ro: 'În ce alimente sunt aceste substanțe pentru oase? Bifează.',
    opts: ['Milch', 'Käse', 'Joghurt', 'Fisch', 'Limonade', 'Gummibärchen'], a: [0, 1, 2, 3],
    ex: 'Milch, Milchprodukte (Käse, Joghurt) und Fisch.' });
  add({ id: 'mil-mc-hart', topic: 'mil', type: 'mc', q: 'Was macht die Knochen <b>hart</b>?', ro: 'Ce face oasele dure?', opts: ['Calcium und Phosphor', 'die Eiweiße', 'das Wasser', 'der Zucker'], a: 0,
    ex: 'Calcium und Phosphor geben den Knochen <b>Härte</b>. Die Eiweiße machen sie <b>biegsam</b>.', exro: 'Calciul și fosforul dau duritate; proteinele dau flexibilitate.' });
  add({ id: 'mil-mc-biegsam', topic: 'mil', type: 'mc', q: 'Was macht die Knochen <b>biegsam</b>?', ro: 'Ce face oasele flexibile?', opts: ['die Eiweiße (Proteine)', 'Calcium', 'Phosphor', 'Salz'], a: 0,
    ex: 'Die Eiweiße geben den Knochen <b>Biegsamkeit</b>. Calcium und Phosphor machen sie <b>hart</b>.' });

  /* ================= Lernen (summaries, own words) ================= */
  const LEARN = {
    reg: { fig: 'koerper', figKeys: ['kopf', 'rumpf', 'arme', 'beine'], items: [
      ['Unser Körper hat <b>vier Regionen</b>: der Kopf, der Rumpf, die Arme und die Beine.', 'Corpul are patru regiuni: capul, trunchiul, brațele și picioarele.'],
      ['<b>Kopf</b>: die Augen, die Ohren, die Nase, der Mund.', 'Cap: ochii, urechile, nasul, gura.'],
      ['<b>Rumpf</b>: die Brust, der Bauch, der Rücken, das Becken.', 'Trunchi: pieptul, burta, spatele, bazinul.'],
      ['<b>Arme</b>: der Oberarm, der Ellbogen, der Unterarm, das Handgelenk, die Hand, die Finger.', 'Brațe: brațul, cotul, antebrațul, încheietura, mâna, degetele.'],
      ['<b>Beine</b>: der Oberschenkel, das Knie, der Unterschenkel, das Schienbein, das Wadenbein, das Fußgelenk, der Fuß, die Ferse, die Zehen.', 'Picioare: coapsa, genunchiul, gamba, tibia, peroneul, glezna, laba piciorului, călcâiul, degetele.'],
    ] },
    ske: { fig: 'skelett', items: [
      ['Lerne die 15 Namen <b>mit Artikel</b>.', 'Învață cele 15 nume cu articol.'],
      ['Im <b>Unterarm</b> sind zwei Knochen: die <b>Elle</b> und die <b>Speiche</b>. Die Speiche liegt auf der Seite vom Daumen.', 'În antebraț: ulna și radiusul. Radiusul e pe partea degetului mare.'],
      ['Im <b>Unterschenkel</b> sind zwei Knochen: das <b>Schienbein</b> (vorne innen, dick) und das <b>Wadenbein</b> (außen, dünn).', 'În gambă: tibia (groasă, în față) și peroneul (subțire, în lateral).'],
      ['Merke: <b>Oberarmknochen</b> und <b>Oberschenkelknochen</b> – oben am Arm und oben am Bein.', 'Reține: humerus sus la braț, femur sus la picior.'],
    ] },
    auf: { items: [
      ['Das Skelett <b>stützt</b> den Körper: Es hält ihn aufrecht und trägt sein Gewicht.', 'Scheletul susține corpul: îl ține drept și îi poartă greutatea.'],
      ['Das Skelett <b>schützt</b> wichtige Organe: Die Schädelknochen schützen das Gehirn. Der Brustkorb (die Rippen) schützt die Lungen und das Herz.', 'Scheletul protejează organele: craniul protejează creierul, coastele protejează plămânii și inima.'],
      ['Mit den Muskeln und den Gelenken macht das Skelett <b>Bewegung</b> möglich.', 'Cu mușchii și articulațiile, scheletul face posibilă mișcarea.'],
      ['Das Becken und die Wirbelsäule tragen den Oberkörper. Das Skelett hat <b>206</b> Knochen (im Buch: über 200).', 'Bazinul și coloana poartă partea de sus a corpului. Scheletul are 206 oase.'],
    ] },
    org: { fig: 'organe', items: [
      ['Die sechs Organe: <b>das Gehirn, die Lunge (die Lungen), das Herz, der Magen, der Darm, die Haut</b>.', 'Cele șase organe: creierul, plămânii, inima, stomacul, intestinul, pielea.'],
      ['„Organ“ kommt aus dem Griechischen und bedeutet <b>„Werkzeug“</b>.', '„Organ” vine din greacă și înseamnă „unealtă”.'],
      ['Die Haut ist auch ein Organ: Sie ist um den ganzen Körper herum.', 'Și pielea este un organ: învelește tot corpul.'],
    ] },
    fun: { items: [
      ['<b>Das Herz</b> ist ein Muskel, so groß wie eine Faust. Es bewegt das Blut durch den Körper und versorgt alle Körperteile mit Nährstoffen und Sauerstoff.', 'Inima este un mușchi cât un pumn. Mișcă sângele prin corp și duce substanțe nutritive și oxigen.'],
      ['<b>Die Lunge</b>: Hier nimmt das Blut frischen Sauerstoff auf. Der Sauerstoff wird dann im Körper verteilt.', 'Plămânii: aici sângele ia oxigen proaspăt, care apoi e dus în tot corpul.'],
      ['<b>Die Haut</b> ist das größte Organ. Sie schützt den Körper vor Verletzungen, Infektionen, Kälte und Hitze.', 'Pielea este cel mai mare organ. Protejează de răni, infecții, frig și căldură.'],
      ['<b>Das Gehirn</b> empfängt Informationen und erteilt Befehle.', 'Creierul primește informații și dă comenzi.'],
    ] },
    gel: { fig: 'gelenke', items: [
      ['Gelenke verbinden die Knochen. Die zwei wichtigsten Gelenkarten: das <b>Kugelgelenk</b> und das <b>Scharniergelenk</b>.', 'Articulațiile leagă oasele. Cele mai importante: articulația sferică și articulația în balama.'],
      ['<b>Kugelgelenk</b> (Bild A): Bewegung nach allen Seiten, auch im Kreis. Die Schulter und die Hüfte.', 'Sferică (A): mișcare în toate direcțiile, și în cerc. Umărul și șoldul.'],
      ['<b>Scharniergelenk</b> (Bild B): nur nach vorn und zurück, wie eine Tür oder das Pendel einer Uhr. Der Ellbogen und das Knie.', 'În balama (B): doar înainte și înapoi, ca o ușă. Cotul și genunchiul.'],
      ['Die <b>Finger</b> haben Kugel- und Scharniergelenke.', 'Degetele au ambele tipuri.'],
    ], table: [['die Schulter', 'Kugelgelenk'], ['der Ellbogen', 'Scharniergelenk'], ['die Hüfte', 'Kugelgelenk'], ['die Finger', 'Kugel- und Scharniergelenke'], ['das Knie', 'Scharniergelenk']] },
    wir: { fig: 'wirbel', items: [
      ['Die Wirbelsäule besteht aus vielen kleinen Knochen: den <b>Wirbeln</b>.', 'Coloana e făcută din multe oase mici: vertebrele.'],
      ['Zwischen zwei Wirbeln liegt eine <b>Bandscheibe</b>. Sie wirkt wie ein Stoßdämpfer.', 'Între două vertebre e un disc. Funcționează ca un amortizor.'],
      ['In der Wirbelsäule liegt der <b>Nervenstrang</b>. Er ist die wichtigste Verbindung zwischen dem Körper und dem Gehirn.', 'În coloană se află cordonul nervos: legătura dintre corp și creier.'],
      ['Vom Nervenstrang gehen die <b>Nerven</b> in den ganzen Körper.', 'Din cordonul nervos pleacă nervii spre tot corpul.'],
    ] },
    mil: { items: [
      ['<b>Frage:</b> Warum sollten Milch und Fisch auf deinem Speiseplan stehen?', 'Întrebarea din test.'],
      ['<b>Antwort:</b> Weil unsere Knochen aus <b>Calcium</b>, <b>Phosphor</b> und <b>Eiweißen</b> (Proteinen) bestehen. Diese Stoffe sind in Milch und Fisch. Sie geben den Knochen <b>Härte</b> und <b>Biegsamkeit</b>.', 'Pentru că oasele sunt făcute din calciu, fosfor și proteine, care se găsesc în lapte și pește. Ele dau oaselor duritate și flexibilitate.'],
      ['Genauer (Buch S. 19): Calcium und Phosphor machen die Knochen <b>hart</b>, die Eiweiße machen sie <b>biegsam</b>.', 'Mai exact: calciul și fosforul dau duritate, proteinele dau flexibilitate.'],
      ['Gut für die Knochen: Milch, Milchprodukte (Käse, Joghurt) und Fisch.', 'Bune pentru oase: lapte, produse lactate și pește.'],
    ] },
  };

  // deterministic shuffle so generated "find" questions are stable
  function shuffleSeed(arr, seed) {
    let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  window.SCI = { T, TOPICS, Q, LEARN, name, BONES, ORGANS, SPINE };
})();
