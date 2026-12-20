/* Module 4: Ganjil Genap (Penjumlahan & Paritas Cepat) */
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateQuestion(level) {
    // level: 'easy' (2 nums +) | 'medium' (3 nums +/-) | 'hard' (4 nums + mixed *)
    const lvl = level || 'medium';
    let expr = '';
    let result = 0;
    let tipBreakdown = '';

    if (lvl === 'easy') {
      const a = randInt(11, 99);
      const b = randInt(11, 99);
      expr = `${a} + ${b}`;
      result = a + b;
      const oddCount = (a % 2) + (b % 2);
      tipBreakdown = `Cek satuan saja: ${a % 10} (${a % 2 ? 'Ganjil' : 'Genap'}) + ${b % 10} (${b % 2 ? 'Ganjil' : 'Genap'}). Total angka ganjil = ${oddCount} → **${Math.abs(result) % 2 ? 'GANJIL' : 'GENAP'}** (hasil asli: ${result}).`;
    } else if (lvl === 'medium') {
      const a = randInt(15, 199);
      const b = randInt(12, 189);
      const c = randInt(11, 149);
      const op1 = Math.random() < 0.7 ? '+' : '−';
      const op2 = Math.random() < 0.65 ? '+' : '−';
      expr = `${a} ${op1} ${b} ${op2} ${c}`;
      result = a + (op1 === '+' ? b : -b) + (op2 === '+' ? c : -c);
      const odds = [a, b, c].filter((x) => x % 2 !== 0).length;
      tipBreakdown = `Abaikan tanda +/− (paritas + dan − sama!). Satuan: ${a % 10}, ${b % 10}, ${c % 10}. Ada **${odds} bilangan ganjil** (${odds % 2 ? 'jumlah ganjil' : 'jumlah genap'}) → hasil pasti **${Math.abs(result) % 2 ? 'GANJIL' : 'GENAP'}** (nilai: ${result}).`;
    } else {
      // Hard: either 4-term sum/diff OR (a * b) + c + d
      if (Math.random() < 0.5) {
        const nums = [randInt(23, 499), randInt(17, 399), randInt(14, 299), randInt(11, 199)];
        const ops = ['+', Math.random() < 0.5 ? '+' : '−', Math.random() < 0.5 ? '+' : '−'];
        expr = `${nums[0]} ${ops[0]} ${nums[1]} ${ops[1]} ${nums[2]} ${ops[2]} ${nums[3]}`;
        result = nums[0] + nums[1] + (ops[1] === '+' ? nums[2] : -nums[2]) + (ops[2] === '+' ? nums[3] : -nums[3]);
        const odds = nums.filter((x) => x % 2 !== 0).length;
        tipBreakdown = `Lihat digit terakhir saja (${nums.map((x) => x % 10).join(', ')}). Terdapat **${odds} angka ganjil** → **${Math.abs(result) % 2 ? 'GANJIL' : 'GENAP'}** (nilai: ${result}).`;
      } else {
        const a = randInt(13, 89);
        const b = randInt(11, 79);
        const c = randInt(19, 199);
        const op = Math.random() < 0.6 ? '+' : '−';
        expr = `(${a} × ${b}) ${op} ${c}`;
        const prod = a * b;
        result = op === '+' ? prod + c : prod - c;
        const prodOdd = (a % 2 !== 0) && (b % 2 !== 0);
        tipBreakdown = `Perkalian (${a} × ${b}) bernilai **${prodOdd ? 'Ganjil' : 'Genap'}** (perkalian ganjil hanya jika keduanya ganjil). Lalu ${op} ${c} (${c % 2 ? 'Ganjil' : 'Genap'}) → **${Math.abs(result) % 2 ? 'GANJIL' : 'GENAP'}** (nilai: ${result}).`;
      }
    }

    const isOdd = Math.abs(result) % 2 === 1;
    return {
      expr,
      result,
      isOdd,
      correctAnswer: isOdd ? 'GANJIL' : 'GENAP',
      explanation: tipBreakdown
    };
  }

  window.ModOddEven = {
    id: 'odd-even',
    name: 'Ganjil Genap (Paritas Hitung Cepat)',
    shortName: 'Ganjil Genap',
    description: 'Tentukan secepat kilat apakah hasil penjumlahan, pengurangan, atau operasi campuran bernilai GANJIL atau GENAP tanpa perlu menghitung total aslinya.',
    generateQuestion,
    tips: [
      'JANGAN menjumlahkan angkanya! Cukup lirik digit terakhir (satuan) tiap angka.',
      'Pada penjumlahan & pengurangan, hitung saja berapa angka GANJIL yang ada: jumlahnya genap (0,2,4) → GENAP; jumlahnya ganjil (1,3) → GANJIL.',
      'Pada perkalian, asal ada SATU angka genap saja, hasilnya langsung GENAP.',
      'Gunakan tombol keyboard ← / G untuk GANJIL dan → / E untuk GENAP!'
    ]
  };
})();
