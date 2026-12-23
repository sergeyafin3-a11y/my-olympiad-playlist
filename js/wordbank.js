// Банк слов IELTS: чистая логика без DOM (тесты — tests/test_wordbank.py).
// Списки берутся из двух мест: data/ielts-words.js (готовый банк) и «Vocabulary pack» каждого урока IELTS —
// новый урок пополняет банк сам. Слово из урока, которое уже есть в банке, показывается один раз (версия урока).
(function () {
  var ORDER = ["Opinion phrases", "Linking words", "Useful synonyms", "Topic phrases", "Collocations", "Phrasal verbs", "Writing Task 1", "Idioms", "Words from texts"];
  var ICON = { "Opinion phrases": "💬", "Linking words": "🔗", "Useful synonyms": "⭐", "Topic phrases": "🌍", "Collocations": "🧱", "Phrasal verbs": "🧗", "Writing Task 1": "📊", "Idioms": "🎭", "Words from texts": "📖" };

  function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, " ").trim(); }
  function shortName(pack) { var i = String(pack).indexOf(": "); return i < 0 ? String(pack) : String(pack).slice(i + 2); }
  function item(row, pack) {
    return { e: row[0], m: row[1], ex: row[2], tr: row[3], was: row[4] || "", pack: pack };
  }

  // Все списки: сначала из уроков (по порядку уроков), потом готовый банк. Повторы по выражению убираем.
  function sections(lessons, bank) {
    var seen = {}, out = [];
    function take(list, from) {
      list.forEach(function (s) {
        var items = s.items.filter(function (x) { var k = norm(x.e); if (!k || seen[k]) return false; seen[k] = 1; return true; });
        if (items.length) out.push({ id: s.id, pack: s.pack, group: shortName(s.pack), icon: s.icon, title: s.title, from: from, items: items });
      });
    }
    var fromLessons = [];
    (Array.isArray(lessons) ? lessons : []).forEach(function (l) {
      (l.steps || []).forEach(function (st, i) {
        (st.blocks || []).forEach(function (b, k) {
          if (b.type !== "vocab" || !b.pack || !Array.isArray(b.items)) return;
          fromLessons.push({ id: "L-" + l.id + "-" + i + "-" + k, pack: b.pack, icon: ICON[shortName(b.pack)] || "📘", title: String(b.title || "Words").replace(/^\S+\s/, "") + " · " + (l.title || l.id),
            items: b.items.map(function (x) { return { e: x.e, m: x.m, ex: x.ex, tr: x.tr, was: x.was || "", pack: b.pack }; }) });
        });
      });
    });
    take(fromLessons, "lesson");
    take((Array.isArray(bank) ? bank : []).map(function (s) { return { id: s.id, pack: s.pack, icon: s.icon, title: s.title, items: s.items.map(function (r) { return item(r, s.pack); }) }; }), "bank");
    return out;
  }

  function groups(secs) {
    var by = {}, names = [];
    secs.forEach(function (s) { if (!by[s.group]) { by[s.group] = { name: s.group, pack: s.pack, icon: ICON[s.group] || "📘", sections: [], count: 0 }; names.push(s.group); } by[s.group].sections.push(s); by[s.group].count += s.items.length; });
    names.sort(function (a, b) { var x = ORDER.indexOf(a), y = ORDER.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y) || (a < b ? -1 : 1); });
    return names.map(function (n) { return by[n]; });
  }

  function entry(x, sectionTitle) { return { term: x.e, tr: x.tr, ctx: x.ex, src: "bank", pack: x.pack }; }
  function total(secs) { return secs.reduce(function (n, s) { return n + s.items.length; }, 0); }

  window.WordBank = { ORDER: ORDER, ICON: ICON, shortName: shortName, sections: sections, groups: groups, entry: entry, total: total };
})();
