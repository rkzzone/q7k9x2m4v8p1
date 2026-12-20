/* Module 5: Tes Hitungan, Numerik & Deret (12 Unlimited Procedural Generators) */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  function makeNumericOptions(answer, step) {
    const set = new Set([answer]);
    const deltas = [-4, -3, -2, -1, 1, 2, 3, 4, 5, -5, 6, -6, 8, -8];
    let guard = 0;
    while (set.size < 5 && guard < 100) {
      guard++;
      const d = deltas[Math.floor(Math.random() * deltas.length)] * (step || 1);
      const cand = answer + d;
      if (cand !== answer && cand >= 0) set.add(cand);
    }
    while (set.size < 5) set.add(answer + set.size * (step || 1));
    const opts = shuffle(Array.from(set)).map(String);
    return { options: opts, correctIndex: opts.indexOf(String(answer)) };
  }

  // 1. Double-difference ascending or descending
  function genDoubleDiffSeries() {
    const asc = Math.random() < 0.7;
    if (asc) {
      const start = randInt(2, 18);
      const d1 = randInt(2, 7);
      const dd = randInt(2, 5);
      const seq = [start];
      let diff = d1;
      for (let i = 0; i < 5; i++) { seq.push(seq[seq.length - 1] + diff); diff += dd; }
      const answer = seq.pop();
      const { options, correctIndex } = makeNumericOptions(answer, 1);
      return {
        category: 'Deret Bertingkat (+Selisih)',
        prompt: `Lanjutkan deret angka berikut: ${seq.join(', ')}, ...`,
        options,
        correctIndex,
        explanation: `Selisih tingkat-1 naik +${dd} tiap langkah. Langkah terakhir +${seq[seq.length - 1] - seq[seq.length - 2] + dd} → **${answer}**.`
      };
    } else {
      const start = randInt(95, 160);
      const d1 = randInt(3, 6);
      const dd = randInt(2, 4);
      const seq = [start];
      let diff = d1;
      for (let i = 0; i < 5; i++) { seq.push(seq[seq.length - 1] - diff); diff += dd; }
      const answer = seq.pop();
      const { options, correctIndex } = makeNumericOptions(answer, 1);
      return {
        category: 'Deret Bertingkat Menurun',
        prompt: `Tentukan suku selanjutnya: ${seq.join(', ')}, ...`,
        options,
        correctIndex,
        explanation: `Pengurangan bertambah −${dd} tiap langkah. Suku berikutnya = ${seq[seq.length - 1]} − ${seq[seq.length - 2] - seq[seq.length - 1] + dd} = **${answer}**.`
      };
    }
  }

  // 2. Alternating 2-track series
  function genAlternatingSeries() {
    const a0 = randInt(4, 24);
    const da = randInt(3, 9);
    const b0 = randInt(45, 95);
    const db = randInt(3, 9);
    const askOdd = Math.random() < 0.5;
    const seq = askOdd
      ? [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db]
      : [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db, a0 + 3 * da];
    const answer = askOdd ? a0 + 3 * da : b0 - 3 * db;
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    return {
      category: 'Deret Selang-Seling (2 Larik)',
      prompt: `Tentukan angka selanjutnya: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `2 larik saling melompati: Larik ganjil (+${da}) dan larik genap (−${db}). Maka suku berikutnya = **${answer}**.`
    };
  }

  // 3. 3-track interleaved series (Hard!)
  function genThreeTrackSeries() {
    const a = randInt(2, 10), da = randInt(2, 5);
    const b = randInt(20, 40), db = randInt(2, 6);
    const c = randInt(50, 80), dc = randInt(3, 6);
    const seq = [a, b, c, a + da, b + db, c - dc, a + 2 * da, b + 2 * db];
    const answer = c - 2 * dc;
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    return {
      category: 'Deret Lompat 3 Larik (Advanced)',
      prompt: `Temukan angka pelengkap deret: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Pola lompat 3 suku! Posisi 3, 6, 9 membentuk deret: ${c}, ${c - dc}, ... (pola −${dc}). Jadi ${c - dc} − ${dc} = **${answer}**.`
    };
  }

  // 4. Fibonacci / offset
  function genFibonacciOffset() {
    const a = randInt(2, 7);
    const b = randInt(3, 9);
    const offset = randInt(-1, 2);
    const seq = [a, b];
    for (let i = 0; i < 4; i++) seq.push(seq[seq.length - 1] + seq[seq.length - 2] + offset);
    const answer = seq.pop();
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    const offTxt = offset === 0 ? '' : offset > 0 ? ` + ${offset}` : ` − ${Math.abs(offset)}`;
    return {
      category: 'Deret Fibonacci / Jumlah 2 Suku',
      prompt: `Angka selanjutnya dari deret: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Aturan: jumlah 2 suku sebelumnya${offTxt} → ${seq[seq.length - 2]} + ${seq[seq.length - 1]}${offTxt} = **${answer}**.`
    };
  }

  // 5. Multiply + Add/Sub rule (x2 + k)
  function genMultAddSeries() {
    const start = randInt(2, 6);
    const mult = 2;
    const k = [1, -1, 2, 3][randInt(0, 3)];
    const seq = [start];
    for (let i = 0; i < 4; i++) seq.push(seq[seq.length - 1] * mult + k);
    const answer = seq.pop();
    const { options, correctIndex } = makeNumericOptions(answer, 2);
    return {
      category: 'Deret Rasio Campuran (×2 ± k)',
      prompt: `Lanjutkan deret berikut: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Setiap suku dikali 2 lalu ${k >= 0 ? '+ ' + k : '− ' + Math.abs(k)}. Maka (${seq[seq.length - 1]} × 2) ${k >= 0 ? '+ ' + k : '− ' + Math.abs(k)} = **${answer}**.`
    };
  }

  // 6. Squares / Cubes + offset
  function genSquareSeries() {
    const base = randInt(2, 6);
    const offset = randInt(-3, 5);
    const seq = [0, 1, 2, 3, 4].map((i) => (base + i) * (base + i) + offset);
    const answer = (base + 5) * (base + 5) + offset;
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    return {
      category: 'Deret Bilangan Kuadrat',
      prompt: `Tentukan angka berikutnya: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Pola n² ${offset >= 0 ? '+ ' + offset : '− ' + Math.abs(offset)} mulai dari n=${base}. Berikutnya (${base + 5})² ${offset >= 0 ? '+ ' + offset : '− ' + Math.abs(offset)} = **${answer}**.`
    };
  }

  // 7. Letter series (constant, accelerating, or 2-track)
  function genLetterSeries() {
    const start = randInt(0, 8);
    const step1 = randInt(1, 4);
    const accel = Math.random() < 0.5 ? 1 : 0;
    const idxs = [start];
    let step = step1;
    for (let i = 0; i < 5; i++) { idxs.push((idxs[idxs.length - 1] + step) % 26); step += accel; }
    const ansIdx = idxs.pop();
    const letters = idxs.map((i) => String.fromCharCode(65 + i));
    const ansChar = String.fromCharCode(65 + ansIdx);
    const optSet = new Set([ansChar]);
    while (optSet.size < 5) optSet.add(String.fromCharCode(65 + ((ansIdx + randInt(-5, 5) + 26) % 26)));
    const options = shuffle(Array.from(optSet));
    return {
      category: 'Deret Huruf (Alfabet)',
      prompt: `Huruf yang tepat melanjutkan deret: ${letters.join(', ')}, ...`,
      options,
      correctIndex: options.indexOf(ansChar),
      explanation: `Posisi alfabet: ${idxs.map((x) => x + 1).join(', ')}. ${accel === 0 ? `Konstan +${step1}` : `Bertingkat +${step1}, +${step1 + 1}, ...`} → huruf ke-${ansIdx + 1} adalah **${ansChar}**.`
    };
  }

  // 8. Alpha-Numeric combo series (A2, C5, F9, ...)
  function genAlphaNumSeries() {
    const l0 = randInt(0, 5), dl = randInt(2, 4);
    const n0 = randInt(2, 10), dn = randInt(3, 7);
    const seq = [];
    for (let i = 0; i < 4; i++) {
      seq.push(String.fromCharCode(65 + ((l0 + i * dl) % 26)) + (n0 + i * dn));
    }
    const ansL = String.fromCharCode(65 + ((l0 + 4 * dl) % 26));
    const ansN = n0 + 4 * dn;
    const answer = ansL + ansN;
    const optSet = new Set([answer]);
    const cand = [
      String.fromCharCode(65 + ((l0 + 4 * dl + 1) % 26)) + ansN,
      ansL + (ansN + dn),
      ansL + (ansN - 2),
      String.fromCharCode(65 + ((l0 + 4 * dl + 25) % 26)) + (ansN + 1),
      String.fromCharCode(65 + ((l0 + 4 * dl + 2) % 26)) + (ansN - 1)
    ];
    cand.forEach((c) => { if (optSet.size < 5) optSet.add(c); });
    const options = shuffle(Array.from(optSet));
    return {
      category: 'Kombinasi Huruf & Angka',
      prompt: `Lanjutkan deret kombinasi: ${seq.join(', ')}, ...`,
      options,
      correctIndex: options.indexOf(answer),
      explanation: `Huruf bertambah +${dl} alfabet → **${ansL}**; angka bertambah +${dn} → **${ansN}**. Gabungannya **${answer}**.`
    };
  }

  // 9-12. Applied Quantitative & Rapid Mental Math
  function genArithmeticWord() {
    const templates = [
      () => {
        const base = randInt(4, 24) * 25000;
        const disc = [10, 15, 20, 25, 30][randInt(0, 4)];
        const finalPrice = (base * (100 - disc)) / 100;
        const { options, correctIndex } = makeNumericOptions(finalPrice, 5000);
        return {
          category: 'Persentase & Diskon',
          prompt: `Sebuah paket barang berharga Rp${base.toLocaleString('id-ID')} mendapat diskon ${disc}%. Berapa harga jual setelah diskon?`,
          options: options.map((v) => 'Rp' + Number(v).toLocaleString('id-ID')),
          correctIndex,
          explanation: `Harga akhir = ${100 - disc}% × Rp${base.toLocaleString('id-ID')} = **Rp${finalPrice.toLocaleString('id-ID')}**.`
        };
      },
      () => {
        const oldVal = randInt(4, 18) * 20;
        const pct = [15, 20, 25, 30, 40][randInt(0, 4)];
        const up = Math.random() < 0.65;
        const delta = (oldVal * pct) / 100;
        const newVal = up ? oldVal + delta : oldVal - delta;
        const { options, correctIndex } = makeNumericOptions(newVal, 5);
        return {
          category: 'Persentase Pertumbuhan',
          prompt: `Volume transaksi Q1 tercatat ${oldVal} ribu unit. Jika Q2 ${up ? 'meningkat' : 'menurun'} sebesar ${pct}%, berapa ribu unit pada Q2?`,
          options: options.map((v) => v + ' ribu'),
          correctIndex,
          explanation: `Perubahan = ${pct}% × ${oldVal} = ${delta}. Maka ${oldVal} ${up ? '+' : '−'} ${delta} = **${newVal} ribu**.`
        };
      },
      () => {
        const s1 = randInt(3, 8);
        const h2 = randInt(3, 9);
        const mult = randInt(2, 3);
        const h1 = h2 * mult;
        const s2 = s1 * mult;
        const { options, correctIndex } = makeNumericOptions(h2, 1);
        return {
          category: 'Perbandingan Berbalik Nilai',
          prompt: `${s1} mesin memproses pekerjaan dalam ${h1} jam. Jika jumlah mesin ditambah menjadi ${s2} (kapasitas sama), berapa jam waktu yang dibutuhkan?`,
          options: options.map((v) => v + ' jam'),
          correctIndex,
          explanation: `Berbalik nilai: (${s1} × ${h1}) ÷ ${s2} = **${h2} jam**.`
        };
      },
      () => {
        const a = randInt(12, 48);
        const b = randInt(4, 12);
        const c = randInt(15, 95);
        const add = Math.random() < 0.5;
        const ans = add ? a * b + c : a * b - c;
        const { options, correctIndex } = makeNumericOptions(ans, 2);
        return {
          category: 'Hitung Cepat Campuran',
          prompt: `Hitung hasil dari: (${a} × ${b}) ${add ? '+' : '−'} ${c} = ...`,
          options,
          correctIndex,
          explanation: `${a} × ${b} = ${a * b}. Lalu ${a * b} ${add ? '+' : '−'} ${c} = **${ans}**.`
        };
      },
      () => {
        const rA = randInt(2, 6), rB = randInt(3, 8), k = randInt(8, 25);
        const total = (rA + rB) * k;
        const askA = Math.random() < 0.5;
        const ans = (askA ? rA : rB) * k;
        const { options, correctIndex } = makeNumericOptions(ans, 4);
        return {
          category: 'Rasio & Proporsi',
          prompt: `Perbandingan anggaran Tim A dan Tim B adalah ${rA} : ${rB}. Jika total anggaran Rp${total} juta, berapa bagian ${askA ? 'Tim A' : 'Tim B'}?`,
          options: options.map((v) => 'Rp' + v + ' juta'),
          correctIndex,
          explanation: `1 bagian = ${total} ÷ (${rA}+${rB}) = ${k} juta. Bagian ${askA ? 'Tim A' : 'Tim B'} = ${askA ? rA : rB} × ${k} = **Rp${ans} juta**.`
        };
      },
      () => {
        const speed = [40, 50, 60, 75, 80][randInt(0, 4)];
        const hrs = [1.5, 2, 2.5, 3, 4][randInt(0, 4)];
        const dist = speed * hrs;
        const { options, correctIndex } = makeNumericOptions(dist, 10);
        return {
          category: 'Jarak & Kecepatan',
          prompt: `Kendaraan melaju dengan kecepatan rata-rata ${speed} km/jam selama ${hrs} jam. Berapa kilometer jarak yang ditempuh?`,
          options: options.map((v) => v + ' km'),
          correctIndex,
          explanation: `Jarak = Kecepatan × Waktu = ${speed} × ${hrs} = **${dist} km**.`
        };
      },
      () => {
        const n = randInt(3, 6);
        const mean = randInt(65, 88);
        const total = n * mean;
        const newScore = mean + randInt(1, 3) * (n + 1);
        const newMean = (total + newScore) / (n + 1);
        const { options, correctIndex } = makeNumericOptions(newMean, 1);
        return {
          category: 'Rata-Rata (Mean)',
          prompt: `Rata-rata nilai ${n} peserta adalah ${mean}. Jika 1 peserta baru masuk dengan nilai ${newScore}, berapa rata-rata barunya?`,
          options,
          correctIndex,
          explanation: `Total baru = (${n}×${mean}) + ${newScore} = ${total + newScore}. Rata-rata = ${total + newScore} ÷ ${n + 1} = **${newMean}**.`
        };
      }
    ];
    return templates[Math.floor(Math.random() * templates.length)]();
  }

  function generateQuestion(category) {
    const deretFns = [
      genDoubleDiffSeries,
      genAlternatingSeries,
      genThreeTrackSeries,
      genFibonacciOffset,
      genMultAddSeries,
      genSquareSeries,
      genLetterSeries,
      genAlphaNumSeries
    ];
    if (category === 'deret') {
      return deretFns[Math.floor(Math.random() * deretFns.length)]();
    }
    if (category === 'hitungan') {
      return genArithmeticWord();
    }
    if (Math.random() < 0.55) {
      return deretFns[Math.floor(Math.random() * deretFns.length)]();
    }
    return genArithmeticWord();
  }

  window.ModArithmetic = {
    id: 'arithmetic',
    name: 'Tes Hitungan, Numerik & Deret',
    shortName: 'Tes Hitungan',
    description: '12 generator tak terbatas: deret bertingkat, 2–3 larik selang-seling, Fibonacci, rasio ×2±k, kuadrat, huruf, kombinasi angka-huruf, persentase, perbandingan, dan rata-rata.',
    generateQuestion,
    tips: [
      'Pada deret angka, cek selisih tingkat-1 dulu; jika naik-turun, curigai pola lompat 2 atau 3 larik!',
      'Untuk persentase cepat, pecah menjadi kelipatan 10% dan 5% (misal 15% = 10% + separuhnya).',
      'Pada deret huruf, ingat patokan cepat: E=5, J=10, O=15, T=20, Y=25 (EJOTY).'
    ]
  };
})();
