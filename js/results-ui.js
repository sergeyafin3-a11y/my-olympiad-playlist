// Вкладка Results: серия дней, очки за всё сделанное, уровень и падающие звёздочки при входе (учитель 23.12: «как в Duolingo»).
(function () {
  var A = window.App, K = window.Streak, R = window.Results, esc = A.esc;
  var css = document.createElement("style");
  css.textContent = [
    ".rs-stars{position:fixed;top:0;left:0;right:0;bottom:0;overflow:hidden;pointer-events:none;z-index:4}",
    ".rs-stars i{position:absolute;top:-30px;font-style:normal;line-height:1;animation:rs-fall linear forwards}",
    "@keyframes rs-fall{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}8%{opacity:1}100%{transform:translate3d(var(--dx,20px),112vh,0) rotate(300deg);opacity:.9}}",
    "@media (prefers-reduced-motion:reduce){.rs-stars{display:none}}",
    ".rs-hero{margin-top:14px;border-radius:22px;padding:20px 18px;background:linear-gradient(135deg,#FF8A00,#FF3D6E);color:#1A0A00}",
    ".rs-hero.off{background:var(--card);border:1px solid var(--line);color:var(--ink)}",
    ".rs-hero .big{display:flex;align-items:baseline;gap:10px;font-family:var(--head);font-weight:800;font-size:clamp(44px,13vw,64px);line-height:1}",
    ".rs-hero .big small{font-size:20px;font-weight:700}",
    ".rs-hero p{margin-top:6px;font-size:15px;font-weight:600}",
    ".rs-week{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:14px}",
    ".rs-week span{display:grid;justify-items:center;gap:4px;font-size:12px;font-weight:700}",
    ".rs-week b{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:15px;background:rgba(0,0,0,.18)}",
    ".rs-hero.off .rs-week b{background:var(--card2)}",
    ".rs-week .on b{background:#fff;color:#FF3D6E}",
    ".rs-hero.off .rs-week .on b{background:var(--acc);color:var(--acc-ink)}",
    ".rs-week .today b{outline:2px solid currentColor;outline-offset:2px}",
    ".rs-score{margin-top:16px;border-radius:22px;padding:18px;background:var(--card);border:1px solid var(--line)}",
    ".rs-score .total{font-family:var(--head);font-weight:800;font-size:clamp(44px,13vw,64px);line-height:1;font-variant-numeric:tabular-nums}",
    ".rs-score .total small{font-size:18px;color:var(--mute);font-weight:600}",
    ".rs-lvl{display:flex;align-items:center;gap:8px;margin-top:8px;font-weight:700;font-size:17px}",
    ".rs-bar{margin-top:10px;height:10px;border-radius:999px;background:var(--card2);overflow:hidden}",
    ".rs-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#FFD23F,#FF8A00)}",
    ".rs-next{margin-top:6px;font-size:13px;color:var(--mute)}",
    ".rs-areas{display:grid;gap:8px;margin-top:14px}",
    ".rs-area{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;padding:12px 14px;border-radius:14px;background:var(--card);border:1px solid var(--line);color:var(--ink);text-decoration:none}",
    ".rs-area .ic{font-size:22px}.rs-area .t{display:block;font-weight:700}.rs-area .s{display:block;font-size:12px;color:var(--mute)}",
    ".rs-area .p{font-family:var(--head);font-weight:800;font-size:22px;font-variant-numeric:tabular-nums}",
    ".rs-area.bonus .p{color:#FF8A00}"
  ].join("\n");
  document.head.appendChild(css);

  function readJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  // Очки только за темы, которые есть в приложении сейчас: удалённые и переименованные не копятся вечно.
  function only(best, topics) {
    var ids = {}; (Array.isArray(topics) ? topics : []).forEach(function (t) { if (t && t.id) ids[t.id] = 1; });
    var out = {}; if (best && typeof best === "object") Object.keys(best).forEach(function (k) { if (ids[k]) out[k] = best[k]; });
    return out;
  }
  function inputs() {
    var lx = readJSON("olymp-lexis", {}), gr = readJSON("olymp-grammar", {}), st = readJSON("olymp-streak", {});
    return {
      ielts: A.ieltsPoints ? A.ieltsPoints() : { got: 0, max: 0, done: 0 },
      lexis: only(lx && lx.best, window.LEXIS), grammar: only(gr && gr.best, window.GRAMMAR), words: readJSON("olymp-words", []), days: st && st.days
    };
  }
  var STAR_COLORS = ["⭐", "🌟", "✨", "💫"];
  function stars() {
    var h = '<div class="rs-stars" aria-hidden="true">';
    for (var i = 0; i < 22; i++) {
      h += '<i style="left:' + (2 + Math.round(i * 4.4 + (i % 3) * 1.2)) + '%;font-size:' + (16 + (i * 7) % 16) + 'px;animation-duration:' + (3.2 + (i % 5) * .55).toFixed(2) +
        's;animation-delay:' + ((i * 0.17) % 1.6).toFixed(2) + 's;--dx:' + (((i % 2) ? 1 : -1) * (10 + (i * 5) % 40)) + 'px">' + STAR_COLORS[i % 4] + '</i>';
    }
    return h + '</div>';
  }
  function today() { return K.dayKey(new Date()); }

  // Только то, что показываем на экране: тесты зовут её напрямую.
  function page(inp, now) {
    var c = R.compute(inp), pk = inp && inp.peaks;
    if (pk) { c.areas.forEach(function (a) { a.points = Math.max(a.points, +pk[a.id] || 0); }); c.bonus = Math.max(c.bonus, +pk.bonus || 0); c.total = c.bonus; c.areas.forEach(function (a) { c.total += a.points; }); }
    var lv = R.level(c.total), days = (inp && Array.isArray(inp.days)) ? inp.days : [];
    var n = K.current({ days: days }, now), done = days.indexOf(now) >= 0;
    var h = stars() + '<div class="tabtop"></div><h1 style="margin-top:14px;font-size:34px;font-weight:800">My results</h1><p class="howto">Every right answer, every word and every day of practice gives you points. Practise a little every day to keep the 🔥 streak.</p>';
    h += '<div class="rs-hero' + (n > 0 ? '' : ' off') + '"><div class="big"><span aria-hidden="true">🔥</span>' + n + '<small>' + (n === 1 ? 'day' : 'days') + ' in a row</small></div>' +
      '<p>' + (done ? 'You practised today. See you tomorrow!' : n > 0 ? 'Do one task today to keep your streak alive.' : 'Do one task today to start a streak.') + '</p><div class="rs-week">' +
      R.week(days, now).map(function (d) { return '<span class="' + (d.on ? 'on' : '') + (d.today ? ' today' : '') + '"><b aria-label="' + (d.on ? 'practised' : 'no practice') + '">' + (d.on ? '✓' : '') + '</b>' + d.label + '</span>'; }).join("") + '</div></div>';
    h += '<div class="rs-score"><div class="total">⭐ ' + c.total + ' <small>points</small></div>' +
      '<div class="rs-lvl"><span aria-hidden="true">' + lv.emoji + '</span>' + esc(lv.name) + '</div>' +
      '<div class="rs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + lv.pct + '"><i style="width:' + lv.pct + '%"></i></div>' +
      '<p class="rs-next">' + (lv.next ? lv.toNext + (lv.toNext === 1 ? ' point' : ' points') + ' to ' + lv.next.emoji + ' ' + esc(lv.next.name) : 'The highest level. Legend!') + '</p></div>';
    var links = { ielts: "#/ielts", lexis: "#/lexis", grammar: "#/grammar", words: "#/words" };
    h += '<div class="rs-areas">' + c.areas.map(function (a) {
      return '<a class="rs-area" href="' + links[a.id] + '"><span class="ic" aria-hidden="true">' + a.icon + '</span><span><span class="t">' + esc(a.label) + '</span><span class="s">' + esc(a.note) + '</span></span><span class="p">' + a.points + '</span></a>';
    }).join("") + '<div class="rs-area bonus"><span class="ic" aria-hidden="true">🔥</span><span><span class="t">Daily bonus</span><span class="s">' + R.DAY_POINTS + ' points for each day you practised (' + c.days + ' so far)</span></span><span class="p">' + c.bonus + '</span></div></div>';
    return h;
  }
  A.resultsPage = page;
  A.routes.results = function () {
    var inp = inputs(), prev = readJSON("olymp-results", {});
    var kept = R.keepPeaks(prev && prev.peaks, R.compute(inp));
    try { localStorage.setItem("olymp-results", JSON.stringify({ peaks: kept.peaks })); } catch (e) {}
    inp.peaks = kept.peaks;
    return page(inp, today());
  };
})();
