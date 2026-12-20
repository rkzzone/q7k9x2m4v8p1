/* Module 6: Pola Gambar — SUPER ADVANCED & HIDDEN PATTERNS (Deret Gambar & Matriks 3x3) */
(function () {
  const INK = '#0f294a';
  const MUTED = '#94a3b8';
  const ACCENT = '#1d4ed8';

  function wrapSvg(inner) {
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  function polyPoints(cx, cy, r, sides, rotDeg) {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = ((rotDeg || 0) - 90 + (360 / sides) * i) * (Math.PI / 180);
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function renderShape(shape, cx, cy, r, fillMode, rotDeg) {
    // fillMode: 'solid' | 'hollow' | 'striped' | 'gray'
    const fill =
      fillMode === 'solid' ? INK :
      fillMode === 'gray' ? '#94a3b8' : '#ffffff';
    let base = '';
    if (shape === 'circle') {
      base = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>`;
    } else if (shape === 'square') {
      base = `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="${fill}" stroke="${INK}" stroke-width="2.6" transform="rotate(${rotDeg || 0} ${cx} ${cy})"/>`;
    } else if (shape === 'diamond') {
      base = `<polygon points="${polyPoints(cx, cy, r * 1.15, 4, (rotDeg || 0))}" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>`;
    } else if (shape === 'triangle') {
      base = `<polygon points="${polyPoints(cx, cy, r * 1.15, 3, (rotDeg || 0))}" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>`;
    } else if (shape === 'pentagon') {
      base = `<polygon points="${polyPoints(cx, cy, r * 1.1, 5, (rotDeg || 0))}" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>`;
    } else if (shape === 'hexagon') {
      base = `<polygon points="${polyPoints(cx, cy, r * 1.1, 6, (rotDeg || 0))}" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>`;
    } else if (shape === 'heptagon') {
      base = `<polygon points="${polyPoints(cx, cy, r * 1.1, 7, (rotDeg || 0))}" fill="${fill}" stroke="${INK}" stroke-width="2.6"/>`;
    } else if (shape === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? r * 1.15 : r * 0.48;
        const a = ((rotDeg || 0) - 90 + i * 36) * (Math.PI / 180);
        pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
      }
      base = `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${INK}" stroke-width="2.3"/>`;
    } else if (shape === 'plus') {
      const t = r * 0.42;
      const d = `M ${cx - t} ${cy - r} H ${cx + t} V ${cy - t} H ${cx + r} V ${cy + t} H ${cx + t} V ${cy + r} H ${cx - t} V ${cy + t} H ${cx - r} V ${cy - t} H ${cx - t} Z`;
      base = `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="2.3" transform="rotate(${rotDeg || 0} ${cx} ${cy})"/>`;
    }

    if (fillMode === 'striped') {
      const stripes = `
        <line x1="${cx - r * 0.65}" y1="${cy - r * 0.35}" x2="${cx + r * 0.65}" y2="${cy - r * 0.35}" stroke="${INK}" stroke-width="2"/>
        <line x1="${cx - r * 0.72}" y1="${cy}" x2="${cx + r * 0.72}" y2="${cy}" stroke="${INK}" stroke-width="2"/>
        <line x1="${cx - r * 0.65}" y1="${cy + r * 0.35}" x2="${cx + r * 0.65}" y2="${cy + r * 0.35}" stroke="${INK}" stroke-width="2"/>
      `;
      return base + stripes;
    }
    return base;
  }

  // Helper: 3x3 Grid cell center (0..8)
  function gridXY(cell) {
    const r = Math.floor(cell / 3);
    const c = cell % 3;
    return { x: 22 + c * 28, y: 22 + r * 28 };
  }

  function drawGrid3x3(light) {
    const col = light ? '#cbd5e1' : '#94a3b8';
    return `
      <rect x="8" y="8" width="84" height="84" fill="none" stroke="${INK}" stroke-width="2"/>
      <line x1="36" y1="8" x2="36" y2="92" stroke="${col}" stroke-width="1.4"/>
      <line x1="64" y1="8" x2="64" y2="92" stroke="${col}" stroke-width="1.4"/>
      <line x1="8" y1="36" x2="92" y2="36" stroke="${col}" stroke-width="1.4"/>
      <line x1="8" y1="64" x2="92" y2="64" stroke="${col}" stroke-width="1.4"/>
    `;
  }

  // Perimeter 8 positions clockwise starting top-left: 0,1,2,5,8,7,6,3
  const PERIM8 = [0, 1, 2, 5, 8, 7, 6, 3];

  // Radial 8 spokes from center (50,50)
  function drawSpokes(bits, rLen, style) {
    let s = `<circle cx="50" cy="50" r="4" fill="${INK}"/>`;
    const len = rLen || 34;
    for (let i = 0; i < 8; i++) {
      if (bits[i]) {
        const a = (-90 + i * 45) * (Math.PI / 180);
        const x2 = (50 + len * Math.cos(a)).toFixed(1);
        const y2 = (50 + len * Math.sin(a)).toFixed(1);
        s += `<line x1="50" y1="50" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
        if (style === 'dots') {
          s += `<circle cx="${x2}" cy="${y2}" r="4.5" fill="${INK}"/>`;
        }
      }
    }
    return wrapSvg(`<circle cx="50" cy="50" r="${len + 4}" fill="none" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3 3"/>` + s);
  }

  // 12-edge square+diagonals graph for XOR/AND matrices
  const GRAPH_EDGES = [
    [16, 16, 50, 16], [50, 16, 84, 16], // 0,1 top
    [84, 16, 84, 50], [84, 50, 84, 84], // 2,3 right
    [84, 84, 50, 84], [50, 84, 16, 84], // 4,5 bottom
    [16, 84, 16, 50], [16, 50, 16, 16], // 6,7 left
    [16, 16, 50, 50], [84, 16, 50, 50], // 8,9 upper diags
    [84, 84, 50, 50], [16, 84, 50, 50]  // 10,11 lower diags
  ];

  function drawGraphEdges(indices) {
    let s = '';
    // subtle guide dots at vertices
    [[16,16],[50,16],[84,16],[84,50],[84,84],[50,84],[16,84],[16,50],[50,50]].forEach(([x, y]) => {
      s += `<circle cx="${x}" cy="${y}" r="2.2" fill="#cbd5e1"/>`;
    });
    indices.forEach((idx) => {
      const [x1, y1, x2, y2] = GRAPH_EDGES[idx];
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
    });
    return wrapSvg(s);
  }

  function xorArr(a, b) {
    const set = new Set(a);
    b.forEach((x) => (set.has(x) ? set.delete(x) : set.add(x)));
    return Array.from(set).sort((x, y) => x - y);
  }

  function andArr(a, b) {
    const sb = new Set(b);
    return a.filter((x) => sb.has(x)).sort((x, y) => x - y);
  }

  // Helper to shuffle 5 options deterministically-safe & track correctIndex
  function buildOptions(correctSvg, distractorSvgs) {
    const unique = [correctSvg];
    for (const d of distractorSvgs) {
      if (d !== correctSvg && !unique.includes(d)) unique.push(d);
    }
    const tagged = unique.slice(0, 5).map((svg, idx) => ({ svg, isCorrect: idx === 0 }));
    // Shuffle
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }
    return {
      options: tagged.map((t) => t.svg),
      correctIndex: tagged.findIndex((t) => t.isCorrect)
    };
  }

  // ==================== PUZZLE BANK (30 SUPER-VERIFIED PUZZLES) ====================
  function buildPuzzleBank() {
    const bank = [];

    // 1. HIDDEN OCCLUSION #1: Black dot behind black vertical bar!
    {
      const draw = (step, overrideDot, overrideHollow) => {
        // Black dot moves across row 1: cols 0,1,2,1,0? No: moves around perimeter PERIM8 starting pos 0, +1 CW
        // Static opaque dark bar covers right-center cells (2 and 5)! So at step 2 (cell 2) and step 3 (cell 5), dot is HIDDEN behind bar!
        // Better: bar covers cell 2 (top-right). Dot starts at 0, moves +1 CW along PERIM8: 0->1->2(HIDDEN!)->5->8!
        // Plus hollow circle moves along bottom-left->center->top-right diagonal: 6->4->2(visible as white ring on dark? no, hide behind bar too!)
        // Keep super clean & unforgettable:
        // Static dark square at cell 5 (mid-right).
        // Dot A (solid black): PERIM8 index = (0 + step) % 8 -> cells: 0, 1, 2, 5(TERTUTUP!), 8!
        // Wait: step 0=cell0, 1=cell1, 2=cell2, 3=cell5 (HIDDEN!), 4=cell8 (ANSWER!).
        // Dot B (hollow circle): moves CCW along PERIM8 starting cell 6 (idx 6): 6, 7, 8, 5(TERTUTUP? no!), let's start at idx 7 (cell 3): 3->6->7->8->5!
        // Let's put Dot B moving linearly col 0->1->2 on bottom row (6,7,8,6,7) -> never hits 5!
        const aCell = overrideDot !== undefined ? overrideDot : PERIM8[step % 8];
        const bCells = [6, 7, 8, 6, 7];
        const bCell = overrideHollow !== undefined ? overrideHollow : bCells[step];
        let s = drawGrid3x3(true);
        // Dot A drawn BEFORE opaque dark block at cell 5 so cell 5 OCCLUDES it!
        const pA = gridXY(aCell);
        s += `<circle cx="${pA.x}" cy="${pA.y}" r="8.5" fill="${INK}"/>`;
        // Opaque dark occluder at cell 5 (x:64..92, y:36..64)
        s += `<rect x="65" y="37" width="26" height="26" fill="${INK}"/>`;
        // Dot B (hollow with cross)
        const pB = gridXY(bCell);
        s += `<circle cx="${pB.x}" cy="${pB.y}" r="8" fill="#ffffff" stroke="${INK}" stroke-width="2.8"/>`;
        return wrapSvg(s);
      };
      const frames = [draw(0), draw(1), draw(2), draw(3)]; // Frame 4 (step 3) dot A is HIDDEN inside dark square!
      const correct = draw(4); // Dot A reappears at cell 8, Dot B at cell 7
      const { options, correctIndex } = buildOptions(correct, [
        draw(4, 5, 7), // stays hidden
        draw(4, 2, 7), // went back
        draw(4, 8, 8), // wrong hollow pos
        draw(4, 7, 6)  // wrong both
      ]);
      bank.push({
        id: 'hp-occ-1',
        tier: 'super',
        archetype: 'Occlusion (Tumpang Tindih Tersembunyi)',
        format: 'sequence',
        title: 'Titik Menghilang di Balik Blok Gelap',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Occlusion): Titik hitam bergerak searah jarum jam di tepi luar (+1 kotak per langkah). Pada Frame 4, titik hitam TIDAK hilang — ia tepat berada di balik kotak hitam pekat (kanan-tengah), sehingga pada Frame 5 muncul kembali di sudut kanan-bawah!',
          'Aturan #2: Lingkaran putih bergerak di baris paling bawah dari kiri ke kanan (kiri → tengah → kanan → ulang ke kiri). Pada Frame 5 posisinya di tengah-bawah.'
        ]
      });
    }

    // 2. HIDDEN OCCLUSION #2: Dual overlapping shapes (White Circle passes BEHIND Black Triangle in center)
    {
      const draw = (dotPos, triRot, showDot) => {
        let s = `<rect x="8" y="8" width="84" height="84" fill="none" stroke="${INK}" stroke-width="2"/>`;
        const diag = [[20, 20], [35, 35], [50, 50], [65, 65], [80, 80]];
        const [dx, dy] = diag[dotPos];
        // Draw small solid circle FIRST (so center dark triangle occludes it at pos 2!)
        if (showDot !== false) {
          s += `<circle cx="${dx}" cy="${dy}" r="7.5" fill="${INK}"/>`;
        }
        // Static rotating opaque dark triangle in center
        s += renderShape('triangle', 50, 50, 19, 'solid', triRot);
        return wrapSvg(s);
      };
      const frames = [draw(0, 0), draw(1, 90), draw(2, 180), draw(3, 270)];
      const correct = draw(4, 0);
      const { options, correctIndex } = buildOptions(correct, [
        draw(4, 90),
        draw(4, 180),
        draw(2, 0, false),
        draw(0, 0)
      ]);
      bank.push({
        id: 'hp-occ-2',
        tier: 'super',
        archetype: 'Occlusion (Tumpang Tindih Tersembunyi)',
        format: 'sequence',
        title: 'Lintasan Diagonal Menembus Pusat',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Occlusion): Titik hitam bergerak lurus sepanjang diagonal dari kiri-atas ke kanan-bawah. Pada Frame 3 titik tepat tertutup oleh segitiga hitam di tengah, lalu muncul lagi di Frame 4 dan mencapai sudut kanan-bawah pada Frame 5.',
          'Aturan #2: Segitiga hitam di tengah berputar +90° searah jarum jam setiap langkah (0° → 90° → 180° → 270° → kembali 0° menghadap atas).'
        ]
      });
    }

    // 3. HIDDEN XOR MATRIX #1: 3x3 Radial Spokes XOR
    {
      const r1c1 = [1,0,1,0,1,0,0,0];
      const r1c2 = [0,1,1,0,0,1,0,0];
      const r1c3 = r1c1.map((v, i) => v ^ r1c2[i]);

      const r2c1 = [0,1,0,1,0,1,1,0];
      const r2c2 = [1,1,0,0,1,1,0,0];
      const r2c3 = r2c1.map((v, i) => v ^ r2c2[i]);

      const r3c1 = [1,1,0,1,0,0,1,0];
      const r3c2 = [0,1,1,1,0,1,0,1];
      const r3c3 = r3c1.map((v, i) => v ^ r3c2[i]); // [1,0,1,0,0,1,1,1]

      const frames = [
        drawSpokes(r1c1, 34, 'dots'), drawSpokes(r1c2, 34, 'dots'), drawSpokes(r1c3, 34, 'dots'),
        drawSpokes(r2c1, 34, 'dots'), drawSpokes(r2c2, 34, 'dots'), drawSpokes(r2c3, 34, 'dots'),
        drawSpokes(r3c1, 34, 'dots'), drawSpokes(r3c2, 34, 'dots')
      ];
      const correct = drawSpokes(r3c3, 34, 'dots');
      const union = r3c1.map((v, i) => v | r3c2[i]);
      const inter = r3c1.map((v, i) => v & r3c2[i]);
      const mut1 = r3c3.slice(); mut1[1] = 1;
      const mut2 = r3c3.slice(); mut2[0] = 0; mut2[4] = 1;
      const { options, correctIndex } = buildOptions(correct, [
        drawSpokes(union, 34, 'dots'),
        drawSpokes(inter, 34, 'dots'),
        drawSpokes(mut1, 34, 'dots'),
        drawSpokes(mut2, 34, 'dots')
      ]);
      bank.push({
        id: 'hp-xor-1',
        tier: 'super',
        archetype: 'XOR (Pembatalan Tumpang Tindih)',
        format: 'matrix',
        title: 'Matriks 3×3: Jari-Jari Saling Menghapus (XOR)',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Logika XOR Baris): Gabungkan jari-jari pada Kolom 1 dan Kolom 2 untuk menghasilkan Kolom 3.',
          'Aturan #2 (Kunci Pembatalan): Jika sebuah arah jarum muncul di KEDUA kolom (tumpang tindih), jarum tersebut SALING MENGHAPUS (hilang). Hanya arah yang muncul di salah satu kolom saja yang bertahan!'
        ]
      });
    }

    // 4. HIDDEN XOR MATRIX #2: 3x3 Geometric Graph Edges XOR
    {
      const r1a = [0, 1, 2, 8, 9];
      const r1b = [1, 2, 3, 4, 8];
      const r1c = xorArr(r1a, r1b);

      const r2a = [4, 5, 6, 7, 10];
      const r2b = [0, 5, 6, 10, 11];
      const r2c = xorArr(r2a, r2b);

      const r3a = [0, 2, 5, 7, 8, 10];
      const r3b = [0, 3, 5, 6, 8, 11];
      const r3c = xorArr(r3a, r3b); // [2, 3, 6, 7, 10, 11]

      const frames = [
        drawGraphEdges(r1a), drawGraphEdges(r1b), drawGraphEdges(r1c),
        drawGraphEdges(r2a), drawGraphEdges(r2b), drawGraphEdges(r2c),
        drawGraphEdges(r3a), drawGraphEdges(r3b)
      ];
      const correct = drawGraphEdges(r3c);
      const { options, correctIndex } = buildOptions(correct, [
        drawGraphEdges(andArr(r3a, r3b)),
        drawGraphEdges([2, 3, 6, 7, 8, 11]),
        drawGraphEdges([0, 2, 3, 5, 10, 11]),
        drawGraphEdges([1, 2, 6, 7, 10, 11])
      ]);
      bank.push({
        id: 'hp-xor-2',
        tier: 'super',
        archetype: 'XOR (Pembatalan Tumpang Tindih)',
        format: 'matrix',
        title: 'Matriks 3×3: Jaring Segmen Garis XOR',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — XOR Segmen): Tumpuk Kolom 1 di atas Kolom 2 pada setiap baris.',
          'Aturan #2: Setiap segmen garis yang sama di Kolom 1 & 2 (pada baris 3: garis kiri-atas, bawah-kiri, dan diagonal kiri-atas) langsung LENYAP. Segmen yang unik tetap bertahan di Kolom 3.'
        ]
      });
    }

    // 5. HIDDEN AND MATRIX #1: 3x3 Intersection Only (AND)
    {
      const drawDots3x3 = (cells) => {
        let s = drawGrid3x3(false);
        cells.forEach((c) => {
          const p = gridXY(c);
          s += `<circle cx="${p.x}" cy="${p.y}" r="8.5" fill="${INK}"/>`;
        });
        return wrapSvg(s);
      };
      const r1a = [0, 1, 3, 4, 8];
      const r1b = [1, 2, 4, 6, 8];
      const r1c = andArr(r1a, r1b); // [1, 4, 8]

      const r2a = [0, 2, 5, 6, 7];
      const r2b = [0, 3, 5, 7, 8];
      const r2c = andArr(r2a, r2b); // [0, 5, 7]

      const r3a = [0, 1, 2, 4, 6, 7];
      const r3b = [1, 3, 4, 5, 7, 8];
      const r3c = andArr(r3a, r3b); // [1, 4, 7]

      const frames = [
        drawDots3x3(r1a), drawDots3x3(r1b), drawDots3x3(r1c),
        drawDots3x3(r2a), drawDots3x3(r2b), drawDots3x3(r2c),
        drawDots3x3(r3a), drawDots3x3(r3b)
      ];
      const correct = drawDots3x3(r3c);
      const { options, correctIndex } = buildOptions(correct, [
        drawDots3x3(xorArr(r3a, r3b)),
        drawDots3x3([1, 4, 6]),
        drawDots3x3([0, 4, 7]),
        drawDots3x3([1, 5, 7])
      ]);
      bank.push({
        id: 'hp-and-1',
        tier: 'advanced',
        archetype: 'AND (Irisan Tersembunyi)',
        format: 'matrix',
        title: 'Matriks 3×3: Irisan Titik (Hanya yang Bertahan)',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Logika AND / Irisan): Bandingkan Kolom 1 dan Kolom 2 per baris.',
          'Aturan #2: Hanya titik yang posisinya ADA DI KEDUA kotak yang disalin ke Kolom 3. Pada baris 3, titik yang sama persis hanya di kolom tengah (atas, tengah, bawah).'
        ]
      });
    }

    // 6. DUAL-SPEED ACCELERATING COUNTER-ROTATION #1
    {
      const draw = (handStep, dotIdx, centerSolid) => {
        let s = `<circle cx="50" cy="50" r="38" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
        // 8 tick marks
        for (let i = 0; i < 8; i++) {
          const a = (-90 + i * 45) * (Math.PI / 180);
          s += `<line x1="${(50 + 34 * Math.cos(a)).toFixed(1)}" y1="${(50 + 34 * Math.sin(a)).toFixed(1)}" x2="${(50 + 38 * Math.cos(a)).toFixed(1)}" y2="${(50 + 38 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`;
        }
        // Clock hand at handStep * 45 deg CW
        const ha = (-90 + handStep * 45) * (Math.PI / 180);
        s += `<line x1="50" y1="50" x2="${(50 + 27 * Math.cos(ha)).toFixed(1)}" y2="${(50 + 27 * Math.sin(ha)).toFixed(1)}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
        // Outer dot on circle at dotIdx * 45 deg
        const da = (-90 + dotIdx * 45) * (Math.PI / 180);
        s += `<circle cx="${(50 + 38 * Math.cos(da)).toFixed(1)}" cy="${(50 + 38 * Math.sin(da)).toFixed(1)}" r="6.5" fill="${INK}" stroke="#fff" stroke-width="1.5"/>`;
        // Center dot
        s += `<circle cx="50" cy="50" r="7" fill="${centerSolid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.5"/>`;
        return wrapSvg(s);
      };
      // Hand: +1 CW per step -> 0, 1, 2, 3, 4
      // Dot: CCW accelerating! starts at 0, moves -1, -2, -3, -4 -> 0, 7, 5, 2, 6
      // Center: alternates solid/hollow -> T, F, T, F, T
      const frames = [draw(0, 0, true), draw(1, 7, false), draw(2, 5, true), draw(3, 2, false)];
      const correct = draw(4, 6, true);
      const { options, correctIndex } = buildOptions(correct, [
        draw(4, 7, true),
        draw(4, 6, false),
        draw(4, 5, true),
        draw(5, 6, true)
      ]);
      bank.push({
        id: 'hp-dual-1',
        tier: 'super',
        archetype: 'Dual-Speed & Percepatan Sudut',
        format: 'sequence',
        title: 'Jarum Konstan vs Titik Berakselerasi Berlawanan',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Jarum): Berputar konstan +45° searah jarum jam tiap langkah (atas → kanan-atas → kanan → kanan-bawah → BAWAH).',
          'Aturan #2 (Tersembunyi — Percepatan CCW): Titik di lingkaran luar bergerak BERLAWANAN jarum jam dengan lompatan bertambah: −1, −2, −3, lalu −4 langkah (jam 12 → 10:30 → 7:30 → 3:00 → 9:00 / kiri).',
          'Aturan #3: Pusat lingkaran bergantian Hitam ↔ Putih (Frame 5 = Hitam).'
        ]
      });
    }

    // 7. CROSSING PARITY INVERSION #1 (Flips color ONLY when crossing vertical midline!)
    {
      const draw = (perimIdx, isSolid, innerBarDeg) => {
        let s = drawGrid3x3(true);
        // Dashed vertical midline highlight (subtle visual clue!)
        s += `<line x1="50" y1="6" x2="50" y2="94" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>`;
        const p = gridXY(PERIM8[perimIdx % 8]);
        s += `<circle cx="${p.x}" cy="${p.y}" r="9.5" fill="${isSolid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.8"/>`;
        // Center rotating bar
        const a = (innerBarDeg) * (Math.PI / 180);
        s += `<line x1="${(50 - 9 * Math.cos(a)).toFixed(1)}" y1="${(50 - 9 * Math.sin(a)).toFixed(1)}" x2="${(50 + 9 * Math.cos(a)).toFixed(1)}" y2="${(50 + 9 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
        return wrapSvg(s);
      };
      // PERIM8: 0(TL), 1(T-mid), 2(TR), 3(MR), 4(BR), 5(B-mid), 6(BL), 7(ML)
      // Dot moves +2 CW along PERIM8:
      // Step 0: idx 0 (cell 0, LEFT) -> Solid
      // Step 1: idx 2 (cell 2, RIGHT - CROSSED midline!) -> Hollow
      // Step 2: idx 4 (cell 8, RIGHT - stayed right!) -> Hollow
      // Step 3: idx 6 (cell 6, LEFT - CROSSED midline!) -> Solid
      // Step 4: idx 0 (cell 0, LEFT - stayed left!) -> Solid!
      // Wait: let's start at idx 7 (cell 3, ML, Solid) -> +2 -> idx 1 (cell 1, top-mid) no, avoid midline landing!
      // Using corners: 0(TL, left, Solid) -> +2 -> 2(TR, right, Hollow) -> +2 -> 4(BR, right, Hollow) -> +2 -> 6(BL, left, Solid) -> +2 -> 0(TL, left, Solid)!
      // Even trickier: move +1? Start idx 0(TL, left, Solid) -> idx 2(TR, right, Hollow) -> idx 4(BR, right, Hollow) -> idx 6(BL, left, Solid) -> idx 0(TL, left, Solid) with inner bar +45°!
      const frames = [
        draw(0, true, 0),
        draw(2, false, 45),
        draw(4, false, 90),
        draw(6, true, 135)
      ];
      const correct = draw(0, true, 180);
      const { options, correctIndex } = buildOptions(correct, [
        draw(0, false, 180), // trap: alternating instead of midline rule!
        draw(0, true, 135),
        draw(2, true, 180),
        draw(0, false, 90)
      ]);
      bank.push({
        id: 'hp-cross-1',
        tier: 'super',
        archetype: 'Crossing Parity Inversion (Inversi Garis Tengah)',
        format: 'sequence',
        title: 'Warna Hanya Berbalik Saat Melintasi Sumbu',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Posisi): Lingkaran melompat antar-sudut searah jarum jam (+2 kotak tepi): kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali kiri-atas.',
          'Aturan #2 (Tersembunyi — Inversi Sumbu): Warna BUKAN bergantian tiap langkah! Warna hanya membalik (Hitam ↔ Putih) KETIKA lingkaran menyeberangi garis putus-putus vertikal. Di sisi kiri selalu Hitam, di sisi kanan selalu Putih → Frame 5 tetap HITAM!',
          'Aturan #3: Garis pendek di pusat berputar +45° tiap langkah (0° → 45° → 90° → 135° → 180° mendatar).'
        ]
      });
    }

    // 8. BILLIARD WALL BOUNCE TRAJECTORY (3x3 Grid)
    {
      const draw = (pos1, pos2) => {
        let s = drawGrid3x3(false);
        const p1 = gridXY(pos1);
        const p2 = gridXY(pos2);
        s += `<circle cx="${p1.x}" cy="${p1.y}" r="8.5" fill="${INK}"/>`;
        if (pos1 === pos2) {
          s += `<rect x="${p2.x - 11}" y="${p2.y - 11}" width="22" height="22" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
        } else {
          s += `<rect x="${p2.x - 8}" y="${p2.y - 8}" width="16" height="16" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>`;
        }
        return wrapSvg(s);
      };
      // Dot 1 (black): starts (r=0,c=0)=0, vel (+1,+1) -> (1,1)=4 -> (2,2)=8 -> bounces both walls! vel (-1,-1)? Better: starts (0,1)=1, vel (+1,+1) -> (1,2)=5 -> bounces right wall! vel (+1,-1) -> (2,1)=7 -> bounces bottom wall! vel (-1,-1) -> (1,0)=3 -> bounces left wall! vel (-1,+1) -> (0,1)=1!
      // Let's trace Dot 1: (0,1)=1 -> (1,2)=5 -> (2,1)=7 -> (1,0)=3 -> next is (0,1)=1! Wait that looks like a diamond cycle; let's use a 4x4 grid OR unequal bounce!
      // On 3x3: Dot 1 horizontal bounce on row 0: (0,0)->(0,1)->(0,2)->(0,1)->(0,0) (cells 0,1,2,1,0)
      // Dot 2 vertical bounce on col 2: (2,2)->(1,2)->(0,2)->(1,2)->(2,2) (cells 8,5,2,5,8)
      // Wait: at step 2 BOTH collide at cell 2 (top-right)! Let's do diagonal bounce in 4x4 grid!
      const draw4x4 = (r1, c1, r2, c2) => {
        let s = `<rect x="10" y="10" width="80" height="80" fill="none" stroke="${INK}" stroke-width="2"/>`;
        for (let i = 1; i < 4; i++) {
          s += `<line x1="${10 + i * 20}" y1="10" x2="${10 + i * 20}" y2="90" stroke="#cbd5e1" stroke-width="1.3"/>`;
          s += `<line x1="10" y1="${10 + i * 20}" x2="90" y2="${10 + i * 20}" stroke="#cbd5e1" stroke-width="1.3"/>`;
        }
        const x1 = 20 + c1 * 20, y1 = 20 + r1 * 20;
        const x2 = 20 + c2 * 20, y2 = 20 + r2 * 20;
        s += `<circle cx="${x1}" cy="${y1}" r="6.8" fill="${INK}"/>`;
        s += `<polygon points="${polyPoints(x2, y2, 7.5, 3, 0)}" fill="#ffffff" stroke="${INK}" stroke-width="2.2"/>`;
        return wrapSvg(s);
      };
      // Ball 1 (black dot) in 4x4: starts (1,0), vel (+1,+1) -> (2,1) -> (3,2) [hits bottom wall! dr flips to -1] -> (2,3) [hits right wall! dc flips to -1] -> (1,2)!
      // Ball 2 (hollow triangle): moves horizontally on top row: (0,3) -> (0,2) -> (0,1) -> (0,0) [hits left wall!] -> (0,1)!
      const frames = [
        draw4x4(1, 0, 0, 3),
        draw4x4(2, 1, 0, 2),
        draw4x4(3, 2, 0, 1),
        draw4x4(2, 3, 0, 0)
      ];
      const correct = draw4x4(1, 2, 0, 1);
      const { options, correctIndex } = buildOptions(correct, [
        draw4x4(1, 2, 0, 3), // wrap instead of bounce for triangle
        draw4x4(3, 2, 0, 1), // wrong bounce direction
        draw4x4(1, 3, 0, 1), // didn't bounce off right wall
        draw4x4(2, 2, 0, 0)
      ]);
      bank.push({
        id: 'hp-bounce-1',
        tier: 'super',
        archetype: 'Billiard Wall Bounce (Pantulan Dinding)',
        format: 'sequence',
        title: 'Pantulan Bola Biliar di Grid 4×4',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Pantulan Diagonal): Titik hitam bergerak diagonal ke kanan-bawah: (baris 2, kol 1) → (3,2) → menyentuh dinding bawah di (4,3) lalu MEMANTUL ke kanan-atas (3,4) → menyentuh dinding kanan lalu MEMANTUL ke kiri-atas di (baris 2, kolom 3)!',
          'Aturan #2 (Pantulan Horizontal): Segitiga putih di baris paling atas bergerak ke kiri satu kotak hingga menabrak dinding kiri pada Frame 4, lalu MEMANTUL balik ke kanan pada Frame 5 (baris 1, kolom 2).'
        ]
      });
    }

    // 9. INTERLEAVED DUAL-SERIES (Seri Lompat A-B-A-B-A)
    {
      const drawOdd = (sides, rot) => {
        let s = renderShape(['triangle', 'square', 'pentagon', 'hexagon'][sides - 3], 50, 50, 30, 'hollow', rot);
        s += `<circle cx="50" cy="50" r="6" fill="${INK}"/>`;
        return wrapSvg(s);
      };
      const drawEven = (count, filled) => {
        let s = `<rect x="14" y="14" width="72" height="72" rx="10" fill="none" stroke="${INK}" stroke-width="2.2" stroke-dasharray="5 3"/>`;
        const xs = count === 2 ? [36, 64] : count === 3 ? [28, 50, 72] : [24, 41, 59, 76];
        xs.forEach((x) => {
          s += `<circle cx="${x}" cy="50" r="7" fill="${filled ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.4"/>`;
        });
        return wrapSvg(s);
      };
      // Frame 1 (Odd #1): Triangle, 0 deg
      // Frame 2 (Even #1): 2 solid dots in dashed box
      // Frame 3 (Odd #2): Square, 45 deg (diamond)
      // Frame 4 (Even #2): 3 hollow dots in dashed box
      // Frame 5 (Odd #3 - ANSWER!): Pentagon, 90 deg (Wait: 0 -> 45 -> 90! Let's use rot 0, 0, 0 or clean 0, 90, 180? 0->45->90 is super visible!)
      const frames = [
        drawOdd(3, 0),
        drawEven(2, true),
        drawOdd(4, 45),
        drawEven(3, false)
      ];
      const correct = drawOdd(5, 90);
      const { options, correctIndex } = buildOptions(correct, [
        drawEven(4, true),    // trap: continuing even series!
        drawOdd(5, 0),        // forgot rotation
        drawOdd(6, 90),       // wrong side count
        drawOdd(5, 180)       // wrong rotation
      ]);
      bank.push({
        id: 'hp-interleave-1',
        tier: 'super',
        archetype: 'Interleaved Dual-Series (Seri Lompat Ganjil–Genap)',
        format: 'sequence',
        title: 'Dua Seri Independen Saling Melompati (1-3-5 vs 2-4)',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Pemisahan Seri): Jangan bandingkan Frame 1 ke Frame 2! Ini adalah DUA seri terpisah yang diselang-seling: Seri Ganjil (Frame 1, 3, 5) dan Seri Genap (Frame 2, 4).',
          'Aturan #2 (Seri Ganjil → Frame 5): Jumlah sisi poligon bertambah +1 (Segitiga → Segiempat → SEGILIMA), dan bangun berputar +45° searah jarum jam tiap muncul (0° → 45° → 90° menghadap kanan).'
        ]
      });
    }

    // 10. INTERLEAVED DUAL-SERIES #2 (Predict Frame 6 — Even series!)
    {
      const drawArrowBox = (deg, bars) => {
        let s = `<g transform="rotate(${deg} 50 50)">`;
        s += `<line x1="50" y1="78" x2="50" y2="24" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
        s += `<polygon points="50,15 39,31 61,31" fill="${INK}"/>`;
        for (let i = 0; i < bars; i++) {
          s += `<line x1="38" y1="${66 - i * 10}" x2="62" y2="${66 - i * 10}" stroke="${INK}" stroke-width="3"/>`;
        }
        s += `</g>`;
        return wrapSvg(s);
      };
      const drawRings = (n, innerSolid) => {
        let s = '';
        for (let i = 0; i < n; i++) {
          const r = 38 - i * 10;
          const isLast = i === n - 1;
          s += `<circle cx="50" cy="50" r="${r}" fill="${isLast && innerSolid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.5"/>`;
        }
        return wrapSvg(s);
      };
      // 5 frames given -> predict Frame 6 (Even #3)!
      // F1(O1): Arrow 0 deg, 1 bar
      // F2(E1): 1 ring, solid
      // F3(O2): Arrow 90 deg, 2 bars
      // F4(E2): 2 rings, hollow center
      // F5(O3): Arrow 180 deg, 3 bars
      // F6(E3 - ANSWER!): 3 rings, solid center!
      const frames = [
        drawArrowBox(0, 1),
        drawRings(1, true),
        drawArrowBox(90, 2),
        drawRings(2, false),
        drawArrowBox(180, 3)
      ];
      const correct = drawRings(3, true);
      const { options, correctIndex } = buildOptions(correct, [
        drawRings(3, false),
        drawRings(4, true),
        drawArrowBox(270, 4), // trap: continuing odd series!
        drawRings(2, true)
      ]);
      bank.push({
        id: 'hp-interleave-2',
        tier: 'super',
        archetype: 'Interleaved Dual-Series (Seri Lompat Ganjil–Genap)',
        format: 'sequence',
        title: 'Seri 5-Frame Lompat: Prediksi Suku Genap ke-6',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi): Frame 1, 3, 5 adalah seri Panah (berputar +90° & garis melintang +1). Frame 2, 4, 6 adalah seri Lingkaran Konsentris.',
          'Aturan #2 (Seri Genap → Frame 6): Jumlah lingkaran bertambah +1 (1 → 2 → 3 lingkaran), dan pusat terdalam bergantian Hitam → Putih → HITAM!'
        ]
      });
    }

    // 11. COMPOUND GLIDE REFLECTION (Mirror Horizontal + Rotate 90° CW)
    {
      // Asymmetric F-like flag with a dot on the upper arm
      // Transform T(x,y) = Rotate90CW(MirrorH(x,y)):
      // MirrorH: (x, y) -> (-x, y). Rotate90CW (SVG y-down): (x', y') -> (-y', x').
      // Combined: (x, y) -> (-y, -x) !! Wait: applying (-y,-x) twice gives (x,y) (period 2)!
      // That's why a genuine non-trivial compound transform is:
      // Rotate90CW + Flip vertical on ODD steps only, OR Rotate 90° CW every step + Toggle Flip every step!
      // Let's check: Step k has: angle = k * 90° CW, AND flipX = (k % 2 === 1)!
      // Let's verify visually: k=0 (rot 0, no flip), k=1 (rot 90, flipX), k=2 (rot 180, no flip), k=3 (rot 270, flipX), k=4 (rot 0, no flip — wait that repeats k=0!).
      // Better: angle = k * 45° CW + flipX every step!
      // k=0: 0°, +1 | k=1: 45°, -1 | k=2: 90°, +1 | k=3: 135°, -1 | k=4: 180°, +1! ALL 5 ARE COMPLETELY DISTINCT!
      const drawFlag = (rotDeg, flipX) => {
        const sx = flipX ? -1 : 1;
        let s = `<circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`;
        s += `<g transform="translate(50,50) rotate(${rotDeg}) scale(${sx},1)">`;
        // Asymmetric flag: stem along y=-28..+24, big triangular pennant to the RIGHT, small solid dot on bottom-LEFT
        s += `<line x1="0" y1="26" x2="0" y2="-28" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
        s += `<polygon points="0,-28 24,-16 0,-4" fill="${INK}"/>`;
        s += `<circle cx="-11" cy="14" r="6" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/>`;
        s += `</g>`;
        return wrapSvg(s);
      };
      const frames = [
        drawFlag(0, false),
        drawFlag(45, true),
        drawFlag(90, false),
        drawFlag(135, true)
      ];
      const correct = drawFlag(180, false);
      const { options, correctIndex } = buildOptions(correct, [
        drawFlag(180, true),   // forgot to flip back!
        drawFlag(225, false),  // wrong angle
        drawFlag(135, false),  // didn't rotate
        drawFlag(90, true)
      ]);
      bank.push({
        id: 'hp-glide-1',
        tier: 'super',
        archetype: 'Compound Transform (Rotasi + Cermin Bergantian)',
        format: 'sequence',
        title: 'Bendera Asimetris: Rotasi +45° & Cermin Bergantian',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Rotasi Batang): Perhatikan arah ujung bendera segitiga — batang berputar +45° searah jarum jam tiap langkah (0° → 45° → 90° → 135° → 180° mengarah ke bawah).',
          'Aturan #2 (Tersembunyi — Pencerminan Bergantian): Setiap langkah bendera juga DICERMINKAN terhadap sumbunya! Frame 1 (normal), Frame 2 (tercermin), Frame 3 (normal), Frame 4 (tercermin) → Frame 5 kembali NORMAL (bendera segitiga di sisi kiri saat terbalik 180°, lingkaran putih di sisi kanan-atas).'
        ]
      });
    }

    // 12. 3x3 LATIN SQUARE + HIDDEN ROTATION OFFSET
    {
      const drawCell = (outer, fillMode, arrowDeg) => {
        let s = renderShape(outer, 50, 50, 32, fillMode, 0);
        // Inner white badge if solid so arrow is visible
        if (fillMode === 'solid') {
          s += `<circle cx="50" cy="50" r="14" fill="#ffffff"/>`;
        }
        s += `<g transform="rotate(${arrowDeg} 50 50)">`;
        s += `<line x1="50" y1="60" x2="50" y2="41" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
        s += `<polygon points="50,37 44,45 56,45" fill="${INK}"/>`;
        s += `</g>`;
        return wrapSvg(s);
      };
      // Latin square for outer: [circle, square, hexagon]
      // Latin square for fillMode: [hollow, striped, solid]
      // Hidden arrow rotation: (row * 90 + col * 90) % 360!
      const outers = [
        ['circle', 'square', 'hexagon'],
        ['square', 'hexagon', 'circle'],
        ['hexagon', 'circle', 'square']
      ];
      const fills = [
        ['hollow', 'striped', 'solid'],
        ['solid', 'hollow', 'striped'],
        ['striped', 'solid', 'hollow']
      ];
      const frames = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (r === 2 && c === 2) continue;
          frames.push(drawCell(outers[r][c], fills[r][c], (r * 90 + c * 90) % 360));
        }
      }
      // Target (r=2, c=2): outer='square', fill='hollow', deg=(180+180)%360 = 0° (UP)!
      const correct = drawCell('square', 'hollow', 0);
      const { options, correctIndex } = buildOptions(correct, [
        drawCell('square', 'hollow', 90),
        drawCell('square', 'hollow', 180),
        drawCell('square', 'striped', 0),
        drawCell('hexagon', 'hollow', 0)
      ]);
      bank.push({
        id: 'hp-latin-1',
        tier: 'super',
        archetype: '3×3 Latin Square + Hidden Rotation Offset',
        format: 'matrix',
        title: 'Matriks 3×3: Distribusi 3 Atribut + Panah Tersembunyi',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Bentuk Luar): Setiap baris & kolom wajib memuat tepat satu Lingkaran, Persegi, dan Segienam → Baris 3 butuh PERSEGI.',
          'Aturan #2 (Pola Isi): Setiap baris & kolom memuat Putih, Bergaris, dan Hitam → Baris 3 butuh PUTIH.',
          'Aturan #3 (Tersembunyi — Rotasi Panah): Panah dalam berputar +90° searah jarum jam setiap geser ke kanan DAN +90° setiap turun ke bawah. Pada Baris 3: 180° (bawah) → 270° (kiri) → 360°/0° (ATAS)!'
        ]
      });
    }

    // 13. MODULO ARITHMETIC CONSERVATION (Sum Modulo 5)
    {
      const drawBarDots = (n, shape) => {
        // Draw n shapes neatly arranged
        const layouts = {
          1: [[50, 50]],
          2: [[32, 50], [68, 50]],
          3: [[50, 28], [30, 66], [70, 66]],
          4: [[32, 32], [68, 32], [32, 68], [68, 68]],
          5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]]
        };
        let s = `<rect x="8" y="8" width="84" height="84" rx="10" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>`;
        (layouts[n] || []).forEach(([x, y]) => {
          s += renderShape(shape, x, y, 10, 'solid', 0);
        });
        return wrapSvg(s);
      };
      // Row 1 (circle): 2 + 4 = 6 -> mod 5 = 1!
      // Row 2 (square): 3 + 4 = 7 -> mod 5 = 2!
      // Row 3 (triangle): 4 + 4 = 8 -> mod 5 = 3!
      // WAIT: also check simple subtraction: 4-2=2 (no), 6-5=1, 7-5=2, 8-5=3!
      // Even clearer modulo 5:
      // R1: 3 + 4 = 7 -> 7 - 5 = 2
      // R2: 2 + 4 = 6 -> 6 - 5 = 1
      // R3: 4 + 4 = 8 -> 8 - 5 = 3!
      const frames = [
        drawBarDots(3, 'circle'), drawBarDots(4, 'circle'), drawBarDots(2, 'circle'),
        drawBarDots(2, 'square'), drawBarDots(4, 'square'), drawBarDots(1, 'square'),
        drawBarDots(4, 'triangle'), drawBarDots(4, 'triangle')
      ];
      const correct = drawBarDots(3, 'triangle');
      const { options, correctIndex } = buildOptions(correct, [
        drawBarDots(1, 'triangle'),
        drawBarDots(2, 'triangle'),
        drawBarDots(4, 'triangle'),
        drawBarDots(5, 'triangle')
      ]);
      bank.push({
        id: 'hp-mod-1',
        tier: 'super',
        archetype: 'Aritmatika Modulo Tersembunyi',
        format: 'matrix',
        title: 'Matriks 3×3: Penjumlahan Modulo 5',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Bentuk per Baris): Baris 1 = Lingkaran, Baris 2 = Persegi, Baris 3 = Segitiga.',
          'Aturan #2 (Tersembunyi — Jumlah Modulo 5): Jumlahkan banyak bentuk di Kolom 1 + Kolom 2, lalu KURANGI 5 (sisa bagi 5)!',
          'Verifikasi: Baris 1: 3 + 4 = 7 → 7 − 5 = 2. Baris 2: 2 + 4 = 6 → 6 − 5 = 1. Maka Baris 3: 4 + 4 = 8 → 8 − 5 = **3 segitiga**!'
        ]
      });
    }

    // 14. CONVEYOR WRAP-AROUND + STATE TOGGLE
    {
      const drawConveyor = (items) => {
        // items: array of 3 { shape: 'circle'|'square'|'triangle', solid: bool }
        let s = `<rect x="6" y="28" width="88" height="44" rx="8" fill="none" stroke="${INK}" stroke-width="2"/>`;
        s += `<line x1="35.3" y1="28" x2="35.3" y2="72" stroke="#cbd5e1" stroke-width="1.5"/>`;
        s += `<line x1="64.7" y1="28" x2="64.7" y2="72" stroke="#cbd5e1" stroke-width="1.5"/>`;
        const xs = [20.5, 50, 79.5];
        items.forEach((it, i) => {
          s += renderShape(it.shape, xs[i], 50, 10, it.solid ? 'solid' : 'hollow', 0);
        });
        return wrapSvg(s);
      };
      // Shift right by 1; the element wrapping from index 2 -> index 0 FLIPS its solid/hollow state!
      const s0 = [{ shape: 'circle', solid: true }, { shape: 'square', solid: false }, { shape: 'triangle', solid: true }];
      const shiftWrap = (arr) => {
        const last = arr[2];
        return [{ shape: last.shape, solid: !last.solid }, arr[0], arr[1]];
      };
      const s1 = shiftWrap(s0);
      const s2 = shiftWrap(s1);
      const s3 = shiftWrap(s2);
      const s4 = shiftWrap(s3);
      const frames = [drawConveyor(s0), drawConveyor(s1), drawConveyor(s2), drawConveyor(s3)];
      const correct = drawConveyor(s4);
      const { options, correctIndex } = buildOptions(correct, [
        drawConveyor([{ shape: s3[2].shape, solid: s3[2].solid }, s3[0], s3[1]]), // forgot state toggle on wrap!
        drawConveyor([s3[1], s3[2], { shape: s3[0].shape, solid: !s3[0].solid }]), // shifted left instead
        drawConveyor([{ shape: s3[2].shape, solid: !s3[2].solid }, { shape: s3[0].shape, solid: !s3[0].solid }, s3[1]]),
        drawConveyor(s1)
      ]);
      bank.push({
        id: 'hp-conv-1',
        tier: 'super',
        archetype: 'Conveyor Wrap-Around + Inversi Warna',
        format: 'sequence',
        title: 'Ban Berjalan: Geser Kanan & Balik Warna Saat Kembali',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Pergeseran): Ketiga bangun bergeser 1 kotak ke kanan setiap langkah; bangun paling kanan melompat masuk kembali ke kotak paling kiri.',
          'Aturan #2 (Tersembunyi — State Toggle): HANYA bangun yang berpindah dari ujung kanan ke ujung kiri yang MEMBALIK warnanya (Hitam ↔ Putih)! Dua bangun lainnya mempertahankan warnanya.'
        ]
      });
    }

    // 15. MULTI-ATTRIBUTE 3-VARIABLE LOCK (Polygon Sides + Hatch Angle + Corner Orbit)
    {
      const draw = (sides, barDeg, cornerIdx) => {
        const shapeMap = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon' };
        let s = `<rect x="8" y="8" width="84" height="84" fill="none" stroke="#cbd5e1" stroke-width="1.4"/>`;
        s += renderShape(shapeMap[sides], 50, 50, 24, 'hollow', 0);
        // Inner rotating diameter line
        const a = barDeg * (Math.PI / 180);
        s += `<line x1="${(50 - 15 * Math.cos(a)).toFixed(1)}" y1="${(50 - 15 * Math.sin(a)).toFixed(1)}" x2="${(50 + 15 * Math.cos(a)).toFixed(1)}" y2="${(50 + 15 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
        // Corner marker (4 corners: 0=TL, 1=TR, 2=BR, 3=BL)
        const corners = [[18, 18], [82, 18], [82, 82], [18, 82]];
        const [cx, cy] = corners[cornerIdx % 4];
        s += `<rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" fill="${INK}"/>`;
        return wrapSvg(s);
      };
      // Sides: 3, 4, 5, 6 -> 7 (heptagon) OR 7, 6, 5, 4 -> 3! Let's do 7 -> 6 -> 5 -> 4 -> 3 (countdown!)
      // Bar: 0, 45, 90, 135 -> 180? Wait 0 and 180 look identical for symmetric line! Use a T-pointer instead OR 0, 30, 60, 90, 120!
      // Let's use 0, 36, 72? No, 0°, 45°, 90°, 135° -> put a dot on ONE end of the inner line so 180° is visually distinct from 0°!
      const drawPin = (sides, pinDeg, cornerIdx) => {
        const shapeMap = { 3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon' };
        let s = `<rect x="8" y="8" width="84" height="84" fill="none" stroke="#cbd5e1" stroke-width="1.4"/>`;
        s += renderShape(shapeMap[sides], 50, 50, 25, 'hollow', 0);
        const a = (pinDeg - 90) * (Math.PI / 180);
        const x2 = (50 + 15 * Math.cos(a)).toFixed(1);
        const y2 = (50 + 15 * Math.sin(a)).toFixed(1);
        s += `<line x1="50" y1="50" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="2.8"/>`;
        s += `<circle cx="${x2}" cy="${y2}" r="4" fill="${INK}"/>`;
        const corners = [[18, 18], [82, 18], [82, 82], [18, 82]];
        const [cx, cy] = corners[((cornerIdx % 4) + 4) % 4];
        s += `<rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" fill="${INK}"/>`;
        return wrapSvg(s);
      };
      // Sides: 7 -> 6 -> 5 -> 4 -> 3 (Segitiga!)
      // Pin: +90° CW -> 0, 90, 180, 270 -> 0 (ATAS)
      // Corner: -1 CCW -> 0(TL), 3(BL), 2(BR), 1(TR) -> 0(TL)
      const frames = [
        drawPin(7, 0, 0),
        drawPin(6, 90, 3),
        drawPin(5, 180, 2),
        drawPin(4, 270, 1)
      ];
      const correct = drawPin(3, 0, 0);
      const { options, correctIndex } = buildOptions(correct, [
        drawPin(3, 90, 0),
        drawPin(3, 0, 2),
        drawPin(5, 0, 0),
        drawPin(3, 180, 1)
      ]);
      bank.push({
        id: 'hp-multi-1',
        tier: 'advanced',
        archetype: '3 Variabel Independen Serentak',
        format: 'sequence',
        title: 'Hitung Mundur Poligon + Jarum CW + Kotak Sudut CCW',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Poligon): Jumlah sisi berkurang −1 tiap langkah (Segitujuh → Segienam → Segilima → Persegi → SEGITIGA).',
          'Aturan #2 (Jarum Dalam): Berputar +90° searah jarum jam (Atas → Kanan → Bawah → Kiri → ATAS).',
          'Aturan #3 (Kotak Sudut): Bergerak BERLAWANAN arah jarum jam (kiri-atas → kiri-bawah → kanan-bawah → kanan-atas → KIRI-ATAS).'
        ]
      });
    }

    // 16. HIDDEN MATRIX: ROW = ROTATION + COL = LAYER ADDITION
    {
      const drawCompass = (ringCount, needleDeg, dotFilled) => {
        let s = '';
        for (let i = 0; i < ringCount; i++) {
          s += `<circle cx="50" cy="50" r="${38 - i * 8}" fill="none" stroke="${INK}" stroke-width="2"/>`;
        }
        const a = (needleDeg - 90) * (Math.PI / 180);
        s += `<line x1="50" y1="50" x2="${(50 + 36 * Math.cos(a)).toFixed(1)}" y2="${(50 + 36 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="3.2"/>`;
        s += `<circle cx="${(50 + 36 * Math.cos(a)).toFixed(1)}" cy="${(50 + 36 * Math.sin(a)).toFixed(1)}" r="5.5" fill="${dotFilled ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.2"/>`;
        return wrapSvg(s);
      };
      // Col controls ringCount (1, 2, 3)
      // Row controls needle start angle: R0=0°, R1=120°, R2=240°? Use 45° multiples:
      // Angle = row*90 + col*45!
      // dotFilled = (row + col) % 2 === 0 (checkerboard parity!)
      const frames = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (r === 2 && c === 2) continue;
          frames.push(drawCompass(c + 1, r * 90 + c * 45, (r + c) % 2 === 0));
        }
      }
      // Target (r=2, c=2): rings=3, angle=180+90=270° (LEFT), dotFilled=(2+2)%2===0 -> TRUE!
      const correct = drawCompass(3, 270, true);
      const { options, correctIndex } = buildOptions(correct, [
        drawCompass(3, 270, false),
        drawCompass(3, 225, true),
        drawCompass(2, 270, true),
        drawCompass(3, 315, true)
      ]);
      bank.push({
        id: 'hp-mat-compass',
        tier: 'super',
        archetype: '3×3 Matriks: Paritas Papan Catur + Sudut Bertingkat',
        format: 'matrix',
        title: 'Kompas Konsentris: 3 Aturan Baris-Kolom',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Cincin): Kolom 1 = 1 cincin, Kolom 2 = 2 cincin, Kolom 3 = 3 cincin.',
          'Aturan #2 (Sudut Jarum): Geser ke kanan menambah +45° CW; turun ke bawah menambah +90° CW. Baris 3: 180° → 225° → **270° (mengarah ke kiri)**.',
          'Aturan #3 (Tersembunyi — Paritas Papan Catur): Titik ujung jarum berselang-seling Hitam-Putih seperti papan catur! Pojok kanan-bawah (baris 3 + kol 3 = genap) adalah **HITAM**.'
        ]
      });
    }

    // 17. HIDDEN SHAPE SHIFTING: Outer becomes Inner on next step!
    {
      const drawNest = (outer, inner, outerFill, innerFill) => {
        let s = renderShape(outer, 50, 50, 35, outerFill, 0);
        s += renderShape(inner, 50, 50, 15, innerFill, 0);
        return wrapSvg(s);
      };
      // Hidden chain: inner shape of frame N becomes outer shape of frame N+1 AND its fill INVERTS!
      // Chain of shapes: circle -> square -> triangle -> hexagon -> diamond -> star
      // F1: outer=circle(hollow), inner=square(solid)
      // F2: outer=square(hollow), inner=triangle(striped)
      // F3: outer=triangle(solid), inner=hexagon(hollow) -> wait keep fill transfer deterministic!
      // Rule: Outer(t+1) = Inner(t), OuterFill(t+1) = InnerFill(t), InnerFill cycles: solid -> hollow -> striped -> solid -> hollow!
      // Let's check visibility: if outer is solid and inner is solid, invisible!
      // Better: OuterFill(t+1) = (InnerFill(t) === 'solid' ? 'hollow' : 'solid'), InnerFill(t) = opposite of OuterFill(t)!
      // F1: outer=circle(hollow), inner=square(solid)
      // F2: outer=square(solid), inner=triangle(hollow)
      // F3: outer=triangle(hollow), inner=hexagon(solid)
      // F4: outer=hexagon(solid), inner=diamond(hollow)
      // F5: outer=diamond(hollow), inner=star(solid)? Wait how does user know "star" is next?
      // Use a predictable inner sequence (3->4->5->6->7 OR cyclic 3-shape? No, polygon sides!)
      // Shapes: triangle(3) -> square(4) -> pentagon(5) -> hexagon(6) -> heptagon(7)
      // F1: outer=triangle(hollow), inner=square(solid)
      // F2: outer=square(solid), inner=pentagon(hollow)
      // F3: outer=pentagon(hollow), inner=hexagon(solid)
      // F4: outer=hexagon(solid), inner=circle? No, outer(t+1)=inner(t) is 100% deducible:
      // F1: outer=3(hollow), inner=4(solid)
      // F2: outer=4(solid), inner=5(hollow)
      // F3: outer=5(hollow), inner=6(solid)
      // F4: outer=6(solid), inner=7(hollow) -> F5: outer=7(hollow), inner=3(solid)? No, let's make inner = outer + 1 sides: F1(3,4), F2(4,5), F3(5,6), F4(6,7) -> too hard to count 7 vs 8.
      // Better: use 4-frame sequence ending at 6! F1: outer=circle, inner=triangle(3) -> F2: outer=triangle(3), inner=square(4) -> F3: outer=square(4), inner=pentagon(5) -> F4: outer=pentagon(5), inner=hexagon(6) -> F5: outer=hexagon(6), inner=circle?
      // Even better: 3x3 Matrix! In each row, Inner(Col 1) becomes Outer(Col 2), Inner(Col 2) becomes Outer(Col 3), and Inner(Col 3) = Outer(Col 1)!
      // YES!! Cyclic Nesting Matrix 3x3! Super clean and 100% deducible!
      const frames = [
        drawNest('circle', 'square', 'hollow', 'solid'),
        drawNest('square', 'triangle', 'solid', 'hollow'),
        drawNest('triangle', 'circle', 'hollow', 'solid'),

        drawNest('square', 'hexagon', 'hollow', 'solid'),
        drawNest('hexagon', 'diamond', 'solid', 'hollow'),
        drawNest('diamond', 'square', 'hollow', 'solid'),

        drawNest('triangle', 'pentagon', 'hollow', 'solid'),
        drawNest('pentagon', 'star', 'solid', 'hollow')
      ];
      // Row 3 Col 3: outer = star (from Col 2 inner), inner = triangle (from Col 1 outer), fills: hollow outer + solid inner!
      const correct = drawNest('star', 'triangle', 'hollow', 'solid');
      const { options, correctIndex } = buildOptions(correct, [
        drawNest('star', 'triangle', 'solid', 'hollow'),
        drawNest('triangle', 'star', 'hollow', 'solid'),
        drawNest('star', 'pentagon', 'hollow', 'solid'),
        drawNest('pentagon', 'triangle', 'hollow', 'solid')
      ]);
      bank.push({
        id: 'hp-nest-1',
        tier: 'super',
        archetype: 'Transfer Bentuk Dalam → Luar (Siklus Matriks)',
        format: 'matrix',
        title: 'Matriks 3×3: Bangun Dalam Menjadi Bangun Luar',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Transfer Bentuk): Bangun DALAM di Kolom 1 menjadi bangun LUAR di Kolom 2; bangun DALAM di Kolom 2 (Bintang) menjadi bangun LUAR di Kolom 3.',
          'Aturan #2 (Penutup Siklus): Bangun DALAM di Kolom 3 selalu kembali ke bangun LUAR Kolom 1 (Segitiga)!',
          'Aturan #3 (Inversi Warna): Kolom 1 & 3 selalu berpola Luar Putih + Dalam Hitam; Kolom 2 selalu Luar Hitam + Dalam Putih.'
        ]
      });
    }

    // 18. HIDDEN SEQUENCE: TWO DOTS COLLIDING & SWAPPING COLORS!
    {
      const drawLineTrack = (blackCol, whiteCol) => {
        // 5-cell horizontal track (0..4)
        let s = `<rect x="5" y="36" width="90" height="28" rx="6" fill="none" stroke="${INK}" stroke-width="2"/>`;
        for (let i = 1; i < 5; i++) {
          s += `<line x1="${5 + i * 18}" y1="36" x2="${5 + i * 18}" y2="64" stroke="#cbd5e1" stroke-width="1.4"/>`;
        }
        if (blackCol === whiteCol) {
          // Overlap rendered as bullseye (ring + inner dot)
          const cx = 14 + blackCol * 18;
          s += `<circle cx="${cx}" cy="50" r="8" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>`;
          s += `<circle cx="${cx}" cy="50" r="4" fill="${INK}"/>`;
        } else {
          s += `<circle cx="${14 + blackCol * 18}" cy="50" r="7" fill="${INK}"/>`;
          s += `<circle cx="${14 + whiteCol * 18}" cy="50" r="7" fill="#ffffff" stroke="${INK}" stroke-width="2.5"/>`;
        }
        return wrapSvg(s);
      };
      // Black starts at 0, moves +1 right: 0, 1, 2(collide!), 3, 4
      // White starts at 4, moves -1 left: 4, 3, 2(collide!), 1, 0
      // HIDDEN TWIST: When they pass through each other at cell 2, white moves 1 step, black moves 1 step -> let's add a vertical bar too so it's 2-rule!
      const drawTrack2 = (bCol, wCol, topDotPos) => {
        let s = `<rect x="5" y="42" width="90" height="26" rx="5" fill="none" stroke="${INK}" stroke-width="2"/>`;
        for (let i = 1; i < 5; i++) {
          s += `<line x1="${5 + i * 18}" y1="42" x2="${5 + i * 18}" y2="68" stroke="#cbd5e1" stroke-width="1.3"/>`;
        }
        if (bCol === wCol) {
          const cx = 14 + bCol * 18;
          s += `<circle cx="${cx}" cy="55" r="7.5" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`;
          s += `<circle cx="${cx}" cy="55" r="3.5" fill="${INK}"/>`;
        } else {
          s += `<circle cx="${14 + bCol * 18}" cy="55" r="6.8" fill="${INK}"/>`;
          s += `<circle cx="${14 + wCol * 18}" cy="55" r="6.8" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`;
        }
        // Top triangle marker moving 0->2->4->1->3 (+2 mod 5)
        const tx = 14 + topDotPos * 18;
        s += `<polygon points="${tx},34 ${tx - 6},22 ${tx + 6},22" fill="${INK}"/>`;
        return wrapSvg(s);
      };
      const frames = [
        drawTrack2(0, 4, 0),
        drawTrack2(1, 3, 2),
        drawTrack2(2, 2, 4),
        drawTrack2(3, 1, 1)
      ];
      const correct = drawTrack2(4, 0, 3);
      const { options, correctIndex } = buildOptions(correct, [
        drawTrack2(0, 4, 3), // swapped black & white!
        drawTrack2(4, 0, 2),
        drawTrack2(4, 0, 4),
        drawTrack2(3, 0, 3)
      ]);
      bank.push({
        id: 'hp-pass-1',
        tier: 'super',
        archetype: 'Tumbukan & Lompatan Modulo-5',
        format: 'sequence',
        title: 'Dua Titik Saling Menembus + Panah Lompat +2 Mod 5',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Lintasan Tumbukan): Titik hitam melaju konstan ke kanan (kolom 1→2→3→4→5) dan titik putih ke kiri (5→4→3→2→1). Pada Frame 3 keduanya bertumpuk di tengah lalu saling melewati (bukan memantul).',
          'Aturan #2 (Tersembunyi — Lompat Modulo 5): Penunjuk segitiga di atas melompat +2 kolom ke kanan dan memutar kembali ke kiri (kolom 1 → 3 → 5 → 2 → **4**).'
        ]
      });
    }

    // 19. HIDDEN WEIGHTED BALANCE / SEGMENT COUNT ARITHMETIC
    {
      const drawDomino = (topDots, botDots) => {
        const pos = {
          0: [],
          1: [[50, 25]],
          2: [[34, 25], [66, 25]],
          3: [[28, 25], [50, 25], [72, 25]],
          4: [[34, 18], [66, 18], [34, 34], [66, 34]],
          5: [[28, 18], [72, 18], [50, 26], [28, 34], [72, 34]],
          6: [[28, 18], [50, 18], [72, 18], [28, 34], [50, 34], [72, 34]]
        };
        let s = `<rect x="16" y="8" width="68" height="84" rx="8" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/>`;
        s += `<line x1="16" y1="50" x2="84" y2="50" stroke="${INK}" stroke-width="2.4"/>`;
        (pos[topDots] || []).forEach(([x, y]) => {
          s += `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`;
        });
        (pos[botDots] || []).forEach(([x, y]) => {
          s += `<circle cx="${x}" cy="${y + 48}" r="5" fill="${INK}"/>`;
        });
        return wrapSvg(s);
      };
      // Domino hidden rule: Top(n) = Bot(n-1), and Bot(n) = (Top(n-1) + Bot(n-1)) mod 6 (if 0 -> 6), OR simpler & brilliant:
      // Top + Bot stays CONSTANT = 7? No, too easy!
      // Hidden Fibonacci-shift domino:
      // F1: (1, 2) -> F2: (2, 3) -> F3: (3, 5) -> F4: (5, 2) [5+3=8 -> 8-6=2] -> wait (3+5=8 -> 8-6=2), F5: (2, 1) [5+2=7 -> 7-6=1]!
      // Check if 4 frames make the mod-6 rule 100% clear? Let's make F1..F4 show the wrap clearly:
      // Easier to spot & super smart:
      // Top = +1 (+1,+1,+1), Bot = +2 mod 6? No, let's do:
      // Top(n) = Bot(n-1), Bot(n) = |Top(n-1) - Bot(n-1)|?
      // Look at THIS classic Mensa domino:
      // F1: (2, 5) [sum 7], F2: (5, 3) [sum 8], F3: (3, 6) [sum 9], F4: (6, 4) [sum 10] -> F5: (4, 7? no max 6)!
      // Flip it descending!
      // F1: (5, 6) [sum 11], F2: (6, 4) [sum 10], F3: (4, 5) [sum 9], F4: (5, 3) [sum 8] -> F5: Top=3 (from prev Bot), Sum=7 => Bot=4!!
      // CHECK THAT:
      // F1: (5,6) sum=11
      // F2: (6,4) top=prev bot(6), sum=10
      // F3: (4,5) top=prev bot(4), sum=9
      // F4: (5,3) top=prev bot(5), sum=8
      // F5: (3,4) top=prev bot(3), sum=7!!
      // GENIUS!! Completely unique, verifiable, zero ambiguity, mind-blowing hidden rule!
      const frames = [
        drawDomino(5, 6),
        drawDomino(6, 4),
        drawDomino(4, 5),
        drawDomino(5, 3)
      ];
      const correct = drawDomino(3, 4);
      const { options, correctIndex } = buildOptions(correct, [
        drawDomino(3, 5),
        drawDomino(3, 2),
        drawDomino(4, 3),
        drawDomino(3, 3)
      ]);
      bank.push({
        id: 'hp-domino-1',
        tier: 'super',
        archetype: 'Domino Transfer + Jumlah Total Menurun',
        format: 'sequence',
        title: 'Domino Tersembunyi: Transfer Bawah→Atas & Total −1',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Transfer Bawah ke Atas): Jumlah titik bagian BAWAH selalu pindah menjadi bagian ATAS di domino berikutnya (6→6, 4→4, 5→5, 3→**3**).',
          'Aturan #2 (Tersembunyi — Total Titik Menurun): Total titik (Atas + Bawah) tiap domino turun −1 secara konstan: 11 → 10 → 9 → 8 → **7**. Karena Atas = 3, maka Bawah = 7 − 3 = **4**!'
        ]
      });
    }

    // 20. HIDDEN 3x3 MATRIX: XOR + ROTATION (Col 3 = (Col 1 XOR Col 2) rotated 90° CW!)
    {
      // 4-quadrant filled squares! Super crisp & readable!
      // Quadrants: 0=TL, 1=TR, 2=BR, 3=BL
      const drawQuads = (qArr) => {
        const rects = [
          [14, 14], [50, 14], [50, 50], [14, 50]
        ];
        let s = `<rect x="14" y="14" width="72" height="72" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`;
        qArr.forEach((q) => {
          const [x, y] = rects[q];
          s += `<rect x="${x}" y="${y}" width="36" height="36" fill="${INK}"/>`;
        });
        s += `<line x1="50" y1="14" x2="50" y2="86" stroke="${INK}" stroke-width="2"/>`;
        s += `<line x1="14" y1="50" x2="86" y2="50" stroke="${INK}" stroke-width="2"/>`;
        return wrapSvg(s);
      };
      const xorRot90 = (a, b) => xorArr(a, b).map((q) => (q + 1) % 4).sort((x, y) => x - y);
      const r1a = [0, 1], r1b = [1, 2], r1c = xorRot90(r1a, r1b); // xor=[0,2] -> rot90=[1,3]
      const r2a = [0, 2, 3], r2b = [2, 3], r2c = xorRot90(r2a, r2b); // xor=[0] -> rot90=[1]
      const r3a = [0, 1, 3], r3b = [0, 2], r3c = xorRot90(r3a, r3b); // xor=[1,2,3] -> rot90=[2,3,0] = [0,2,3]

      const frames = [
        drawQuads(r1a), drawQuads(r1b), drawQuads(r1c),
        drawQuads(r2a), drawQuads(r2b), drawQuads(r2c),
        drawQuads(r3a), drawQuads(r3b)
      ];
      const correct = drawQuads(r3c);
      const { options, correctIndex } = buildOptions(correct, [
        drawQuads(xorArr(r3a, r3b)), // [1,2,3] — forgot 90° rotation!
        drawQuads([0, 1, 2]),
        drawQuads([0, 2]),
        drawQuads([0, 1, 3])
      ]);
      bank.push({
        id: 'hp-xor-rot',
        tier: 'super',
        archetype: 'XOR + Rotasi 90° Tersembunyi (2-Tahap)',
        format: 'matrix',
        title: 'Matriks Kuadran: Pembatalan XOR Lalu Diputar +90°',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (XOR Kuadran): Gabungkan kuadran hitam Kolom 1 dan Kolom 2; kuadran yang sama-sama hitam saling menghapus.',
          'Aturan #2 (Tersembunyi — Rotasi Pasca-XOR): Hasil XOR tersebut kemudian DIPUTAR +90° searah jarum jam untuk menghasilkan Kolom 3! Pada Baris 3: XOR menghasilkan [kanan-atas, kanan-bawah, kiri-bawah], diputar +90° CW menjadi **[kiri-atas, kanan-bawah, kiri-bawah]**.'
        ]
      });
    }

    // 21. HIDDEN 90° STEP ROTATION OF AN ENTIRE 3x3 GRID + GROWING PIXEL
    {
      const drawGridCells = (cells) => {
        let s = drawGrid3x3(false);
        cells.forEach((c) => {
          const r = Math.floor(c / 3), col = c % 3;
          s += `<rect x="${9 + col * 28}" y="${9 + r * 28}" width="26" height="26" fill="${INK}"/>`;
        });
        return wrapSvg(s);
      };
      // Rotate a 3x3 cell index 90° CW: (r, c) -> (c, 2 - r)
      const rotCellCW = (cell) => {
        const r = Math.floor(cell / 3), c = cell % 3;
        return c * 3 + (2 - r);
      };
      // Start with L-shape [0, 3, 6, 7], every step rotate 90° CW AND invert center cell (cell 4) on/off!
      const s0 = [0, 3, 6, 7];
      const s1 = s0.map(rotCellCW).concat([4]);
      const s2 = s0.map(rotCellCW).map(rotCellCW);
      const s3 = s0.map(rotCellCW).map(rotCellCW).map(rotCellCW).concat([4]);
      const s4 = s0.slice(); // back to 0° without center! Wait: let's add a dot in top-right? No, rotate 90° CW + move a hollow circle linearly!
      const drawCombo = (filled, circCell) => {
        let s = drawGrid3x3(false);
        filled.forEach((c) => {
          const r = Math.floor(c / 3), col = c % 3;
          s += `<rect x="${9 + col * 28}" y="${9 + r * 28}" width="26" height="26" fill="${INK}"/>`;
        });
        const p = gridXY(circCell);
        s += `<circle cx="${p.x}" cy="${p.y}" r="8" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/>`;
        return wrapSvg(s);
      };
      // Filled L rotates 90° CW each step; Hollow circle stays in middle row moving 3->4->5->4->3 (bounce!)
      // At step 0, L covers cell 3, so hollow circle sits ON TOP of dark cell 3!
      const L0 = [0, 1, 3];
      const L1 = L0.map(rotCellCW); // [2,5,1]
      const L2 = L1.map(rotCellCW); // [8,7,5]
      const L3 = L2.map(rotCellCW); // [6,3,7]
      const L4 = L0.slice();        // [0,1,3]
      // Wait: if we start hollow circle at 8 -> 7 -> 6 -> 3 -> 0 (CCW corner? no), start at 6->7->8->7->6!
      const frames = [
        drawCombo(L0, 6),
        drawCombo(L1, 7),
        drawCombo(L2, 8),
        drawCombo(L3, 7)
      ];
      const correct = drawCombo(L4, 6);
      const { options, correctIndex } = buildOptions(correct, [
        drawCombo(L4, 8),
        drawCombo(L4, 7),
        drawCombo(L2, 6),
        drawCombo(L1, 6)
      ]);
      bank.push({
        id: 'hp-gridrot-1',
        tier: 'advanced',
        archetype: 'Rotasi Blok Grid + Pantulan Lingkaran',
        format: 'sequence',
        title: 'Sudut Blok Berputar +90° & Lingkaran Memantul',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Blok Hitam): Bentuk siku-L berisi 3 kotak berputar +90° searah jarum jam mengelilingi grid (kiri-atas → kanan-atas → kanan-bawah → kiri-bawah → kembali KIRI-ATAS).',
          'Aturan #2 (Tersembunyi — Pantulan Baris Bawah): Lingkaran putih bergerak bolak-balik di baris bawah (kiri → tengah → kanan → memantul ke tengah → kembali ke KIRI-BAWAH).'
        ]
      });
    }

    // 22. HIDDEN MATRIX: DIFFERENCE OF LINE SEGMENTS (Col 1 - Col 2 = Col 3)
    {
      const drawTicks = (n, orient) => {
        let s = `<rect x="10" y="10" width="80" height="80" rx="8" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>`;
        for (let i = 0; i < n; i++) {
          const offset = 50 - ((n - 1) * 11) / 2 + i * 11;
          if (orient === 'v') {
            s += `<line x1="${offset}" y1="22" x2="${offset}" y2="78" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
          } else if (orient === 'h') {
            s += `<line x1="22" y1="${offset}" x2="78" y2="${offset}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
          } else {
            s += `<line x1="${offset - 12}" y1="74" x2="${offset + 12}" y2="26" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
          }
        }
        return wrapSvg(s);
      };
      // R1: 6 - 2 = 4 (vertical)
      // R2: 5 - 3 = 2 (horizontal)
      // R3: 7 - 4 = 3 (diagonal) — PLUS orientation cycles v -> h -> d across columns? No, per row keeps focus on subtraction!
      // Make it harder: Orientation also shifts per column (v, h, d) Latin square!
      const frames = [
        drawTicks(6, 'v'), drawTicks(2, 'h'), drawTicks(4, 'd'),
        drawTicks(5, 'h'), drawTicks(3, 'd'), drawTicks(2, 'v'),
        drawTicks(7, 'd'), drawTicks(4, 'v')
      ];
      const correct = drawTicks(3, 'h');
      const { options, correctIndex } = buildOptions(correct, [
        drawTicks(3, 'd'),
        drawTicks(3, 'v'),
        drawTicks(2, 'h'),
        drawTicks(4, 'h')
      ]);
      bank.push({
        id: 'hp-sub-1',
        tier: 'advanced',
        archetype: 'Aritmatika Pengurangan + Orientasi Latin',
        format: 'matrix',
        title: 'Matriks Garis: Pengurangan Jumlah & Rotasi Orientasi',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Aritmatika Baris): Jumlah garis Kolom 3 = Kolom 1 − Kolom 2 (Baris 1: 6−2=4, Baris 2: 5−3=2, Baris 3: 7−4=**3 garis**).',
          'Aturan #2 (Tersembunyi — Orientasi Latin Square): Setiap baris & kolom wajib memuat garis Vertikal, Horizontal, dan Diagonal tepat sekali → Baris 3 Kolom 3 harus **HORIZONTAL**.'
        ]
      });
    }

    // 23. HIDDEN SEQUENCE: SPLIT & RECOMBINE HALVES (Clock Sectors)
    {
      const drawSectors = (activeSectors) => {
        // 8 pie slices (0 = 12:00..1:30 CW)
        let s = `<circle cx="50" cy="50" r="38" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`;
        activeSectors.forEach((sec) => {
          const a1 = (-90 + sec * 45) * (Math.PI / 180);
          const a2 = (-90 + (sec + 1) * 45) * (Math.PI / 180);
          const x1 = (50 + 38 * Math.cos(a1)).toFixed(2);
          const y1 = (50 + 38 * Math.sin(a1)).toFixed(2);
          const x2 = (50 + 38 * Math.cos(a2)).toFixed(2);
          const y2 = (50 + 38 * Math.sin(a2)).toFixed(2);
          s += `<path d="M 50 50 L ${x1} ${y1} A 38 38 0 0 1 ${x2} ${y2} Z" fill="${INK}"/>`;
        });
        for (let i = 0; i < 8; i++) {
          const a = (-90 + i * 45) * (Math.PI / 180);
          s += `<line x1="50" y1="50" x2="${(50 + 38 * Math.cos(a)).toFixed(1)}" y2="${(50 + 38 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`;
        }
        return wrapSvg(s);
      };
      // Two dark slices start adjacent at [0, 7] -> one moves +1 CW (0->1->2->3->4), the other moves -2 CCW (7->5->3->1->7)!
      // AT STEP 3 (Frame 4), BOTH LAND ON SECTOR 3 — so only ONE sector appears dark (HIDDEN OVERLAP)!
      // Then on Frame 5 they separate again into [4, 1]! Wait: check step indices:
      // step 0: A=0, B=7 -> [0,7]
      // step 1: A=1, B=5 -> [1,5]
      // step 2: A=2, B=3 -> [2,3]
      // step 3: A=3, B=1 -> [3,1] (no overlap yet!)
      // Let's make B start at 6:
      // step 0: A=0, B=6 -> [0,6]
      // step 1: A=1, B=4 -> [1,4]
      // step 2: A=2, B=2 -> [2] (HIDDEN OVERLAP ON FRAME 3!!)
      // step 3: A=3, B=0 -> [3,0]
      // step 4: A=4, B=6 -> [4,6] (ANSWER!)
      const frames = [
        drawSectors([0, 6]),
        drawSectors([1, 4]),
        drawSectors([2]),
        drawSectors([3, 0])
      ];
      const correct = drawSectors([4, 6]);
      const { options, correctIndex } = buildOptions(correct, [
        drawSectors([4, 7]),
        drawSectors([4, 5]),
        drawSectors([4]),
        drawSectors([5, 6])
      ]);
      bank.push({
        id: 'hp-pie-1',
        tier: 'super',
        archetype: 'Overlapping Sectors (Tumpang Tindih Juring)',
        format: 'sequence',
        title: 'Dua Juring Berlawanan Arah yang Bertumpuk di Frame 3',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Juring A — Searah Jarum Jam): Bergerak +1 sektor searah jarum jam tiap langkah (sektor 1 → 2 → 3 → 4 → **5 [bawah-kiri]**).',
          'Aturan #2 (Tersembunyi — Juring B Berlawanan & Lebih Cepat): Bergerak −2 sektor BERLAWANAN arah jarum jam tiap langkah (sektor 7 → 5 → 3 → 1 → **7 [kiri-atas]**). Pada Frame 3, kedua juring tepat bertumpuk di sektor 3 sehingga tampak hanya ada 1 juring!'
        ]
      });
    }

    // 24. HIDDEN SEQUENCE: GROWING SPIRAL / FOLDING ARMS
    {
      const drawArms = (deg, dotCount, squareInside) => {
        let s = `<g transform="rotate(${deg} 50 50)">`;
        // Central hub
        if (squareInside) {
          s += `<rect x="40" y="40" width="20" height="20" fill="${INK}"/>`;
        } else {
          s += `<circle cx="50" cy="50" r="10" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/>`;
        }
        // Main arm pointing UP
        s += `<line x1="50" y1="40" x2="50" y2="14" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
        // Perpendicular crossbar at tip
        s += `<line x1="36" y1="14" x2="64" y2="14" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
        s += `</g>`;
        // Bottom-left indicator dots (1, 2, 3, 2, 1 triangle wave!)
        for (let i = 0; i < dotCount; i++) {
          s += `<circle cx="${20 + i * 13}" cy="86" r="4.5" fill="${INK}"/>`;
        }
        return wrapSvg(s);
      };
      // Rotation: +90°, +180° (+90), +270° (+90)? Better: +45°, +90°, +135° (accelerating CW: 0 -> 45 -> 135 -> 270 -> 90 [450%360]!)
      // Check: 0 -> (+45) 45 -> (+90) 135 -> (+135) 270 -> (+180) 450 = 90°!
      // Dots: 1 -> 2 -> 3 -> 2 -> 1 (naik-turun!)
      // Hub: Square -> Circle -> Square -> Circle -> Square!
      const frames = [
        drawArms(0, 1, true),
        drawArms(45, 2, false),
        drawArms(135, 3, true),
        drawArms(270, 2, false)
      ];
      const correct = drawArms(90, 1, true);
      const { options, correctIndex } = buildOptions(correct, [
        drawArms(90, 3, true),  // wrong dot wave
        drawArms(0, 1, true),   // assumed constant +90°
        drawArms(90, 1, false), // wrong hub
        drawArms(45, 1, true)
      ]);
      bank.push({
        id: 'hp-accel-1',
        tier: 'super',
        archetype: 'Rotasi Akselerasi (+45°, +90°, +135°, +180°)',
        format: 'sequence',
        title: 'Lengan T Berakselerasi + Gelombang Titik Naik-Turun',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Akselerasi Sudut): Lengan T berputar searah jarum jam dengan sudut bertambah +45° tiap langkah: +45° (0°→45°), +90° (45°→135°), +135° (135°→270°), lalu **+180° (270°→90° mengarah ke kanan)**!',
          'Aturan #2 (Gelombang Titik): Titik di bawah naik lalu turun (1 → 2 → 3 → 2 → **1**).',
          'Aturan #3 (Pusat): Bergantian Kotak Hitam ↔ Lingkaran Putih (Frame 5 = **Kotak Hitam**).'
        ]
      });
    }

    // 25. HIDDEN 3x3 MATRIX: COLUMN-WISE VERTICAL MIRROR + SHAPE SWAP
    {
      const drawAsym = (topShape, botShape, dirRight) => {
        const sx = dirRight ? 1 : -1;
        let s = `<g transform="translate(50,50) scale(${sx},1)">`;
        // Horizontal spine + vertical hook
        s += `<path d="M -26 0 L 20 0 L 20 -22" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
        s += renderShape(topShape, 20, -24, 9, 'solid', 0);
        s += renderShape(botShape, -24, 16, 9, 'hollow', 0);
        s += `<line x1="-24" y1="0" x2="-24" y2="7" stroke="${INK}" stroke-width="2.6"/>`;
        s += `</g>`;
        return wrapSvg(s);
      };
      // Each row: Col 1 & Col 2 have shapes A,B; Col 3 mirrors direction if Col1==Col2 else... wait keep crystal clear:
      // Row 1: (circle, square, R), (square, triangle, L), (triangle, circle, R)
      // Row 2: (square, triangle, L), (triangle, circle, R), (circle, square, L)
      // Row 3: (triangle, circle, R), (circle, square, L), ? -> (square, triangle, R)!
      const frames = [
        drawAsym('circle', 'square', true), drawAsym('square', 'triangle', false), drawAsym('triangle', 'circle', true),
        drawAsym('square', 'triangle', false), drawAsym('triangle', 'circle', true), drawAsym('circle', 'square', false),
        drawAsym('triangle', 'circle', true), drawAsym('circle', 'square', false)
      ];
      const correct = drawAsym('square', 'triangle', true);
      const { options, correctIndex } = buildOptions(correct, [
        drawAsym('square', 'triangle', false),
        drawAsym('triangle', 'square', true),
        drawAsym('circle', 'triangle', true),
        drawAsym('square', 'circle', true)
      ]);
      bank.push({
        id: 'hp-asym-1',
        tier: 'advanced',
        archetype: 'Cermin Papan Catur + Permutasi Ganda',
        format: 'matrix',
        title: 'Matriks Kaitan Asimetris: Cermin & Tukar Bentuk',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Arah Cermin): Arah hadap berselang-seling Kanan ↔ Kiri seperti papan catur; pojok kanan-bawah menghadap **KANAN**.',
          'Aturan #2 (Bentuk Atas Hitam): Tiap baris memuat Lingkaran, Persegi, Segitiga → Baris 3 butuh **PERSEGI HITAM** di ujung atas.',
          'Aturan #3 (Bentuk Bawah Putih): Tiap baris memuat Lingkaran, Persegi, Segitiga → Baris 3 butuh **SEGITIGA PUTIH** di bawah.'
        ]
      });
    }

    // 26. MEDIUM-HIGH: Dual Orbiting Satellites (Inside vs Outside Square)
    {
      const drawSat = (outerPos, innerPos, outerSolid) => {
        // outerPos: 0..7 on big square perimeter; innerPos: 0..3 on inner diamond corners
        let s = `<rect x="20" y="20" width="60" height="60" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
        s += `<polygon points="50,32 68,50 50,68 32,50" fill="none" stroke="#94a3b8" stroke-width="1.8"/>`;
        const oPts = [[20,20],[50,20],[80,20],[80,50],[80,80],[50,80],[20,80],[20,50]];
        const iPts = [[50,32],[68,50],[50,68],[32,50]];
        const [ox, oy] = oPts[outerPos % 8];
        const [ix, iy] = iPts[((innerPos % 4) + 4) % 4];
        s += `<circle cx="${ox}" cy="${oy}" r="7.5" fill="${outerSolid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.4"/>`;
        s += `<rect x="${ix - 5.5}" y="${iy - 5.5}" width="11" height="11" fill="${INK}"/>`;
        return wrapSvg(s);
      };
      // Outer: +2 CW (0->2->4->6->0? No, +3 CW! 0->3->6->1->4!)
      // Inner: -1 CCW (0->3->2->1->0)
      // Outer fill: Solid, Solid, Hollow, Hollow -> Solid (period 2-2!)
      const frames = [
        drawSat(0, 0, true),
        drawSat(3, 3, true),
        drawSat(6, 2, false),
        drawSat(1, 1, false)
      ];
      const correct = drawSat(4, 0, true);
      const { options, correctIndex } = buildOptions(correct, [
        drawSat(4, 0, false),
        drawSat(4, 2, true),
        drawSat(3, 0, true),
        drawSat(5, 0, true)
      ]);
      bank.push({
        id: 'hp-sat-1',
        tier: 'super',
        archetype: 'Orbit +3 Langkah & Pola Warna 2-2',
        format: 'sequence',
        title: 'Satelit Lompat +3 & Pola Warna Ganda (H-H-P-P)',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Lingkaran Luar): Melompat +3 titik searah jarum jam di tepi persegi (kiri-atas → tengah-kanan → kiri-bawah → tengah-atas → **KANAN-BAWAH**).',
          'Aturan #2 (Tersembunyi — Pola Warna 2-2): Warna lingkaran luar berpola 2 kali Hitam, 2 kali Putih (H, H, P, P → kembali **HITAM**).',
          'Aturan #3 (Kotak Dalam): Bergerak −1 sudut berlawanan arah jarum jam pada belah ketupat (atas → kiri → bawah → kanan → kembali **ATAS**).'
        ]
      });
    }

    // 27. MEDIUM: Clean Classic 2-Rule Rotation + Element Growth (Warm-up)
    {
      const drawWarm = (deg, dots) => {
        let s = `<g transform="rotate(${deg} 50 50)">`;
        s += `<polygon points="50,14 78,76 22,76" fill="none" stroke="${INK}" stroke-width="2.8"/>`;
        s += `<circle cx="50" cy="24" r="4.5" fill="${INK}"/>`;
        s += `</g>`;
        // Dots arranged around center
        const pts = [[50,52],[42,60],[58,60],[50,42],[50,64]];
        for (let i = 0; i < dots; i++) {
          s += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="3.6" fill="${INK}"/>`;
        }
        return wrapSvg(s);
      };
      const frames = [drawWarm(0, 1), drawWarm(90, 2), drawWarm(180, 3), drawWarm(270, 4)];
      const correct = drawWarm(0, 5);
      const { options, correctIndex } = buildOptions(correct, [
        drawWarm(90, 5),
        drawWarm(0, 4),
        drawWarm(180, 5),
        drawWarm(0, 3)
      ]);
      bank.push({
        id: 'hp-med-1',
        tier: 'medium',
        archetype: 'Rotasi 90° + Penambahan Elemen',
        format: 'sequence',
        title: 'Segitiga Berputar +90° & Titik Bertambah',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Rotasi): Segitiga dengan titik di puncak berputar +90° searah jarum jam tiap langkah (0° → 90° → 180° → 270° → kembali 0° menghadap atas).',
          'Aturan #2 (Penambahan): Titik di dalam segitiga bertambah +1 tiap langkah (1 → 2 → 3 → 4 → **5 titik**).'
        ]
      });
    }

    // 28. MEDIUM: Shading Shift Across 4 Bars
    {
      const drawBars = (solidIdx, hatIdx) => {
        let s = `<rect x="14" y="18" width="72" height="64" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
        for (let i = 0; i < 4; i++) {
          const x = 14 + i * 18;
          const fill = i === solidIdx ? INK : i === hatIdx ? '#94a3b8' : '#ffffff';
          s += `<rect x="${x}" y="18" width="18" height="64" fill="${fill}" stroke="${INK}" stroke-width="1.8"/>`;
        }
        return wrapSvg(s);
      };
      // Solid moves right: 0->1->2->3->0; Gray moves left: 3->2->1->0->3! Wait at step 0 (0,3), 1 (1,2), 2 (2,1), 3 (3,0), 4 (0,3)!
      const frames = [drawBars(0, 3), drawBars(1, 2), drawBars(2, 1), drawBars(3, 0)];
      const correct = drawBars(0, 3);
      const { options, correctIndex } = buildOptions(correct, [
        drawBars(3, 0),
        drawBars(1, 3),
        drawBars(0, 2),
        drawBars(2, 0)
      ]);
      bank.push({
        id: 'hp-med-2',
        tier: 'medium',
        archetype: 'Pergeseran Berlawanan (Wrap-Around)',
        format: 'sequence',
        title: 'Kolom Hitam & Abu-Abu Bergerak Berlawanan',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1: Kolom hitam bergeser +1 ke kanan dan kembali ke ujung kiri (kolom 1 → 2 → 3 → 4 → **1**).',
          'Aturan #2: Kolom abu-abu bergeser −1 ke kiri dan kembali ke ujung kanan (kolom 4 → 3 → 2 → 1 → **4**).'
        ]
      });
    }

    // 29. SUPER ADVANCED: 3x3 VERTICAL + HORIZONTAL DUAL-AXIS XOR MATRIX (Check Both Rows & Cols!)
    {
      // 4 corner dots + 4 mid-edge dots = 8 perimeter dots around box!
      const P8 = [[18,18],[50,18],[82,18],[82,50],[82,82],[50,82],[18,82],[18,50]];
      const drawRingDots = (indices) => {
        let s = `<rect x="18" y="18" width="64" height="64" fill="none" stroke="${INK}" stroke-width="2"/>`;
        indices.forEach((i) => {
          const [x, y] = P8[i];
          s += `<circle cx="${x}" cy="${y}" r="6.5" fill="${INK}"/>`;
        });
        return wrapSvg(s);
      };
      // Both rows AND columns obey XOR!
      const a00 = [0, 2, 5];
      const a01 = [1, 2, 6];
      const a02 = xorArr(a00, a01); // [0,1,5,6]
      const a10 = [0, 3, 7];
      const a11 = [3, 4, 6];
      const a12 = xorArr(a10, a11); // [0,4,6,7]
      const a20 = xorArr(a00, a10); // [2,3,5,7]
      const a21 = xorArr(a01, a11); // [1,2,3,4]
      const a22 = xorArr(a20, a21); // [1,4,5,7] (also equals xorArr(a02, a12)!)

      const frames = [
        drawRingDots(a00), drawRingDots(a01), drawRingDots(a02),
        drawRingDots(a10), drawRingDots(a11), drawRingDots(a12),
        drawRingDots(a20), drawRingDots(a21)
      ];
      const correct = drawRingDots(a22);
      const { options, correctIndex } = buildOptions(correct, [
        drawRingDots(andArr(a20, a21)),
        drawRingDots([1, 2, 4, 5, 7]),
        drawRingDots([0, 1, 4, 7]),
        drawRingDots([1, 3, 5, 7])
      ]);
      bank.push({
        id: 'hp-dualxor-1',
        tier: 'super',
        archetype: 'Dual-Axis XOR (Baris & Kolom Sekaligus)',
        format: 'matrix',
        title: 'Matriks 3×3: XOR Titik Bingkai (Verifikasi 2 Arah)',
        frames,
        options,
        correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — XOR 2 Arah): Baik secara mendatar (Kol 1 ⊕ Kol 2 = Kol 3) MAUPUN secara menurun (Baris 1 ⊕ Baris 2 = Baris 3), titik yang bertumpuk saling meniadakan!',
          'Verifikasi Cepat Baris 3: Titik kanan-atas & kanan-tengah muncul di kedua kotak sehingga lenyap. Tersisa 4 titik: **tengah-atas, kanan-bawah, tengah-bawah, dan tengah-kiri**.'
        ]
      });
    }

    // 30. SUPER ADVANCED: HIDDEN SYMBOLIC WEIGHT (Circle=1, Square=2, Triangle=3 -> Row Sum = 6!)
    {
      const drawWeighted = (items) => {
        // items: list of shapes drawn in a row
        let s = `<rect x="8" y="20" width="84" height="60" rx="8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>`;
        const n = items.length;
        items.forEach((sh, idx) => {
          const x = n === 1 ? 50 : n === 2 ? (idx === 0 ? 33 : 67) : 24 + idx * 26;
          s += renderShape(sh, x, 50, 10, 'solid', 0);
        });
        return wrapSvg(s);
      };
      // Weight: circle=1, triangle=2, square=3! Wait: triangle=3 sides, square=4 sides, pentagon=5 sides, circle=0?
      // Better & 100% logical: Total POLYGON SIDES in each frame increases by +1:
      // Wait: 3(tri), 4(sq), 5(pent), 6(tri+tri), 7(tri+sq), 8(sq+sq), 9(tri+tri+tri)!
      // YES!! Total sides in each box = 6, 7, 8, 9 -> 10!
      // F1: [triangle, triangle] (3+3 = 6)
      // F2: [triangle, square] (3+4 = 7)
      // F3: [square, square] (4+4 = 8)
      // F4: [square, pentagon] (4+5 = 9)
      // F5: [pentagon, pentagon] OR [triangle, triangle, square] (3+3+4 = 10)!
      // Make ONLY ONE option sum to 10 sides!
      const frames = [
        drawWeighted(['triangle', 'triangle']),   // 6 sides
        drawWeighted(['triangle', 'square']),     // 7 sides
        drawWeighted(['square', 'square']),       // 8 sides
        drawWeighted(['square', 'pentagon'])      // 9 sides
      ];
      const correct = drawWeighted(['triangle', 'triangle', 'square']); // 3+3+4 = 10! (HIDDEN: changes from 2 shapes to 3 shapes!)
      const { options, correctIndex } = buildOptions(correct, [
        drawWeighted(['pentagon', 'hexagon']),          // 11
        drawWeighted(['square', 'square', 'triangle']), // 11
        drawWeighted(['triangle', 'triangle', 'triangle']), // 9
        drawWeighted(['square', 'hexagon'])             // 10? WAIT! 4+6=10 would be duplicate! Change to ['triangle', 'pentagon'] = 8!
      ]);
      // Fix distractor 4 strictly: ['triangle', 'pentagon'] = 8 sides!
      const fixedOpts = buildOptions(correct, [
        drawWeighted(['pentagon', 'hexagon']),              // 11 sides
        drawWeighted(['square', 'square', 'triangle']),     // 11 sides
        drawWeighted(['triangle', 'triangle', 'triangle']), // 9 sides
        drawWeighted(['triangle', 'pentagon'])              // 8 sides
      ]);
      bank.push({
        id: 'hp-sidesum-1',
        tier: 'super',
        archetype: 'Total Jumlah Sisi Tersembunyi (Side-Count Sum)',
        format: 'sequence',
        title: 'Hitung Total Sisi Poligon (Bukan Jumlah Bangun!)',
        frames,
        options: fixedOpts.options,
        correctIndex: fixedOpts.correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Total Sisi): Jangan hanya melihat bentuk bangunnya, HITUNG TOTAL SISI seluruh poligon di dalam kotak!',
          'Verifikasi: Frame 1 = 3+3 = **6 sisi**, Frame 2 = 3+4 = **7 sisi**, Frame 3 = 4+4 = **8 sisi**, Frame 4 = 4+5 = **9 sisi**.',
          'Maka Frame 5 harus memiliki tepat **10 sisi** → **Segitiga (3) + Segitiga (3) + Persegi (4) = 10 sisi**! (Opsi lain totalnya 8, 9, atau 11 sisi).'
        ]
      });
    }

    return bank;
  }

  const CHEAT_SHEET = [
      {
        title: '1. Occlusion (Tumpang Tindih Tersembunyi)',
        desc: 'Jika satu titik/elemen mendadak "hilang" di Frame 3 atau 4, JANGAN panik! Cek apakah lintasannya sedang lewat di belakang bangun hitam pekat dan akan muncul kembali di langkah selanjutnya.'
      },
    {
      title: '2. XOR (Pembatalan Tumpang Tindih)',
      desc: 'Sangat sering muncul di Matriks 3×3! Tumpuk Kolom 1 + Kolom 2: garis atau titik yang berada di posisi sama akan SALING MENGHAPUS, yang tidak bertumpuk tetap bertahan.'
    },
    {
      title: '3. AND (Irisan Tersembunyi)',
      desc: 'Kebalikan dari XOR: hanya elemen yang muncul di KEDUA kotak sebelumnya yang diwariskan ke kotak ke-3.'
    },
    {
      title: '4. Interleaved Dual-Series (Lompat 1-3-5 vs 2-4)',
      desc: 'Bila Frame 1 ke Frame 2 tampak tidak nyambung sama sekali, langsung cek lompatan ganjil (1→3→5) dan genap (2→4→6) secara terpisah!'
    },
    {
      title: '5. Akselerasi Sudut & Dual-Speed',
      desc: 'Perhatikan bahwa sudut putar tidak selalu konstan (+45°, +90°, +135°, +180°) dan dua elemen bisa berputar berlawanan arah dengan kecepatan berbeda.'
    },
    {
      title: '6. Crossing Parity Inversion',
      desc: 'Warna (Hitam↔Putih) tidak selalu bergantian tiap frame — terkadang warna HANYA berbalik ketika objek menyeberangi garis tengah atau sudut tertentu.'
    },
    {
      title: '7. Billiard Wall Bounce',
      desc: 'Pada grid 3×3 atau 4×4, objek yang menabrak dinding bisa MEMANTUL (bukan keluar dan masuk dari sisi seberang). Lacak vektor geraknya!'
    },
    {
      title: '8. Compound Transform (Rotasi + Cermin)',
      desc: 'Urai perubahan bentuk asimetris menjadi 2 tahap: apakah diputar +45°/+90°, lalu apakah dicerminkan (flip) pada langkah ganjil/genap?'
    },
    {
      title: '9. Total Sisi / Aritmatika Modulo',
      desc: 'Saat bentuk poligon tampak acak, hitung TOTAL JUMLAH SISI (segitiga=3, persegi=4, segilima=5) atau cek penjumlahan modulo 5!'
    },
    {
      title: '10. Latin Square + Hidden Offset',
      desc: 'Di Matriks 3×3, cek distribusi unik per baris & kolom untuk bentuk luar, pola isi, DAN perhatikan panah/jarum dalam yang bisa bergeser +90° baik ke kanan maupun ke bawah.'
    },
    {
      title: '11. Transfer Bentuk Dalam → Luar',
      desc: 'Bangun bagian dalam pada kotak ke-N sering dipromosikan menjadi bangun bagian luar pada kotak ke-(N+1) dengan warna terbalik.'
    },
    {
      title: '12. Conveyor Wrap-Around + State Toggle',
      desc: 'Elemen bergeser ke kanan seperti ban berjalan, dan elemen yang berputar balik dari ujung kanan ke ujung kiri berubah warna/bentuknya.'
    }
  ];

  // 14 Infinite Procedural Hidden Pattern Generators (Zero Repeat!)
  function generateOneProcedural(forcedKind) {
    const rInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    const kind = forcedKind !== undefined ? forcedKind % 14 : rInt(0, 13);
    const uid = `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;

    if (kind === 0) {
      // 1. Procedural 3x3 Radial Spokes XOR
      const randBits = () => {
        const b = [0,0,0,0,0,0,0,0];
        const n = rInt(3, 5);
        let c = 0;
        while (c < n) { const idx = rInt(0, 7); if (!b[idx]) { b[idx] = 1; c++; } }
        return b;
      };
      const rows = [];
      for (let r = 0; r < 3; r++) {
        const a = randBits(), b = randBits();
        rows.push([a, b, a.map((v, i) => v ^ b[i])]);
      }
      const ans = rows[2][2];
      const frames = [
        drawSpokes(rows[0][0], 34, 'dots'), drawSpokes(rows[0][1], 34, 'dots'), drawSpokes(rows[0][2], 34, 'dots'),
        drawSpokes(rows[1][0], 34, 'dots'), drawSpokes(rows[1][1], 34, 'dots'), drawSpokes(rows[1][2], 34, 'dots'),
        drawSpokes(rows[2][0], 34, 'dots'), drawSpokes(rows[2][1], 34, 'dots')
      ];
      const dists = [drawSpokes(rows[2][0].map((v, i) => v | rows[2][1][i]), 34, 'dots')];
      for (let m = 0; m < 8; m++) {
        const copy = ans.slice(); copy[m] = copy[m] ? 0 : 1;
        dists.push(drawSpokes(copy, 34, 'dots'));
      }
      const { options, correctIndex } = buildOptions(drawSpokes(ans, 34, 'dots'), dists);
      return {
        id: `proc-xor-${uid}`, tier: 'super', archetype: 'XOR (Matriks 3×3 Jari-Jari)', format: 'matrix',
        title: 'Matriks XOR: Jari-Jari Pembatalan', frames, options, correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — XOR): Tumpuk Kolom 1 dan Kolom 2 di setiap baris.',
          'Aturan #2: Arah jarum yang sama-sama ada di Kolom 1 & 2 saling menghapus; hanya yang unik yang muncul di Kolom 3.'
        ]
      };
    }

    if (kind === 1) {
      // 2. Procedural Occlusion (moving dot hidden behind opaque dark block + rotating center arrow)
      const occStep = rInt(2, 3);
      const startIdx = rInt(0, 7);
      const dir = Math.random() < 0.5 ? 1 : -1;
      const occPerimIdx = ((startIdx + dir * occStep) % 8 + 8) % 8;
      const occCell = PERIM8[occPerimIdx];
      const occR = Math.floor(occCell / 3), occC = occCell % 3;
      const innerDegStart = rInt(0, 3) * 90;
      const draw = (step, overrideIdx, overrideDeg) => {
        let s = drawGrid3x3(true);
        const pIdx = overrideIdx !== undefined ? overrideIdx : (((startIdx + dir * step) % 8 + 8) % 8);
        const pA = gridXY(PERIM8[pIdx]);
        s += `<circle cx="${pA.x}" cy="${pA.y}" r="8.5" fill="${INK}"/>`;
        s += `<rect x="${9 + occC * 28}" y="${9 + occR * 28}" width="26" height="26" fill="${INK}"/>`;
        const deg = overrideDeg !== undefined ? overrideDeg : (innerDegStart + step * 90) % 360;
        s += `<g transform="rotate(${deg} 50 50)"><line x1="50" y1="59" x2="50" y2="41" stroke="${INK}" stroke-width="3"/><polygon points="50,38 45,45 55,45" fill="${INK}"/></g>`;
        return wrapSvg(s);
      };
      const frames = [draw(0), draw(1), draw(2), draw(3)];
      const ansIdx = ((startIdx + dir * 4) % 8 + 8) % 8;
      const ansDeg = (innerDegStart + 4 * 90) % 360;
      const { options, correctIndex } = buildOptions(draw(4), [
        draw(4, occPerimIdx, ansDeg),
        draw(4, (ansIdx + 1) % 8, ansDeg),
        draw(4, ansIdx, (ansDeg + 90) % 360),
        draw(4, (ansIdx + 2) % 8, ansDeg),
        draw(4, (ansIdx + 5) % 8, ansDeg),
        draw(4, ansIdx, (ansDeg + 180) % 360)
      ]);
      return {
        id: `proc-occ-${uid}`, tier: 'super', archetype: 'Occlusion (Titik Tertutup Blok)', format: 'sequence',
        title: 'Occlusion: Titik Lenyap di Balik Blok Hitam', frames, options, correctIndex,
        rules: [
          `Aturan #1 (Tersembunyi — Occlusion): Titik hitam bergerak ${dir === 1 ? 'searah jarum jam (+1)' : 'berlawanan jarum jam (−1)'} di tepi luar. Pada Frame ${occStep + 1} titik tepat tertutup di balik blok hitam pekat lalu muncul lagi!`,
          'Aturan #2: Panah kecil di tengah berputar +90° searah jarum jam tiap langkah.'
        ]
      };
    }

    if (kind === 2) {
      // 3. Procedural Dual-Speed Counter-Rotation + Accelerating Step
      const hStart = rInt(0, 7);
      const hStep = Math.random() < 0.5 ? 1 : 2;
      const dStart = rInt(0, 7);
      const dAccel = Math.random() < 0.5 ? 1 : -1;
      const cStart = Math.random() < 0.5;
      const draw = (hIdx, dIdx, cSolid) => {
        let s = `<circle cx="50" cy="50" r="37" fill="none" stroke="${INK}" stroke-width="2.4"/>`;
        const ha = (-90 + hIdx * 45) * (Math.PI / 180);
        s += `<line x1="50" y1="50" x2="${(50 + 26 * Math.cos(ha)).toFixed(1)}" y2="${(50 + 26 * Math.sin(ha)).toFixed(1)}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>`;
        const da = (-90 + dIdx * 45) * (Math.PI / 180);
        s += `<circle cx="${(50 + 37 * Math.cos(da)).toFixed(1)}" cy="${(50 + 37 * Math.sin(da)).toFixed(1)}" r="6.5" fill="${INK}" stroke="#fff" stroke-width="1.5"/>`;
        s += `<circle cx="50" cy="50" r="7" fill="${cSolid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.4"/>`;
        return wrapSvg(s);
      };
      const dPos = [dStart];
      for (let st = 1; st <= 4; st++) dPos.push(((dPos[st - 1] + dAccel * st) % 8 + 8) % 8);
      const frames = [0, 1, 2, 3].map((st) => draw((hStart + st * hStep) % 8, dPos[st], st % 2 === 0 ? cStart : !cStart));
      const ansH = (hStart + 4 * hStep) % 8, ansD = dPos[4], ansC = cStart;
      const { options, correctIndex } = buildOptions(draw(ansH, ansD, ansC), [
        draw(ansH, (ansD + 1) % 8, ansC),
        draw(ansH, (ansD + 7) % 8, ansC),
        draw(ansH, ansD, !ansC),
        draw((ansH + 1) % 8, ansD, ansC),
        draw((ansH + 2) % 8, ansD, ansC)
      ]);
      return {
        id: `proc-dual-${uid}`, tier: 'super', archetype: 'Dual-Speed Akselerasi', format: 'sequence',
        title: 'Jarum Konstan vs Titik Mempercepat', frames, options, correctIndex,
        rules: [
          `Aturan #1 (Jarum): Berputar konstan +${hStep * 45}° searah jarum jam tiap langkah.`,
          `Aturan #2 (Tersembunyi — Akselerasi Titik): Titik luar bergerak ${dAccel === 1 ? 'CW (+1, +2, +3, +4)' : 'CCW (−1, −2, −3, −4)'} kelipatan 45°!`,
          'Aturan #3: Pusat lingkaran bergantian Hitam ↔ Putih.'
        ]
      };
    }

    if (kind === 3) {
      // 4. Procedural 3x3 AND/XOR Graph Edges
      const isAnd = Math.random() < 0.4;
      const randEdges = (n) => { const set = new Set(); while (set.size < n) set.add(rInt(0, 11)); return Array.from(set).sort((a, b) => a - b); };
      const rows = [];
      for (let r = 0; r < 3; r++) {
        let a, b, c, tries = 0;
        do { tries++; a = randEdges(isAnd ? 7 : 5); b = randEdges(isAnd ? 7 : 5); c = isAnd ? andArr(a, b) : xorArr(a, b); }
        while ((c.length < 2 || c.length > 7) && tries < 40);
        rows.push([a, b, c]);
      }
      const ans = rows[2][2];
      const frames = [
        drawGraphEdges(rows[0][0]), drawGraphEdges(rows[0][1]), drawGraphEdges(rows[0][2]),
        drawGraphEdges(rows[1][0]), drawGraphEdges(rows[1][1]), drawGraphEdges(rows[1][2]),
        drawGraphEdges(rows[2][0]), drawGraphEdges(rows[2][1])
      ];
      const dists = [drawGraphEdges(isAnd ? xorArr(rows[2][0], rows[2][1]) : andArr(rows[2][0], rows[2][1]))];
      for (let m = 0; m < 12; m++) {
        const set = new Set(ans);
        if (set.has(m) && set.size > 1) set.delete(m); else set.add(m);
        dists.push(drawGraphEdges(Array.from(set).sort((x, y) => x - y)));
      }
      const { options, correctIndex } = buildOptions(drawGraphEdges(ans), dists);
      return {
        id: `proc-graph-${uid}`, tier: 'super', archetype: isAnd ? 'AND Irisan Garis (3×3)' : 'XOR Pembatalan Garis (3×3)', format: 'matrix',
        title: isAnd ? 'Matriks AND: Hanya Garis Bertahan' : 'Matriks XOR: Garis Bertumpuk Lenyap', frames, options, correctIndex,
        rules: isAnd
          ? ['Aturan #1 (Tersembunyi — AND): Hanya segmen garis yang muncul di KEDUA kotak (Kolom 1 & 2) yang disalin ke Kolom 3.']
          : ['Aturan #1 (Tersembunyi — XOR): Tumpuk Kolom 1 & 2; garis bertumpuk saling menghapus, sisanya tampil di Kolom 3.']
      };
    }

    if (kind === 4) {
      // 5. Procedural Domino Transfer + Modulo-6
      const d1 = rInt(1, 4), startTop = rInt(1, 6), startBot = rInt(1, 6);
      const mod6 = (v) => ((v - 1) % 6 + 6) % 6 + 1;
      const seq = [[startTop, startBot]];
      for (let i = 1; i <= 4; i++) seq.push([seq[i - 1][1], mod6(seq[i - 1][0] + d1)]);
      const drawDom = ([t, b]) => {
        const pos = {
          1: [[50, 25]], 2: [[34, 25], [66, 25]], 3: [[28, 25], [50, 25], [72, 25]],
          4: [[34, 18], [66, 18], [34, 34], [66, 34]],
          5: [[28, 18], [72, 18], [50, 26], [28, 34], [72, 34]],
          6: [[28, 18], [50, 18], [72, 18], [28, 34], [50, 34], [72, 34]]
        };
        let s = `<rect x="16" y="8" width="68" height="84" rx="8" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/><line x1="16" y1="50" x2="84" y2="50" stroke="${INK}" stroke-width="2.4"/>`;
        (pos[t] || []).forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="5" fill="${INK}"/>`; });
        (pos[b] || []).forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y + 48}" r="5" fill="${INK}"/>`; });
        return wrapSvg(s);
      };
      const ans = seq[4];
      const { options, correctIndex } = buildOptions(drawDom(ans), [
        drawDom([ans[0], mod6(ans[1] + 1)]),
        drawDom([ans[0], mod6(ans[1] + 5)]),
        drawDom([mod6(ans[0] + 1), ans[1]]),
        drawDom([mod6(ans[0] + 5), ans[1]]),
        drawDom([ans[1], ans[0]]),
        drawDom([mod6(ans[0] + 2), mod6(ans[1] + 2)])
      ]);
      return {
        id: `proc-dom-${uid}`, tier: 'super', archetype: 'Domino Transfer + Modulo-6', format: 'sequence',
        title: 'Domino Tersembunyi: Silang Bawah→Atas', frames: [0,1,2,3].map((i) => drawDom(seq[i])), options, correctIndex,
        rules: [
          `Aturan #1 (Transfer Bawah→Atas): Titik bawah domino sebelumnya pindah menjadi titik atas berikutnya (**${ans[0]}**).`,
          `Aturan #2 (Tersembunyi — +${d1} Modulo 6): Titik bawah baru = (Atas sebelumnya + ${d1}) siklus 1..6 → **${ans[1]}**.`
        ]
      };
    }

    if (kind === 5) {
      // 6. Procedural Crossing Parity Inversion (vertical OR horizontal axis!)
      const isVertAxis = Math.random() < 0.5;
      const startCorner = rInt(0, 3) * 2; // 0, 2, 4, 6 on PERIM8 (corners!)
      const dir = Math.random() < 0.5 ? 2 : -2;
      const startDeg = rInt(0, 3) * 45;
      const isDarkSide = (pIdx) => {
        const cell = PERIM8[((pIdx % 8) + 8) % 8];
        const r = Math.floor(cell / 3), c = cell % 3;
        return isVertAxis ? c === 0 : r === 0;
      };
      const draw = (pIdx, solid, barDeg) => {
        let s = drawGrid3x3(true);
        if (isVertAxis) s += `<line x1="50" y1="6" x2="50" y2="94" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>`;
        else s += `<line x1="6" y1="50" x2="94" y2="50" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>`;
        const p = gridXY(PERIM8[((pIdx % 8) + 8) % 8]);
        s += `<circle cx="${p.x}" cy="${p.y}" r="9.5" fill="${solid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.8"/>`;
        const a = barDeg * (Math.PI / 180);
        s += `<line x1="${(50 - 9 * Math.cos(a)).toFixed(1)}" y1="${(50 - 9 * Math.sin(a)).toFixed(1)}" x2="${(50 + 9 * Math.cos(a)).toFixed(1)}" y2="${(50 + 9 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>`;
        return wrapSvg(s);
      };
      const frames = [0,1,2,3].map((st) => {
        const p = startCorner + dir * st;
        return draw(p, isDarkSide(p), (startDeg + st * 45) % 180);
      });
      const ansP = startCorner + dir * 4;
      const ansS = isDarkSide(ansP);
      const ansD = (startDeg + 4 * 45) % 180;
      const { options, correctIndex } = buildOptions(draw(ansP, ansS, ansD), [
        draw(ansP, !ansS, ansD),
        draw(ansP, ansS, (ansD + 45) % 180),
        draw(ansP, ansS, (ansD + 90) % 180),
        draw(ansP + 2, ansS, ansD),
        draw(ansP + 2, !ansS, ansD)
      ]);
      return {
        id: `proc-cross-${uid}`, tier: 'super', archetype: 'Crossing Parity Inversion', format: 'sequence',
        title: `Inversi Warna Saat Melintasi Sumbu ${isVertAxis ? 'Vertikal' : 'Horizontal'}`, frames, options, correctIndex,
        rules: [
          `Aturan #1 (Sudut): Lingkaran melompat antar-sudut ${dir > 0 ? 'searah jarum jam' : 'berlawanan jarum jam'}.`,
          `Aturan #2 (Tersembunyi — Inversi Sumbu): Warna BUKAN bergantian tiap frame! Warna hanya berubah Hitam↔Putih saat menyeberangi garis putus-putus ${isVertAxis ? 'vertikal (kiri=Hitam, kanan=Putih)' : 'horizontal (atas=Hitam, bawah=Putih)'}.`,
          'Aturan #3: Garis tengah berputar +45° setiap langkah.'
        ]
      };
    }

    if (kind === 6) {
      // 7. Procedural Billiard Wall Bounce on 4x4 grid!
      const draw4 = (r1, c1, r2, c2) => {
        let s = `<rect x="10" y="10" width="80" height="80" fill="none" stroke="${INK}" stroke-width="2"/>`;
        for (let i = 1; i < 4; i++) {
          s += `<line x1="${10 + i * 20}" y1="10" x2="${10 + i * 20}" y2="90" stroke="#cbd5e1" stroke-width="1.3"/>`;
          s += `<line x1="10" y1="${10 + i * 20}" x2="90" y2="${10 + i * 20}" stroke="#cbd5e1" stroke-width="1.3"/>`;
        }
        s += `<circle cx="${20 + c1 * 20}" cy="${20 + r1 * 20}" r="6.8" fill="${INK}"/>`;
        s += `<polygon points="${polyPoints(20 + c2 * 20, 20 + r2 * 20, 7.5, 3, 0)}" fill="#ffffff" stroke="${INK}" stroke-width="2.2"/>`;
        return wrapSvg(s);
      };
      // Ball 1 bounces diagonally inside 4x4; Ball 2 bounces horizontally on row 0 or 3
      let r1 = rInt(0, 3), c1 = rInt(0, 3);
      let dr = r1 === 3 ? -1 : 1, dc = c1 === 3 ? -1 : 1;
      const b1 = [[r1, c1]];
      for (let st = 0; st < 4; st++) {
        if (r1 + dr < 0 || r1 + dr > 3) dr = -dr;
        if (c1 + dc < 0 || c1 + dc > 3) dc = -dc;
        r1 += dr; c1 += dc;
        b1.push([r1, c1]);
      }
      const r2Fixed = Math.random() < 0.5 ? 0 : 3;
      let c2 = rInt(0, 3), dc2 = c2 === 3 ? -1 : 1;
      const b2 = [[r2Fixed, c2]];
      for (let st = 0; st < 4; st++) {
        if (c2 + dc2 < 0 || c2 + dc2 > 3) dc2 = -dc2;
        c2 += dc2;
        b2.push([r2Fixed, c2]);
      }
      const frames = [0,1,2,3].map((i) => draw4(b1[i][0], b1[i][1], b2[i][0], b2[i][1]));
      const [ar1, ac1] = b1[4], [ar2, ac2] = b2[4];
      const { options, correctIndex } = buildOptions(draw4(ar1, ac1, ar2, ac2), [
        draw4(ar1, ac1, ar2, (ac2 + 1) % 4),
        draw4(ar1, ac1, ar2, (ac2 + 2) % 4),
        draw4((ar1 + 1) % 4, ac1, ar2, ac2),
        draw4(ar1, (ac1 + 1) % 4, ar2, ac2),
        draw4(b1[3][0], b1[3][1], ar2, ac2)
      ]);
      return {
        id: `proc-billiard-${uid}`, tier: 'super', archetype: 'Billiard Wall Bounce (Grid 4×4)', format: 'sequence',
        title: 'Pantulan Bola Biliar Diagonal & Horizontal', frames, options, correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Pantulan Diagonal): Titik hitam bergerak diagonal 1 kotak/langkah dan MEMANTUL setiap menabrak dinding tepi grid 4×4.',
          `Aturan #2 (Pantulan Horizontal): Segitiga putih bergerak mendatar di baris ${r2Fixed + 1} dan memantul balik saat menyentuh tepi kiri/kanan.`
        ]
      };
    }

    if (kind === 7) {
      // 8. Procedural Interleaved Dual-Series (Odd 1-3-5 vs Even 2-4)
      const polyOrder = ['triangle', 'square', 'pentagon', 'hexagon'];
      const rotStep = Math.random() < 0.5 ? 45 : 90;
      const startRot = rInt(0, 3) * 45;
      const drawO = (sIdx, rot) => wrapSvg(renderShape(polyOrder[sIdx], 50, 50, 30, 'hollow', rot) + `<circle cx="50" cy="50" r="6" fill="${INK}"/>`);
      const drawE = (n, solid) => {
        let s = `<rect x="14" y="14" width="72" height="72" rx="10" fill="none" stroke="${INK}" stroke-width="2.2" stroke-dasharray="5 3"/>`;
        const xs = n === 1 ? [50] : n === 2 ? [36, 64] : n === 3 ? [28, 50, 72] : [24, 41, 59, 76];
        xs.forEach((x) => { s += `<circle cx="${x}" cy="50" r="7" fill="${solid ? INK : '#ffffff'}" stroke="${INK}" stroke-width="2.4"/>`; });
        return wrapSvg(s);
      };
      const asc = Math.random() < 0.5;
      const sSeq = asc ? [0, 1, 2] : [3, 2, 1];
      const frames = [
        drawO(sSeq[0], startRot),
        drawE(2, true),
        drawO(sSeq[1], (startRot + rotStep) % 360),
        drawE(3, false)
      ];
      const ansRot = (startRot + 2 * rotStep) % 360;
      const { options, correctIndex } = buildOptions(drawO(sSeq[2], ansRot), [
        drawE(4, true),
        drawO(sSeq[2], startRot),
        drawO(sSeq[2], (ansRot + 90) % 360),
        drawO(sSeq[1], ansRot),
        drawO((sSeq[2] + 1) % 4, ansRot)
      ]);
      return {
        id: `proc-inter-${uid}`, tier: 'super', archetype: 'Interleaved Dual-Series (1-3-5 vs 2-4)', format: 'sequence',
        title: 'Seri Lompat Ganjil–Genap Independen', frames, options, correctIndex,
        rules: [
          'Aturan #1 (Tersembunyi — Seri Lompat): Frame 1-3-5 dan Frame 2-4 adalah DUA deret terpisah!',
          `Aturan #2 (Seri Ganjil → Frame 5): Sisi poligon ${asc ? 'bertambah +1' : 'berkurang −1'} tiap muncul dan berputar +${rotStep}° CW.`
        ]
      };
    }

    if (kind === 8) {
      // 9. Procedural Compound Transform (Rotation + Alternating Horizontal Mirror)
      const startDeg = rInt(0, 7) * 45;
      const stepDeg = Math.random() < 0.5 ? 45 : 90;
      const startFlip = Math.random() < 0.5;
      const drawFlag = (rotDeg, flipX) => {
        const sx = flipX ? -1 : 1;
        let s = `<circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>`;
        s += `<g transform="translate(50,50) rotate(${rotDeg}) scale(${sx},1)">`;
        s += `<line x1="0" y1="26" x2="0" y2="-28" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
        s += `<polygon points="0,-28 24,-16 0,-4" fill="${INK}"/>`;
        s += `<circle cx="-11" cy="14" r="6" fill="#ffffff" stroke="${INK}" stroke-width="2.6"/></g>`;
        return wrapSvg(s);
      };
      const frames = [0,1,2,3].map((st) => drawFlag((startDeg + st * stepDeg) % 360, st % 2 === 0 ? startFlip : !startFlip));
      const ansDeg = (startDeg + 4 * stepDeg) % 360;
      const { options, correctIndex } = buildOptions(drawFlag(ansDeg, startFlip), [
        drawFlag(ansDeg, !startFlip),
        drawFlag((ansDeg + 45) % 360, startFlip),
        drawFlag((ansDeg + 90) % 360, startFlip),
        drawFlag((ansDeg + 180) % 360, startFlip),
        drawFlag((ansDeg + 315) % 360, !startFlip)
      ]);
      return {
        id: `proc-glide-${uid}`, tier: 'super', archetype: 'Compound Transform (Rotasi + Cermin)', format: 'sequence',
        title: `Bendera Asimetris: Rotasi +${stepDeg}° & Cermin Bergantian`, frames, options, correctIndex,
        rules: [
          `Aturan #1 (Rotasi): Batang bendera berputar konstan +${stepDeg}° searah jarum jam tiap langkah.`,
          'Aturan #2 (Tersembunyi — Cermin Bergantian): Arah bendera & lingkaran putih DICERMINKAN secara bergantian tiap frame (Frame 1, 3, 5 sama sisi; Frame 2, 4 terbalik).'
        ]
      };
    }

    if (kind === 9) {
      // 10. Procedural 3x3 Latin Square + Hidden Rotation Offset
      const shapesPool = ['circle', 'square', 'hexagon', 'diamond', 'triangle'].sort(() => Math.random() - 0.5).slice(0, 3);
      const fillsPool = ['hollow', 'striped', 'solid'].sort(() => Math.random() - 0.5);
      const baseDeg = rInt(0, 3) * 90;
      const drawCell = (outer, fillMode, arrowDeg) => {
        let s = renderShape(outer, 50, 50, 32, fillMode, 0);
        if (fillMode === 'solid') s += `<circle cx="50" cy="50" r="14" fill="#ffffff"/>`;
        s += `<g transform="rotate(${arrowDeg} 50 50)"><line x1="50" y1="60" x2="50" y2="41" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><polygon points="50,37 44,45 56,45" fill="${INK}"/></g>`;
        return wrapSvg(s);
      };
      const frames = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          if (r === 2 && c === 2) continue;
          frames.push(drawCell(shapesPool[(r + c) % 3], fillsPool[(r + 2 * c) % 3], (baseDeg + r * 90 + c * 90) % 360));
        }
      }
      const aSh = shapesPool[(2 + 2) % 3], aFl = fillsPool[(2 + 4) % 3], aDg = (baseDeg + 360) % 360;
      const { options, correctIndex } = buildOptions(drawCell(aSh, aFl, aDg), [
        drawCell(aSh, aFl, (aDg + 90) % 360),
        drawCell(aSh, aFl, (aDg + 180) % 360),
        drawCell(aSh, fillsPool[0] === aFl ? fillsPool[1] : fillsPool[0], aDg),
        drawCell(shapesPool[0] === aSh ? shapesPool[1] : shapesPool[0], aFl, aDg)
      ]);
      return {
        id: `proc-latin-${uid}`, tier: 'super', archetype: '3×3 Latin Square + Hidden Rotation', format: 'matrix',
        title: 'Matriks 3×3: 3 Atribut Unik + Rotasi Panah', frames, options, correctIndex,
        rules: [
          'Aturan #1 (Bentuk Luar): Setiap baris & kolom memuat 3 bentuk berbeda tepat sekali.',
          'Aturan #2 (Pola Isi): Setiap baris & kolom memuat Putih, Bergaris, dan Hitam tepat sekali.',
          'Aturan #3 (Tersembunyi — Panah): Panah dalam berputar +90° CW tiap geser kanan DAN +90° CW tiap turun baris.'
        ]
      };
    }

    if (kind === 10) {
      // 11. Procedural Conveyor Wrap-Around + State Toggle (Left or Right!)
      const shapes = ['circle', 'square', 'triangle', 'diamond', 'pentagon'].sort(() => Math.random() - 0.5).slice(0, 3);
      const shiftRight = Math.random() < 0.5;
      const drawConv = (items) => {
        let s = `<rect x="6" y="28" width="88" height="44" rx="8" fill="none" stroke="${INK}" stroke-width="2"/><line x1="35.3" y1="28" x2="35.3" y2="72" stroke="#cbd5e1" stroke-width="1.5"/><line x1="64.7" y1="28" x2="64.7" y2="72" stroke="#cbd5e1" stroke-width="1.5"/>`;
        const xs = [20.5, 50, 79.5];
        items.forEach((it, i) => { s += renderShape(it.shape, xs[i], 50, 10, it.solid ? 'solid' : 'hollow', 0); });
        return wrapSvg(s);
      };
      const stepFn = (arr) => shiftRight
        ? [{ shape: arr[2].shape, solid: !arr[2].solid }, arr[0], arr[1]]
        : [arr[1], arr[2], { shape: arr[0].shape, solid: !arr[0].solid }];
      const states = [[
        { shape: shapes[0], solid: Math.random() < 0.5 },
        { shape: shapes[1], solid: Math.random() < 0.5 },
        { shape: shapes[2], solid: Math.random() < 0.5 }
      ]];
      for (let i = 0; i < 4; i++) states.push(stepFn(states[i]));
      const ans = states[4], prev = states[3];
      const noToggle = shiftRight ? [prev[2], prev[0], prev[1]] : [prev[1], prev[2], prev[0]];
      const wrongDir = !shiftRight ? [{ shape: prev[2].shape, solid: !prev[2].solid }, prev[0], prev[1]] : [prev[1], prev[2], { shape: prev[0].shape, solid: !prev[0].solid }];
      const flipMid = [ans[0], { shape: ans[1].shape, solid: !ans[1].solid }, ans[2]];
      const flipAll = ans.map((x) => ({ shape: x.shape, solid: !x.solid }));
      const { options, correctIndex } = buildOptions(drawConv(ans), [drawConv(noToggle), drawConv(wrongDir), drawConv(flipMid), drawConv(flipAll), drawConv(states[1])]);
      return {
        id: `proc-conv-${uid}`, tier: 'super', archetype: 'Conveyor Wrap-Around + Inversi Warna', format: 'sequence',
        title: `Ban Berjalan: Geser ${shiftRight ? 'Kanan' : 'Kiri'} & Balik Warna Saat Kembali`, frames: [0,1,2,3].map((i) => drawConv(states[i])), options, correctIndex,
        rules: [
          `Aturan #1 (Pergeseran): Ketiga bangun bergeser 1 kotak ke ${shiftRight ? 'KANAN' : 'KIRI'} dan berputar kembali ke ujung berlawanan.`,
          'Aturan #2 (Tersembunyi — State Toggle): HANYA bangun yang berputar balik dari ujung ke ujung yang MEMBALIK warna Hitam↔Putih!'
        ]
      };
    }

    if (kind === 11) {
      // 12. Procedural Overlapping Clock Sectors (Mid-sequence collision!)
      const drawSec = (active) => {
        let s = `<circle cx="50" cy="50" r="38" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`;
        Array.from(new Set(active)).forEach((sec) => {
          const a1 = (-90 + sec * 45) * (Math.PI / 180), a2 = (-90 + (sec + 1) * 45) * (Math.PI / 180);
          s += `<path d="M 50 50 L ${(50 + 38 * Math.cos(a1)).toFixed(2)} ${(50 + 38 * Math.sin(a1)).toFixed(2)} A 38 38 0 0 1 ${(50 + 38 * Math.cos(a2)).toFixed(2)} ${(50 + 38 * Math.sin(a2)).toFixed(2)} Z" fill="${INK}"/>`;
        });
        for (let i = 0; i < 8; i++) {
          const a = (-90 + i * 45) * (Math.PI / 180);
          s += `<line x1="50" y1="50" x2="${(50 + 38 * Math.cos(a)).toFixed(1)}" y2="${(50 + 38 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="1.4"/>`;
        }
        return wrapSvg(s);
      };
      // Guarantee overlap at step 2 (Frame 3)! Let collideSec = rInt(0,7); A = (collide - 2 + st) mod 8 (+1 CW); B = (collide + 4 - 2*st) mod 8 (-2 CCW)!
      const colS = rInt(0, 7);
      const getPair = (st) => [((colS - 2 + st) % 8 + 8) % 8, ((colS + 4 - 2 * st) % 8 + 8) % 8];
      const frames = [0,1,2,3].map((st) => drawSec(getPair(st)));
      const [a4, b4] = getPair(4);
      const { options, correctIndex } = buildOptions(drawSec([a4, b4]), [
        drawSec([a4, (b4 + 1) % 8]),
        drawSec([a4, (b4 + 7) % 8]),
        drawSec([a4]),
        drawSec([(a4 + 1) % 8, b4]),
        drawSec([(a4 + 2) % 8, (b4 + 2) % 8])
      ]);
      return {
        id: `proc-pie-${uid}`, tier: 'super', archetype: 'Overlapping Sectors (Tumpang Tindih Juring)', format: 'sequence',
        title: 'Dua Juring Berlawanan yang Bertumpuk di Frame 3', frames, options, correctIndex,
        rules: [
          'Aturan #1 (Juring A): Bergerak +1 sektor searah jarum jam tiap langkah.',
          'Aturan #2 (Tersembunyi — Juring B): Bergerak −2 sektor berlawanan jarum jam. Pada Frame 3 keduanya tepat bertumpuk sehingga hanya tampak 1 juring gelap!'
        ]
      };
    }

    if (kind === 12) {
      // 13. Procedural 3x3 Quadrant XOR + Post-Rotation (+90° CW or -90° CCW)
      const rotDir = Math.random() < 0.5 ? 1 : 3; // +1 = 90 CW, +3 = 90 CCW
      const drawQ = (qArr) => {
        const rects = [[14, 14], [50, 14], [50, 50], [14, 50]];
        let s = `<rect x="14" y="14" width="72" height="72" fill="#ffffff" stroke="${INK}" stroke-width="2.4"/>`;
        qArr.forEach((q) => { s += `<rect x="${rects[q][0]}" y="${rects[q][1]}" width="36" height="36" fill="${INK}"/>`; });
        s += `<line x1="50" y1="14" x2="50" y2="86" stroke="${INK}" stroke-width="2"/><line x1="14" y1="50" x2="86" y2="50" stroke="${INK}" stroke-width="2"/>`;
        return wrapSvg(s);
      };
      const randQ = () => {
        const n = rInt(1, 3);
        const set = new Set();
        while (set.size < n) set.add(rInt(0, 3));
        return Array.from(set).sort((a, b) => a - b);
      };
      const xorRot = (a, b) => xorArr(a, b).map((q) => (q + rotDir) % 4).sort((x, y) => x - y);
      const rows = [];
      for (let r = 0; r < 3; r++) {
        let a, b, c, t = 0;
        do { t++; a = randQ(); b = randQ(); c = xorRot(a, b); } while ((c.length < 1 || c.length > 3) && t < 30);
        rows.push([a, b, c]);
      }
      const ans = rows[2][2];
      const frames = [
        drawQ(rows[0][0]), drawQ(rows[0][1]), drawQ(rows[0][2]),
        drawQ(rows[1][0]), drawQ(rows[1][1]), drawQ(rows[1][2]),
        drawQ(rows[2][0]), drawQ(rows[2][1])
      ];
      // Build all 15 non-empty subsets of [0,1,2,3] as distractor pool (guaranteed >= 4 unique!)
      const allSubsets = [];
      for (let mask = 1; mask < 15; mask++) {
        const arr = [];
        for (let b = 0; b < 4; b++) if (mask & (1 << b)) arr.push(b);
        allSubsets.push(arr);
      }
      allSubsets.sort(() => Math.random() - 0.5);
      const dists = [drawQ(xorArr(rows[2][0], rows[2][1]))].concat(allSubsets.map(drawQ));
      const { options, correctIndex } = buildOptions(drawQ(ans), dists);
      return {
        id: `proc-qxor-${uid}`, tier: 'super', archetype: `XOR + Rotasi ${rotDir === 1 ? '+90° CW' : '−90° CCW'}`, format: 'matrix',
        title: `Matriks Kuadran: XOR Lalu Diputar ${rotDir === 1 ? '+90° CW' : '−90° CCW'}`, frames, options, correctIndex,
        rules: [
          'Aturan #1 (XOR): Gabungkan kuadran hitam Kolom 1 & 2; yang bertumpuk saling menghapus.',
          `Aturan #2 (Tersembunyi — Rotasi): Hasil XOR kemudian diputar **${rotDir === 1 ? '+90° searah jarum jam' : '90° berlawanan arah jarum jam'}** untuk menjadi Kolom 3!`
        ]
      };
    }

    // 14. Procedural Total Polygon Side-Count Progression (+1 per frame!)
    const combosBySum = {
      6: [['triangle', 'triangle'], ['hexagon']],
      7: [['triangle', 'square']],
      8: [['square', 'square'], ['triangle', 'pentagon']],
      9: [['square', 'pentagon'], ['triangle', 'triangle', 'triangle']],
      10: [['pentagon', 'pentagon'], ['triangle', 'triangle', 'square'], ['square', 'hexagon']],
      11: [['pentagon', 'hexagon'], ['triangle', 'square', 'square']],
      12: [['square', 'square', 'square'], ['hexagon', 'hexagon']]
    };
    const drawW = (items) => {
      let s = `<rect x="8" y="20" width="84" height="60" rx="8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/>`;
      const n = items.length;
      items.forEach((sh, i) => {
        const x = n === 1 ? 50 : n === 2 ? (i === 0 ? 33 : 67) : 24 + i * 26;
        s += renderShape(sh, x, 50, 10, 'solid', 0);
      });
      return wrapSvg(s);
    };
    const startSum = rInt(6, 8);
    const pickCombo = (sum) => combosBySum[sum][rInt(0, combosBySum[sum].length - 1)];
    const frames = [0,1,2,3].map((st) => drawW(pickCombo(startSum + st)));
    const targetSum = startSum + 4;
    const ansCombo = pickCombo(targetSum);
    const otherSums = [6,7,8,9,10,11,12].filter((x) => x !== targetSum).sort(() => Math.random() - 0.5);
    const dists = otherSums.map((s) => drawW(pickCombo(s)));
    const { options, correctIndex } = buildOptions(drawW(ansCombo), dists);
    return {
      id: `proc-sum-${uid}`, tier: 'super', archetype: 'Total Sisi Poligon (Side-Count Sum)', format: 'sequence',
      title: 'Hitung Total Jumlah Sisi Seluruh Poligon', frames, options, correctIndex,
      rules: [
        'Aturan #1 (Tersembunyi — Total Sisi): Hitung total sisi seluruh poligon di dalam kotak (Segitiga=3, Persegi=4, Segilima=5, Segienam=6).',
        `Verifikasi: Total sisi bertambah +1 setiap frame (${startSum} → ${startSum + 1} → ${startSum + 2} → ${startSum + 3} → **${targetSum} sisi**)!`
      ]
    };
  }

  function generateProceduralHidden(count) {
    const out = [];
    for (let k = 0; k < (count || 14); k++) {
      out.push(generateOneProcedural(k));
    }
    return out;
  }

  // Infinite stream generator for Time Attack mode!
  function createStream(filter) {
    const curated = buildPuzzleBank().filter((p) => {
      if (filter === 'super') return p.tier === 'super';
      if (filter === 'sequence') return p.format === 'sequence';
      if (filter === 'matrix') return p.format === 'matrix';
      return true;
    }).sort(() => Math.random() - 0.5);
    let idx = 0;
    let procCounter = Math.floor(Math.random() * 14);

    return function next() {
      if (filter === 'procedural') {
        return generateOneProcedural(procCounter++);
      }
      if (idx < curated.length) {
        return curated[idx++];
      }
      // Seamlessly continue with infinite procedural puzzles matching the filter!
      let guard = 0;
      while (guard < 30) {
        guard++;
        const cand = generateOneProcedural(procCounter++);
        if (filter === 'sequence' && cand.format !== 'sequence') continue;
        if (filter === 'matrix' && cand.format !== 'matrix') continue;
        return cand;
      }
      return generateOneProcedural(procCounter++);
    };
  }

  window.ModHiddenPatterns = {
    id: 'hidden-patterns',
    name: 'Pola Gambar — Super Advanced & Hidden',
    shortName: 'Pola Gambar (Hidden)',
    description: '30 soal kurasi + 14 generator tak terbatas (Deret Gambar & Matriks 3×3) mencakup seluruh pola tersembunyi (Occlusion, XOR, AND, Akselerasi, Billiard Bounce, Seri Lompat, Modulo, Cermin, Latin Square) + Bongkar Aturan!',
    buildPuzzleBank,
    generateProceduralHidden,
    generateOneProcedural,
    createStream,
    CHEAT_SHEET,
    tips: [
      'JANGAN melihat gambar secara keseluruhan sekaligus — isolasi SATU elemen (posisi dulu, lalu rotasi, lalu warna, lalu jumlah sisi).',
      'Jika Frame 1 → 2 tidak nyambung, segera cek pola LOMPAT (Frame 1→3→5).',
      'Jika sebuah titik lenyap di tengah deret, curigai OCCLUSION (tertutup bangun lain) atau TUMPANG TINDIH dua elemen!',
      'Pada Matriks 3×3 garis/titik, selalu uji cepat 3 operasi ini: GABUNGAN (OR), PEMBATALAN (XOR), atau IRISAN (AND).'
    ]
  };
})();
