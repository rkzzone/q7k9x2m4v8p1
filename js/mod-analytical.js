/* Module 1: Penalaran Analitis (Perbandingan — GIA Reasoning & Rantai 3-4 Orang) */
(function () {
  const NAMES = [
    'Andi', 'Budi', 'Citra', 'Dina', 'Eko', 'Fajar', 'Gita', 'Hendra',
    'Intan', 'Joko', 'Karina', 'Lutfi', 'Maya', 'Nadia', 'Omar', 'Putri',
    'Raka', 'Sinta', 'Taufik', 'Vina', 'Wawan', 'Yuni', 'Zaki', 'Rina'
  ];

  const DIMENSIONS = [
    { high: 'lebih berat', low: 'lebih ringan', superHigh: 'paling berat', superLow: 'paling ringan', label: 'Berat' },
    { high: 'lebih tinggi', low: 'lebih pendek', superHigh: 'paling tinggi', superLow: 'paling pendek', label: 'Tinggi' },
    { high: 'lebih cepat', low: 'lebih lambat', superHigh: 'paling cepat', superLow: 'paling lambat', label: 'Kecepatan' },
    { high: 'lebih tua', low: 'lebih muda', superHigh: 'paling tua', superLow: 'paling muda', label: 'Usia' },
    { high: 'lebih kuat', low: 'lebih lemah', superHigh: 'paling kuat', superLow: 'paling lemah', label: 'Kekuatan' },
    { high: 'lebih mahal', low: 'lebih murah', superHigh: 'paling mahal', superLow: 'paling murah', label: 'Harga', subjectPrefix: 'Tas ' },
    { high: 'lebih jauh', low: 'lebih dekat', superHigh: 'paling jauh', superLow: 'paling dekat', label: 'Jarak', subjectPrefix: 'Rumah ' },
    { high: 'lebih rajin', low: 'lebih malas', superHigh: 'paling rajin', superLow: 'paling malas', label: 'Kerajinan' },
    { high: 'lebih pintar', low: 'kurang pintar', superHigh: 'paling pintar', superLow: 'paling kurang pintar', label: 'Nilai' },
    { high: 'lebih luas', low: 'lebih sempit', superHigh: 'paling luas', superLow: 'paling sempit', label: 'Luas', subjectPrefix: 'Ruang ' }
  ];

  function pickUnique(arr, n) {
    const copy = arr.slice();
    const out = [];
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(Math.random() * copy.length);
      out.push(copy.splice(idx, 1)[0]);
    }
    return out;
  }

  function generateQuestion(difficulty) {
    // difficulty: 'standard' | 'negasi' | 'rantai' | 'campuran'
    let mode = difficulty;
    if (mode === 'campuran') {
      const r = Math.random();
      mode = r < 0.35 ? 'standard' : r < 0.7 ? 'negasi' : 'rantai';
    }

    const dim = DIMENSIONS[Math.floor(Math.random() * DIMENSIONS.length)];
    const pref = dim.subjectPrefix || '';

    if (mode === 'standard') {
      const [n1, n2] = pickUnique(NAMES, 2);
      const s1 = pref + n1;
      const s2 = pref + n2;
      const firstIsHigher = Math.random() < 0.5;
      const phrase = firstIsHigher ? dim.high : dim.low;
      const statement = `${s1} ${phrase} daripada ${s2}.`;

      const higher = firstIsHigher ? s1 : s2;
      const lower = firstIsHigher ? s2 : s1;

      const askHigh = Math.random() < 0.5;
      const question = `Siapa/mana yang ${askHigh ? dim.high : dim.low}?`;
      const answer = askHigh ? higher : lower;
      const options = Math.random() < 0.5 ? [s1, s2] : [s2, s1];

      return {
        type: 'standard',
        badge: 'Perbandingan 2 Subjek',
        statement,
        question,
        options,
        correctIndex: options.indexOf(answer),
        explanation: `Dari pernyataan "${statement}", urutan ${dim.label.toLowerCase()} adalah: ${higher} (${dim.high}) > ${lower} (${dim.low}). Maka yang ${askHigh ? dim.high : dim.low} adalah **${answer}**.`
      };
    }

    if (mode === 'negasi') {
      const [n1, n2] = pickUnique(NAMES, 2);
      const s1 = pref + n1;
      const s2 = pref + n2;
      // "A tidak lebih ringan dari B" -> A is heavier (higher)
      // "A tidak lebih berat dari B" -> A is lighter (lower)
      // "A tidak seberat B" -> A is lighter (lower)
      const variants = [
        { stmt: `${s1} tidak ${dim.low} daripada ${s2}.`, higher: s1, lower: s2, note: `"tidak ${dim.low}" berarti "${dim.high}"` },
        { stmt: `${s1} tidak ${dim.high} daripada ${s2}.`, higher: s2, lower: s1, note: `"tidak ${dim.high}" berarti "${dim.low}"` },
        { stmt: `${s1} bukan yang ${dim.low} di antara ${s1} dan ${s2}.`, higher: s1, lower: s2, note: `"bukan yang ${dim.low}" berarti "${dim.high}"` },
        { stmt: `${s1} bukan yang ${dim.high} di antara ${s1} dan ${s2}.`, higher: s2, lower: s1, note: `"bukan yang ${dim.high}" berarti "${dim.low}"` }
      ];
      const v = variants[Math.floor(Math.random() * variants.length)];
      const askHigh = Math.random() < 0.5;
      const question = `Berdasarkan pernyataan tersebut, mana yang ${askHigh ? dim.high : dim.low}?`;
      const answer = askHigh ? v.higher : v.lower;
      const options = Math.random() < 0.5 ? [s1, s2] : [s2, s1];

      return {
        type: 'negasi',
        badge: 'Inversi & Negasi (Advanced)',
        statement: v.stmt,
        question,
        options,
        correctIndex: options.indexOf(answer),
        explanation: `Ubah negasi terlebih dahulu: ${v.note}. Urutan: ${v.higher} > ${v.lower}. Jadi jawabannya **${answer}**.`
      };
    }

    // mode === 'rantai' (3 or 4 subjects)
    const count = Math.random() < 0.55 ? 3 : 4;
    const rawNames = pickUnique(NAMES, count);
    const ordered = rawNames.map((n) => pref + n); // index 0 = highest, last = lowest

    // Build clues connecting adjacent elements in shuffled order
    const clues = [];
    for (let i = 0; i < count - 1; i++) {
      const a = ordered[i];
      const b = ordered[i + 1];
      const pattern = Math.floor(Math.random() * 3);
      if (pattern === 0) {
        clues.push(`${a} ${dim.high} daripada ${b}.`);
      } else if (pattern === 1) {
        clues.push(`${b} ${dim.low} daripada ${a}.`);
      } else {
        clues.push(`${b} tidak ${dim.high} daripada ${a}.`);
      }
    }
    // Shuffle clues so user must assemble the chain
    clues.sort(() => Math.random() - 0.5);
    const statement = clues.join(' ');

    const askType = Math.floor(Math.random() * (count === 3 ? 3 : 4));
    let question, answer;
    if (askType === 0) {
      question = `Siapa/mana yang ${dim.superHigh}?`;
      answer = ordered[0];
    } else if (askType === 1) {
      question = `Siapa/mana yang ${dim.superLow}?`;
      answer = ordered[count - 1];
    } else if (askType === 2 && count === 3) {
      question = `Siapa/mana yang berada di urutan tengah?`;
      answer = ordered[1];
    } else {
      question = `Siapa/mana yang menempati urutan ke-2 dari yang ${dim.superHigh}?`;
      answer = ordered[1];
    }

    const options = ordered.slice().sort(() => Math.random() - 0.5);
    const chainStr = ordered.join(' > ');

    return {
      type: 'rantai',
      badge: 'Rantai Analitis (Lanjutan)',
      statement,
      question,
      options,
      correctIndex: options.indexOf(answer),
      explanation: `Susun urutan dari yang ${dim.superHigh} ke ${dim.superLow}: **${chainStr}**. Maka jawabannya adalah **${answer}**.`
    };
  }

  window.ModAnalytical = {
    id: 'analytical',
    name: 'Penalaran Analitis (Perbandingan)',
    shortName: 'Penalaran Analitis',
    description: 'Latihan perbandingan berat/tinggi/kecepatan/usia, negasi ganda, rantai 3–4 orang, dan Mode Memori 2-Tahap.',
    generateQuestion,
    tips: [
      'Ubah langsung pernyataan ke panah mental: simpan hanya siapa yang "LEBIH" di kepala.',
      'Pada Mode Memori GIA (2-Tahap), klik "Lihat Pertanyaan" segera setelah Anda yakin siapa yang lebih tinggi/berat.',
      'Waspadai kalimat negasi ("tidak lebih ringan" = lebih berat).',
      'Untuk rantai 3–4 orang, susun inisial vertikal di kertas coretan agar tidak tertukar.'
    ]
  };
})();
