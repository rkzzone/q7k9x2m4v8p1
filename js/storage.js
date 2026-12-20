/* Storage & Analytics Engine for Psikotes Practice Suite */
(function () {
  const STORAGE_KEY = 'q7k9x2_psikotes_v1';

  const DEFAULT_STATE = {
    theme: 'light',
    history: [], // { id, moduleId, moduleName, date, total, correct, wrong, avgTimeSec, giaNetScore, mode }
    moduleBest: {}, // moduleId -> { bestAcc, bestSpeed, attempts, totalQuestions, totalCorrect }
    personalityScore: null
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function recordSession(entry) {
    const state = loadState();
    const acc = entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0;
    const wrong = entry.total - entry.correct;
    const penaltyRate = entry.penaltyRate || 0.25;
    const giaNet = Math.max(0, +(entry.correct - wrong * penaltyRate).toFixed(2));

    const record = {
      id: Date.now(),
      moduleId: entry.moduleId,
      moduleName: entry.moduleName,
      date: new Date().toISOString(),
      total: entry.total,
      correct: entry.correct,
      wrong: wrong,
      accuracy: acc,
      avgTimeSec: +entry.avgTimeSec.toFixed(2),
      giaNetScore: giaNet,
      mode: entry.mode || 'Latihan'
    };

    state.history.unshift(record);
    if (state.history.length > 80) state.history.length = 80;

    const prev = state.moduleBest[entry.moduleId] || {
      bestAcc: 0,
      bestSpeed: 999,
      attempts: 0,
      totalQuestions: 0,
      totalCorrect: 0
    };
    prev.attempts += 1;
    prev.totalQuestions += entry.total;
    prev.totalCorrect += entry.correct;
    if (acc > prev.bestAcc) prev.bestAcc = acc;
    if (entry.avgTimeSec > 0 && entry.avgTimeSec < prev.bestSpeed) {
      prev.bestSpeed = +entry.avgTimeSec.toFixed(2);
    }
    state.moduleBest[entry.moduleId] = prev;

    saveState(state);
    return record;
  }

  function getOverallStats() {
    const state = loadState();
    let totalQ = 0;
    let totalC = 0;
    let speedSum = 0;
    let speedCount = 0;

    state.history.forEach((h) => {
      totalQ += h.total;
      totalC += h.correct;
      if (h.avgTimeSec > 0) {
        speedSum += h.avgTimeSec;
        speedCount += 1;
      }
    });

    return {
      sessions: state.history.length,
      totalQuestions: totalQ,
      overallAccuracy: totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 0,
      avgSpeed: speedCount > 0 ? (speedSum / speedCount).toFixed(1) : '—',
      moduleBest: state.moduleBest,
      recentHistory: state.history.slice(0, 10)
    };
  }

  function resetAll() {
    const state = loadState();
    const keepTheme = state.theme;
    const fresh = JSON.parse(JSON.stringify(DEFAULT_STATE));
    fresh.theme = keepTheme;
    saveState(fresh);
  }

  function setTheme(theme) {
    const state = loadState();
    state.theme = theme;
    saveState(state);
  }

  function getTheme() {
    return loadState().theme || 'light';
  }

  window.QuizStore = {
    loadState,
    saveState,
    recordSession,
    getOverallStats,
    resetAll,
    setTheme,
    getTheme
  };
})();
