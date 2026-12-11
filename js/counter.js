(function () {
  'use strict';

  const App = window.JamiaApp;

  // =========================================================================
  // APNA FIREBASE REALTIME DATABASE URL YAHAN PASTE KAREIN (trailing slash ke bina)
  // Example: 'https://jamia-id-stats-default-rtdb.asia-southeast1.firebasedatabase.app'
  // Jab tak ye khali hai, live stats bar cleanly hidden rahegi.
  // =========================================================================
  const FIREBASE_DB_URL = 'https://jamia-tul-madina-student-card-default-rtdb.asia-southeast1.firebasedatabase.app/';

  // Optional: Jab tak visits is number se upar na jayen, bar hide rakho (0 = foran dikhao)
  const MIN_VISITS_TO_SHOW = 500;

  const SESSION_VISIT_KEY = 'jtm_id_visit_counted_v1';

  function formatNumber(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function updateDom(visits, cards) {
    const bar = document.getElementById('liveStatsBar');
    const elVisits = document.getElementById('statVisits');
    const elCards = document.getElementById('statCards');
    if (!bar || !elVisits || !elCards) return;

    if (Number(visits || 0) < MIN_VISITS_TO_SHOW) {
      bar.classList.add('hidden');
      return;
    }

    elVisits.textContent = formatNumber(visits);
    elCards.textContent = formatNumber(cards);
    bar.classList.remove('hidden');
  }

  async function atomicIncrement(field, amount = 1) {
    if (!FIREBASE_DB_URL || amount <= 0) return null;
    const safeAmount = Math.min(Math.max(1, Math.floor(amount)), 500);
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/stats/${field}.json`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ '.sv': { increment: safeAmount } })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    }
  }

  async function fetchAllStats() {
    if (!FIREBASE_DB_URL) return null;
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/stats.json`);
      if (!res.ok) return null;
      const data = await res.json();
      return {
        visits: Number(data?.visits || 0),
        cardsGenerated: Number(data?.cardsGenerated || 0)
      };
    } catch {
      return null;
    }
  }

  App.counter = {
    async init() {
      if (!FIREBASE_DB_URL) return;

      const alreadyCounted = sessionStorage.getItem(SESSION_VISIT_KEY);
      if (!alreadyCounted) {
        const newVisits = await atomicIncrement('visits', 1);
        if (newVisits !== null) {
          sessionStorage.setItem(SESSION_VISIT_KEY, '1');
        }
      }

      const stats = await fetchAllStats();
      if (stats) {
        updateDom(stats.visits, stats.cardsGenerated);
      }
    },

    async trackCards(count = 1) {
      if (!FIREBASE_DB_URL || !count) return;
      const newCards = await atomicIncrement('cardsGenerated', count);
      if (newCards !== null) {
        const elCards = document.getElementById('statCards');
        if (elCards) elCards.textContent = formatNumber(newCards);
      }
    }
  };
})();