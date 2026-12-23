"""Results: серия дней, очки за все занятия, уровни. Учитель 23.12: «как в Duolingo: страйк, очки за все сделанные задания,
звёздочки падают». Чистая логика — js/results.js; экран — js/results-ui.js."""
import json
import pathlib
import re
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = (ROOT / "index.html").read_text(encoding="utf-8")


def run_js(body):
    files = ["js/streak.js", "js/results.js"]
    src = "\n".join(["var window = this;"] + [(ROOT / f).read_text(encoding="utf-8") for f in files] +
                    ["JSON.stringify((function(){ var R = window.Results, K = window.Streak; " + body + "})());"])
    return json.loads(subprocess.run(["osascript", "-l", "JavaScript", "-e", src], capture_output=True, text=True, check=True).stdout)


class Levels(unittest.TestCase):
    def test_level_names_follow_points(self):
        r = run_js("""return [0, 39, 40, 119, 120, 1199, 1200, 99999].map(function(p){ var l = R.level(p); return [l.name, l.next ? l.next.name : null]; });""")
        self.assertEqual(r[0], ["Newcomer", "Explorer"])
        self.assertEqual(r[1], ["Newcomer", "Explorer"])
        self.assertEqual(r[2], ["Explorer", "Speaker"])
        self.assertEqual(r[4][0], "Speaker")
        self.assertEqual(r[6], ["Lexicon Legend", None])
        self.assertEqual(r[7], ["Lexicon Legend", None])

    def test_progress_to_next_level(self):
        r = run_js("""var a = R.level(0), b = R.level(20), c = R.level(40), d = R.level(5000); return [a.pct, a.toNext, b.pct, b.toNext, c.pct, d.pct, d.toNext];""")
        self.assertEqual(r[:2], [0, 40])
        self.assertEqual(r[2:4], [50, 20])
        self.assertEqual(r[4], 0)  # новый уровень — полоска снова с нуля
        self.assertEqual(r[5:], [100, 0])

    def test_bad_input_is_zero(self):
        r = run_js("""return [R.level(-5).name, R.level("x").name, R.level(null).name, R.level(NaN).name];""")
        self.assertEqual(r, ["Newcomer"] * 4)


