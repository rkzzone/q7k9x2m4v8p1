/* Main Application Controller — Q7K9X2 Psikotes Practice Suite */
(function () {
  const root = document.getElementById('appRoot');
  const topbarTitle = document.getElementById('topbarTitle');
  const topbarSubtitle = document.getElementById('topbarSubtitle');
  const topTotalQ = document.getElementById('topTotalQ');
  const topAvgAcc = document.getElementById('topAvgAcc');
  const sidebar = document.getElementById('sidebar');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');

  let currentRoute = 'dashboard';
  let activeTimer = null;
  let activeKeyHandler = null;

  function clearRuntime() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
    if (activeKeyHandler) {
      window.removeEventListener('keydown', activeKeyHandler);
      activeKeyHandler = null;
    }
  }

  function setKeyHandler(fn) {
    if (activeKeyHandler) window.removeEventListener('keydown', activeKeyHandler);
    activeKeyHandler = fn;
    if (fn) window.addEventListener('keydown', fn);
  }

  function mdBold(str) {
    return String(str || '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function updateTopStats() {
    const st = window.QuizStore.getOverallStats();
    topTotalQ.textContent = st.totalQuestions;
    topAvgAcc.textContent = st.overallAccuracy + '%';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeToggleBtn.textContent = theme === 'dark' ? '☀️ Mode Terang' : '🌙 Mode Gelap';
  }

  // ==================== ROUTING ====================
  const ROUTE_META = {
    dashboard: { title: 'Dashboard Latihan Psikotes', sub: 'Kognitif, Kecepatan, Spasial & Kepribadian' },
    tryout: { title: 'Simulasi Full Tryout Psikotes', sub: 'Ujian Berwaktu 7 Subtes Kognitif + Skor Penalti' },
    analytical: { title: 'Penalaran Analitis (Perbandingan)', sub: 'Perbandingan Relasional, Negasi, Rantai 3–4 Orang & Mode Memori' },
    'number-order': { title: 'Urutan Angka & Huruf (Selisih Tengah)', sub: 'Urutkan dari terkecil, bandingkan selisih tengah, klik langsung angkanya' },
    'letter-pairs': { title: 'Pasangan Huruf (Kapital vs Kecil)', sub: 'Kecepatan Persepsi dengan Pengecoh Visual' },
    'odd-even': { title: 'Ganjil Genap Cepat (Paritas)', sub: 'Tentukan hasil penjumlahan ganjil atau genap dalam hitungan detik' },
    arithmetic: { title: 'Tes Hitungan, Numerik & Deret', sub: 'Aritmatika Cepat, Rasio, Deret Bertingkat, 2-Larik & Huruf' },
    'hidden-patterns': { title: 'Pola Gambar — Super Advanced & Hidden', sub: 'Deret Gambar & Matriks 3×3 dengan 12 Pola Tersembunyi + Generator Acak' },
    'spatial-assembly': { title: 'Abstraksi Non-Verbal — Gabungan Gambar', sub: 'Gabungan Bagian Geometris dengan Highlight Pemetaan Potongan Berwarna' },
    personality: { title: 'Psikotes Kepribadian & Sikap Kerja', sub: '5 Nilai Kerja Utama, PAPI Kostick, Big Five, DISC & Simulasi Soal' }
  };

  function navigate(route) {
    clearRuntime();
    currentRoute = route;
    sidebar.classList.remove('open');

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.route === route);
    });

    const meta = ROUTE_META[route] || ROUTE_META.dashboard;
    topbarTitle.textContent = meta.title;
    topbarSubtitle.textContent = meta.sub;
    updateTopStats();

    if (route === 'dashboard') renderDashboard();
    else if (route === 'tryout') renderTryoutSetup();
    else if (route === 'analytical') renderAnalyticalSetup();
    else if (route === 'number-order') renderNumberOrderSetup();
    else if (route === 'letter-pairs') renderLetterPairsSetup();
    else if (route === 'odd-even') renderOddEvenSetup();
    else if (route === 'arithmetic') renderArithmeticSetup();
    else if (route === 'hidden-patterns') renderHiddenPatternsHub();
    else if (route === 'spatial-assembly') renderSpatialAssemblySetup();
    else if (route === 'personality') renderPersonalityHub();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==================== DASHBOARD ====================
  function renderDashboard() {
    const stats = window.QuizStore.getOverallStats();
    const cards = [
      { id: 'hidden-patterns', icon: '🧩', color: 'tag-purple', badge: 'PRIORITAS · SUPER ADV', title: 'Pola Gambar (Hidden Patterns)', desc: '30 soal kurasi (23 Super Advanced) & generator tak terbatas (Occlusion, XOR, Akselerasi, Billiard Bounce, Seri Lompat, Modulo) + Bongkar Aturan.' },
      { id: 'spatial-assembly', icon: '📐', color: 'tag-teal', badge: 'ABSTRAKSI NON-VERBAL', title: 'Gabungan Gambar di Atas', desc: '12 soal Gabungan Bagian geometris presisi + fitur overlay warna potongan untuk verifikasi instan.' },
      { id: 'analytical', icon: '⚖️', color: 'tag-blue', badge: 'PENALARAN', title: 'Penalaran Analitis (Perbandingan)', desc: 'Berat/ringan, tinggi/pendek, negasi ganda, rantai 3–4 orang, lengkap dengan Mode Memori 2-Tahap.' },
      { id: 'number-order', icon: '🔢', color: 'tag-blue', badge: 'KECEPATAN ANGKA', title: 'Urutan Angka & Selisih Tengah', desc: 'Klik langsung angka berselisih terkecil dari angka tengah (Mode A) atau selisih terbesar (Mode B) + Huruf A–Z.' },
      { id: 'letter-pairs', icon: 'Aa', color: 'tag-teal', badge: 'PERSEPSI CEPAT', title: 'Pasangan Huruf (Kapital vs Kecil)', desc: 'Hitung pasangan huruf sama atas–bawah dalam hitungan detik, dilengkapi jebakan huruf mirip (I/l, B/d, P/q, M/n).' },
      { id: 'odd-even', icon: '±', color: 'tag-amber', badge: 'HITUNG CEPAT', title: 'Ganjil Genap Cepat', desc: 'Latih kecepatan paritas penjumlahan & operasi campuran tanpa menjumlahkan keseluruhan angka (trik digit satuan).' },
      { id: 'arithmetic', icon: '∑', color: 'tag-blue', badge: 'NUMERIK & DERET', title: 'Tes Hitungan & Deret', desc: 'Deret bertingkat, 2-larik selang-seling, Fibonacci, huruf, persentase bisnis & rasio kuantitatif.' },
      { id: 'personality', icon: '🎯', color: 'tag-rose', badge: 'KEPRIBADIAN', title: 'Panduan & Simulasi Kepribadian', desc: 'Strategi 5 Nilai Kerja Utama, PAPI Kostick, Big Five, DISC & 16 soal simulasi Forced-Choice / SJT.' }
    ];

    const historyRows = stats.recentHistory.length
      ? stats.recentHistory.map((h) => `
          <tr>
            <td><strong>${h.moduleName}</strong><br><span style="font-size:11px;color:var(--text-muted)">${h.mode}</span></td>
            <td><span class="tag ${h.accuracy >= 80 ? 'tag-green' : h.accuracy >= 60 ? 'tag-amber' : 'tag-rose'}">${h.accuracy}% (${h.correct}/${h.total})</span></td>
            <td style="font-family:var(--font-mono)">${h.avgTimeSec} dtk/soal</td>
            <td style="font-family:var(--font-mono)">${h.giaNetScore}</td>
          </tr>`).join('')
      : `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:20px;">Belum ada riwayat latihan. Pilih salah satu subtes di atas untuk mulai!</td></tr>`;

    root.innerHTML = `
      <section class="hero-banner">
        <div class="hero-kicker">✨ Q7K9X2 Assessment Trainer</div>
        <h1>Latihan Psikotes Online Lengkap &amp; Terukur</h1>
        <p>Kumpulan latihan kognitif berkecepatan tinggi (Penalaran Analitis, Urutan Selisih, Pasangan Huruf, Ganjil Genap, Pola Gambar Super Advanced Hidden, Abstraksi Gabungan Gambar) dan Panduan Tes Kepribadian.</p>
        <div class="hero-actions">
          <button class="btn btn-white" id="heroStartHidden">🧩 Latih Pola Hidden Sekarang</button>
          <button class="btn btn-teal" id="heroStartTryout">⏱️ Mulai Full Tryout (7 Subtes)</button>
          <button class="btn btn-ghost-white" id="heroOpenPersonality">🎯 Panduan Tes Kepribadian</button>
        </div>
      </section>

      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Total Sesi Latihan</div>
          <div class="stat-value">${stats.sessions}</div>
          <div class="stat-sub">Riwayat tersimpan lokal</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Soal Dijawab</div>
          <div class="stat-value">${stats.totalQuestions}</div>
          <div class="stat-sub">Seluruh subtes kognitif</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Rata-Rata Akurasi</div>
          <div class="stat-value">${stats.overallAccuracy}%</div>
          <div class="stat-sub">Target aman: ≥ 85%</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Kecepatan Rata-Rata</div>
          <div class="stat-value">${stats.avgSpeed}s</div>
          <div class="stat-sub">Detik per soal</div>
        </div>
      </section>

      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
        <h2 style="font-size:18px;font-weight:800;">Pilih Modul Latihan Psikotes</h2>
        <span class="tag tag-teal">💡 Tip: Gunakan tombol keyboard 1–5 / A–E untuk kecepatan ala tes asli</span>
      </div>

      <section class="module-grid">
        ${cards.map((c) => {
          const best = stats.moduleBest[c.id];
          const metaStr = best
            ? `Terbaik: <strong>${best.bestAcc}%</strong> · ${best.bestSpeed < 999 ? best.bestSpeed + 's/soal' : '—'}`
            : 'Belum dicoba';
          return `
            <div class="module-card" data-go="${c.id}">
              <div class="module-card-head">
                <div class="module-icon-lg ${c.color}">${c.icon}</div>
                <span class="tag ${c.color}">${c.badge}</span>
              </div>
              <div class="card-title">${c.title}</div>
              <div class="card-desc">${c.desc}</div>
              <div class="module-meta">
                <span>${metaStr}</span>
                <strong style="color:var(--brand-blue)">Buka →</strong>
              </div>
            </div>`;
        }).join('')}
      </section>

      <section class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div>
            <div class="card-title">Riwayat Latihan Terakhir</div>
            <div class="card-desc">Skor Bersih GIA menghitung penalti −0,25 per jawaban salah (seperti sistem speed-test).</div>
          </div>
          ${stats.sessions > 0 ? `<button class="btn btn-outline btn-sm" id="resetStatsBtn">Reset Riwayat</button>` : ''}
        </div>
        <div style="overflow-x:auto;">
          <table class="papi-table">
            <thead>
              <tr><th>Subtes</th><th>Akurasi</th><th>Kecepatan</th><th>Skor Bersih GIA</th></tr>
            </thead>
            <tbody>${historyRows}</tbody>
          </table>
        </div>
      </section>
    `;

    document.getElementById('heroStartHidden').onclick = () => navigate('hidden-patterns');
    document.getElementById('heroStartTryout').onclick = () => navigate('tryout');
    document.getElementById('heroOpenPersonality').onclick = () => navigate('personality');
    root.querySelectorAll('.module-card').forEach((el) => {
      el.onclick = () => navigate(el.dataset.go);
    });
    const resetBtn = document.getElementById('resetStatsBtn');
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (confirm('Hapus seluruh riwayat skor latihan?')) {
          window.QuizStore.resetAll();
          updateTopStats();
          renderDashboard();
        }
      };
    }
  }

  // ==================== SHARED SUMMARY SCREEN ====================
  function renderSummary(opts) {
    // opts: { moduleId, moduleName, mode, total, correct, totalSec, reviewItems, onRetry, backRoute }
    clearRuntime();
    const avgTime = opts.total > 0 ? opts.totalSec / opts.total : 0;
    const record = window.QuizStore.recordSession({
      moduleId: opts.moduleId,
      moduleName: opts.moduleName,
      total: opts.total,
      correct: opts.correct,
      avgTimeSec: avgTime,
      mode: opts.mode
    });
    updateTopStats();

    const wrongCount = opts.total - opts.correct;
    const grade = record.accuracy >= 85 ? 'SANGAT BAIK 🔥' : record.accuracy >= 65 ? 'CUKUP BAIK — TINGKATKAN KECEPATAN 📈' : 'PERLU LATIHAN INTENSIF 💪';

    root.innerHTML = `
      <div class="summary-hero">
        <span class="tag ${record.accuracy >= 85 ? 'tag-green' : record.accuracy >= 65 ? 'tag-amber' : 'tag-rose'}" style="margin-bottom:10px;">${grade}</span>
        <div class="score-big">${record.accuracy}%</div>
        <div style="font-size:15px;font-weight:700;margin-top:6px;">${opts.moduleName} (${opts.mode})</div>
        <div style="display:flex;justify-content:center;gap:22px;flex-wrap:wrap;margin-top:16px;font-size:13.5px;color:var(--text-secondary);">
          <span>✅ Benar: <strong>${opts.correct}/${opts.total}</strong></span>
          <span>❌ Salah: <strong>${wrongCount}</strong></span>
          <span>⚡ Rata-rata: <strong>${record.avgTimeSec} dtk/soal</strong></span>
          <span>🎯 Skor Bersih GIA: <strong>${record.giaNetScore}</strong></span>
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:20px;">
          <button class="btn btn-primary" id="retryBtn">🔄 Latihan Lagi</button>
          <button class="btn btn-outline" id="backModBtn">⚙️ Ubah Pengaturan</button>
          <button class="btn btn-outline" id="goDashBtn">🏠 Dashboard</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title" style="margin-bottom:12px;">Pembahasan &amp; Evaluasi Detail (${opts.reviewItems.length} Soal)</div>
        ${opts.reviewItems.map((it, idx) => `
          <div class="review-item ${it.isCorrect ? 'ok' : 'err'}">
            <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
              <strong>#${idx + 1} · ${it.label}</strong>
              <span class="tag ${it.isCorrect ? 'tag-green' : 'tag-rose'}">${it.isCorrect ? 'Benar' : 'Salah'} (${it.timeSec}s)</span>
            </div>
            <div style="font-size:13px;color:var(--text-secondary);margin-bottom:4px;">
              Jawaban Anda: <strong>${it.userAns}</strong> · Kunci: <strong>${it.correctAns}</strong>
            </div>
            <div style="font-size:12.8px;color:var(--text-primary);">${mdBold(it.explanation)}</div>
          </div>`).join('')}
      </div>
    `;

    document.getElementById('retryBtn').onclick = opts.onRetry;
    document.getElementById('backModBtn').onclick = () => navigate(opts.backRoute);
    document.getElementById('goDashBtn').onclick = () => navigate('dashboard');
  }

  // ==================== MODULE 1: ANALYTICAL REASONING ====================
  function renderAnalyticalSetup() {
    let diff = 'campuran';
    let count = 15;
    let giaMemory = false;

    function draw() {
      root.innerHTML = `
        <div class="session-config">
          <div class="card">
            <div class="card-title">Pengaturan Latihan: Penalaran Analitis</div>
            <div class="card-desc" style="margin-bottom:18px;">${window.ModAnalytical.description}</div>

            <div class="config-group">
              <span class="config-label">Tipe Soal</span>
              <div class="segmented" id="anaDiff">
                ${[['standard','2 Subjek (Dasar)'],['negasi','Negasi & Inversi'],['rantai','Rantai 3–4 Orang'],['campuran','Campuran (Rekomendasi)']].map(([v, l]) =>
                  `<button class="seg-btn ${diff === v ? 'active' : ''}" data-val="${v}">${l}</button>`).join('')}
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Mode Tampilan Pernyataan</span>
              <div class="segmented" id="anaMem">
                <button class="seg-btn ${!giaMemory ? 'active' : ''}" data-val="0">Standar (Pernyataan Tetap Terlihat)</button>
                <button class="seg-btn ${giaMemory ? 'active' : ''}" data-val="1">🧠 Mode Memori GIA (2-Tahap: Pernyataan Hilang)</button>
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Jumlah Soal</span>
              <div class="segmented" id="anaCount">
                ${[10, 15, 25].map((n) => `<button class="seg-btn ${count === n ? 'active' : ''}" data-val="${n}">${n} Soal</button>`).join('')}
              </div>
            </div>

            <button class="btn btn-primary btn-lg" id="startAnaBtn" style="width:100%;">Mulai Latihan Penalaran Analitis →</button>
          </div>

          <div class="tip-box">
            <h4>💡 Strategi Cepat Subtes Penalaran Analitis</h4>
            <ul>${window.ModAnalytical.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      `;
      root.querySelectorAll('#anaDiff .seg-btn').forEach((b) => (b.onclick = () => { diff = b.dataset.val; draw(); }));
      root.querySelectorAll('#anaMem .seg-btn').forEach((b) => (b.onclick = () => { giaMemory = b.dataset.val === '1'; draw(); }));
      root.querySelectorAll('#anaCount .seg-btn').forEach((b) => (b.onclick = () => { count = Number(b.dataset.val); draw(); }));
      document.getElementById('startAnaBtn').onclick = () => runAnalyticalSession({ diff, count, giaMemory });
    }
    draw();
  }

  function runAnalyticalSession(cfg) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let currentQ = null;
    let phase = 'statement'; // for giaMemory mode: 'statement' | 'question'
    let answered = false;

    const totalSecLimit = cfg.count * (cfg.diff === 'rantai' ? 14 : 9);
    let remaining = totalSecLimit;

    function nextQ() {
      if (idx >= cfg.count) {
        return finish();
      }
      currentQ = window.ModAnalytical.generateQuestion(cfg.diff);
      answered = false;
      phase = cfg.giaMemory ? 'statement' : 'question';
      qStart = Date.now();
      renderQ();
    }

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'analytical',
        moduleName: 'Penalaran Analitis',
        mode: cfg.giaMemory ? `Mode Memori GIA (${cfg.diff})` : `Standar (${cfg.diff})`,
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => runAnalyticalSession(cfg),
        backRoute: 'analytical'
      });
    }

    function submit(choiceIdx) {
      if (answered) return;
      answered = true;
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(1);
      const isOk = choiceIdx === currentQ.correctIndex;
      if (isOk) correct++;

      review.push({
        label: currentQ.statement + ' ' + currentQ.question,
        userAns: currentQ.options[choiceIdx],
        correctAns: currentQ.options[currentQ.correctIndex],
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: currentQ.explanation
      });

      renderQ(choiceIdx);
    }

    function renderQ(pickedIdx) {
      const pct = Math.round((idx / cfg.count) * 100);
      let stageHtml = '';

      if (phase === 'statement') {
        stageHtml = `
          <div class="q-meta-row">
            <span class="tag tag-purple">🧠 Mode Memori GIA — Tahap 1: Baca &amp; Ingat</span>
            <span class="tag tag-blue">${currentQ.badge}</span>
          </div>
          <div class="gia-statement-box">
            <div class="gia-statement-text">${currentQ.statement}</div>
            <button class="btn btn-primary btn-lg" id="revealQBtn">Saya Sudah Ingat — Lihat Pertanyaan (<span class="kbd">Space</span>)</button>
          </div>
        `;
      } else {
        const letters = ['A', 'B', 'C', 'D'];
        stageHtml = `
          <div class="q-meta-row">
            <span class="tag tag-blue">${currentQ.badge}</span>
            ${cfg.giaMemory ? `<span class="tag tag-purple">Pernyataan disembunyikan (Mode Memori)</span>` : ''}
          </div>
          ${!cfg.giaMemory || answered ? `<div style="background:var(--bg-subtle);padding:16px 20px;border-radius:12px;border:1px solid var(--border);font-size:17px;font-weight:700;margin-bottom:14px;">${currentQ.statement}</div>` : ''}
          <div class="q-prompt">${currentQ.question}</div>
          <div class="options-list">
            ${currentQ.options.map((opt, i) => {
              let cls = 'option-btn';
              if (answered) {
                if (i === currentQ.correctIndex) cls += ' correct';
                else if (i === pickedIdx) cls += ' wrong';
              }
              return `<button class="${cls}" data-idx="${i}" ${answered ? 'disabled' : ''}>
                <span class="option-key">${letters[i]}</span>
                <span>${opt}</span>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="feedback-panel ${pickedIdx === currentQ.correctIndex ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-title">${pickedIdx === currentQ.correctIndex ? '✅ Tepat Sekali!' : '❌ Kurang Tepat'}</div>
              <div style="font-size:13.5px;">${mdBold(currentQ.explanation)}</div>
              <div style="margin-top:12px;">
                <button class="btn btn-primary btn-sm" id="nextAnaBtn">${idx + 1 >= cfg.count ? 'Lihat Hasil →' : 'Soal Berikutnya (Enter) →'}</button>
              </div>
            </div>
          ` : ''}
        `;
      }

      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${cfg.count}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 15 ? 'warning' : ''}" id="hudTimer"><span>Sisa Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitSessionBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage">${stageHtml}</div>
      `;

      document.getElementById('quitSessionBtn').onclick = finish;
      const revealBtn = document.getElementById('revealQBtn');
      if (revealBtn) {
        revealBtn.onclick = () => { phase = 'question'; renderQ(); };
      }
      root.querySelectorAll('.option-btn').forEach((b) => {
        b.onclick = () => submit(Number(b.dataset.idx));
      });
      const nextBtn = document.getElementById('nextAnaBtn');
      if (nextBtn) {
        nextBtn.onclick = () => { idx++; nextQ(); };
      }
    }

    setKeyHandler((e) => {
      if (phase === 'statement' && (e.code === 'Space' || e.code === 'Enter')) {
        e.preventDefault();
        phase = 'question';
        renderQ();
        return;
      }
      if (answered && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        idx++;
        nextQ();
        return;
      }
      if (!answered && phase === 'question') {
        const map = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3 };
        if (map[e.code] !== undefined && map[e.code] < currentQ.options.length) {
          submit(map[e.code]);
        }
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) {
        el.querySelector('strong').textContent = formatTime(remaining);
        el.classList.toggle('warning', remaining <= 15);
      }
      if (remaining <= 0) finish();
    }, 1000);

    nextQ();
  }

  // ==================== MODULE 2: NUMBER ORDER & MIDDLE DIFFERENCE ====================
  function renderNumberOrderSetup() {
    let rule = 'smallest'; // EXACT USER SPEC DEFAULT: SELISIH TERKECIL!
    let itemType = 'num_med';
    let count = 20;
    let autoAdvance = true;

    function draw() {
      root.innerHTML = `
        <div class="session-config">
          <div class="card">
            <div class="card-title">Pengaturan Latihan: Urutan Angka &amp; Huruf (Selisih Tengah)</div>
            <div class="card-desc" style="margin-bottom:18px;">${window.ModNumberOrder.description}</div>

            <div class="config-group">
              <span class="config-label">Aturan Target Selisih</span>
              <div class="segmented" id="noRule">
                <button class="seg-btn ${rule === 'smallest' ? 'active' : ''}" data-val="smallest">🎯 Mode A: Selisih TERKECIL (Default)</button>
                <button class="seg-btn ${rule === 'largest' ? 'active' : ''}" data-val="largest">⚡ Mode B: Selisih TERBESAR</button>
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Jenis &amp; Rentang Nilai</span>
              <div class="segmented" id="noType">
                ${[['num_easy','Angka 1–24'],['num_med','Angka 10–65 (Menengah)'],['num_hard','Angka 100–350'],['letters','Huruf A–Z']].map(([v, l]) =>
                  `<button class="seg-btn ${itemType === v ? 'active' : ''}" data-val="${v}">${l}</button>`).join('')}
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Jumlah Soal &amp; Alur</span>
              <div class="segmented" id="noCount">
                ${[15, 20, 35].map((n) => `<button class="seg-btn ${count === n ? 'active' : ''}" data-val="${n}">${n} Soal</button>`).join('')}
              </div>
              <div style="margin-top:10px;">
                <label style="font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                  <input type="checkbox" id="noAuto" ${autoAdvance ? 'checked' : ''} />
                  Auto-lanjut cepat saat benar (seperti speed test asli; berhenti jika salah untuk koreksi)
                </label>
              </div>
            </div>

            <button class="btn btn-primary btn-lg" id="startNoBtn" style="width:100%;">Mulai Latihan Urutan &amp; Selisih →</button>
          </div>

          <div class="tip-box">
            <h4>💡 Cara Main &amp; Trik Cepat</h4>
            <ul>${window.ModNumberOrder.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      `;
      root.querySelectorAll('#noRule .seg-btn').forEach((b) => (b.onclick = () => { rule = b.dataset.val; draw(); }));
      root.querySelectorAll('#noType .seg-btn').forEach((b) => (b.onclick = () => { itemType = b.dataset.val; draw(); }));
      root.querySelectorAll('#noCount .seg-btn').forEach((b) => (b.onclick = () => { count = Number(b.dataset.val); draw(); }));
      document.getElementById('noAuto').onchange = (e) => { autoAdvance = e.target.checked; };
      document.getElementById('startNoBtn').onclick = () => runNumberOrderSession({ rule, itemType, count, autoAdvance });
    }
    draw();
  }

  function runNumberOrderSession(cfg) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let currentQ = null;
    let answered = false;
    let remaining = cfg.count * 7;

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'number-order',
        moduleName: 'Urutan Angka & Selisih',
        mode: `${cfg.rule === 'smallest' ? 'Selisih Terkecil' : 'Selisih Terbesar'} · ${cfg.itemType}`,
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => runNumberOrderSession(cfg),
        backRoute: 'number-order'
      });
    }

    function nextQ() {
      if (idx >= cfg.count) return finish();
      currentQ = window.ModNumberOrder.generateQuestion({ rule: cfg.rule, itemType: cfg.itemType });
      answered = false;
      qStart = Date.now();
      renderQ();
    }

    function pick(tileIdx) {
      if (answered) return;
      answered = true;
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(2);
      const isOk = tileIdx === currentQ.correctIndex;
      if (isOk) correct++;

      review.push({
        label: `[${currentQ.displayLabels.join(' , ')}] — Cari ${currentQ.ruleText}`,
        userAns: currentQ.displayLabels[tileIdx],
        correctAns: currentQ.correctLabel,
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: currentQ.explanation
      });

      renderQ(tileIdx);
      if (isOk && cfg.autoAdvance) {
        setTimeout(() => {
          if (currentRoute === 'number-order' && answered) {
            idx++;
            nextQ();
          }
        }, 320);
      }
    }

    function renderQ(pickedIdx) {
      const pct = Math.round((idx / cfg.count) * 100);
      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${cfg.count}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
            <span class="tag ${cfg.rule === 'smallest' ? 'tag-teal' : 'tag-amber'}">Target: ${currentQ.ruleText}</span>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 15 ? 'warning' : ''}" id="hudTimer"><span>Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitNoBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage" style="text-align:center;">
          <div style="font-size:15px;font-weight:700;color:var(--text-secondary);">
            Urutkan dari terkecil, lalu klik ${currentQ.isLetter ? 'HURUF' : 'ANGKA'} dengan <strong style="color:var(--brand-blue)">${currentQ.ruleText}</strong> terhadap nilai tengah:
          </div>
          <div class="number-trio">
            ${currentQ.displayLabels.map((lbl, i) => {
              let cls = 'number-tile';
              if (answered) {
                if (i === currentQ.correctIndex) cls += ' correct';
                else if (i === pickedIdx) cls += ' wrong';
              }
              return `<button class="${cls}" data-idx="${i}" ${answered ? 'disabled' : ''}>
                <span class="kbd-hint">${i + 1}</span>
                ${lbl}
              </button>`;
            }).join('')}
          </div>
          ${answered && (!cfg.autoAdvance || pickedIdx !== currentQ.correctIndex) ? `
            <div class="feedback-panel ${pickedIdx === currentQ.correctIndex ? 'is-correct' : 'is-wrong'}" style="text-align:left;">
              <div class="feedback-title">${pickedIdx === currentQ.correctIndex ? '✅ Benar!' : '❌ Salah — Cek Selisihnya'}</div>
              <div style="font-size:13.5px;">${mdBold(currentQ.explanation)}</div>
              <div style="margin-top:12px;">
                <button class="btn btn-primary btn-sm" id="nextNoBtn">Lanjut (Enter) →</button>
              </div>
            </div>
          ` : `<div style="font-size:12px;color:var(--text-muted);">Shortcut keyboard: tekan <span class="kbd">1</span>, <span class="kbd">2</span>, atau <span class="kbd">3</span></div>`}
        </div>
      `;

      document.getElementById('quitNoBtn').onclick = finish;
      root.querySelectorAll('.number-tile').forEach((b) => (b.onclick = () => pick(Number(b.dataset.idx))));
      const nextBtn = document.getElementById('nextNoBtn');
      if (nextBtn) nextBtn.onclick = () => { idx++; nextQ(); };
    }

    setKeyHandler((e) => {
      if (answered && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        idx++;
        nextQ();
        return;
      }
      if (!answered) {
        if (e.code === 'Digit1') pick(0);
        else if (e.code === 'Digit2') pick(1);
        else if (e.code === 'Digit3') pick(2);
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) {
        el.querySelector('strong').textContent = formatTime(remaining);
        el.classList.toggle('warning', remaining <= 15);
      }
      if (remaining <= 0) finish();
    }, 1000);

    nextQ();
  }

  // ==================== MODULE 3: LETTER PAIRS ====================
  function renderLetterPairsSetup() {
    let cols = 4;
    let tricky = true;
    let count = 25;
    let autoAdvance = true;

    function draw() {
      root.innerHTML = `
        <div class="session-config">
          <div class="card">
            <div class="card-title">Pengaturan Latihan: Pasangan Huruf (Kapital vs Kecil)</div>
            <div class="card-desc" style="margin-bottom:18px;">${window.ModLetterPairs.description}</div>

            <div class="config-group">
              <span class="config-label">Jumlah Kolom Pasangan</span>
              <div class="segmented" id="lpCols">
                <button class="seg-btn ${cols === 4 ? 'active' : ''}" data-val="4">4 Kolom (Standar)</button>
                <button class="seg-btn ${cols === 5 ? 'active' : ''}" data-val="5">5 Kolom (Hard Speed)</button>
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Mode Pengecoh Visual</span>
              <div class="segmented" id="lpTricky">
                <button class="seg-btn ${tricky ? 'active' : ''}" data-val="1">🔥 Aktif (I/l, B/d, P/q, M/n, W/v)</button>
                <button class="seg-btn ${!tricky ? 'active' : ''}" data-val="0">Standar Acak</button>
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Jumlah Soal</span>
              <div class="segmented" id="lpCount">
                ${[20, 25, 40].map((n) => `<button class="seg-btn ${count === n ? 'active' : ''}" data-val="${n}">${n} Soal</button>`).join('')}
              </div>
              <div style="margin-top:10px;">
                <label style="font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                  <input type="checkbox" id="lpAuto" ${autoAdvance ? 'checked' : ''} />
                  Auto-lanjut cepat saat benar
                </label>
              </div>
            </div>

            <button class="btn btn-primary btn-lg" id="startLpBtn" style="width:100%;">Mulai Latihan Pasangan Huruf →</button>
          </div>
          <div class="tip-box">
            <h4>💡 Trik Kecepatan Persepsi</h4>
            <ul>${window.ModLetterPairs.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      `;
      root.querySelectorAll('#lpCols .seg-btn').forEach((b) => (b.onclick = () => { cols = Number(b.dataset.val); draw(); }));
      root.querySelectorAll('#lpTricky .seg-btn').forEach((b) => (b.onclick = () => { tricky = b.dataset.val === '1'; draw(); }));
      root.querySelectorAll('#lpCount .seg-btn').forEach((b) => (b.onclick = () => { count = Number(b.dataset.val); draw(); }));
      document.getElementById('lpAuto').onchange = (e) => { autoAdvance = e.target.checked; };
      document.getElementById('startLpBtn').onclick = () => runLetterPairsSession({ cols, tricky, count, autoAdvance });
    }
    draw();
  }

  function runLetterPairsSession(cfg) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let currentQ = null;
    let answered = false;
    let remaining = cfg.count * 5;

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'letter-pairs',
        moduleName: 'Pasangan Huruf',
        mode: `${cfg.cols} Kolom${cfg.tricky ? ' + Pengecoh' : ''}`,
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => runLetterPairsSession(cfg),
        backRoute: 'letter-pairs'
      });
    }

    function nextQ() {
      if (idx >= cfg.count) return finish();
      currentQ = window.ModLetterPairs.generateQuestion({ cols: cfg.cols, tricky: cfg.tricky });
      answered = false;
      qStart = Date.now();
      renderQ();
    }

    function pick(val) {
      if (answered) return;
      answered = true;
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(2);
      const isOk = val === currentQ.correctCount;
      if (isOk) correct++;

      const pairSummary = currentQ.pairs.map((p) => `${p.upper}/${p.lower}`).join('  ');
      review.push({
        label: `Pasangan: ${pairSummary}`,
        userAns: `${val} sama`,
        correctAns: `${currentQ.correctCount} sama`,
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: currentQ.explanation
      });

      renderQ(val);
      if (isOk && cfg.autoAdvance) {
        setTimeout(() => {
          if (currentRoute === 'letter-pairs' && answered) {
            idx++;
            nextQ();
          }
        }, 280);
      }
    }

    function renderQ(pickedVal) {
      const pct = Math.round((idx / cfg.count) * 100);
      const choices = Array.from({ length: cfg.cols + 1 }, (_, i) => i);
      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${cfg.count}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 15 ? 'warning' : ''}" id="hudTimer"><span>Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitLpBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage" style="text-align:center;">
          <div style="font-size:15px;font-weight:700;color:var(--text-secondary);">Berapa banyak pasangan huruf yang <strong>SAMA</strong> (atas kapital, bawah kecil)?</div>
          <div class="letter-pairs-board">
            ${currentQ.pairs.map((p) => {
              let cls = 'letter-col';
              if (answered) cls += p.isMatch ? ' match-highlight' : ' diff-highlight';
              return `<div class="${cls}">
                <div class="letter-top">${p.upper}</div>
                <div class="letter-divider"></div>
                <div class="letter-bottom">${p.lower}</div>
              </div>`;
            }).join('')}
          </div>
          <div class="digit-choice-row">
            ${choices.map((n) => {
              let cls = 'digit-btn';
              if (answered) {
                if (n === currentQ.correctCount) cls += ' correct';
                else if (n === pickedVal) cls += ' wrong';
              }
              return `<button class="${cls}" data-val="${n}" ${answered ? 'disabled' : ''}>${n}</button>`;
            }).join('')}
          </div>
          ${answered && (!cfg.autoAdvance || pickedVal !== currentQ.correctCount) ? `
            <div class="feedback-panel ${pickedVal === currentQ.correctCount ? 'is-correct' : 'is-wrong'}" style="text-align:left;">
              <div class="feedback-title">${pickedVal === currentQ.correctCount ? '✅ Benar!' : '❌ Terkecoh!'}</div>
              <div style="font-size:13.5px;">${mdBold(currentQ.explanation)}</div>
              <div style="margin-top:12px;"><button class="btn btn-primary btn-sm" id="nextLpBtn">Lanjut (Enter) →</button></div>
            </div>
          ` : `<div style="font-size:12px;color:var(--text-muted);margin-top:14px;">Shortcut keyboard: tekan angka <span class="kbd">0</span> sampai <span class="kbd">${cfg.cols}</span></div>`}
        </div>
      `;

      document.getElementById('quitLpBtn').onclick = finish;
      root.querySelectorAll('.digit-btn').forEach((b) => (b.onclick = () => pick(Number(b.dataset.val))));
      const nextBtn = document.getElementById('nextLpBtn');
      if (nextBtn) nextBtn.onclick = () => { idx++; nextQ(); };
    }

    setKeyHandler((e) => {
      if (answered && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        idx++;
        nextQ();
        return;
      }
      if (!answered && e.key >= '0' && e.key <= String(cfg.cols)) {
        pick(Number(e.key));
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) {
        el.querySelector('strong').textContent = formatTime(remaining);
        el.classList.toggle('warning', remaining <= 15);
      }
      if (remaining <= 0) finish();
    }, 1000);

    nextQ();
  }

  // ==================== MODULE 4: ODD / EVEN ====================
  function renderOddEvenSetup() {
    let level = 'medium';
    let count = 25;
    let autoAdvance = true;

    function draw() {
      root.innerHTML = `
        <div class="session-config">
          <div class="card">
            <div class="card-title">Pengaturan Latihan: Ganjil Genap Cepat</div>
            <div class="card-desc" style="margin-bottom:18px;">${window.ModOddEven.description}</div>

            <div class="config-group">
              <span class="config-label">Tingkat Kompleksitas</span>
              <div class="segmented" id="oeLvl">
                ${[['easy','2 Angka (+)'],['medium','3 Angka (+ / −)'],['hard','4 Angka & Perkalian (×)']].map(([v, l]) =>
                  `<button class="seg-btn ${level === v ? 'active' : ''}" data-val="${v}">${l}</button>`).join('')}
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Jumlah Soal</span>
              <div class="segmented" id="oeCount">
                ${[20, 25, 40].map((n) => `<button class="seg-btn ${count === n ? 'active' : ''}" data-val="${n}">${n} Soal</button>`).join('')}
              </div>
              <div style="margin-top:10px;">
                <label style="font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:8px;cursor:pointer;">
                  <input type="checkbox" id="oeAuto" ${autoAdvance ? 'checked' : ''} />
                  Auto-lanjut cepat saat benar
                </label>
              </div>
            </div>

            <button class="btn btn-primary btn-lg" id="startOeBtn" style="width:100%;">Mulai Latihan Ganjil Genap →</button>
          </div>
          <div class="tip-box">
            <h4>💡 Trik Tanpa Menjumlahkan!</h4>
            <ul>${window.ModOddEven.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      `;
      root.querySelectorAll('#oeLvl .seg-btn').forEach((b) => (b.onclick = () => { level = b.dataset.val; draw(); }));
      root.querySelectorAll('#oeCount .seg-btn').forEach((b) => (b.onclick = () => { count = Number(b.dataset.val); draw(); }));
      document.getElementById('oeAuto').onchange = (e) => { autoAdvance = e.target.checked; };
      document.getElementById('startOeBtn').onclick = () => runOddEvenSession({ level, count, autoAdvance });
    }
    draw();
  }

  function runOddEvenSession(cfg) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let currentQ = null;
    let answered = false;
    let remaining = cfg.count * 4;

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'odd-even',
        moduleName: 'Ganjil Genap Cepat',
        mode: cfg.level,
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => runOddEvenSession(cfg),
        backRoute: 'odd-even'
      });
    }

    function nextQ() {
      if (idx >= cfg.count) return finish();
      currentQ = window.ModOddEven.generateQuestion(cfg.level);
      answered = false;
      qStart = Date.now();
      renderQ();
    }

    function pick(ans) {
      if (answered) return;
      answered = true;
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(2);
      const isOk = ans === currentQ.correctAnswer;
      if (isOk) correct++;

      review.push({
        label: currentQ.expr,
        userAns: ans,
        correctAns: currentQ.correctAnswer,
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: currentQ.explanation
      });

      renderQ(ans);
      if (isOk && cfg.autoAdvance) {
        setTimeout(() => {
          if (currentRoute === 'odd-even' && answered) {
            idx++;
            nextQ();
          }
        }, 260);
      }
    }

    function renderQ(picked) {
      const pct = Math.round((idx / cfg.count) * 100);
      const btnCls = (val) => {
        let c = 'big-choice-btn';
        if (answered) {
          if (val === currentQ.correctAnswer) c += ' correct';
          else if (val === picked) c += ' wrong';
        }
        return c;
      };
      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${cfg.count}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 15 ? 'warning' : ''}" id="hudTimer"><span>Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitOeBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage">
          <div style="text-align:center;font-size:15px;font-weight:700;color:var(--text-secondary);">Hasil operasi berikut bernilai <strong>GANJIL</strong> atau <strong>GENAP</strong>?</div>
          <div class="parity-expression">${currentQ.expr}</div>
          <div class="parity-buttons">
            <button class="${btnCls('GANJIL')}" data-ans="GANJIL" ${answered ? 'disabled' : ''}>GANJIL <small>Tekan ← atau G</small></button>
            <button class="${btnCls('GENAP')}" data-ans="GENAP" ${answered ? 'disabled' : ''}>GENAP <small>Tekan → atau E</small></button>
          </div>
          ${answered && (!cfg.autoAdvance || picked !== currentQ.correctAnswer) ? `
            <div class="feedback-panel ${picked === currentQ.correctAnswer ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-title">${picked === currentQ.correctAnswer ? '✅ Tepat!' : '❌ Kurang Tepat'}</div>
              <div style="font-size:13.5px;">${mdBold(currentQ.explanation)}</div>
              <div style="margin-top:12px;"><button class="btn btn-primary btn-sm" id="nextOeBtn">Lanjut (Enter) →</button></div>
            </div>
          ` : ''}
        </div>
      `;

      document.getElementById('quitOeBtn').onclick = finish;
      root.querySelectorAll('.big-choice-btn').forEach((b) => (b.onclick = () => pick(b.dataset.ans)));
      const nextBtn = document.getElementById('nextOeBtn');
      if (nextBtn) nextBtn.onclick = () => { idx++; nextQ(); };
    }

    setKeyHandler((e) => {
      if (answered && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        idx++;
        nextQ();
        return;
      }
      if (!answered) {
        if (e.code === 'ArrowLeft' || e.code === 'KeyG' || e.code === 'Digit1') pick('GANJIL');
        else if (e.code === 'ArrowRight' || e.code === 'KeyE' || e.code === 'Digit2') pick('GENAP');
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) {
        el.querySelector('strong').textContent = formatTime(remaining);
        el.classList.toggle('warning', remaining <= 15);
      }
      if (remaining <= 0) finish();
    }, 1000);

    nextQ();
  }

  // ==================== MODULE 5: ARITHMETIC & SERIES ====================
  function renderArithmeticSetup() {
    let category = 'all';
    let count = 15;

    function draw() {
      root.innerHTML = `
        <div class="session-config">
          <div class="card">
            <div class="card-title">Pengaturan Latihan: Tes Hitungan &amp; Deret</div>
            <div class="card-desc" style="margin-bottom:18px;">${window.ModArithmetic.description}</div>

            <div class="config-group">
              <span class="config-label">Fokus Materi</span>
              <div class="segmented" id="arCat">
                ${[['all','Campuran Lengkap'],['deret','Khusus Deret Angka & Huruf'],['hitungan','Khusus Aritmatika & Bisnis/Data']].map(([v, l]) =>
                  `<button class="seg-btn ${category === v ? 'active' : ''}" data-val="${v}">${l}</button>`).join('')}
              </div>
            </div>

            <div class="config-group">
              <span class="config-label">Jumlah Soal</span>
              <div class="segmented" id="arCount">
                ${[10, 15, 25].map((n) => `<button class="seg-btn ${count === n ? 'active' : ''}" data-val="${n}">${n} Soal</button>`).join('')}
              </div>
            </div>

            <button class="btn btn-primary btn-lg" id="startArBtn" style="width:100%;">Mulai Latihan Hitungan &amp; Deret →</button>
          </div>
          <div class="tip-box">
            <h4>💡 Trik Numerik Cepat</h4>
            <ul>${window.ModArithmetic.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
        </div>
      `;
      root.querySelectorAll('#arCat .seg-btn').forEach((b) => (b.onclick = () => { category = b.dataset.val; draw(); }));
      root.querySelectorAll('#arCount .seg-btn').forEach((b) => (b.onclick = () => { count = Number(b.dataset.val); draw(); }));
      document.getElementById('startArBtn').onclick = () => runArithmeticSession({ category, count });
    }
    draw();
  }

  function runArithmeticSession(cfg) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let currentQ = null;
    let answered = false;
    let remaining = cfg.count * 35;

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'arithmetic',
        moduleName: 'Tes Hitungan & Deret',
        mode: cfg.category,
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => runArithmeticSession(cfg),
        backRoute: 'arithmetic'
      });
    }

    function nextQ() {
      if (idx >= cfg.count) return finish();
      currentQ = window.ModArithmetic.generateQuestion(cfg.category);
      answered = false;
      qStart = Date.now();
      renderQ();
    }

    function pick(optIdx) {
      if (answered) return;
      answered = true;
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(1);
      const isOk = optIdx === currentQ.correctIndex;
      if (isOk) correct++;

      review.push({
        label: currentQ.prompt,
        userAns: currentQ.options[optIdx],
        correctAns: currentQ.options[currentQ.correctIndex],
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: currentQ.explanation
      });
      renderQ(optIdx);
    }

    function renderQ(pickedIdx) {
      const pct = Math.round((idx / cfg.count) * 100);
      const letters = ['A', 'B', 'C', 'D', 'E'];
      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${cfg.count}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 30 ? 'warning' : ''}" id="hudTimer"><span>Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitArBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage">
          <div class="q-meta-row"><span class="tag tag-blue">${currentQ.category}</span></div>
          <div class="q-prompt">${currentQ.prompt}</div>
          <div class="options-list">
            ${currentQ.options.map((opt, i) => {
              let cls = 'option-btn';
              if (answered) {
                if (i === currentQ.correctIndex) cls += ' correct';
                else if (i === pickedIdx) cls += ' wrong';
              }
              return `<button class="${cls}" data-idx="${i}" ${answered ? 'disabled' : ''}>
                <span class="option-key">${letters[i]}</span><span>${opt}</span>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="feedback-panel ${pickedIdx === currentQ.correctIndex ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-title">${pickedIdx === currentQ.correctIndex ? '✅ Tepat!' : '❌ Kurang Tepat'}</div>
              <div style="font-size:13.5px;">${mdBold(currentQ.explanation)}</div>
              <div style="margin-top:12px;"><button class="btn btn-primary btn-sm" id="nextArBtn">${idx + 1 >= cfg.count ? 'Lihat Hasil →' : 'Soal Berikutnya (Enter) →'}</button></div>
            </div>
          ` : ''}
        </div>
      `;
      document.getElementById('quitArBtn').onclick = finish;
      root.querySelectorAll('.option-btn').forEach((b) => (b.onclick = () => pick(Number(b.dataset.idx))));
      const nextBtn = document.getElementById('nextArBtn');
      if (nextBtn) nextBtn.onclick = () => { idx++; nextQ(); };
    }

    setKeyHandler((e) => {
      if (answered && (e.code === 'Enter' || e.code === 'Space')) { e.preventDefault(); idx++; nextQ(); return; }
      if (!answered) {
        const map = { KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3, KeyE: 4, Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 };
        if (map[e.code] !== undefined && map[e.code] < currentQ.options.length) pick(map[e.code]);
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) el.querySelector('strong').textContent = formatTime(remaining);
      if (remaining <= 0) finish();
    }, 1000);

    nextQ();
  }

  // ==================== MODULE 6: SUPER ADVANCED HIDDEN PATTERNS ====================
  function renderHiddenPatternsHub() {
    let tab = 'setup'; // 'setup' | 'cheatsheet'
    let filter = 'super'; // 'super' | 'all' | 'matrix' | 'sequence' | 'procedural'

    function draw() {
      const bankCount = window.ModHiddenPatterns.buildPuzzleBank().length;
      root.innerHTML = `
        <div class="tabs-bar">
          <button class="tab-pill ${tab === 'setup' ? 'active' : ''}" data-tab="setup">🧩 Latihan Pola Hidden (${bankCount} Kurasi + Generator Acak)</button>
          <button class="tab-pill ${tab === 'cheatsheet' ? 'active' : ''}" data-tab="cheatsheet">📘 Peta 12 Pola Tersembunyi (Cheat Sheet)</button>
        </div>
        ${tab === 'cheatsheet' ? `
          <div class="card" style="margin-bottom:16px;">
            <div class="card-title">12 Pola Tersembunyi (Hidden Patterns) yang Paling Sering Menjebak</div>
            <div class="card-desc">Pelajari ke-12 arketipe ini sebelum mulai latihan agar otak Anda langsung mengenali polanya dalam 10–15 detik!</div>
          </div>
          <div class="cheat-grid">
            ${window.ModHiddenPatterns.CHEAT_SHEET.map((c) => `
              <div class="cheat-card">
                <h4>${c.title}</h4>
                <p>${c.desc}</p>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="session-config">
            <div class="card">
              <div class="card-title">Mode Latihan: Pola Gambar Super Advanced &amp; Hidden</div>
              <div class="card-desc" style="margin-bottom:18px;">${window.ModHiddenPatterns.description}</div>

              <div class="config-group">
                <span class="config-label">Pilih Paket Soal</span>
                <div class="segmented" id="hpFilter">
                  <button class="seg-btn ${filter === 'super' ? 'active' : ''}" data-val="super">🔥 Khusus Super Advanced Hidden</button>
                  <button class="seg-btn ${filter === 'all' ? 'active' : ''}" data-val="all">📚 Semua Soal Kurasi (${bankCount} Soal)</button>
                  <button class="seg-btn ${filter === 'sequence' ? 'active' : ''}" data-val="sequence">➡️ Khusus Deret Gambar</button>
                  <button class="seg-btn ${filter === 'matrix' ? 'active' : ''}" data-val="matrix">▦ Khusus Matriks 3×3</button>
                  <button class="seg-btn ${filter === 'procedural' ? 'active' : ''}" data-val="procedural">🎲 Generator Hidden Acak (10 Soal Baru!)</button>
                </div>
              </div>

              <button class="btn btn-primary btn-lg" id="startHpBtn" style="width:100%;">Mulai Tantangan Pola Tersembunyi →</button>
            </div>
            <div class="tip-box">
              <h4>💡 Cara Cepat Membongkar Pola Hidden</h4>
              <ul>${window.ModHiddenPatterns.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
            </div>
          </div>
        `}
      `;

      root.querySelectorAll('.tab-pill').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; draw(); }));
      root.querySelectorAll('#hpFilter .seg-btn').forEach((b) => (b.onclick = () => { filter = b.dataset.val; draw(); }));
      const startBtn = document.getElementById('startHpBtn');
      if (startBtn) {
        startBtn.onclick = () => {
          let list;
          if (filter === 'procedural') {
            list = window.ModHiddenPatterns.generateProceduralHidden(10);
          } else {
            list = window.ModHiddenPatterns.buildPuzzleBank();
            if (filter === 'super') list = list.filter((p) => p.tier === 'super');
            else if (filter === 'sequence') list = list.filter((p) => p.format === 'sequence');
            else if (filter === 'matrix') list = list.filter((p) => p.format === 'matrix');
            list.sort(() => Math.random() - 0.5);
          }
          runHiddenPatternsSession(list, filter);
        };
      }
    }
    draw();
  }

  function runHiddenPatternsSession(puzzles, filterLabel) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let answered = false;
    let revealedLayers = 0;
    let remaining = puzzles.length * 55;

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'hidden-patterns',
        moduleName: 'Pola Gambar (Hidden)',
        mode: filterLabel,
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => {
          const fresh = filterLabel === 'procedural'
            ? window.ModHiddenPatterns.generateProceduralHidden(10)
            : window.ModHiddenPatterns.buildPuzzleBank().filter((p) =>
                filterLabel === 'super' ? p.tier === 'super' :
                filterLabel === 'sequence' ? p.format === 'sequence' :
                filterLabel === 'matrix' ? p.format === 'matrix' : true
              ).sort(() => Math.random() - 0.5);
          runHiddenPatternsSession(fresh, filterLabel);
        },
        backRoute: 'hidden-patterns'
      });
    }

    function pick(optIdx) {
      if (answered) return;
      answered = true;
      const p = puzzles[idx];
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(1);
      const isOk = optIdx === p.correctIndex;
      if (isOk) correct++;
      revealedLayers = p.rules.length; // Reveal all layers after answer

      const letters = ['A', 'B', 'C', 'D', 'E'];
      review.push({
        label: `[${p.archetype}] ${p.title}`,
        userAns: letters[optIdx],
        correctAns: letters[p.correctIndex],
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: p.rules.join(' ')
      });
      renderQ(optIdx);
    }

    function renderQ(pickedIdx) {
      const p = puzzles[idx];
      const pct = Math.round((idx / puzzles.length) * 100);
      const letters = ['A', 'B', 'C', 'D', 'E'];

      const stageVisual = p.format === 'matrix'
        ? `<div class="matrix-3x3">
            ${p.frames.map((svg, i) => `<div class="pattern-frame"><span class="pattern-frame-num">${i + 1}</span>${svg}</div>`).join('')}
            <div class="pattern-frame mystery">?</div>
          </div>`
        : `<div class="pattern-sequence-row">
            ${p.frames.map((svg, i) => `
              <div class="pattern-frame"><span class="pattern-frame-num">${i + 1}</span>${svg}</div>
              <span class="seq-arrow">→</span>
            `).join('')}
            <div class="pattern-frame mystery">?</div>
          </div>`;

      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${puzzles.length}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
            <span class="tag ${p.tier === 'super' ? 'tag-purple' : p.tier === 'advanced' ? 'tag-amber' : 'tag-teal'}">
              ${p.tier === 'super' ? '🔥 SUPER ADVANCED HIDDEN' : p.tier === 'advanced' ? '⚡ ADVANCED' : 'MENENGAH'}
            </span>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 30 ? 'warning' : ''}" id="hudTimer"><span>Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitHpBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage">
          <div class="q-meta-row">
            <span style="font-size:15px;font-weight:800;">${p.format === 'matrix' ? 'Temukan gambar pelengkap kotak (?) pada Matriks 3×3:' : 'Temukan gambar kelanjutan deret berikut:'}</span>
            ${!answered && revealedLayers < p.rules.length ? `<button class="btn btn-outline btn-sm" id="hintLayerBtn">🔍 Intip 1 Petunjuk Aturan (${revealedLayers}/${p.rules.length})</button>` : ''}
          </div>

          ${stageVisual}

          ${!answered && revealedLayers > 0 ? `
            <div style="margin-bottom:14px;">
              ${p.rules.slice(0, revealedLayers).map((r) => `<div class="rule-layer">${mdBold(r)}</div>`).join('')}
            </div>
          ` : ''}

          <div class="svg-options-grid">
            ${p.options.map((svg, i) => {
              let cls = 'svg-option-card';
              if (answered) {
                if (i === p.correctIndex) cls += ' correct';
                else if (i === pickedIdx) cls += ' wrong';
              }
              return `<button class="${cls}" data-idx="${i}" ${answered ? 'disabled' : ''}>
                <div class="svg-box-inner">${svg}</div>
                <span class="svg-opt-label">Opsi ${letters[i]}</span>
              </button>`;
            }).join('')}
          </div>

          ${answered ? `
            <div class="feedback-panel ${pickedIdx === p.correctIndex ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-title">
                ${pickedIdx === p.correctIndex ? '✅ Luar Biasa! Pola Tersembunyi Terpecahkan!' : `❌ Kurang Tepat — Kunci Jawaban: Opsi ${letters[p.correctIndex]}`}
              </div>
              <div style="margin-bottom:8px;"><span class="tag tag-purple">Arketipe: ${p.archetype}</span></div>
              ${p.rules.map((r) => `<div class="rule-layer">${mdBold(r)}</div>`).join('')}
              <div style="margin-top:14px;">
                <button class="btn btn-primary btn-sm" id="nextHpBtn">${idx + 1 >= puzzles.length ? 'Lihat Ringkasan Skor →' : 'Soal Berikutnya (Enter) →'}</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      document.getElementById('quitHpBtn').onclick = finish;
      const hintBtn = document.getElementById('hintLayerBtn');
      if (hintBtn) {
        hintBtn.onclick = () => { revealedLayers++; renderQ(); };
      }
      root.querySelectorAll('.svg-option-card').forEach((b) => (b.onclick = () => pick(Number(b.dataset.idx))));
      const nextBtn = document.getElementById('nextHpBtn');
      if (nextBtn) {
        nextBtn.onclick = () => {
          idx++;
          if (idx >= puzzles.length) return finish();
          answered = false;
          revealedLayers = 0;
          qStart = Date.now();
          renderQ();
        };
      }
    }

    setKeyHandler((e) => {
      if (answered && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        idx++;
        if (idx >= puzzles.length) return finish();
        answered = false;
        revealedLayers = 0;
        qStart = Date.now();
        renderQ();
        return;
      }
      if (!answered) {
        const map = { KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3, KeyE: 4, Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 };
        if (map[e.code] !== undefined) pick(map[e.code]);
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) el.querySelector('strong').textContent = formatTime(remaining);
      if (remaining <= 0) finish();
    }, 1000);

    renderQ();
  }

  // ==================== MODULE 7: SPATIAL ASSEMBLY (GABUNGAN GAMBAR) ====================
  function renderSpatialAssemblySetup() {
    const allCount = window.ModSpatialAssembly.buildPuzzleSet().length;
    root.innerHTML = `
      <div class="session-config">
        <div class="card">
          <div class="card-title">Abstraksi Non-Verbal: Gabungan Gambar di Atas (TIKI-T)</div>
          <div class="card-desc" style="margin-bottom:18px;">${window.ModSpatialAssembly.description}</div>
          <div style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:12px;padding:14px;margin-bottom:18px;font-size:13.5px;">
            <strong>Aturan Main:</strong> Potongan geometris di kotak atas boleh <strong>digeser</strong> dan <strong>diputar (2D)</strong>, tetapi <strong>TIDAK boleh diubah ukurannya</strong> atau dicerminkan secara tidak simetris. Setelah menjawab, Anda dapat mengaktifkan <strong>Highlight Warna Potongan</strong> untuk melihat persis bagaimana setiap keping menyatu!
          </div>
          <button class="btn btn-primary btn-lg" id="startSaBtn" style="width:100%;">Mulai Latihan Gabungan Gambar (${allCount} Soal) →</button>
        </div>
        <div class="tip-box">
          <h4>💡 Strategi Spasial Cepat</h4>
          <ul>${window.ModSpatialAssembly.tips.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>
      </div>
    `;
    document.getElementById('startSaBtn').onclick = () => {
      const set = window.ModSpatialAssembly.buildPuzzleSet().sort(() => Math.random() - 0.5);
      runSpatialAssemblySession(set);
    };
  }

  function runSpatialAssemblySession(puzzles) {
    clearRuntime();
    let idx = 0, correct = 0;
    const review = [];
    const sessionStart = Date.now();
    let qStart = Date.now();
    let answered = false;
    let showColors = false;
    let remaining = puzzles.length * 45;

    function finish() {
      const totalSec = (Date.now() - sessionStart) / 1000;
      renderSummary({
        moduleId: 'spatial-assembly',
        moduleName: 'Gabungan Gambar (Abstraksi)',
        mode: 'TIKI-T Gabungan Bagian',
        total: review.length || 1,
        correct,
        totalSec,
        reviewItems: review,
        onRetry: () => runSpatialAssemblySession(window.ModSpatialAssembly.buildPuzzleSet().sort(() => Math.random() - 0.5)),
        backRoute: 'spatial-assembly'
      });
    }

    function pick(optIdx) {
      if (answered) return;
      answered = true;
      showColors = true; // Auto-show color-coded seam mapping on answer!
      const p = puzzles[idx];
      const elapsed = +((Date.now() - qStart) / 1000).toFixed(1);
      const isOk = optIdx === p.correctIndex;
      if (isOk) correct++;
      const letters = ['A', 'B', 'C', 'D', 'E'];
      review.push({
        label: p.title,
        userAns: `Opsi ${letters[optIdx]}`,
        correctAns: `Opsi ${letters[p.correctIndex]}`,
        isCorrect: isOk,
        timeSec: elapsed,
        explanation: p.hint
      });
      renderQ(optIdx);
    }

    function renderQ(pickedIdx) {
      const p = puzzles[idx];
      const pct = Math.round((idx / puzzles.length) * 100);
      const letters = ['A', 'B', 'C', 'D', 'E'];

      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <div class="hud-metric"><span>Soal</span><strong>${idx + 1} / ${puzzles.length}</strong></div>
            <div class="hud-metric"><span>Benar</span><strong>${correct}</strong></div>
            <span class="tag tag-teal">${p.level}</span>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 30 ? 'warning' : ''}" id="hudTimer"><span>Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="quitSaBtn">Selesai</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage">
          <div class="q-meta-row">
            <span style="font-size:15px;font-weight:800;">Jika potongan-potongan di atas digabungkan secara tepat, bentuk utuh mana yang dihasilkan?</span>
            ${answered ? `<button class="btn btn-outline btn-sm" id="toggleColorBtn">${showColors ? '🎨 Sembunyikan Warna Potongan' : '🎨 Lihat Warna Potongan'}</button>` : ''}
          </div>

          <div class="pieces-tray">
            <div class="pieces-tray-label">Potongan Gambar di Atas (${p.pieces.length} Keping)</div>
            <div class="pieces-row">${showColors ? p.piecesHtmlColored : p.piecesHtmlPlain}</div>
          </div>

          <div class="svg-options-grid">
            ${p.options.map((svg, i) => {
              let cls = 'svg-option-card';
              if (answered) {
                if (i === p.correctIndex) cls += ' correct';
                else if (i === pickedIdx) cls += ' wrong';
              }
              const displaySvg = (answered && showColors && i === p.correctIndex) ? p.correctSvgColored : svg;
              return `<button class="${cls}" data-idx="${i}" ${answered ? 'disabled' : ''}>
                <div class="svg-box-inner">${displaySvg}</div>
                <span class="svg-opt-label">Opsi ${letters[i]}</span>
              </button>`;
            }).join('')}
          </div>

          ${answered ? `
            <div class="feedback-panel ${pickedIdx === p.correctIndex ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-title">${pickedIdx === p.correctIndex ? '✅ Presisi Spasial Tepat!' : `❌ Kurang Tepat — Jawaban Benar: Opsi ${letters[p.correctIndex]}`}</div>
              <div style="font-size:13.5px;"><strong>Analisis Geometris (${p.title}):</strong> ${p.hint}</div>
              <div style="margin-top:12px;">
                <button class="btn btn-primary btn-sm" id="nextSaBtn">${idx + 1 >= puzzles.length ? 'Lihat Hasil →' : 'Soal Berikutnya (Enter) →'}</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;

      document.getElementById('quitSaBtn').onclick = finish;
      const toggleBtn = document.getElementById('toggleColorBtn');
      if (toggleBtn) toggleBtn.onclick = () => { showColors = !showColors; renderQ(pickedIdx); };
      root.querySelectorAll('.svg-option-card').forEach((b) => (b.onclick = () => pick(Number(b.dataset.idx))));
      const nextBtn = document.getElementById('nextSaBtn');
      if (nextBtn) {
        nextBtn.onclick = () => {
          idx++;
          if (idx >= puzzles.length) return finish();
          answered = false;
          showColors = false;
          qStart = Date.now();
          renderQ();
        };
      }
    }

    setKeyHandler((e) => {
      if (answered && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        idx++;
        if (idx >= puzzles.length) return finish();
        answered = false;
        showColors = false;
        qStart = Date.now();
        renderQ();
        return;
      }
      if (!answered) {
        const map = { KeyA: 0, KeyB: 1, KeyC: 2, KeyD: 3, KeyE: 4, Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 };
        if (map[e.code] !== undefined) pick(map[e.code]);
      }
    });

    activeTimer = setInterval(() => {
      remaining--;
      const el = document.getElementById('hudTimer');
      if (el) el.querySelector('strong').textContent = formatTime(remaining);
      if (remaining <= 0) finish();
    }, 1000);

    renderQ();
  }

  // ==================== MODULE 8: PERSONALITY HUB ====================
  function renderPersonalityHub() {
    let tab = 'values'; // 'values' | 'papi' | 'sim'
    let simIdx = 0;
    let simScore = 0;
    let simAnswered = null;
    let simFinished = false;
    const qs = window.ModPersonality.SIM_QUESTIONS;

    function draw() {
      let body = '';
      if (tab === 'values') {
        body = `
          <div class="card" style="margin-bottom:18px;border-left:4px solid var(--brand-teal);">
            <div class="card-title">Strategi Inti: Psikotes Kepribadian &amp; Sikap Kerja (Analitik &amp; Teknologi)</div>
            <p class="card-desc" style="margin-top:6px;">
              Untuk peran profesional berbasis data dan teknologi, tes kepribadian menilai keseimbangan antara <strong>presisi analitis</strong>, <strong>inisiatif kepemimpinan</strong>, dan <strong>budaya kolaborasi lintas fungsi</strong>. Konsistensi jawaban jauh lebih penting daripada mencoba terlihat sempurna secara ekstrem.
            </p>
          </div>

          <h3 style="font-size:16px;font-weight:800;margin-bottom:8px;">5 Nilai Kerja Utama &amp; Arah Jawaban Tes Kepribadian</h3>
          <div class="values-grid">
            ${window.ModPersonality.CORE_VALUES.map((v) => `
              <div class="value-card" style="border-top-color:${v.color};">
                <h4>${v.id}</h4>
                <div class="en-sub">${v.en}</div>
                <p style="margin-bottom:10px;">${v.desc}</p>
                <div style="font-size:12px;background:var(--bg-subtle);padding:8px 10px;border-radius:8px;font-weight:600;color:var(--text-primary);">${v.choose}</div>
              </div>
            `).join('')}
          </div>

          <div class="card" style="background:var(--brand-amber-soft);border-color:rgba(217,119,6,0.35);">
            <div class="card-title" style="color:var(--brand-amber);">⚠️ 3 Jebakan Psikometri yang Wajib Dihindari!</div>
            <ul style="padding-left:20px;margin-top:8px;font-size:13.5px;">
              <li style="margin-bottom:6px;"><strong>Jebakan Konsistensi (Faking Detection):</strong> Pertanyaan tentang sifat yang sama akan muncul 4–6 kali dengan kalimat berbeda. Pastikan arah jawaban Anda stabil (misal: selalu konsisten analitis-kolaboratif, bukan kadang spontan kadang sangat kaku).</li>
              <li style="margin-bottom:6px;"><strong>Jebakan "Penyendiri Teknis":</strong> Di soal Forced-Choice antara "kerja sendiri menganalisis data" vs "berdiskusi lintas tim", JANGAN 100% pilih kerja sendiri. Jaga keseimbangan sekitar <strong>60% Analitis/Detail/Inovasi : 40% Kolaborasi/Kepemimpinan</strong>!</li>
              <li><strong>Jebakan Skala Kebohongan (Lie Scale):</strong> Jika muncul kalimat absolut seperti <em>"Saya tidak pernah sekali pun merasa kesal/lelah seumur hidup"</em>, jawab <strong>Tidak Setuju / Kurang Setuju</strong> agar tidak terdeteksi memanipulasi jawaban.</li>
            </ul>
          </div>
        `;
      } else if (tab === 'papi') {
        body = `
          <div class="card" style="margin-bottom:18px;">
            <div class="card-title">Matriks Target Dimensi PAPI Kostick (Analitik &amp; Kepemimpinan)</div>
            <div class="card-desc">Gunakan peta ini sebagai kompas mental saat memilih pernyataan pada tes kepribadian berbasis forced-choice atau skala Likert.</div>
            <div style="overflow-x:auto;margin-top:12px;">
              <table class="papi-table">
                <thead>
                  <tr><th>Dimensi Psikometri</th><th>Target Skor</th><th>Makna &amp; Strategi Jawaban</th></tr>
                </thead>
                <tbody>
                  ${window.ModPersonality.PAPI_MATRIX.map((r) => `
                    <tr>
                      <td><strong>${r.dim}</strong></td>
                      <td>
                        <span style="font-weight:800;font-size:12px;color:${r.color};">${r.target}</span>
                        <div class="meter-bar"><div class="meter-fill" style="width:${r.pct}%;background:${r.color};"></div></div>
                      </td>
                      <td>${r.role}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-title">Profil Big Five (OCEAN) &amp; DISC Ideal</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;margin-top:14px;">
              ${window.ModPersonality.BIG5_DISC.map((b) => `
                <div style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:10px;padding:14px;">
                  <div style="font-size:13.5px;font-weight:800;">${b.label}</div>
                  <div class="tag tag-blue" style="margin:6px 0;">${b.score}</div>
                  <div style="font-size:12.5px;color:var(--text-secondary);">${b.note}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        if (simFinished) {
          const pct = Math.round((simScore / qs.length) * 100);
          body = `
            <div class="summary-hero">
              <span class="tag ${pct >= 85 ? 'tag-green' : 'tag-amber'}">SIMULASI KEPRIBADIAN SELESAI</span>
              <div class="score-big">${pct}%</div>
              <div style="font-size:15px;font-weight:700;margin-top:6px;">Skor Keselarasan Profil Analitik &amp; Kolaboratif: ${simScore} / ${qs.length}</div>
              <p style="max-width:600px;margin:10px auto 18px;font-size:13.5px;color:var(--text-secondary);">
                ${pct >= 85 ? 'Luar biasa! Pola pilihan Anda sangat selaras dengan profil profesional analitis, kolaboratif, berintegritas, dan inovatif.' : 'Perhatikan kembali keseimbangan antara ketelitian analitis, integritas data, kerendahan hati, dan kolaborasi lintas divisi.'}
              </p>
              <button class="btn btn-primary" id="restartSimBtn">🔄 Ulangi Simulasi</button>
            </div>
          `;
        } else {
          const q = qs[simIdx];
          body = `
            <div class="question-stage">
              <div class="q-meta-row">
                <span class="tag tag-purple">${q.type}</span>
                <span style="font-family:var(--font-mono);font-size:13px;font-weight:800;">Soal ${simIdx + 1} / ${qs.length} · Skor Selaras: ${simScore}</span>
              </div>
              <div class="q-prompt" style="font-size:18px;">${q.prompt}</div>
              <div class="forced-choice-grid">
                <button class="fc-card ${simAnswered ? (q.best === 'a' ? 'correct' : simAnswered === 'a' ? 'wrong' : '') : ''}" data-pick="a" ${simAnswered ? 'disabled' : ''}>
                  <span class="tag tag-blue">Opsi A</span>
                  <div style="font-size:14.5px;font-weight:600;color:var(--text-primary);">${q.a}</div>
                </button>
                <button class="fc-card ${simAnswered ? (q.best === 'b' ? 'correct' : simAnswered === 'b' ? 'wrong' : '') : ''}" data-pick="b" ${simAnswered ? 'disabled' : ''}>
                  <span class="tag tag-teal">Opsi B</span>
                  <div style="font-size:14.5px;font-weight:600;color:var(--text-primary);">${q.b}</div>
                </button>
              </div>
              ${simAnswered ? `
                <div class="feedback-panel ${simAnswered === q.best ? 'is-correct' : 'is-wrong'}">
                  <div class="feedback-title">${simAnswered === q.best ? '✅ Selaras dengan Profil Target!' : `💡 Opsi ${q.best.toUpperCase()} Lebih Ideal secara Psikometri`}</div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
                    ${q.tags.map((t) => `<span class="tag tag-blue">${t}</span>`).join('')}
                  </div>
                  <div style="font-size:13.5px;">${q.reason}</div>
                  <div style="margin-top:12px;">
                    <button class="btn btn-primary btn-sm" id="nextSimBtn">${simIdx + 1 >= qs.length ? 'Lihat Skor Keselarasan →' : 'Soal Berikutnya →'}</button>
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }
      }

      root.innerHTML = `
        <div class="tabs-bar">
          <button class="tab-pill ${tab === 'values' ? 'active' : ''}" data-tab="values">🏛️ 5 Nilai Kerja &amp; Strategi</button>
          <button class="tab-pill ${tab === 'papi' ? 'active' : ''}" data-tab="papi">📊 PAPI Kostick, Big Five &amp; DISC</button>
          <button class="tab-pill ${tab === 'sim' ? 'active' : ''}" data-tab="sim">🧪 Simulasi 16 Soal (Forced-Choice &amp; SJT)</button>
        </div>
        ${body}
      `;

      root.querySelectorAll('.tab-pill').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; draw(); }));
      root.querySelectorAll('.fc-card').forEach((b) => {
        b.onclick = () => {
          if (simAnswered) return;
          simAnswered = b.dataset.pick;
          if (simAnswered === qs[simIdx].best) simScore++;
          draw();
        };
      });
      const nextSim = document.getElementById('nextSimBtn');
      if (nextSim) {
        nextSim.onclick = () => {
          simIdx++;
          simAnswered = null;
          if (simIdx >= qs.length) simFinished = true;
          draw();
        };
      }
      const restartSim = document.getElementById('restartSimBtn');
      if (restartSim) {
        restartSim.onclick = () => {
          simIdx = 0; simScore = 0; simAnswered = null; simFinished = false;
          draw();
        };
      }
    }
    draw();
  }

  // ==================== FULL TRYOUT SIMULATOR (7 SUBTESTS TIMED) ====================
  function renderTryoutSetup() {
    const stages = [
      { id: 'analytical', name: '1. Penalaran Analitis', count: 6, sec: 60 },
      { id: 'number-order', name: '2. Urutan Angka (Selisih Terkecil)', count: 8, sec: 60 },
      { id: 'letter-pairs', name: '3. Pasangan Huruf (Kapital vs Kecil)', count: 10, sec: 50 },
      { id: 'odd-even', name: '4. Ganjil Genap Cepat', count: 10, sec: 45 },
      { id: 'arithmetic', name: '5. Tes Hitungan & Deret', count: 5, sec: 150 },
      { id: 'hidden-patterns', name: '6. Pola Gambar (Super Advanced Hidden)', count: 5, sec: 210 },
      { id: 'spatial-assembly', name: '7. Abstraksi Non-Verbal (Gabungan Gambar)', count: 4, sec: 150 }
    ];

    root.innerHTML = `
      <div class="card" style="margin-bottom:20px;">
        <div class="card-title" style="font-size:18px;">⏱️ Simulasi Full Tryout Psikotes Online</div>
        <div class="card-desc" style="margin-top:6px;">
          Uji ketahanan fokus dan kecepatan Anda dalam <strong>7 subtes beruntun</strong> (~12 menit total, 48 soal) dengan timer per subtes dan perhitungan <strong>Skor Bersih (penalti −0,25 per salah)</strong> tanpa kunci jawaban di tengah ujian.
        </div>
        <table class="papi-table" style="margin-top:14px;">
          <thead><tr><th>Subtes</th><th>Jumlah Soal</th><th>Batas Waktu</th></tr></thead>
          <tbody>
            ${stages.map((s) => `<tr><td><strong>${s.name}</strong></td><td>${s.count} soal</td><td style="font-family:var(--font-mono)">${formatTime(s.sec)}</td></tr>`).join('')}
          </tbody>
        </table>
        <div style="margin-top:20px;">
          <button class="btn btn-primary btn-lg" id="launchTryoutBtn" style="width:100%;">🚀 Mulai Simulasi Full Tryout Sekarang</button>
        </div>
      </div>
    `;

    document.getElementById('launchTryoutBtn').onclick = () => runFullTryout(stages);
  }

  function runFullTryout(stages) {
    clearRuntime();
    let stageIdx = 0;
    let qIdx = 0;
    let stageQuestions = [];
    let remaining = 0;
    const stageResults = [];
    let stageCorrect = 0;
    let stageAnswered = 0;
    let stageStart = Date.now();

    function buildStageQuestions(st) {
      if (st.id === 'analytical') return Array.from({ length: st.count }, () => window.ModAnalytical.generateQuestion('campuran'));
      if (st.id === 'number-order') return Array.from({ length: st.count }, () => window.ModNumberOrder.generateQuestion({ rule: 'smallest', itemType: 'num_med' }));
      if (st.id === 'letter-pairs') return Array.from({ length: st.count }, () => window.ModLetterPairs.generateQuestion({ cols: 4, tricky: true }));
      if (st.id === 'odd-even') return Array.from({ length: st.count }, () => window.ModOddEven.generateQuestion('medium'));
      if (st.id === 'arithmetic') return Array.from({ length: st.count }, () => window.ModArithmetic.generateQuestion('all'));
      if (st.id === 'hidden-patterns') {
        const superPool = window.ModHiddenPatterns.buildPuzzleBank().filter((p) => p.tier === 'super').sort(() => Math.random() - 0.5);
        return superPool.slice(0, st.count);
      }
      if (st.id === 'spatial-assembly') {
        return window.ModSpatialAssembly.buildPuzzleSet().sort(() => Math.random() - 0.5).slice(0, st.count);
      }
      return [];
    }

    function startStage() {
      clearRuntime();
      if (stageIdx >= stages.length) return finishTryout();
      const st = stages[stageIdx];
      stageQuestions = buildStageQuestions(st);
      qIdx = 0;
      stageCorrect = 0;
      stageAnswered = 0;
      remaining = st.sec;
      stageStart = Date.now();

      activeTimer = setInterval(() => {
        remaining--;
        const el = document.getElementById('hudTimer');
        if (el) {
          el.querySelector('strong').textContent = formatTime(remaining);
          el.classList.toggle('warning', remaining <= 12);
        }
        if (remaining <= 0) endStage();
      }, 1000);

      renderStageQ();
    }

    function endStage() {
      clearRuntime();
      const st = stages[stageIdx];
      const elapsed = (Date.now() - stageStart) / 1000;
      const wrong = stageAnswered - stageCorrect;
      const net = Math.max(0, +(stageCorrect - wrong * 0.25).toFixed(2));
      stageResults.push({
        name: st.name,
        total: st.count,
        answered: stageAnswered,
        correct: stageCorrect,
        wrong,
        net,
        acc: st.count > 0 ? Math.round((stageCorrect / st.count) * 100) : 0,
        elapsed: elapsed.toFixed(1)
      });
      stageIdx++;
      if (stageIdx >= stages.length) {
        finishTryout();
      } else {
        // Brief transition screen between subtests
        const nextSt = stages[stageIdx];
        root.innerHTML = `
          <div class="question-stage" style="text-align:center;padding:40px 24px;">
            <span class="tag tag-green">Subtes ${stageIdx} Selesai</span>
            <h2 style="margin:12px 0 8px;font-size:22px;">Berikutnya: ${nextSt.name}</h2>
            <p style="color:var(--text-secondary);margin-bottom:22px;">${nextSt.count} soal · Batas waktu ${formatTime(nextSt.sec)}</p>
            <button class="btn btn-primary btn-lg" id="goNextStageBtn">Mulai Subtes Berikutnya →</button>
          </div>
        `;
        document.getElementById('goNextStageBtn').onclick = startStage;
      }
    }

    function recordAndAdvance(isOk) {
      stageAnswered++;
      if (isOk) stageCorrect++;
      qIdx++;
      if (qIdx >= stageQuestions.length) endStage();
      else renderStageQ();
    }

    function renderStageQ() {
      const st = stages[stageIdx];
      const q = stageQuestions[qIdx];
      const pct = Math.round((qIdx / st.count) * 100);
      const letters = ['A', 'B', 'C', 'D', 'E'];
      let inner = '';

      if (st.id === 'analytical') {
        inner = `
          <div style="background:var(--bg-subtle);padding:16px 20px;border-radius:12px;font-size:17px;font-weight:700;margin-bottom:14px;">${q.statement}</div>
          <div class="q-prompt">${q.question}</div>
          <div class="options-list">
            ${q.options.map((o, i) => `<button class="option-btn" data-ok="${i === q.correctIndex ? 1 : 0}"><span class="option-key">${letters[i]}</span>${o}</button>`).join('')}
          </div>
        `;
      } else if (st.id === 'number-order') {
        inner = `
          <div style="text-align:center;font-weight:700;color:var(--text-secondary);">Klik angka dengan <strong>SELISIH TERKECIL</strong> dari angka tengah:</div>
          <div class="number-trio">
            ${q.displayLabels.map((lbl, i) => `<button class="number-tile" data-ok="${i === q.correctIndex ? 1 : 0}">${lbl}</button>`).join('')}
          </div>
        `;
      } else if (st.id === 'letter-pairs') {
        inner = `
          <div style="text-align:center;font-weight:700;color:var(--text-secondary);">Hitung berapa pasangan huruf yang <strong>SAMA</strong>:</div>
          <div class="letter-pairs-board">
            ${q.pairs.map((p) => `<div class="letter-col"><div class="letter-top">${p.upper}</div><div class="letter-divider"></div><div class="letter-bottom">${p.lower}</div></div>`).join('')}
          </div>
          <div class="digit-choice-row">
            ${[0,1,2,3,4].map((n) => `<button class="digit-btn" data-ok="${n === q.correctCount ? 1 : 0}">${n}</button>`).join('')}
          </div>
        `;
      } else if (st.id === 'odd-even') {
        inner = `
          <div style="text-align:center;font-weight:700;color:var(--text-secondary);">Hasilnya GANJIL atau GENAP?</div>
          <div class="parity-expression">${q.expr}</div>
          <div class="parity-buttons">
            <button class="big-choice-btn" data-ok="${q.correctAnswer === 'GANJIL' ? 1 : 0}">GANJIL</button>
            <button class="big-choice-btn" data-ok="${q.correctAnswer === 'GENAP' ? 1 : 0}">GENAP</button>
          </div>
        `;
      } else if (st.id === 'arithmetic') {
        inner = `
          <div class="q-meta-row"><span class="tag tag-blue">${q.category}</span></div>
          <div class="q-prompt">${q.prompt}</div>
          <div class="options-list">
            ${q.options.map((o, i) => `<button class="option-btn" data-ok="${i === q.correctIndex ? 1 : 0}"><span class="option-key">${letters[i]}</span>${o}</button>`).join('')}
          </div>
        `;
      } else if (st.id === 'hidden-patterns') {
        const vis = q.format === 'matrix'
          ? `<div class="matrix-3x3">${q.frames.map((s) => `<div class="pattern-frame">${s}</div>`).join('')}<div class="pattern-frame mystery">?</div></div>`
          : `<div class="pattern-sequence-row">${q.frames.map((s) => `<div class="pattern-frame">${s}</div><span class="seq-arrow">→</span>`).join('')}<div class="pattern-frame mystery">?</div></div>`;
        inner = `
          <div style="font-weight:800;margin-bottom:8px;">Pilih gambar yang tepat melengkapi pola tersembunyi berikut:</div>
          ${vis}
          <div class="svg-options-grid">
            ${q.options.map((s, i) => `<button class="svg-option-card" data-ok="${i === q.correctIndex ? 1 : 0}"><div class="svg-box-inner">${s}</div><span class="svg-opt-label">${letters[i]}</span></button>`).join('')}
          </div>
        `;
      } else if (st.id === 'spatial-assembly') {
        inner = `
          <div style="font-weight:800;margin-bottom:8px;">Pilih hasil gabungan yang tepat dari potongan di atas:</div>
          <div class="pieces-tray"><div class="pieces-row">${q.piecesHtmlPlain}</div></div>
          <div class="svg-options-grid">
            ${q.options.map((s, i) => `<button class="svg-option-card" data-ok="${i === q.correctIndex ? 1 : 0}"><div class="svg-box-inner">${s}</div><span class="svg-opt-label">${letters[i]}</span></button>`).join('')}
          </div>
        `;
      }

      root.innerHTML = `
        <div class="quiz-hud">
          <div class="hud-group">
            <span class="tag tag-rose">UJIAN TRYOUT</span>
            <div class="hud-metric"><span>${st.name}</span><strong>Soal ${qIdx + 1} / ${st.count}</strong></div>
          </div>
          <div class="hud-group">
            <div class="hud-metric hud-timer ${remaining <= 12 ? 'warning' : ''}" id="hudTimer"><span>Sisa Waktu</span><strong>${formatTime(remaining)}</strong></div>
            <button class="btn btn-outline btn-sm" id="skipStageBtn">Akhiri Subtes</button>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <div class="question-stage">${inner}</div>
      `;

      document.getElementById('skipStageBtn').onclick = endStage;
      root.querySelectorAll('[data-ok]').forEach((btn) => {
        btn.onclick = () => recordAndAdvance(btn.dataset.ok === '1');
      });
    }

    function finishTryout() {
      clearRuntime();
      const totalQ = stageResults.reduce((a, r) => a + r.total, 0);
      const totalC = stageResults.reduce((a, r) => a + r.correct, 0);
      const totalSec = stageResults.reduce((a, r) => a + Number(r.elapsed), 0);
      const overallAcc = totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 0;

      window.QuizStore.recordSession({
        moduleId: 'tryout',
        moduleName: 'Full Tryout 7 Subtes',
        total: totalQ,
        correct: totalC,
        avgTimeSec: totalQ > 0 ? totalSec / totalQ : 0,
        mode: 'Simulasi Ujian'
      });
      updateTopStats();

      // Find weakest subtest for recommendation
      const sortedWeak = stageResults.slice().sort((a, b) => a.acc - b.acc);
      const weakest = sortedWeak[0];

      root.innerHTML = `
        <div class="summary-hero">
          <span class="tag ${overallAcc >= 80 ? 'tag-green' : overallAcc >= 60 ? 'tag-amber' : 'tag-rose'}">LAPORAN FULL TRYOUT PSIKOTES</span>
          <div class="score-big">${overallAcc}%</div>
          <div style="font-size:15px;font-weight:700;margin-top:6px;">Total Benar: ${totalC} / ${totalQ} Soal · Total Waktu: ${formatTime(totalSec)}</div>
          ${weakest ? `<p style="margin-top:10px;font-size:13.5px;color:var(--text-secondary);">🎯 Rekomendasi fokus latihan berikutnya: <strong>${weakest.name}</strong> (akurasi ${weakest.acc}%).</p>` : ''}
          <div style="margin-top:18px;display:flex;justify-content:center;gap:10px;">
            <button class="btn btn-primary" id="reTryoutBtn">🔄 Ulangi Tryout</button>
            <button class="btn btn-outline" id="toDashBtn">🏠 Kembali ke Dashboard</button>
          </div>
        </div>
        <div class="card">
          <div class="card-title">Rincian Skor per Subtes</div>
          <table class="papi-table" style="margin-top:10px;">
            <thead><tr><th>Subtes</th><th>Benar</th><th>Salah</th><th>Akurasi</th><th>Skor Bersih GIA</th><th>Durasi</th></tr></thead>
            <tbody>
              ${stageResults.map((r) => `
                <tr>
                  <td><strong>${r.name}</strong></td>
                  <td>${r.correct} / ${r.total}</td>
                  <td>${r.wrong}</td>
                  <td><span class="tag ${r.acc >= 80 ? 'tag-green' : r.acc >= 60 ? 'tag-amber' : 'tag-rose'}">${r.acc}%</span></td>
                  <td style="font-family:var(--font-mono)">${r.net}</td>
                  <td style="font-family:var(--font-mono)">${r.elapsed}s</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      document.getElementById('reTryoutBtn').onclick = () => runFullTryout(stages);
      document.getElementById('toDashBtn').onclick = () => navigate('dashboard');
    }

    startStage();
  }

  // ==================== BOOTSTRAP ====================
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.onclick = () => navigate(btn.dataset.route);
  });

  mobileMenuBtn.onclick = () => sidebar.classList.toggle('open');

  themeToggleBtn.onclick = () => {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    const next = cur === 'dark' ? 'light' : 'dark';
    window.QuizStore.setTheme(next);
    applyTheme(next);
  };

  applyTheme(window.QuizStore.getTheme());
  navigate('dashboard');
})();
