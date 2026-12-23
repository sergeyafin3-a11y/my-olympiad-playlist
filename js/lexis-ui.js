// IELTS lexis: слова и выражения для Reading, Writing и Speaking (Band 6–7) — словообразование, фразовые глаголы, предлоги,
// синонимы и пересказ, связки, лексика по темам. Устроено как грамматика: подсказка + 10 вопросов, плюс смешанный тест «как на олимпиаде».
// Проверка ответов — общая, из js/grammar.js; оформление правил — из стилей грамматики.
(function () {
  var A = window.App, G = window.Grammar, L = window.LEXIS || [], esc = A.esc;
  var KEY = "olymp-lexis", COLOR = "#FF9F43";
  // У каждой группы свой цвет и значок: названия тем должны быть видны с первого взгляда.
  var GROUP_STYLE = {
    "Word formation": { icon: "🧱", color: "#FF9F43" },
    "Phrasal verbs": { icon: "🧗", color: "#5B7CFF" },
    "Prepositions": { icon: "📍", color: "#2EC4D6" },
    "Collocations & idioms": { icon: "💬", color: "#C77DFF" },
    "Synonyms & paraphrase": { icon: "⭐", color: "#FFD23F" },
    "Linking & Writing": { icon: "✍️", color: "#3DDC97" },
    "Topic vocabulary": { icon: "🌍", color: "#FF7AB6" },
    "Speaking": { icon: "🗣️", color: "#FF6B6B" }
  };
  function gs(g) { return GROUP_STYLE[g] || { icon: "🔥", color: COLOR }; }
  // «Nouns: -ment, -ness…» → крупно «Nouns», мелко «-ment, -ness…»
  function titleParts(t) {
    var i = t.title.indexOf(": ");
    return i < 0 ? [t.title, ""] : [t.title.slice(0, i), t.title.slice(i + 2)];
  }
  var css = document.createElement("style");
  css.textContent = [
    ".lx-group{display:flex;align-items:center;gap:10px;margin:26px 0 4px}",
    ".lx-group .ic{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;font-size:20px;background:var(--g)}",
    ".lx-group h2{font-size:21px;font-weight:800;line-height:1.1}",
    ".lx-group small{margin-left:auto;font-size:12px;color:var(--mute);white-space:nowrap}",
    ".lx-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;margin-top:8px;padding:12px 14px;border-radius:12px;background:var(--card);border:1px solid var(--line);text-decoration:none}",
    ".lx-card:hover{border-color:var(--g)}",
    ".lx-card .num{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;font-weight:700;color:#0B0B0B;background:var(--g)}",
    ".lx-name{display:block;font-family:var(--head);font-size:17px;font-weight:700;line-height:1.2;color:var(--ink)}",
    ".lx-detail{display:block;margin-top:3px;font-size:13px;color:var(--mute);line-height:1.35}",
    ".lx-card .st{font-size:12px;color:var(--dim);white-space:nowrap}",
    ".lx-card .st.done{color:var(--acc);font-weight:700}",
    ".lx-pill{display:inline-block;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:700;color:#0B0B0B;background:var(--g)}"
  ].join("\n");
  document.head.appendChild(css);
  var GROUPS = [];
  L.forEach(function (t) { if (GROUPS.indexOf(t.group) < 0) GROUPS.push(t.group); });
  var S = { best: {}, ans: {}, checked: {}, mix: null, mixN: 20 };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  if (S.mix && Array.isArray(S.mix.qs)) S.mix = G.prune(S.mix, L); else S.mix = null;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function byId(id) { return L.filter(function (t) { return t.id === id; })[0]; }
  function answered(items, ans) { return items.filter(function (_, i) { return ans[i] != null && String(ans[i]).trim() !== ""; }).length; }

  A.routes.lexis = function (parts) {
    if (parts[1] === "t" && byId(parts[2])) return topic(byId(parts[2]));
    if (parts[1] === "mix" && S.mix && S.mix.qs.length) return mixRun();
    return overview();
  };

  function overview() {
    var h = '<div style="--c:' + COLOR + '"><div class="tabtop"></div>' +
      '<div class="album"><span class="sq" aria-hidden="true">🔥</span><div><span class="eyebrow" style="color:#DADADA">Vocabulary for IELTS</span><h1>IELTS lexis</h1><p>' + L.length + ' topics · tip + 10 questions each</p></div></div>' +
      '<p class="howto">Words and phrases for IELTS Reading, Writing and Speaking. Open a topic: read the tip, then answer <b>10 questions</b>. Or take a <b>mixed test</b> from all topics.</p>' +
      '<h2 class="list-h" style="font-size:16px">Mixed test</h2><div class="listen" style="align-items:center"><span class="muted" style="font-size:14px">Questions:</span>' + [10, 20, 30].map(function (n) { return '<button class="opt' + (S.mixN === n ? ' sel' : '') + '" data-ln="' + n + '">' + n + '</button>'; }).join("") + '<button class="bigplay" data-lstart="1">▶ Start</button></div>' +
      (S.mix && S.mix.qs.length ? '<p class="note"><a href="#/lexis/mix">Continue the last mixed test →</a></p>' : '');
    GROUPS.forEach(function (g) {
      var st = gs(g), list = L.filter(function (t) { return t.group === g; });
      h += '<div class="lx-group" style="--g:' + st.color + '"><span class="ic" aria-hidden="true">' + st.icon + '</span><h2>' + esc(g) + '</h2><small>' + list.length + (list.length === 1 ? ' topic' : ' topics') + '</small></div><div>';
      list.forEach(function (t, i) {
        var b = S.best[t.id], tp = titleParts(t);
        h += '<a class="lx-card" href="#/lexis/t/' + t.id + '" style="--g:' + st.color + '"><span class="num">' + (i + 1) + '</span><span><span class="lx-name">' + esc(tp[0]) + '</span>' + (tp[1] ? '<span class="lx-detail">' + esc(tp[1]) + '</span>' : '') + '</span><span class="st' + (b != null ? ' done' : '') + '">' + (b != null ? '✓ ' + b + ' / 10' : 'not started') + '</span></a>';
      });
      h += '</div>';
    });
    return h + '</div>';
  }

  // «Одно слово на три предложения» пишется через « / » — показываем по строкам.
  // В фразовых глаголах « / » стоит внутри подсказки «(put / off)», её не трогаем:
  // строки разбиваем, только если в вопросе несколько пропусков.
  function qText(q) {
    var e = esc(q);
    return q.split("___").length > 2 ? e.replace(/ \/ /g, "<br>") : e;
  }

  function itemHTML(scope, it, i, ans, checked, sub) {
    var a = ans[i], ok = checked ? G.check(it, a) : null;
    var h = '<div class="it' + (checked ? (ok ? ' ok' : ' no') : '') + '">' + (sub ? '<div class="topic-src">' + esc(sub) + '</div>' : '') +
      '<div class="q"><span class="n">' + (i + 1) + '.</span>' + qText(it.q) + '</div>';
    if (it.type === "choice") {
      h += '<div class="opts">' + it.opts.map(function (o, j) {
        var c = "opt";
        if (checked) { if (j === it.a) c += " right"; else if (j === a) c += " wrong"; }
        else if (j === a) c += " sel";
        return '<button class="' + c + '" data-ls="' + scope + '" data-li="' + i + '" data-lj="' + j + '"' + (checked ? ' disabled' : '') + '>' + esc(o) + '</button>';
      }).join("") + '</div>';
    } else {
      h += '<input class="inp" data-ls="' + scope + '" data-li="' + i + '" value="' + esc(a || "") + '" placeholder="your answer" autocomplete="off" autocapitalize="off" spellcheck="false"' + (checked ? ' disabled' : '') + '>';
    }
    if (checked) {
      if (!ok) h += '<div class="key">Answer: <b>' + esc(it.type === "choice" ? it.opts[it.a] : it.accept.join(" / ")) + '</b></div>';
      h += '<div class="why">' + esc(it.why) + '</div>';
    }
    return h + '</div>';
  }

  function topic(t) {
    var ans = S.ans[t.id] || {}, checked = !!S.checked[t.id], r = G.score(t.items, ans);
    var h = '<div style="--c:' + COLOR + '"><a class="back" href="#/lexis">← Lexis</a>' +
      '<div class="taskhead" style="--g:' + gs(t.group).color + '"><span class="sq" aria-hidden="true" style="background:var(--g)">' + gs(t.group).icon + '</span><div><span class="lx-pill">' + esc(t.group) + '</span><h1 style="margin-top:4px">' + esc(titleParts(t)[0]) + '</h1>' + (titleParts(t)[1] ? '<span class="lx-detail">' + esc(titleParts(t)[1]) + '</span>' : '') + '</div></div>' +
      '<div class="rule"><p class="ri">' + esc(t.rule.intro) + '</p>' +
      t.rule.blocks.map(function (b) { return '<h3>' + esc(b.h) + '</h3><div class="rtab">' + b.rows.map(function (row) { return '<div>' + esc(row[0]) + '</div><div>' + esc(row[1]) + '</div>'; }).join("") + '</div>'; }).join("") +
      (t.rule.tips && t.rule.tips.length ? '<ul class="tips">' + t.rule.tips.map(function (x) { return '<li>💡 ' + esc(x) + '</li>'; }).join("") + '</ul>' : '') + '</div>' +
      '<h2 class="list-h" style="font-size:20px">Test · 10 questions</h2><div class="items">' +
      t.items.map(function (it, i) { return itemHTML(t.id, it, i, ans, checked); }).join("") + '</div>';
    h += '<div class="actions">' + (checked ? '<button class="ghost" data-lretry="' + t.id + '">↺ Try again</button><span class="res">' + r.got + ' <small>/ 10 · best ' + S.best[t.id] + '</small></span>'
                                            : '<button class="bigplay" data-lcheck="' + t.id + '">✓ Check answers</button><span class="res"><small id="lCount">' + answered(t.items, ans) + ' / 10 answered</small></span>') + '</div>';
    return h + '</div>';
  }

  function mixItems() { return S.mix.qs.map(function (q) { var t = byId(q.topic); return t && t.items[q.i]; }); }
  function mixRun() {
    var M = S.mix, items = mixItems(), checked = !!M.checked, r = G.score(items, M.ans);
    var h = '<div style="--c:' + COLOR + '"><a class="back" href="#/lexis">← Lexis</a><h1 style="margin-top:14px;font-size:28px;font-weight:800">Mixed test · ' + items.length + '</h1><div class="items">' +
      items.map(function (it, i) { var t = byId(M.qs[i].topic); return itemHTML("mix", it, i, M.ans, checked, t.group + " · " + t.title); }).join("") + '</div>';
    if (checked) {
      var weak = {};
      items.forEach(function (it, i) { if (!G.check(it, M.ans[i])) weak[M.qs[i].topic] = (weak[M.qs[i].topic] || 0) + 1; });
      var ws = Object.keys(weak);
      if (ws.length) h += '<h2 class="list-h" style="font-size:18px">Repeat these topics</h2><div class="tracks">' + ws.map(function (id) { var t = byId(id); return '<a class="tr" href="#/lexis/t/' + id + '"><span class="i">🔥</span><span class="t">' + esc(t.title) + '</span><span class="r">' + weak[id] + ' ✗</span></a>'; }).join("") + '</div>';
    }
    h += '<div class="actions">' + (checked ? '<button class="ghost" data-lstart="1">↺ New mixed test</button><span class="res">' + r.got + ' <small>/ ' + r.max + '</small></span>'
                                            : '<button class="bigplay" data-lcheck="mix">✓ Check answers</button><span class="res"><small id="lCount">' + answered(items, M.ans) + ' / ' + items.length + ' answered</small></span>') + '</div>';
    return h + '</div>';
  }

  function ansOf(scope) { if (scope === "mix") return S.mix.ans; return (S.ans[scope] = S.ans[scope] || {}); }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.ls != null && b.dataset.lj != null) {
      var a = ansOf(b.dataset.ls), i = b.dataset.li, j = +b.dataset.lj;
      a[i] = a[i] === j ? null : j; save(); A.keepScroll(A.render); return;
    }
    if (b.dataset.lcheck) {
      var its = b.dataset.lcheck === "mix" ? mixItems() : byId(b.dataset.lcheck).items;
      if (!answered(its, ansOf(b.dataset.lcheck))) { b.textContent = "Answer at least one question"; return; }
      if (b.dataset.lcheck === "mix") S.mix.checked = true;
      else { var t = byId(b.dataset.lcheck); S.checked[t.id] = true; S.best[t.id] = Math.max(S.best[t.id] || 0, G.score(t.items, S.ans[t.id]).got); }
      save(); A.keepScroll(A.render); return;
    }
    if (b.dataset.lretry) { delete S.checked[b.dataset.lretry]; delete S.ans[b.dataset.lretry]; save(); A.keepScroll(A.render); return; }
    if (b.dataset.ln) { S.mixN = +b.dataset.ln; save(); A.keepScroll(A.render); return; }
    if (b.dataset.lstart) {
      var qs = G.mixed(L, L.map(function (t) { return t.id; }), S.mixN, Math.random);
      if (!qs.length) { b.textContent = "No questions yet"; return; }
      S.mix = { qs: qs, ans: {}, checked: false }; save();
      if (location.hash === "#/lexis/mix") { A.render(); window.scrollTo(0, 0); } else location.hash = "#/lexis/mix";
    }
  });
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.ls != null && el.tagName === "INPUT") {
      var a = ansOf(el.dataset.ls); a[el.dataset.li] = el.value; save();
      var c = document.getElementById("lCount");
      if (c) { var items = el.dataset.ls === "mix" ? mixItems() : byId(el.dataset.ls).items; c.textContent = answered(items, a) + " / " + items.length + " answered"; }
    }
  });

  A.render();
})();
