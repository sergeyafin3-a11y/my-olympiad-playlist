"""IELTS lexis: синонимы и пересказ, связки и Writing, лексика по темам, Speaking, словообразование, фразовые глаголы, предлоги, идиомы.
Учитель 23.12: олимпиады больше нет, лексики мало — добавить IELTS-темы."""
import json
import pathlib
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILES = ["lexis-ielts", "lexis-wf", "lexis-pv", "lexis-wp"]
GROUPS = {"Synonyms & paraphrase", "Linking & Writing", "Topic vocabulary", "Speaking", "Word formation", "Phrasal verbs", "Prepositions", "Collocations & idioms"}


def run_js(body):
    parts = ["var window = this;", (ROOT / "js" / "check.js").read_text(encoding="utf-8")]
    parts += [(ROOT / "data" / "lexis" / (f + ".js")).read_text(encoding="utf-8") for f in FILES]
    parts += [(ROOT / "js" / "grammar.js").read_text(encoding="utf-8"),
              "JSON.stringify((function(){ var G = window.Grammar, L = window.LEXIS; " + body + "})());"]
    out = subprocess.run(["osascript", "-l", "JavaScript", "-e", "\n".join(parts)],
                         capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


class Content(unittest.TestCase):
    def test_topics_and_groups(self):
        info = run_js("return L.map(function(t){ return [t.id, t.group, t.items.length]; });")
        ids = [t[0] for t in info]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(len(info), 20)
        self.assertEqual({t[1] for t in info}, GROUPS)
        for tid, _, n in info:
            self.assertEqual(n, 10, tid)
            self.assertTrue(tid.startswith("lx-"), tid)

    def test_every_item_is_answerable_and_the_key_scores_ten(self):
        r = run_js("""
          var bad = [];
          L.forEach(function(t){
            if (!t.rule || !t.rule.intro || !t.rule.blocks.length) bad.push(t.id + ": no rule");
            t.items.forEach(function(it, i){
              if (it.type === "choice" && !(it.a >= 0 && it.a < it.opts.length)) bad.push(t.id + "#" + i);
              if (it.type === "text" && !(it.accept && it.accept.length)) bad.push(t.id + "#" + i);
              if (!it.why) bad.push(t.id + "#" + i + ": no why");
            });
            var ans = t.items.map(function(it){ return it.type === "choice" ? it.a : it.accept[0]; });
            if (G.score(t.items, ans).got !== 10) bad.push(t.id + ": key < 10");
          });
          return bad;
        """)
        self.assertEqual(r, [])

    def test_error_hunt_items_name_exactly_one_word_from_the_line(self):
        r = run_js("""
          var bad = [];
          // Формат «найди лишнее слово» встречается и в предлогах, проверяем его везде.
          L.forEach(function(t){
            t.items.forEach(function(it, i){
              if (!/^Find the extra word:/.test(it.q)) return;
              var line = it.q.replace(/^Find the extra word:\\s*/, "").toLowerCase();
              var words = line.replace(/[^a-z' -]/g, " ").split(/\\s+/);
              it.accept.forEach(function(a){ if (words.indexOf(a.toLowerCase()) < 0) bad.push(t.id + "#" + i + ": " + a); });
            });
          });
          return bad;
        """)
        self.assertEqual(r, [])


class IeltsTopics(unittest.TestCase):
    def test_ten_new_ielts_topics_with_a_rule_and_enough_typing(self):
        r = run_js("""return L.filter(function(t){ return /^lx-ielts-/.test(t.id); }).map(function(t){
          return [t.id, t.group, t.items.length, t.items.filter(function(i){ return i.type === "text"; }).length,
                  t.rule.blocks.length, (t.rule.tips || []).length]; });""")
        self.assertEqual(len(r), 10)
        for tid, group, n, texts, blocks, tips in r:
            self.assertEqual(n, 10, tid)
            self.assertGreaterEqual(texts, 2, tid)
            self.assertGreaterEqual(blocks, 2, tid)
            self.assertGreaterEqual(tips, 2, tid)
        self.assertEqual({x[1] for x in r}, {"Synonyms & paraphrase", "Linking & Writing", "Topic vocabulary", "Speaking"})

    def test_letter_hints_match_the_answers(self):
        r = run_js("""
          var bad = [];
          L.forEach(function(t){ t.items.forEach(function(it, i){
            if (it.type !== "text") return;
            var m = it.q.match(/\\b([A-Za-z])(_+)\\b/), n = it.q.match(/(\\d+) letters/);
            if (m && n && (1 + m[2].length !== +n[1] || it.accept[0].length !== +n[1])) bad.push(t.id + "#" + (i + 1)); }); });
          return bad;""")
        self.assertEqual(r, [])

    def test_choice_options_are_unique_and_answers_are_spread(self):
        r = run_js("""
          var bad = [], pos = [0, 0, 0, 0];
          L.forEach(function(t){ if (!/^lx-ielts-/.test(t.id)) return;
            t.items.forEach(function(it, i){ if (it.type !== "choice") return;
              if (it.opts.filter(function(o, k, a){ return a.indexOf(o) === k; }).length !== it.opts.length) bad.push(t.id + "#" + (i + 1)); pos[it.a]++; }); });
          return {bad: bad, pos: pos};""")
        self.assertEqual(r["bad"], [])
        total = sum(r["pos"])
        self.assertGreater(total, 50)
        for k in range(4):
            self.assertGreaterEqual(r["pos"][k], total * 0.15, "правильный ответ не должен чаще всего стоять на одном месте: %s" % r["pos"])
            self.assertLessEqual(r["pos"][k], total * 0.40, "правильный ответ не должен чаще всего стоять на одном месте: %s" % r["pos"])

    def test_no_olympiad_left_in_lexis(self):
        import re
        for f in [ROOT / "js" / "lexis-ui.js"] + sorted((ROOT / "data" / "lexis").glob("*.js")):
            src = f.read_text(encoding="utf-8").replace("olymp-lexis", "")
            self.assertNotRegex(src, r"(?i)olymp", f.name)

    def test_page_loads_the_ielts_file_first(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertLess(html.index("lexis-ielts.js?v="), html.index("lexis-wf.js?v="))


class Titles(unittest.TestCase):
    def test_every_group_has_its_own_colour_and_icon(self):
        # Названия групп и тем должны быть хорошо заметны: у каждой группы свой цвет и значок.
        import re
        ui = (ROOT / "js" / "lexis-ui.js").read_text(encoding="utf-8")
        styled = set(re.findall(r'"([^"]+)": \{ icon: "[^"]+", color: "#[0-9A-Fa-f]{6}" \}', ui))
        self.assertEqual(styled, GROUPS)

    def test_topic_title_splits_into_name_and_details(self):
        ui = (ROOT / "js" / "lexis-ui.js").read_text(encoding="utf-8")
        self.assertIn('class="lx-name"', ui)
        self.assertIn('class="lx-detail"', ui)


class Page(unittest.TestCase):
    def test_page_loads_lexis(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        for f in FILES:
            self.assertIn('src="data/lexis/%s.js?v=' % f, html)
        self.assertIn('src="js/lexis-ui.js?v=', html)
        ui = (ROOT / "js" / "lexis-ui.js").read_text(encoding="utf-8")
        self.assertIn("A.routes.lexis", ui)


if __name__ == "__main__":
    unittest.main()
