/* Module 3: Pasangan Huruf (Perceptual Speed — Kapital Atas vs Kecil Bawah) */
(function () {
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  // Visually confusable pairs (uppercase -> misleading lowercase)
  const CONFUSABLES = {
    'B': ['d', 'p', 'h'],
    'C': ['o', 'e', 'g'],
    'D': ['b', 'o', 'q'],
    'E': ['f', 'c', 'l'],
    'F': ['t', 'e', 'r'],
    'G': ['q', 'c', 'o'],
    'H': ['n', 'k', 'b'],
    'I': ['l', 'j', 't'],
    'J': ['i', 'l', 'g'],
    'K': ['h', 'x', 'r'],
    'L': ['i', 't', 'f'],
    'M': ['n', 'w', 'u'],
    'N': ['m', 'h', 'u'],
    'O': ['c', 'q', 'a'],
    'P': ['q', 'b', 'd'],
    'Q': ['g', 'p', 'o'],
    'R': ['k', 'n', 'f'],
    'S': ['z', 'c', 'e'],
    'T': ['f', 'l', 'i'],
    'U': ['v', 'n', 'w'],
    'V': ['u', 'w', 'y'],
    'W': ['v', 'm', 'u'],
    'X': ['k', 'z', 'y'],
    'Y': ['v', 'j', 'g'],
    'Z': ['s', 'x', 'n']
  };

  function generateQuestion(options) {
    // options: { cols: 4 | 5, tricky: boolean }
    const cols = (options && options.cols) || 4;
    const tricky = options ? options.tricky !== false : true;

    // Pick target match count evenly (0..cols)
    const targetMatches = Math.floor(Math.random() * (cols + 1));
    const matchPositions = new Set();
    while (matchPositions.size < targetMatches) {
      matchPositions.add(Math.floor(Math.random() * cols));
    }

    const pairs = [];
    const usedTop = new Set();

    for (let i = 0; i < cols; i++) {
      let upper;
      do {
        upper = ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
      } while (usedTop.has(upper));
      usedTop.add(upper);

      const isMatch = matchPositions.has(i);
      let lower;
      if (isMatch) {
        lower = upper.toLowerCase();
      } else {
        if (tricky && CONFUSABLES[upper] && Math.random() < 0.72) {
          const list = CONFUSABLES[upper];
          lower = list[Math.floor(Math.random() * list.length)];
        } else {
          do {
            lower = ALPHABET[Math.floor(Math.random() * ALPHABET.length)].toLowerCase();
          } while (lower === upper.toLowerCase());
        }
      }
      pairs.push({ upper, lower, isMatch });
    }

    const matchedCols = pairs
      .map((p, idx) => (p.isMatch ? `Kolom ${idx + 1} (${p.upper}/${p.lower})` : null))
      .filter(Boolean);

    const explanation =
      targetMatches === 0
        ? 'Tidak ada satu pun pasangan huruf yang sama (0 pasangan).'
        : `Ada **${targetMatches} pasangan sama**: ${matchedCols.join(', ')}.`;

    return {
      cols,
      pairs,
      correctCount: targetMatches,
      explanation
    };
  }

  window.ModLetterPairs = {
    id: 'letter-pairs',
    name: 'Pasangan Huruf (Kapital vs Kecil)',
    shortName: 'Pasangan Huruf',
    description: 'Hitung cepat berapa banyak pasangan huruf yang sama antara baris huruf KAPITAL (atas) dan huruf kecil (bawah). Dilengkapi mode huruf pengecoh visual!',
    generateQuestion,
    tips: [
      'Pindai dari kolom kiri ke kanan dengan ritme konsisten; hitung hanya yang SAMA.',
      'Waspadai huruf pengecoh visual seperti I/l, B/d, P/q, M/n, W/v, O/c, dan G/q.',
      'Tekan tombol angka 0, 1, 2, 3, 4 (atau 5) di keyboard untuk respons di bawah 1,5 detik!'
    ]
  };
})();
