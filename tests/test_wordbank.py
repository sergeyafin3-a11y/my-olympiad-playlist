"""IELTS word bank во вкладке Words (учитель 23.12: «где слова, которые я просила добавить? important → significant, essential…»).
Готовый банк — data/ielts-words.js; слова «Vocabulary pack» всех уроков попадают в него сами (js/wordbank.js)."""
import json
import pathlib
import re
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = (ROOT / "index.html").read_text(encoding="utf-8")


def run_js(body, ui=False):
    files = ["data/ielts-words.js", "data/ielts.js", "js/wordbank.js"] + (["js/wordbank-ui.js"] if ui else [])
    stub = """
      var window = this, saved = [];
      var document = {createElement: function(){ return {}; }, head: {appendChild: function(){}}, addEventListener: function(t, f){ window.__click = f; }};
      window.App = {esc: function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }, routes: {}, render: function(){}, keepScroll: function(f){ f(); },
        words: {has: function(t){ return saved.some(function(x){ return x.term.toLowerCase() === String(t).toLowerCase(); }); }, add: function(e){ saved.push(e); return true; }, pack: function(p){ window.__pack = p; }}};
      var location = {hash: ""};
    """
    src = stub + "\n".join((ROOT / f).read_text(encoding="utf-8") for f in files) + \
        "\nJSON.stringify((function(){ var WB = window.WordBank, B = window.IELTS_BANK, L = window.IELTS; " + body + "})());"
    return json.loads(subprocess.run(["osascript", "-l", "JavaScript", "-e", src], capture_output=True, text=True, check=True).stdout)


class Content(unittest.TestCase):
    def test_bank_is_big_and_every_entry_is_complete(self):
        r = run_js("""
          var bad = [], n = 0;
          B.forEach(function(s){ if (!s.id || !s.pack || !s.title || !s.icon) bad.push("section " + s.id);
            s.items.forEach(function(r){ n++;
              if (r.length < 4 || r.slice(0, 4).some(function(x){ return !x || typeof x !== "string"; })) bad.push("row " + r[0]);
              else {
                if (!/[а-яё]/i.test(r[3])) bad.push("no translation: " + r[0]);
                if (/[а-яё]/i.test(r[0] + r[1] + r[2])) bad.push("Russian in English field: " + r[0]);
                if (r[4] && /[а-яё]/i.test(r[4])) bad.push("Russian in was: " + r[0]);
                if (r[2].length < 15) bad.push("short example: " + r[0]);
              } }); });
          return {bad: bad, n: n, sections: B.length};""")
        self.assertEqual(r["bad"], [])
        self.assertGreaterEqual(r["n"], 280)
        self.assertGreaterEqual(r["sections"], 30)

    def test_no_repeats_inside_the_bank(self):
        r = run_js("""var seen = {}, dup = []; B.forEach(function(s){ s.items.forEach(function(r){ var k = r[0].toLowerCase(); if (seen[k]) dup.push(r[0]); seen[k] = 1; }); }); return dup;""")
        self.assertEqual(r, [])

    def test_the_words_the_teacher_asked_for_are_there(self):
        r = run_js("""var s = WB.sections(L, B), have = {}; s.forEach(function(x){ x.items.forEach(function(i){ have[i.e.toLowerCase()] = i; }); });
          return ["significant", "essential", "crucial", "beneficial", "detrimental", "to soar", "to plummet", "furthermore", "nevertheless", "a carbon footprint", "work-life balance", "to account for"].map(function(w){ return [w, !!have[w]]; });""")
        self.assertEqual([w for w, ok in r if not ok], [])

    def test_synonym_lists_show_the_weak_word(self):
        r = run_js("""var out = []; B.forEach(function(s){ if (s.pack === "IELTS: Useful synonyms") s.items.forEach(function(r){ if (!r[4]) out.push(r[0]); }); }); return out;""")
        self.assertEqual(r, [], "рядом со сильным словом — простое, которое оно заменяет")

    def test_every_pack_name_is_in_the_ielts_group(self):
        r = run_js("""return B.map(function(s){ return s.pack; }).filter(function(p, i, a){ return a.indexOf(p) === i; });""")
        for p in r:
            self.assertTrue(p.startswith("IELTS: "), p)


class Quality(unittest.TestCase):
    """Замечания ревью PR 117: примеры, слабые слова, переводы."""
    def test_weak_word_differs_and_no_slash_entries(self):
        r = run_js("""var bad = []; B.forEach(function(s){ s.items.forEach(function(r){ if (r[4] && r[4].toLowerCase() === r[0].toLowerCase()) bad.push("same " + r[0]); if (/ \\/ /.test(r[0])) bad.push("slash " + r[0]); }); }); return bad;""")
        self.assertEqual(r, [], "каждое выражение — отдельная карточка, без «a / b»")

    def test_same_russian_translation_is_not_used_for_two_bank_entries(self):
        r = run_js("""var by = {}, dup = []; B.forEach(function(s){ s.items.forEach(function(r){ var k = r[3].toLowerCase(); if (by[k]) dup.push(r[3] + ": " + by[k] + " / " + r[0]); by[k] = r[0]; }); }); return dup;""")
        self.assertEqual(r, [], "в тесте с переводом нельзя отличить два слова")

    def test_flashcards_start_from_a_fresh_deck_after_learn(self):
        ui = (ROOT / "js" / "vocab-ui.js").read_text(encoding="utf-8")
        self.assertRegex(ui, r"pack: function \(name\) \{[^}]*session = null")