class Week(unittest.TestCase):
    def test_seven_days_ending_today_with_weekday_labels(self):
        r = run_js("""return R.week(["2026-12-21", "2026-12-23", "2026-12-10"], "2026-12-23");""")
        self.assertEqual([d["key"] for d in r], ["2026-12-17", "2026-12-18", "2026-12-19", "2026-12-20", "2026-12-21", "2026-12-22", "2026-12-23"])
        self.assertEqual([d["label"] for d in r], ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"])
        self.assertEqual([d["on"] for d in r], [False, False, False, False, True, False, True])
        self.assertEqual([d["today"] for d in r], [False] * 6 + [True])

    def test_works_across_month_and_year_end(self):
        r = run_js("""return R.week([], "2027-01-02").map(function(d){ return d.key; });""")
        self.assertEqual(r[0], "2026-12-27")
        self.assertEqual(r[-1], "2027-01-02")


class Points(unittest.TestCase):
    INP = """{ielts: {got: 30, max: 60, done: 5}, lexis: {a: 8, b: 10, c: 0}, grammar: {x: 7},
              words: [{level: 0}, {level: 2}, {level: 3}, {level: 5}], days: ["2026-12-21", "2026-12-22", "2026-12-23"]}"""

    def test_points_by_area_and_total(self):
        r = run_js("var c = R.compute(%s); return [c.areas.map(function(a){ return [a.id, a.points]; }), c.bonus, c.total];" % self.INP)
        self.assertEqual(r[0], [["ielts", 30], ["lexis", 18], ["grammar", 7], ["words", 4 + 2 * 2]])
        self.assertEqual(r[1], 15, "5 очков за каждый день серии")
        self.assertEqual(r[2], 30 + 18 + 7 + 8 + 15)

    def test_every_area_has_label_icon_and_note_in_english(self):
        r = run_js("return R.compute(%s).areas;" % self.INP)
        for a in r:
            self.assertTrue(a["label"] and a["icon"] and a["note"])
            self.assertNotRegex(a["label"] + a["note"], "[А-Яа-яЁё]")
            self.assertNotRegex(a["label"] + a["note"], "(?i)olymp")

    def test_empty_and_broken_state_gives_zero(self):
        r = run_js("""return [R.compute({}).total, R.compute(null).total, R.compute({ielts: "x", lexis: [1, 2], grammar: {a: -3, b: "q", c: 99999}, words: "w", days: "d"}).total];""")
        self.assertEqual(r[:2], [0, 0])
        self.assertLessEqual(r[2], 30, "один испорченный ключ не раздувает очки")

    def test_milestones_are_in_the_pack(self):
        self.assertIn("results.js", HTML)


def page_html(inp, now):
    stub = """
      var window = this, store = {};
      var document = {createElement: function(){ return {}; }, head: {appendChild: function(){}}};
      var localStorage = {getItem: function(k){ return store[k] || null; }, setItem: function(k, v){ store[k] = v; }};
      window.App = {esc: function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }, routes: {}};
    """
    files = "".join((ROOT / f).read_text(encoding="utf-8") for f in ("js/streak.js", "js/results.js", "js/results-ui.js"))
    js = stub + files + "window.App.resultsPage(%s, %s);" % (inp, json.dumps(now))
    return subprocess.run(["osascript", "-l", "JavaScript", "-e", js], capture_output=True, text=True, check=True).stdout


class Screen(unittest.TestCase):
    INP = """{ielts: {got: 30}, lexis: {a: 8}, grammar: {x: 7}, words: [{level: 3}, {level: 0}], days: ["2026-12-21", "2026-12-22", "2026-12-23"]}"""

    def test_streak_points_level_and_week_are_shown(self):
        html = page_html(self.INP, "2026-12-23")
        self.assertIn('class="rs-hero"', html)
        self.assertRegex(html, r"🔥</span>3<small>days in a row")
        self.assertIn("You practised today", html)
        total = 30 + 8 + 7 + (2 + 2) + 15
        self.assertIn("⭐ %d <small>points" % total, html)
        self.assertIn("Explorer", html)
        self.assertEqual(html.count('aria-label="practised"'), 3)
        self.assertEqual(html.count('aria-label="no practice"'), 4)
        for area in ("IELTS lessons", "Lexis", "Grammar", "Words", "Daily bonus"):
            self.assertIn(area, html)
        self.assertIn('href="#/words"', html)

    def test_falling_stars_and_motion_setting(self):
        html = page_html(self.INP, "2026-12-23")
        self.assertEqual(html.count('<i style="left:'), 22, "22 падающие звёздочки")
        self.assertGreaterEqual(html.count("animation-duration"), 20)
        src = (ROOT / "js" / "results-ui.js").read_text(encoding="utf-8")
        self.assertIn("prefers-reduced-motion", src)

    def test_empty_state_invites_to_start(self):
        html = page_html("{}", "2026-12-23")
        self.assertIn('class="rs-hero off"', html)
        self.assertIn("Do one task today to start a streak", html)
        self.assertIn("⭐ 0 <small>points", html)
        self.assertIn("Newcomer", html)
        self.assertIn("40 points to", html)

    def test_streak_alive_but_not_done_today(self):
        html = page_html('{days: ["2026-12-22"]}', "2026-12-23")
        self.assertIn("Do one task today to keep your streak alive", html)
        self.assertRegex(html, r"🔥</span>1<small>day in a row")

    def test_screen_is_english_without_olympiad(self):
        html = page_html(self.INP, "2026-12-23")
        self.assertNotRegex(html, "[А-Яа-яЁё]")
        self.assertNotRegex(html, "(?i)olymp")
        self.assertNotIn("undefined", html)
        self.assertNotIn("NaN", html)


class Rules(unittest.TestCase):
    def test_points_never_go_down(self):
        r = run_js("""
          var a = R.compute({ielts: {got: 30}, lexis: {a: 8}, words: [{level: 3}, {level: 3}], days: ["2026-12-23"]});
          var k1 = R.keepPeaks({}, a);
          var b = R.compute({ielts: {got: 0}, lexis: {a: 5}, words: [], days: ["2026-12-23"]});  // урок стёрт, слова удалены
          var k2 = R.keepPeaks(k1.peaks, b);
          return [k1.total, k2.total, k2.peaks.ielts, k2.peaks.words, k2.peaks.lexis];""")
        self.assertEqual(r[0], 30 + 8 + 6 + 5)
        self.assertEqual(r[1], r[0], "очки не упали")
        self.assertEqual(r[2:], [30, 6, 8])

    def test_junk_words_cannot_farm_points(self):
        r = run_js("""var w = []; for (var i = 0; i < 500; i++) w.push({level: 5}); return R.compute({words: w}).areas[3].points;""")
        self.assertEqual(r, 50 + 2 * 50)

    def test_broken_saved_peaks_are_ignored(self):
        r = run_js("""var c = R.compute({ielts: {got: 3}}); return [R.keepPeaks("x", c).total, R.keepPeaks({ielts: "q", lexis: -4}, c).total, R.keepPeaks([1], c).total];""")
        self.assertEqual(r, [3, 3, 3])

    def test_only_existing_topics_count_on_the_screen(self):
        src = (ROOT / "js" / "results-ui.js").read_text(encoding="utf-8")
        self.assertIn("window.LEXIS", src)
        self.assertIn("window.GRAMMAR", src)

    def test_lesson_check_buttons_count_for_the_streak(self):
        src = (ROOT / "js" / "streak-ui.js").read_text(encoding="utf-8")
        for k in ("lscheck", "lscheckall", "lstry", "lspcheck", "tfcheck"):
            self.assertIn('"%s"' % k, src, k)


class Page(unittest.TestCase):
    def test_results_page_is_loaded_and_old_olympiad_page_is_gone(self):
        for f in ("js/results.js", "js/results-ui.js"):
            self.assertIn('src="' + f + '?v=', HTML)
        self.assertNotIn("Your points for the olympiad exam", HTML)
        self.assertNotIn('id="resetAll"', HTML)


if __name__ == "__main__":
    unittest.main()
