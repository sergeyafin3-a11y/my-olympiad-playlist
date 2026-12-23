// Результаты: очки за все занятия, уровни и неделя серии. Чистые функции без DOM — их гоняют тесты (tests/test_results.py).
// Очки: верные ответы в заданиях уроков IELTS, лучший счёт по каждой теме Lexis и Grammar, слова в словарике
// (1 за слово, ещё 2, когда выучено) и 5 очков за каждый день серии.
(function () {
  var LEVELS = [
    { min: 0, name: "Newcomer", emoji: "🌱" },
    { min: 40, name: "Explorer", emoji: "🧭" },
    { min: 120, name: "Speaker", emoji: "🗣️" },
    { min: 250, name: "Word hunter", emoji: "🏹" },
    { min: 450, name: "Band climber", emoji: "🧗" },
    { min: 750, name: "Fluent", emoji: "🌊" },
    { min: 1200, name: "Lexicon Legend", emoji: "👑" }
  ];
  var DAY_POINTS = 5, LEARNED_LEVEL = 3, TOPIC_MAX = 10, WORDS_CAP = 50, WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function num(x) { x = +x; return isFinite(x) && x > 0 ? x : 0; }

  function level(points) {
    var p = Math.floor(num(points)), i = 0;
    LEVELS.forEach(function (l, j) { if (p >= l.min) i = j; });
    var cur = LEVELS[i], nxt = LEVELS[i + 1] || null;
    return {
      name: cur.name, emoji: cur.emoji, min: cur.min, index: i, next: nxt ? { name: nxt.name, emoji: nxt.emoji, min: nxt.min } : null,
      pct: nxt ? Math.floor((p - cur.min) * 100 / (nxt.min - cur.min)) : 100, toNext: nxt ? nxt.min - p : 0
    };
  }

  // Семь дней, последний — сегодня. Названия дней недели считаем по UTC-полудню, чтобы не зависеть от пояса.
  function week(days, today) {
    var set = {}; (Array.isArray(days) ? days : []).forEach(function (d) { set[d] = 1; });
    var out = [], K = window.Streak;
    for (var i = 6; i >= 0; i--) {
      var key = K.shift(today, -i), p = key.split("-");
      out.push({ key: key, label: WD[new Date(Date.UTC(+p[0], +p[1] - 1, +p[2], 12)).getUTCDay()], on: !!set[key], today: i === 0 });
    }
    return out;
  }

  function sumBest(map) {
    var t = 0;
    if (map && typeof map === "object" && !Array.isArray(map)) Object.keys(map).forEach(function (k) { t += Math.min(TOPIC_MAX, num(map[k])); });
    return t;
  }

  function compute(inp) {
    inp = inp && typeof inp === "object" ? inp : {};
    var ielts = inp.ielts && typeof inp.ielts === "object" ? Math.floor(num(inp.ielts.got)) : 0;
    var words = Array.isArray(inp.words) ? inp.words : [];
    var learned = words.filter(function (w) { return w && num(w.level) >= LEARNED_LEVEL; }).length;
    var days = Array.isArray(inp.days) ? inp.days.filter(function (d) { return typeof d === "string"; }).length : 0;
    var areas = [
      { id: "ielts", label: "IELTS lessons", icon: "🗣️", points: ielts, note: "right answers in the lesson tasks" },
      { id: "lexis", label: "Lexis", icon: "🔥", points: sumBest(inp.lexis), note: "your best score in each topic" },
      { id: "grammar", label: "Grammar", icon: "📐", points: sumBest(inp.grammar), note: "your best score in each topic" },
      { id: "words", label: "Words", icon: "💗", points: Math.min(words.length, WORDS_CAP) + 2 * Math.min(learned, WORDS_CAP), note: "1 for each word, +2 when you know it (up to 50 words)" }
    ];
    var bonus = days * DAY_POINTS, total = bonus;
    areas.forEach(function (a) { total += a.points; });
    return { areas: areas, bonus: bonus, total: total, days: days, words: words.length, learned: learned };
  }

  // Очки не уменьшаются: стёртый урок, удалённое слово или ошибка в квизе не отнимают заработанное.
  // prev — прежние рекорды {id: очки}; возвращает новые рекорды и итог по ним.
  function keepPeaks(prev, c) {
    prev = prev && typeof prev === "object" && !Array.isArray(prev) ? prev : {};
    var peaks = {}, total = 0;
    c.areas.concat([{ id: "bonus", points: c.bonus }]).forEach(function (a) {
      peaks[a.id] = Math.max(num(prev[a.id]), a.points); total += peaks[a.id];
    });
    return { peaks: peaks, total: total };
  }

  window.Results = { LEVELS: LEVELS, DAY_POINTS: DAY_POINTS, level: level, week: week, compute: compute, keepPeaks: keepPeaks };
})();
