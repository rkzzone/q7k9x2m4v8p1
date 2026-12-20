/* Module 5: Tes Hitungan, Numerik & Deret Angka/Huruf */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    return arr.slice().sort(() => Math.random() - 0.5);
  }

  function makeNumericOptions(answer, step) {
    const set = new Set([answer]);
    const deltas = [-3, -2, -1, 1, 2, 3, 4, -4, 5, -5];
    while (set.size < 5) {
      const d = deltas[Math.floor(Math.random() * deltas.length)] * (step || 1);
      const cand = answer + d;
      if (cand !== answer && cand >= 0) set.add(cand);
    }
    const opts = shuffle(Array.from(set)).map(String);
    return { options: opts, correctIndex: opts.indexOf(String(answer)) };
  }

  function genDoubleDiffSeries() {
    const start = randInt(2, 15);
    const d1 = randInt(2, 6);
    const dd = randInt(2, 4);
    const seq = [start];
    let diff = d1;
    for (let i = 0; i < 5; i++) {
      seq.push(seq[seq.length - 1] + diff);
      diff += dd;
    }
    const answer = seq.pop();
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    const diffs = [];
    for (let i = 1; i < seq.length; i++) diffs.push(`+${seq[i] - seq[i - 1]}`);
    return {
      category: 'Deret Bertingkat (Selisih Tingkat 2)',
      prompt: `Lanjutkan deret angka berikut: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Selisih antar suku: ${diffs.join(', ')}. Selisih bertambah +${dd} tiap langkah, sehingga selisih berikutnya adalah +${seq[seq.length - 1] - seq[seq.length - 2] + dd}. Jadi ${seq[seq.length - 1]} + ${seq[seq.length - 1] - seq[seq.length - 2] + dd} = **${answer}**.`
    };
  }

  function genAlternatingSeries() {
    const a0 = randInt(5, 20);
    const da = randInt(3, 7);
    const b0 = randInt(40, 80);
    const db = randInt(3, 8);
    // Pattern: a0, b0, a0+da, b0-db, a0+2da, b0-2db, ? (which is a0+3da)
    const seq = [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db];
    const answer = a0 + 3 * da;
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    return {
      category: 'Deret Selang-Seling (2 Larik)',
      prompt: `Tentukan angka selanjutnya: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: `Ini adalah 2 deret yang saling melompati! Larik ganjil (posisi 1, 3, 5, 7): ${a0}, ${a0 + da}, ${a0 + 2 * da} (pola +${da}). Larik genap (posisi 2, 4, 6): ${b0}, ${b0 - db}, ${b0 - 2 * db} (pola −${db}). Posisi ke-7 mengikuti larik ganjil: ${a0 + 2 * da} + ${da} = **${answer}**.`
    };
  }

  function genFibonacciOffset() {
    const a = randInt(2, 6);
    const b = randInt(3, 8);
    const offset = Math.random() < 0.5 ? 0 : 1;
    const seq = [a, b];
    for (let i = 0; i < 4; i++) {
      seq.push(seq[seq.length - 1] + seq[seq.length - 2] + offset);
    }
    const answer = seq.pop();
    const { options, correctIndex } = makeNumericOptions(answer, 1);
    return {
      category: 'Deret Fibonacci / Jumlah 2 Suku',
      prompt: `Temukan angka yang tepat berikutnya: ${seq.join(', ')}, ...`,
      options,
      correctIndex,
      explanation: offset === 0
        ? `Setiap angka adalah jumlah 2 angka sebelumnya (Fibonacci): ${seq[seq.length - 2]} + ${seq[seq.length - 1]} = **${answer}**.`
        : `Setiap angka adalah (jumlah 2 angka sebelumnya + 1): ${seq[seq.length - 2]} + ${seq[seq.length - 1]} + 1 = **${answer}**.`
    };
  }

  function genLetterSeries() {
    const start = randInt(0, 5);
    const step1 = randInt(1, 3);
    const accel = Math.random() < 0.5 ? 1 : 0; // constant or +1 accelerating
    const idxs = [start];
    let step = step1;
    for (let i = 0; i < 5; i++) {
      idxs.push((idxs[idxs.length - 1] + step) % 26);
      step += accel;
    }
    const ansIdx = idxs.pop();
    const letters = idxs.map((i) => String.fromCharCode(65 + i));
    const ansChar = String.fromCharCode(65 + ansIdx);

    const optSet = new Set([ansChar]);
    while (optSet.size < 5) {
      const d = randInt(-4, 4);
      const c = String.fromCharCode(65 + ((ansIdx + d + 26) % 26));
      optSet.add(c);
    }
    const options = shuffle(Array.from(optSet));
    return {
      category: 'Deret Huruf (Alfabet)',
      prompt: `Huruf apa yang tepat melanjutkan deret: ${letters.join(', ')}, ...`,
      options,
      correctIndex: options.indexOf(ansChar),
      explanation: `Konversi huruf ke angka (A=1..Z=26): ${idxs.map((x) => x + 1).join(', ')}. ${accel === 0 ? `Pola konstan +${step1}` : `Pola bertingkat +${step1}, +${step1 + 1}, +${step1 + 2}, dst`}. Maka huruf ke-${ansIdx + 1} adalah **${ansChar}**.`
    };
  }

  function genPercentageBusiness() {
    const templates = [
      () => {
        const base = randInt(4, 16) * 50000;
        const disc = [10, 15, 20, 25][randInt(0, 3)];
        const finalPrice = base * (100 - disc) / 100;
        const { options, correctIndex } = makeNumericOptions(finalPrice, 10000);
        return {
          category: 'Aritmatika Bisnis & Persentase',
          prompt: `Sebuah paket barang berharga Rp${base.toLocaleString('id-ID')} mendapat diskon ${disc}%. Berapa harga jual setelah diskon?`,
          options: options.map((v) => 'Rp' + Number(v).toLocaleString('id-ID')),
          correctIndex,
          explanation: `Harga akhir = ${100 - disc}% × Rp${base.toLocaleString('id-ID')} = **Rp${finalPrice.toLocaleString('id-ID')}**.`
        };
      },
      () => {
        const oldVal = randInt(4, 12) * 20;
        const pct = [15, 20, 25, 30, 40][randInt(0, 4)];
        const newVal = oldVal + (oldVal * pct) / 100;
        const { options, correctIndex } = makeNumericOptions(newVal, 5);
        return {
          category: 'Analitik Data & Pertumbuhan',
          prompt: `Dashboard penjualan mencatat ${oldVal} ribu transaksi pada Q1. Jika Q2 tumbuh sebesar ${pct}%, berapa ribu transaksi pada Q2?`,
          options: options.map((v) => v + ' ribu'),
          correctIndex,
          explanation: `Pertumbuhan = ${pct}% × ${oldVal} = ${(oldVal * pct) / 100}. Total Q2 = ${oldVal} + ${(oldVal * pct) / 100} = **${newVal} ribu**.`
        };
      },
      () => {
        const servers = randInt(3, 6);
        const hours = randInt(4, 8);
        const mult = randInt(2, 3);
        const newServers = servers * mult;
        const ans = (servers * hours) / newServers; // wait ensure integer
        const totalWork = servers * hours * 2;
        const s1 = servers;
        const h1 = hours * 2;
        const s2 = servers * 2;
        const h2 = hours;
        const { options, correctIndex } = makeNumericOptions(h2, 1);
        return {
          category: 'Perbandingan Berbalik Nilai',
          prompt: `${s1} worker pipeline data dapat memproses batch harian dalam ${h1} jam. Jika jumlah worker ditambah menjadi ${s2} (kapasitas sama), berapa jam waktu proses yang dibutuhkan?`,
          options: options.map((v) => v + ' jam'),
          correctIndex,
          explanation: `Perbandingan berbalik nilai: (${s1} × ${h1}) ÷ ${s2} = ${totalWork} ÷ ${s2} = **${h2} jam**.`
        };
      },
      () => {
        const a = randInt(12, 35);
        const b = randInt(4, 9);
        const c = randInt(15, 60);
        const ans = a * b - c;
        const { options, correctIndex } = makeNumericOptions(ans, 2);
        return {
          category: 'Hitung Cepat Campuran',
          prompt: `Hitung hasil dari: (${a} × ${b}) − ${c} = ...`,
          options,
          correctIndex,
          explanation: `Kerjakan perkalian dulu: ${a} × ${b} = ${a * b}. Kemudian ${a * b} − ${c} = **${ans}**.`
        };
      },
      () => {
        const rA = randInt(2, 5);
        const rB = randInt(3, 7);
        const k = randInt(12, 25);
        const total = (rA + rB) * k;
        const ans = rB * k;
        const { options, correctIndex } = makeNumericOptions(ans, 5);
        return {
          category: 'Rasio & Proporsi',
          prompt: `Perbandingan anggaran infrastruktur Cloud terhadap Analytics adalah ${rA} : ${rB}. Jika total anggaran Rp${total} juta, berapa anggaran untuk Analytics?`,
          options: options.map((v) => 'Rp' + v + ' juta'),
          correctIndex,
          explanation: `Total rasio = ${rA} + ${rB} = ${rA + rB}. Nilai 1 bagian = ${total} ÷ ${rA + rB} = ${k} juta. Bagian Analytics = ${rB} × ${k} = **Rp${ans} juta**.`
        };
      }
    ];
    return templates[Math.floor(Math.random() * templates.length)]();
  }

  function generateQuestion(category) {
    // category: 'all' | 'deret' | 'hitungan'
    if (category === 'deret') {
      const fns = [genDoubleDiffSeries, genAlternatingSeries, genFibonacciOffset, genLetterSeries];
      return fns[Math.floor(Math.random() * fns.length)]();
    }
    if (category === 'hitungan') {
      return genPercentageBusiness();
    }
    const allFns = [
      genDoubleDiffSeries,
      genAlternatingSeries,
      genFibonacciOffset,
      genLetterSeries,
      genPercentageBusiness,
      genPercentageBusiness
    ];
    return allFns[Math.floor(Math.random() * allFns.length)]();
  }

  window.ModArithmetic = {
    id: 'arithmetic',
    name: 'Tes Hitungan, Numerik & Deret',
    shortName: 'Tes Hitungan',
    description: 'Latihan aritmatika cepat, persentase, rasio, soal cerita bisnis/data, serta deret angka bertingkat, selang-seling 2 larik, Fibonacci, dan deret huruf.',
    generateQuestion,
    tips: [
      'Pada deret angka, selalu cek selisih tingkat-1 dulu; jika naik-turun, curigai pola lompat 2 larik!',
      'Untuk persentase cepat, pecah menjadi kelipatan 10% dan 5% (misal 15% = 10% + separuhnya).',
      'Pada deret huruf, ingat patokan cepat: E=5, J=10, O=15, T=20, Y=25 (EJOTY).'
    ]
  };
})();