class Logic(unittest.TestCase):
    def test_lesson_packs_flow_into_the_bank_and_repeats_are_dropped(self):
        r = run_js("""
          var s = WB.sections(L, B), all = {}, dup = [], fromLesson = 0;
          s.forEach(function(x){ if (x.from === "lesson") fromLesson += x.items.length; x.items.forEach(function(i){ var k = i.e.toLowerCase(); if (all[k]) dup.push(k); all[k] = 1; }); });
          var lessonItems = 0; L.forEach(function(l){ l.steps.forEach(function(st){ st.blocks.forEach(function(b){ if (b.type === "vocab") lessonItems += b.items.length; }); }); });
          return {dup: dup, fromLesson: fromLesson, lessonItems: lessonItems, total: WB.total(s)};""")
        self.assertEqual(r["dup"], [])
        self.assertEqual(r["fromLesson"], r["lessonItems"], "все слова паков уроков есть в банке")
        self.assertGreaterEqual(r["total"], 380)

    def test_groups_are_in_a_fixed_order_with_counts(self):
        r = run_js("""var g = WB.groups(WB.sections(L, B)); return g.map(function(x){ return [x.name, x.count, x.sections.length]; });""")
        names = [x[0] for x in r]
        self.assertEqual(names[:4], ["Opinion phrases", "Linking words", "Useful synonyms", "Topic phrases"])
        self.assertIn("Writing Task 1", names)
        self.assertIn("Phrasal verbs", names)
        for n, count, secs in r:
            self.assertGreater(count, 5, n)

    def test_entry_has_everything_the_dictionary_needs(self):
        r = run_js("""var x = WB.sections(L, B)[0].items[0]; return [WB.entry(x), x.pack];""")
        e = r[0]
        self.assertEqual(set(e), {"term", "tr", "ctx", "src", "pack"})
        self.assertTrue(e["term"] and e["tr"] and e["ctx"])
        self.assertTrue(e["pack"].startswith("IELTS: "))

    def test_vocab_block_without_title_does_not_break_the_page(self):
        r = run_js("""return WB.sections([{id: "x", title: "T", steps: [{blocks: [{type: "vocab", pack: "IELTS: Topic phrases", items: [{e: "a b", m: "m", ex: "ex", tr: "п"}]}]}]}], []).length;""")
        self.assertEqual(r, 1)

    def test_broken_input_does_not_crash(self):
        r = run_js("""return [WB.sections(null, null).length, WB.sections([{id: "x", title: "t", steps: [{blocks: [{type: "vocab"}]}]}], []).length, WB.groups([]).length];""")
        self.assertEqual(r, [0, 0, 0])


class Screen(unittest.TestCase):
    def test_overview_and_list_and_buttons(self):
        r = run_js("""
          var A = window.App, ov = A.wordBankPage(["words", "bank"]), card = A.wordBankCard();
          var id = WB.sections(L, B)[0].id, sec = A.wordBankPage(["words", "bank", id]);
          var n0 = saved.length; var btn = {dataset: {wball: id}, closest: function(){ return btn; }}; window.__click({target: btn});
          var after = A.wordBankPage(["words", "bank", id]);
          var one = WB.sections(L, B)[1].id, b2 = {dataset: {wbadd: one + ":0"}, closest: function(){ return b2; }}; window.__click({target: b2});
          var learn = {dataset: {wblearn: id}, closest: function(){ return learn; }}; window.__click({target: learn});
          return {card: card, ov: ov, sec: sec, added: saved.length - n0, after: after, hash: location.hash, pack: window.__pack, first: saved[0]};""", ui=True)
        self.assertIn('href="#/words/bank"', r["card"])
        self.assertIn("IELTS word bank", r["ov"])
        self.assertIn("Useful synonyms", r["ov"])
        self.assertIn("data-wball=", r["sec"])
        self.assertIn("data-wbadd=", r["sec"])
        self.assertGreater(r["added"], 5, "«Add all» добавляет весь список")
        self.assertIn("All saved in My words", r["after"])
        self.assertEqual(r["hash"], "#/words/cards")
        self.assertTrue(r["pack"].startswith("IELTS: "))
        self.assertEqual(r["first"]["src"], "bank")

    def test_screen_text_is_english_apart_from_translations(self):
        r = run_js("""var A = window.App; return [A.wordBankPage(["words", "bank"]), A.wordBankCard()];""", ui=True)
        for html in r:
            self.assertNotRegex(html, "[А-Яа-яЁё]")
            self.assertNotIn("undefined", html)

    def test_page_loads_bank_and_words_tab_shows_the_card(self):
        for f in ("data/ielts-words.js", "js/wordbank.js", "js/wordbank-ui.js"):
            self.assertIn('src="' + f + '?v=', HTML)
        ui = (ROOT / "js" / "vocab-ui.js").read_text(encoding="utf-8")
        self.assertIn("A.wordBankCard", ui)
        self.assertIn('parts[1] === "bank"', ui)
        self.assertNotIn("open any task in <b>Exam</b>", ui)


if __name__ == "__main__":
    unittest.main()
