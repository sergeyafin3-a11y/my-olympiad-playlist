// Экран «IELTS word bank» во вкладке Words: списки слов по темам, добавление в «My words» по одному или целым списком.
(function () {
  var A = window.App, WB = window.WordBank, esc = A.esc, COLOR = "#FF5C9D";
  var css = document.createElement("style");
  css.textContent = [
    ".wb-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;margin-top:14px;padding:14px 16px;border-radius:16px;background:linear-gradient(135deg,#FF5C9D,#7A5CFF);color:#fff;text-decoration:none}",
    ".wb-card .ic{font-size:28px}.wb-card b{display:block;font-family:var(--head);font-size:19px}.wb-card span.s{display:block;font-size:13px;opacity:.92}.wb-card .go{font-size:22px}",
    ".wb-group{display:flex;align-items:center;gap:10px;margin:24px 0 4px}.wb-group .ic{width:38px;height:38px;border-radius:10px;display:grid;place-items:center;font-size:20px;background:var(--card2)}",
    ".wb-group h2{font-size:21px;font-weight:800;line-height:1.1}.wb-group small{margin-left:auto;font-size:12px;color:var(--mute);white-space:nowrap}",
    ".wb-sec{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;margin-top:8px;padding:12px 14px;border-radius:12px;background:var(--card);border:1px solid var(--line);color:var(--ink);text-decoration:none}",
    ".wb-sec:hover{border-color:" + COLOR + "}.wb-sec .t{display:block;font-family:var(--head);font-size:16px;font-weight:700;line-height:1.25}.wb-sec .s{display:block;margin-top:2px;font-size:12px;color:var(--mute)}",
    ".wb-sec .st{font-size:12px;color:var(--dim);white-space:nowrap}.wb-sec .st.done{color:var(--acc);font-weight:700}",
    ".wb-item{margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--card);border:1px solid var(--line)}",
    ".wb-item .e{font-family:var(--head);font-size:18px;font-weight:700}.wb-item .wtr{margin-left:8px;font-size:14px;color:" + COLOR + "}",
    ".wb-item .m{margin-top:4px;font-size:14px;color:var(--mute)}.wb-item .w{margin-top:4px;font-size:14px;color:var(--dim)}.wb-item .x{margin-top:4px;font-size:15px;font-style:italic}",
    ".wb-item .in{display:inline-block;margin-top:8px;font-size:13px;font-weight:700;color:var(--acc)}.wb-item button{margin-top:8px}",
    ".wb-top{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}"
  ].join("\n");
  document.head.appendChild(css);

  // Не запоминаем: уроки подключаются после этого файла, а списки считаются мгновенно.
  function all() { return WB.sections(window.IELTS || [], window.IELTS_BANK || []); }
  function byId(id) { return all().filter(function (s) { return s.id === id; })[0]; }
  function saved(s) { return s.items.filter(function (x) { return A.words.has(x.e); }).length; }

  // Карточка на главной странице Words.
  A.wordBankCard = function () {
    var secs = all(), n = WB.total(secs);
    return '<a class="wb-card" href="#/words/bank"><span class="ic" aria-hidden="true">📚</span><span><b>IELTS word bank</b><span class="s">' + n + ' words and phrases · synonyms, linking words, topics, idioms</span></span><span class="go" aria-hidden="true">›</span></a>';
  };

  A.wordBankPage = function (parts) {
    var s = parts[2] && byId(parts[2]);
    return s ? section(s) : overview();
  };

  function overview() {
    var secs = all(), gs = WB.groups(secs);
    var h = '<div style="--c:' + COLOR + '"><a class="back" href="#/words">← Words</a><div class="album"><span class="sq" aria-hidden="true">📚</span><div><span class="eyebrow" style="color:#DADADA">Ready-made vocabulary</span><h1>IELTS word bank</h1><p>' +
      WB.total(secs) + ' words and phrases · ' + secs.length + ' lists</p></div></div>' +
      '<p class="howto">Open a list, read the meaning and the example, and press <b>＋ Add</b>. Words you add go to <b>My words</b>, where you can learn them with flashcards, a quiz and games. New words from every lesson appear here too.</p>';
    gs.forEach(function (g) {
      var sv = 0; g.sections.forEach(function (s) { sv += saved(s); });
      h += '<div class="wb-group"><span class="ic" aria-hidden="true">' + g.icon + '</span><h2>' + esc(g.name) + '</h2><small>' + sv + ' / ' + g.count + ' saved</small></div>';
      g.sections.forEach(function (s) {
        var n = saved(s), all2 = n === s.items.length;
        h += '<a class="wb-sec" href="#/words/bank/' + esc(s.id) + '"><span><span class="t">' + (s.icon && s.from === "bank" ? s.icon + ' ' : '') + esc(s.title) + '</span><span class="s">' + s.items.length + ' ' + (s.items.length === 1 ? 'item' : 'items') +
          (s.from === "lesson" ? ' · from a lesson' : '') + '</span></span><span class="st' + (all2 ? ' done' : '') + '">' + (all2 ? '✓ all saved' : n + ' / ' + s.items.length) + '</span></a>';
      });
    });
    return h + '</div>';
  }

  function section(s) {
    var n = saved(s), left = s.items.length - n;
    var h = '<div style="--c:' + COLOR + '"><a class="back" href="#/words/bank">← IELTS word bank</a><div class="album"><span class="sq" aria-hidden="true">' + (s.icon || '📚') + '</span><div><span class="eyebrow" style="color:#DADADA">' + esc(s.group) + '</span><h1>' + esc(s.title) + '</h1><p>' +
      s.items.length + ' items · ' + n + ' saved</p></div></div><div class="wb-top">' +
      (left ? '<button class="bigplay" data-wball="' + esc(s.id) + '">＋ Add all ' + left + '</button>' : '<span class="in">✓ All saved in My words</span>') +
      '<button class="ghost" data-wblearn="' + esc(s.id) + '">▶ Add all and practise the “' + esc(s.group) + '” pack</button></div>';
    s.items.forEach(function (x, i) {
      var has = A.words.has(x.e);
      h += '<div class="wb-item"><div><span class="e">' + esc(x.e) + '</span><span class="wtr">' + esc(x.tr) + '</span></div><p class="m">' + esc(x.m) + '</p>' +
        (x.was ? '<p class="w">Instead of: <s>' + esc(x.was) + '</s></p>' : '') + '<p class="x">' + esc(x.ex) + '</p>' +
        (has ? '<span class="in">✓ In My words</span>' : '<button class="ghost" data-wbadd="' + esc(s.id) + ':' + i + '">＋ Add</button>') + '</div>';
    });
    return h + '</div>';
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button"); if (!b) return;
    var d = b.dataset || {};
    if (d.wbadd) {
      var p = d.wbadd.lastIndexOf(":"), s = byId(d.wbadd.slice(0, p)), x = s && s.items[+d.wbadd.slice(p + 1)];
      if (!x) return;
      if (!A.words.add(WB.entry(x))) { b.textContent = "Couldn’t save"; return; }
      A.keepScroll(A.render); return;
    }
    if (d.wball || d.wblearn) {
      var sec = byId(d.wball || d.wblearn); if (!sec) return;
      var failed = sec.items.filter(function (x) { return !A.words.has(x.e) && !A.words.add(WB.entry(x)); }).length;
      if (failed) { b.textContent = "Couldn’t save " + failed; return; }
      if (d.wblearn) { A.words.pack(sec.pack); location.hash = "#/words/cards"; return; }
      A.keepScroll(A.render);
    }
  });
})();
