/* Module 2: Urutan Angka & Huruf (Selisih Angka Tengah — Clickable Tiles) */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestion(options) {
    // options: { rule: 'smallest' | 'largest', itemType: 'num_easy' | 'num_med' | 'num_hard' | 'letters' }
    const rule = (options && options.rule) || 'smallest'; // Default exact user spec: SELISIH TERKECIL!
    const itemType = (options && options.itemType) || 'num_med';

    let minVal = 1, maxVal = 25;
    let isLetter = false;
    if (itemType === 'num_easy') { minVal = 1; maxVal = 24; }
    else if (itemType === 'num_med') { minVal = 10; maxVal = 65; }
    else if (itemType === 'num_hard') { minVal = 100; maxVal = 350; }
    else if (itemType === 'letters') { minVal = 1; maxVal = 26; isLetter = true; }

    let a, b, c, sorted, diffLeft, diffRight;
    let attempts = 0;
    do {
      attempts++;
      const set = new Set();
      while (set.size < 3) {
        set.add(randInt(minVal, maxVal));
      }
      const arr = Array.from(set);
      sorted = arr.slice().sort((x, y) => x - y);
      diffLeft = sorted[1] - sorted[0];
      diffRight = sorted[2] - sorted[1];
      // Keep differences reasonable and strictly unequal
      const maxSpan = isLetter ? 18 : itemType === 'num_hard' ? 95 : 30;
      if (diffLeft !== diffRight && (sorted[2] - sorted[0]) <= maxSpan && Math.abs(diffLeft - diffRight) <= (isLetter ? 6 : 15)) {
        // Shuffle display order
        const disp = sorted.slice().sort(() => Math.random() - 0.5);
        [a, b, c] = disp;
        break;
      }
    } while (attempts < 400);

    if (a === undefined) {
      sorted = [12, 19, 23];
      diffLeft = 7;
      diffRight = 4;
      [a, b, c] = [19, 23, 12];
    }

    const toLabel = (v) => (isLetter ? String.fromCharCode(64 + v) : String(v));
    const displayValues = [a, b, c];
    const displayLabels = displayValues.map(toLabel);

    const smallerDiffVal = diffLeft < diffRight ? sorted[0] : sorted[2];
    const largerDiffVal = diffLeft > diffRight ? sorted[0] : sorted[2];
    const correctVal = rule === 'smallest' ? smallerDiffVal : largerDiffVal;
    const correctIndex = displayValues.indexOf(correctVal);

    const sortedLabels = sorted.map(toLabel);
    const ruleText = rule === 'smallest' ? 'SELISIH TERKECIL' : 'SELISIH TERBESAR';

    const explanation =
      `Urutkan dari terkecil: **${sortedLabels[0]}** — **${sortedLabels[1]}** (tengah) — **${sortedLabels[2]}**. ` +
      `Selisih kiri (${sortedLabels[1]} − ${sortedLabels[0]}) = **${diffLeft}**, ` +
      `selisih kanan (${sortedLabels[2]} − ${sortedLabels[1]}) = **${diffRight}**. ` +
      `Karena mencari **${ruleText}**, jawaban yang tepat adalah **${toLabel(correctVal)}** (selisih ${rule === 'smallest' ? Math.min(diffLeft, diffRight) : Math.max(diffLeft, diffRight)}).`;

    return {
      isLetter,
      rule,
      ruleText,
      displayValues,
      displayLabels,
      sortedLabels,
      diffLeft,
      diffRight,
      correctVal,
      correctLabel: toLabel(correctVal),
      correctIndex,
      explanation
    };
  }

  window.ModNumberOrder = {
    id: 'number-order',
    name: 'Urutan Angka & Huruf (Selisih Tengah)',
    shortName: 'Urutan & Selisih',
    description: 'Urutkan 3 angka/huruf dari terkecil, hitung selisih angka tengah ke kiri & kanan, lalu klik langsung angka pada soal (Mode A: Selisih Terkecil / Mode B: Selisih Terbesar).',
    generateQuestion,
    tips: [
      'Langsung cari ANGKA TENGAH (median) dengan mata—tidak perlu menuliskan ulang urutannya.',
      'Bandingkan jarak mental ke kiri dan ke kanan. Di Mode A, klik angka dengan selisih TERKECIL.',
      'Gunakan tombol keyboard 1, 2, 3 untuk klik tile kiri, tengah, atau kanan super cepat!',
      'Di hari-H, selalu baca ulang apakah instruksi meminta selisih TERKECIL atau TERBESAR.'
    ]
  };
})();
