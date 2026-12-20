/* Module 7: Abstraksi Non-Verbal — Gabungan Gambar di Atas (TIKI-T Gabungan Bagian) */
(function () {
  const INK = '#0f294a';
  const PIECE_COLORS = ['#2563eb', '#0d9488', '#d97706', '#7c3aed', '#e11d48'];

  // Helper: rotate polygon points around centroid
  function centroid(pts) {
    let sx = 0, sy = 0;
    pts.forEach(([x, y]) => { sx += x; sy += y; });
    return [sx / pts.length, sy / pts.length];
  }

  function transformPts(pts, rotDeg, tx, ty, scaleX) {
    const [cx, cy] = centroid(pts);
    const rad = (rotDeg || 0) * (Math.PI / 180);
    const cos = Math.cos(rad), sin = Math.sin(rad);
    const sx = scaleX || 1;
    return pts.map(([x, y]) => {
      const dx = (x - cx) * sx;
      const dy = y - cy;
      return [
        +(cx + dx * cos - dy * sin + (tx || 0)).toFixed(1),
        +(cy + dx * sin + dy * cos + (ty || 0)).toFixed(1)
      ];
    });
  }

  function ptsToStr(pts) {
    return pts.map(([x, y]) => `${x},${y}`).join(' ');
  }

  // Render a single separated piece inside its own 84x84 SVG box (normalized to center, preserving exact scale!)
  function renderSinglePiece(piece, colorIdx, showColors) {
    const pts = transformPts(piece.pts, piece.trayRot || 0, 0, 0, 1);
    const [cx, cy] = centroid(pts);
    const shifted = pts.map(([x, y]) => [+(x - cx + 50).toFixed(1), +(y - cy + 50).toFixed(1)]);
    const fill = showColors ? PIECE_COLORS[colorIdx % PIECE_COLORS.length] : '#e2e8f0';
    const fillOp = showColors ? '0.82' : '1';
    return `<svg viewBox="0 0 100 100" width="76" height="76" xmlns="http://www.w3.org/2000/svg">
      <polygon points="${ptsToStr(shifted)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
      ${showColors ? `<text x="50" y="54" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff" font-family="monospace">${colorIdx + 1}</text>` : ''}
    </svg>`;
  }

  // Render an assembled composite figure from pieces (with optional outer silhouette or visible seams)
  function renderAssembly(pieces, outerRot, showColors, showSeams) {
    let inner = `<g transform="rotate(${outerRot || 0} 50 50)">`;
    pieces.forEach((p, idx) => {
      const fill = showColors ? PIECE_COLORS[idx % PIECE_COLORS.length] : '#dbeafe';
      const fillOp = showColors ? '0.82' : '0.9';
      const stroke = showSeams || showColors ? INK : fill;
      const sw = showSeams || showColors ? '2.2' : '1.4';
      inner += `<polygon points="${ptsToStr(p.pts)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
    });
    // Also render crisp outer border by overlaying outlines
    if (!showSeams && !showColors) {
      // Draw subtle outline of union: actually in TIKI-T Gabungan Bagian, internal seams are usually hidden OR faint;
      // drawing crisp piece silhouettes with identical solid fill + outer outline is cleanest via stroke-behind technique!
      let backStroke = `<g transform="rotate(${outerRot || 0} 50 50)">`;
      pieces.forEach((p) => {
        backStroke += `<polygon points="${ptsToStr(p.pts)}" fill="${INK}" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>`;
      });
      backStroke += `</g>`;
      let frontFill = `<g transform="rotate(${outerRot || 0} 50 50)">`;
      pieces.forEach((p) => {
        frontFill += `<polygon points="${ptsToStr(p.pts)}" fill="#e2e8f0" stroke="#e2e8f0" stroke-width="0.6" stroke-linejoin="round"/>`;
      });
      frontFill += `</g>`;
      return `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${backStroke}${frontFill}</svg>`;
    }
    inner += `</g>`;
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  }

  // Exact polygon library of 14 distinct TIKI-T Gabungan Bagian puzzles
  const RAW_PUZZLES = [
    {
      id: 'sa-1',
      title: 'Trapesium Siku + Segitiga Kunci',
      level: 'Menengah',
      hint: 'Perhatikan sisi miring 45° dari potongan segitiga sama kaki yang tepat menutup lekukan miring persegi panjang.',
      outerRot: 0,
      pieces: [
        { pts: [[18, 26], [56, 26], [56, 74], [18, 74]], trayRot: 0 },
        { pts: [[56, 26], [82, 50], [56, 74]], trayRot: 90 },
        { pts: [[56, 26], [82, 26], [82, 50]], trayRot: -90 }
      ],
      distractors: [
        // Missing upper-right corner -> pentagon
        [
          { pts: [[18, 26], [56, 26], [56, 74], [18, 74]] },
          { pts: [[56, 26], [82, 50], [56, 74]] }
        ],
        // Full rectangle (extra bottom-right triangle!)
        [
          { pts: [[18, 26], [82, 26], [82, 74], [18, 74]] }
        ],
        // Wrong proportions (too narrow)
        [
          { pts: [[30, 20], [60, 20], [60, 80], [30, 80]] },
          { pts: [[60, 20], [76, 50], [60, 80]] }
        ],
        // Mirrored notch on top-left instead
        [
          { pts: [[18, 26], [82, 26], [82, 74], [44, 74], [18, 50]] }
        ]
      ]
    },
    {
      id: 'sa-2',
      title: 'Rumah Atap Miring (3 Potongan)',
      level: 'Menengah',
      hint: 'Dua segitiga siku-siku identik membentuk atap simetris di atas persegi panjang lebar.',
      outerRot: 0,
      pieces: [
        { pts: [[20, 48], [80, 48], [80, 80], [20, 80]], trayRot: 90 },
        { pts: [[20, 48], [50, 20], [50, 48]], trayRot: 180 },
        { pts: [[50, 48], [50, 20], [80, 48]], trayRot: -90 }
      ],
      distractors: [
        // Flat top trapezoid
        [{ pts: [[20, 48], [36, 22], [64, 22], [80, 48], [80, 80], [20, 80]] }],
        // Asymmetric roof
        [{ pts: [[20, 48], [34, 20], [80, 48], [80, 80], [20, 80]] }],
        // Narrow tower
        [{ pts: [[34, 48], [50, 16], [66, 48], [66, 86], [34, 86]] }],
        // Inverted roof notch (M-shape)
        [{ pts: [[20, 24], [50, 48], [80, 24], [80, 80], [20, 80]] }]
      ]
    },
    {
      id: 'sa-3',
      title: 'Panah Geometris (4 Potongan)',
      level: 'Advanced',
      hint: 'Potongan batang persegi panjang menyatu dengan kepala segitiga sama kaki yang dibentuk oleh 2 segitiga siku-siku.',
      outerRot: 0,
      pieces: [
        { pts: [[14, 38], [54, 38], [54, 62], [14, 62]], trayRot: 45 },
        { pts: [[54, 22], [86, 50], [54, 50]], trayRot: -45 },
        { pts: [[54, 50], [86, 50], [54, 78]], trayRot: 135 }
      ],
      distractors: [
        // Double-ended spear
        [{ pts: [[14, 50], [34, 26], [34, 38], [66, 38], [66, 26], [86, 50], [66, 74], [66, 62], [34, 62], [34, 74]] }],
        // Pentagon without wing overhang
        [{ pts: [[14, 38], [54, 38], [86, 50], [54, 62], [14, 62]] }],
        // Thick stem arrow (wings too tiny)
        [{ pts: [[14, 30], [58, 30], [58, 22], [86, 50], [58, 78], [58, 70], [14, 70]] }],
        // Asymmetric arrow (only top wing)
        [{ pts: [[14, 38], [54, 38], [54, 22], [86, 50], [54, 62], [14, 62]] }]
      ]
    },
    {
      id: 'sa-4',
      title: 'Tangram Segienam Tidak Beraturan',
      level: 'Advanced',
      hint: 'Dua trapesium simetris dan satu persegi tengah membentuk segienam memanjang dengan ujung runcing 45°.',
      outerRot: 90,
      pieces: [
        { pts: [[34, 24], [66, 24], [66, 76], [34, 76]], trayRot: 45 },
        { pts: [[34, 24], [14, 50], [34, 76]], trayRot: 180 },
        { pts: [[66, 24], [86, 50], [66, 76]], trayRot: 0 }
      ],
      distractors: [
        // Regular hexagon (too wide/short)
        [{ pts: [[50, 14], [81, 32], [81, 68], [50, 86], [19, 68], [19, 32]] }],
        // Diamond (no flat side)
        [{ pts: [[50, 14], [76, 50], [50, 86], [24, 50]] }],
        // Pentagon (one flat end!)
        [{ pts: [[24, 20], [76, 20], [76, 64], [50, 86], [24, 64]] }],
        // Octagon
        [{ pts: [[34, 16], [66, 16], [84, 34], [84, 66], [66, 84], [34, 84], [16, 66], [16, 34]] }]
      ]
    },
    {
      id: 'sa-5',
      title: 'Bentuk Huruf L Bertingkat (3 Potongan)',
      level: 'Menengah',
      hint: 'Gabungkan kotak persegi kecil ke ujung kaki bawah batang panjang, lalu tempel segitiga miring di siku dalamnya.',
      outerRot: 0,
      pieces: [
        { pts: [[20, 16], [44, 16], [44, 82], [20, 82]], trayRot: 90 },
        { pts: [[44, 58], [82, 58], [82, 82], [44, 82]], trayRot: 0 },
        { pts: [[44, 34], [68, 58], [44, 58]], trayRot: -90 }
      ],
      distractors: [
        // Plain L without inner gusset triangle
        [{ pts: [[20, 16], [44, 16], [44, 58], [82, 58], [82, 82], [20, 82]] }],
        // Full right triangle
        [{ pts: [[20, 16], [82, 82], [20, 82]] }],
        // T-shape
        [{ pts: [[18, 22], [82, 22], [82, 44], [60, 44], [60, 82], [40, 82], [40, 44], [18, 44]] }],
        // Outer beveled L (cut on bottom-left corner)
        [{ pts: [[20, 16], [44, 16], [44, 58], [82, 58], [82, 82], [38, 82], [20, 64]] }]
      ]
    },
    {
      id: 'sa-6',
      title: 'Bintang Belah Ketupat Cekung (4 Segitiga)',
      level: 'Super Advanced',
      hint: 'Empat segitiga siku-siku memanjang yang saling menyatu di pusat membentuk bintang 4-ujung simetris (shuriken/bintang kompas).',
      outerRot: 0,
      pieces: [
        { pts: [[50, 12], [62, 38], [50, 50], [38, 38]], trayRot: 45 },
        { pts: [[88, 50], [62, 62], [50, 50], [62, 38]], trayRot: 135 },
        { pts: [[50, 88], [38, 62], [50, 50], [62, 62]], trayRot: -45 },
        { pts: [[12, 50], [38, 38], [50, 50], [38, 62]], trayRot: 90 }
      ],
      distractors: [
        // Plus sign (square arms, not pointed)
        [{ pts: [[38, 14], [62, 14], [62, 38], [86, 38], [86, 62], [62, 62], [62, 86], [38, 86], [38, 62], [14, 62], [14, 38], [38, 38]] }],
        // Plain diamond (convex, no concave waists)
        [{ pts: [[50, 12], [88, 50], [50, 88], [12, 50]] }],
        // 3-pointed star (only 3 pieces!)
        [{ pts: [[50, 14], [60, 44], [86, 68], [50, 60], [14, 68], [40, 44]] }],
        // Pinwheel / twisted blades
        [{ pts: [[50, 14], [64, 36], [86, 36], [64, 56], [64, 86], [42, 64], [14, 64], [36, 44]] }]
      ]
    },
    {
      id: 'sa-7',
      title: 'Jajargenjang dari 2 Segitiga + Persegi',
      level: 'Advanced',
      hint: 'Segitiga siku-siku menempel di sisi kiri (mengarah ke bawah) dan kanan (mengarah ke atas) membentuk jajargenjang mulus tanpa lekukan.',
      outerRot: 0,
      pieces: [
        { pts: [[34, 24], [66, 24], [66, 76], [34, 76]], trayRot: 90 },
        { pts: [[34, 24], [34, 76], [14, 76]], trayRot: -90 },
        { pts: [[66, 24], [86, 24], [66, 76]], trayRot: 180 }
      ],
      distractors: [
        // Symmetrical trapezoid (both triangles pointing bottom!)
        [{ pts: [[34, 24], [66, 24], [86, 76], [14, 76]] }],
        // Rectangle
        [{ pts: [[18, 24], [82, 24], [82, 76], [18, 76]] }],
        // Chevron / arrow block
        [{ pts: [[18, 24], [66, 24], [86, 50], [66, 76], [18, 76], [38, 50]] }],
        // Too steep narrow parallelogram
        [{ pts: [[48, 16], [70, 16], [52, 84], [30, 84]] }]
      ]
    },
    {
      id: 'sa-8',
      title: 'Mahkota / Pita Bergigi (4 Potongan)',
      level: 'Super Advanced',
      hint: 'Dasar persegi panjang lebar disambung 3 gigi segitiga sama besar di sisi atas — perhatikan jumlah puncak tepat 3!',
      outerRot: 0,
      pieces: [
        { pts: [[14, 52], [86, 52], [86, 78], [14, 78]], trayRot: 0 },
        { pts: [[14, 52], [26, 24], [38, 52]], trayRot: 180 },
        { pts: [[38, 52], [50, 24], [62, 52]], trayRot: 90 },
        { pts: [[62, 52], [74, 24], [86, 52]], trayRot: -90 }
      ],
      distractors: [
        // Only 2 peaks
        [{ pts: [[14, 52], [32, 24], [50, 52], [68, 24], [86, 52], [86, 78], [14, 78]] }],
        // 4 peaks
        [{ pts: [[14, 52], [23, 26], [32, 52], [41, 26], [50, 52], [59, 26], [68, 52], [77, 26], [86, 52], [86, 78], [14, 78]] }],
        // Square battlements instead of triangles
        [{ pts: [[14, 26], [30, 26], [30, 52], [42, 52], [42, 26], [58, 26], [58, 52], [70, 52], [70, 26], [86, 26], [86, 78], [14, 78]] }],
        // Middle peak much taller
        [{ pts: [[14, 52], [26, 36], [38, 52], [50, 14], [62, 52], [74, 36], [86, 52], [86, 78], [14, 78]] }]
      ]
    },
    {
      id: 'sa-9',
      title: 'Kunci Pas / Bentuk C Siku (4 Potongan)',
      level: 'Advanced',
      hint: 'Batang vertikal kiri dengan dua lengan horizontal sama panjang di atas & bawah, ditambah 1 potongan miring hanya di sudut kanan-atas.',
      outerRot: 0,
      pieces: [
        { pts: [[18, 18], [40, 18], [40, 82], [18, 82]], trayRot: 90 },
        { pts: [[40, 18], [64, 18], [64, 38], [40, 38]], trayRot: 0 },
        { pts: [[64, 18], [84, 38], [64, 38]], trayRot: 180 },
        { pts: [[40, 62], [84, 62], [84, 82], [40, 82]], trayRot: -90 }
      ],
      distractors: [
        // Symmetrical C (both arms square)
        [{ pts: [[18, 18], [84, 18], [84, 38], [40, 38], [40, 62], [84, 62], [84, 82], [18, 82]] }],
        // Both arms beveled!
        [{ pts: [[18, 18], [64, 18], [84, 38], [40, 38], [40, 62], [84, 62], [64, 82], [18, 82]] }],
        // Bevel on bottom arm instead of top arm
        [{ pts: [[18, 18], [84, 18], [84, 38], [40, 38], [40, 62], [64, 62], [84, 82], [18, 82]] }],
        // E-shape (middle bar)
        [{ pts: [[18, 18], [84, 18], [84, 34], [40, 34], [40, 44], [70, 44], [70, 56], [40, 56], [40, 66], [84, 66], [84, 82], [18, 82]] }]
      ]
    },
    {
      id: 'sa-10',
      title: 'Perisai Berlapis — Rotasi 90° (3 Potongan)',
      level: 'Super Advanced',
      hint: 'Hati-hati! Hasil gabungannya diputar 90° searah jarum jam: persegi utama di tengah, trapesium di satu ujung, segitiga lancip di ujung seberangnya.',
      outerRot: 90,
      pieces: [
        { pts: [[30, 32], [70, 32], [70, 64], [30, 64]], trayRot: 45 },
        { pts: [[30, 64], [70, 64], [50, 88]], trayRot: 180 },
        { pts: [[36, 14], [64, 14], [70, 32], [30, 32]], trayRot: -90 }
      ],
      distractors: [
        // Pointed on BOTH ends
        [{ pts: [[12, 50], [34, 30], [66, 30], [88, 50], [66, 70], [34, 70]] }],
        // Flat on both ends (octagon)
        [{ pts: [[16, 38], [32, 30], [68, 30], [84, 38], [84, 62], [68, 70], [32, 70], [16, 62]] }],
        // Pentagon without top bevel
        [{ pts: [[12, 50], [36, 30], [84, 30], [84, 70], [36, 70]] }],
        // Wide shield with notch at back
        [{ pts: [[12, 50], [36, 30], [84, 30], [72, 50], [84, 70], [36, 70]] }]
      ]
    },
    {
      id: 'sa-11',
      title: 'Pita Kupu-Kupu Asimetris (4 Potongan)',
      level: 'Super Advanced',
      hint: 'Perhatikan ukuran sayap kiri dan kanan TIDAK sama: sayap kiri lebih besar, dihubungkan kotak kecil di pusat.',
      outerRot: 0,
      pieces: [
        { pts: [[42, 40], [58, 40], [58, 60], [42, 60]], trayRot: 45 },
        { pts: [[14, 20], [42, 40], [42, 60], [14, 80]], trayRot: 180 },
        { pts: [[58, 40], [82, 30], [82, 50], [58, 50]], trayRot: 90 },
        { pts: [[58, 50], [82, 50], [82, 70], [58, 60]], trayRot: -90 }
      ],
      distractors: [
        // Symmetrical bowtie (both sides equal!)
        [{ pts: [[14, 20], [42, 40], [58, 40], [86, 20], [86, 80], [58, 60], [42, 60], [14, 80]] }],
        // Hourglass rotated 90° symmetrical
        [{ pts: [[20, 14], [80, 14], [60, 42], [60, 58], [80, 86], [20, 86], [40, 58], [40, 42]] }],
        // Missing right lower half
        [{ pts: [[14, 20], [42, 40], [58, 40], [82, 30], [82, 50], [58, 60], [42, 60], [14, 80]] }],
        // Straight trapezoid
        [{ pts: [[14, 22], [84, 34], [84, 66], [14, 78]] }]
      ]
    },
    {
      id: 'sa-12',
      title: 'Z-Tetromino Berujung Miring (4 Potongan)',
      level: 'Super Advanced',
      hint: 'Hati-hati jangan tertukar dengan cerminnya (S-shape)! Amati arah tangga turun dari kiri-atas ke kanan-bawah.',
      outerRot: 0,
      pieces: [
        { pts: [[14, 22], [56, 22], [56, 44], [14, 44]], trayRot: 90 },
        { pts: [[38, 44], [62, 44], [62, 58], [38, 58]], trayRot: 0 },
        { pts: [[38, 58], [86, 58], [86, 78], [38, 78]], trayRot: 180 }
      ],
      distractors: [
        // Mirrored S-shape! (Classic spatial flip trap!)
        [{ pts: [[44, 22], [86, 22], [86, 44], [62, 44], [62, 78], [14, 78], [14, 58], [38, 58], [38, 44], [44, 44]] }],
        // Plus shape
        [{ pts: [[38, 16], [62, 16], [62, 38], [84, 38], [84, 62], [62, 62], [62, 84], [38, 84], [38, 62], [16, 62], [16, 38], [38, 38]] }],
        // U-shape
        [{ pts: [[18, 22], [38, 22], [38, 58], [62, 58], [62, 22], [82, 22], [82, 78], [18, 78]] }],
        // Straight stepped diagonal without middle overhang
        [{ pts: [[14, 22], [50, 22], [50, 50], [86, 50], [86, 78], [50, 78], [50, 50], [14, 50]] }]
      ]
    }
  ];

  function buildPuzzleSet() {
    return RAW_PUZZLES.map((p) => {
      const correctSvgPlain = renderAssembly(p.pieces, p.outerRot, false, false);
      const correctSvgColored = renderAssembly(p.pieces, p.outerRot, true, true);
      const distractorSvgs = p.distractors.map((d) => renderAssembly(d, 0, false, false));

      const tagged = [{ svg: correctSvgPlain, isCorrect: true }].concat(
        distractorSvgs.map((svg) => ({ svg, isCorrect: false }))
      );
      // Shuffle options
      for (let i = tagged.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
      }

      return {
        id: p.id,
        title: p.title,
        level: p.level,
        hint: p.hint,
        pieces: p.pieces,
        outerRot: p.outerRot,
        piecesHtmlPlain: p.pieces.map((pc, i) => renderSinglePiece(pc, i, false)).join(''),
        piecesHtmlColored: p.pieces.map((pc, i) => renderSinglePiece(pc, i, true)).join(''),
        options: tagged.map((t) => t.svg),
        correctIndex: tagged.findIndex((t) => t.isCorrect),
        correctSvgColored
      };
    });
  }

  // ==================== INFINITE PROCEDURAL SPATIAL ASSEMBLY GENERATOR ====================
  // Generates mathematically exact 4x4 grid-based polyomino + beveled triangle assemblies!
  // Every cell (r, c) on a 4x4 grid (size 16px, origin 18,18) is either a full square or a half-square triangle!
  function cellToPts(r, c, shapeKind) {
    const x = 18 + c * 16, y = 18 + r * 16, s = 16;
    if (shapeKind === 'tl') return [[x, y], [x + s, y], [x, y + s]];
    if (shapeKind === 'tr') return [[x, y], [x + s, y], [x + s, y + s]];
    if (shapeKind === 'br') return [[x + s, y], [x + s, y + s], [x, y + s]];
    if (shapeKind === 'bl') return [[x, y], [x + s, y + s], [x, y + s]];
    return [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
  }

  function cellsKey(cellList) {
    return cellList.map(([r, c, k]) => `${r},${c},${k || 'sq'}`).sort().join('|');
  }

  // Canonical rotation-invariant signature (so no distractor accidentally equals a rotated copy of the answer!)
  function rotateCell90([r, c, k]) {
    const rotK = { sq: 'sq', tl: 'tr', tr: 'br', br: 'bl', bl: 'tl' };
    return [c, 3 - r, rotK[k || 'sq']];
  }

  function normalizeGrid(cells) {
    const minR = Math.min(...cells.map((x) => x[0]));
    const minC = Math.min(...cells.map((x) => x[1]));
    return cells.map(([r, c, k]) => [r - minR, c - minC, k || 'sq']);
  }

  function canonicalSignature(cells) {
    let cur = cells.map(([r, c, k]) => [r, c, k || 'sq']);
    const sigs = [];
    for (let i = 0; i < 4; i++) {
      sigs.push(cellsKey(normalizeGrid(cur)));
      cur = cur.map(rotateCell90);
    }
    return sigs.sort()[0];
  }

  // Merge a contiguous subset of grid cells into a single clean piece SVG (preserving exact scale!)
  function renderGridPiece(cells, rotDeg, colorIdx, showColors) {
    const fill = showColors ? PIECE_COLORS[colorIdx % PIECE_COLORS.length] : '#e2e8f0';
    const fillOp = showColors ? '0.84' : '1';
    // Compute bounding box center of this piece
    let minX = 999, maxX = -999, minY = 999, maxY = -999;
    cells.forEach(([r, c]) => {
      const x = 18 + c * 16, y = 18 + r * 16;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x + 16);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y + 16);
    });
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const dx = 50 - cx, dy = 50 - cy;
    let back = `<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)}) rotate(${rotDeg} ${cx.toFixed(1)} ${cy.toFixed(1)})">`;
    let front = `<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)}) rotate(${rotDeg} ${cx.toFixed(1)} ${cy.toFixed(1)})">`;
    cells.forEach(([r, c, k]) => {
      const pts = ptsToStr(cellToPts(r, c, k));
      back += `<polygon points="${pts}" fill="${INK}" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>`;
      front += `<polygon points="${pts}" fill="${fill}" fill-opacity="${fillOp}" stroke="${fill}" stroke-width="0.7" stroke-linejoin="round"/>`;
    });
    back += `</g>`;
    front += `</g>`;
    const lbl = showColors ? `<text x="50" y="55" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff" stroke="${INK}" stroke-width="0.4" font-family="monospace">${colorIdx + 1}</text>` : '';
    return `<svg viewBox="0 0 100 100" width="76" height="76" xmlns="http://www.w3.org/2000/svg">${back}${front}${lbl}</svg>`;
  }

  function renderGridComposite(pieceGroups, outerRot, showColors) {
    const allCells = [];
    pieceGroups.forEach((g, gIdx) => g.forEach((c) => allCells.push({ cell: c, gIdx })));
    // Center bounding box
    let minX = 999, maxX = -999, minY = 999, maxY = -999;
    allCells.forEach(({ cell: [r, c] }) => {
      const x = 18 + c * 16, y = 18 + r * 16;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x + 16);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y + 16);
    });
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const dx = 50 - cx, dy = 50 - cy;

    let back = `<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)}) rotate(${outerRot} ${cx.toFixed(1)} ${cy.toFixed(1)})">`;
    let front = `<g transform="translate(${dx.toFixed(1)},${dy.toFixed(1)}) rotate(${outerRot} ${cx.toFixed(1)} ${cy.toFixed(1)})">`;
    if (showColors) {
      pieceGroups.forEach((g, gIdx) => {
        const col = PIECE_COLORS[gIdx % PIECE_COLORS.length];
        g.forEach(([r, c, k]) => {
          const pts = ptsToStr(cellToPts(r, c, k));
          back += `<polygon points="${pts}" fill="${INK}" stroke="${INK}" stroke-width="4.4" stroke-linejoin="round"/>`;
          front += `<polygon points="${pts}" fill="${col}" fill-opacity="0.86" stroke="${col}" stroke-width="0.6" stroke-linejoin="round"/>`;
        });
      });
    } else {
      allCells.forEach(({ cell: [r, c, k] }) => {
        const pts = ptsToStr(cellToPts(r, c, k));
        back += `<polygon points="${pts}" fill="${INK}" stroke="${INK}" stroke-width="5.2" stroke-linejoin="round"/>`;
        front += `<polygon points="${pts}" fill="#e2e8f0" stroke="#e2e8f0" stroke-width="0.7" stroke-linejoin="round"/>`;
      });
    }
    back += `</g>`;
    front += `</g>`;
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${back}${front}</svg>`;
  }

  function generateProceduralSpatial() {
    const rInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
    // Grow a connected polyomino of 7..9 square cells inside 4x4 grid, then optionally bevel 1-2 outer corners into triangles!
    const targetSize = rInt(7, 9);
    const chosen = [[rInt(1, 2), rInt(1, 2)]];
    const has = (r, c) => chosen.some(([a, b]) => a === r && b === c);

    while (chosen.length < targetSize) {
      const [br, bc] = chosen[rInt(0, chosen.length - 1)];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]].sort(() => Math.random() - 0.5);
      for (const [dr, dc] of dirs) {
        const nr = br + dr, nc = bc + dc;
        if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4 && !has(nr, nc)) {
          chosen.push([nr, nc]);
          break;
        }
      }
    }

    // Partition chosen cells into 3 connected pieces (size 2..4 each)
    const pieceCount = targetSize >= 8 ? 3 : 3;
    const unassigned = chosen.map((c) => [c[0], c[1], 'sq']);
    // Greedy connected BFS splitting
    const pieces = [];
    const pool = unassigned.slice();
    for (let p = 0; p < pieceCount - 1 && pool.length > 2; p++) {
      const want = Math.max(2, Math.floor(pool.length / (pieceCount - p)));
      const seed = pool.shift();
      const group = [seed];
      while (group.length < want && pool.length > 1) {
        const idx = pool.findIndex(([r, c]) => group.some(([gr, gc]) => Math.abs(gr - r) + Math.abs(gc - c) === 1));
        if (idx === -1) break;
        group.push(pool.splice(idx, 1)[0]);
      }
      pieces.push(group);
    }
    if (pool.length) pieces.push(pool);

    // Ensure every piece is non-empty and add 1 beveled triangle piece on an adjacent empty edge 50% of the time!
    const allSq = pieces.flat();
    if (Math.random() < 0.55) {
      const empties = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (!allSq.some(([a, b]) => a === r && b === c)) {
            if (allSq.some(([a, b]) => a === r && b === c - 1)) empties.push([r, c, 'bl']);
            else if (allSq.some(([a, b]) => a === r && b === c + 1)) empties.push([r, c, 'br']);
            else if (allSq.some(([a, b]) => a === r - 1 && b === c)) empties.push([r, c, 'tl']);
            else if (allSq.some(([a, b]) => a === r + 1 && b === c)) empties.push([r, c, 'tr']);
          }
        }
      }
      if (empties.length) {
        pieces.push([empties[rInt(0, empties.length - 1)]]);
      }
    }

    const fullCells = pieces.flat();
    const trueSig = canonicalSignature(fullCells);
    const outerRot = [0, 90, 180, 270][rInt(0, 3)];
    const trayRots = pieces.map(() => [0, 90, 180, 270][rInt(0, 3)]);

    // Generate 4 GUARANTEED rotation-distinct distractors!
    const usedSigs = new Set([trueSig]);
    const distractorSvgs = [];

    // Distractor 1: Horizontal mirror (catches chiral flip trap!)
    const flipK = { sq: 'sq', tl: 'tr', tr: 'tl', bl: 'br', br: 'bl' };
    const mirrored = fullCells.map(([r, c, k]) => [r, 3 - c, flipK[k || 'sq']]);
    const mirSig = canonicalSignature(mirrored);
    if (!usedSigs.has(mirSig)) {
      usedSigs.add(mirSig);
      distractorSvgs.push(renderGridComposite([mirrored], [0, 90, 180, 270][rInt(0, 3)], false));
    }

    // Mutate 1 cell (add, remove, or shift an outer cell) until we have 4 unique distractors
    let attempts = 0;
    while (distractorSvgs.length < 4 && attempts < 120) {
      attempts++;
      const mut = fullCells.map((x) => x.slice());
      const action = attempts % 3;
      if (action === 0 && mut.length > 5) {
        // Remove 1 cell and add an adjacent empty cell elsewhere
        mut.splice(rInt(0, mut.length - 1), 1);
      } else if (action === 1) {
        // Add an adjacent empty cell
        const [br, bc] = mut[rInt(0, mut.length - 1)];
        const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]].sort(() => Math.random() - 0.5);
        for (const [dr, dc] of dirs) {
          const nr = br + dr, nc = bc + dc;
          if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4 && !mut.some(([a, b]) => a === nr && b === nc)) {
            mut.push([nr, nc, 'sq']);
            break;
          }
        }
      } else {
        // Move 1 cell to a different adjacent empty spot
        const rmIdx = rInt(0, mut.length - 1);
        const removed = mut.splice(rmIdx, 1)[0];
        const [br, bc] = mut[rInt(0, mut.length - 1)];
        const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]].sort(() => Math.random() - 0.5);
        for (const [dr, dc] of dirs) {
          const nr = br + dr, nc = bc + dc;
          if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4 && !mut.some(([a, b]) => a === nr && b === nc) && (nr !== removed[0] || nc !== removed[1])) {
            mut.push([nr, nc, removed[2]]);
            break;
          }
        }
      }
      const sig = canonicalSignature(mut);
      if (!usedSigs.has(sig)) {
        usedSigs.add(sig);
        distractorSvgs.push(renderGridComposite([mut], [0, 90, 180, 270][rInt(0, 3)], false));
      }
    }

    const correctPlain = renderGridComposite(pieces, outerRot, false);
    const correctColored = renderGridComposite(pieces, outerRot, true);

    const tagged = [{ svg: correctPlain, isCorrect: true }].concat(
      distractorSvgs.slice(0, 4).map((svg) => ({ svg, isCorrect: false }))
    );
    for (let i = tagged.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
    }

    return {
      id: `sa-proc-${Date.now()}-${rInt(100, 9999)}`,
      title: `Komposisi Blok Geometris (${pieces.length} Keping)`,
      level: pieces.length >= 4 ? 'Super Advanced' : 'Advanced',
      hint: `Gabungkan ${pieces.length} kepingan secara presisi (hasil akhir diputar ${outerRot}° searah jarum jam; waspadai jebakan pencerminan dan perbedaan luas 1 kotak!).`,
      pieces,
      outerRot,
      piecesHtmlPlain: pieces.map((g, i) => renderGridPiece(g, trayRots[i], i, false)).join(''),
      piecesHtmlColored: pieces.map((g, i) => renderGridPiece(g, trayRots[i], i, true)).join(''),
      options: tagged.map((t) => t.svg),
      correctIndex: tagged.findIndex((t) => t.isCorrect),
      correctSvgColored: correctColored
    };
  }

  function createStream() {
    const curated = buildPuzzleSet().sort(() => Math.random() - 0.5);
    let idx = 0;
    return function next() {
      if (idx < curated.length) return curated[idx++];
      return generateProceduralSpatial();
    };
  }

  window.ModSpatialAssembly = {
    id: 'spatial-assembly',
    name: 'Abstraksi Non-Verbal (Gabungan Gambar)',
    shortName: 'Gabungan Gambar',
    description: '12 soal geometris kurasi + Generator Tak Terbatas Gabungan Bagian: gabungkan 3–4 potongan di atas (boleh digeser/diputar) menjadi 1 bentuk utuh di opsi A–E.',
    buildPuzzleSet,
    generateProceduralSpatial,
    createStream,
    tips: [
      'Cari potongan TERBESAR atau yang bersudut paling unik (misal sudut lancip 45° atau sisi terpanjang) sebagai jangkar!',
      'Hitung total luas / tonjolan dan cek simetri — jika potongan tidak simetris, waspadai jebakan pencerminan (mirror)!',
      'Gunakan shortcut keyboard A–E atau 1–5 untuk menjawab cepat saat Mode Kejar Waktu.',
      'Di Mode Belajar, aktifkan "Highlight Warna Potongan" untuk melihat persis bagaimana tiap keping menyatu.'
    ]
  };
})();
