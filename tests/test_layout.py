"""Навигация: разделы переключаются вкладками внизу, а не лежат одним списком на главной."""
import pathlib
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parent.parent
HTML = (ROOT / "index.html").read_text(encoding="utf-8")


class Tabs(unittest.TestCase):
    def test_tab_bar_lists_every_section_in_order(self):
        tabs = re.findall(r'\{ href: "(#/[a-z]*)", icon: "[^"]+", label: "([^"]+)"', HTML)
        self.assertEqual([t[0] for t in tabs], ["#/ielts", "#/lexis", "#/grammar", "#/words", "#/results"])
        self.assertIn('class="tabbar"', HTML)

    def test_olympiad_tabs_are_gone_and_home_opens_ielts(self):
        # Учитель 23.12: в олимпиаде дальше не прошла — вкладки Exam и Lesson убраны с сайта (архив: git-тег olympiad-archive-2026-12-23).
        self.assertNotIn('label: "Exam"', HTML)
        self.assertNotIn('label: "Lesson"', HTML)
        self.assertIn('ROUTES.ielts ? ROUTES.ielts(["ielts"])', HTML, "пустой адрес открывает IELTS")
        for gone in ("data/variant", "data/lessons.js", "data/howto", "data/explain", "data/practice-mun", "data/warmups", "js/warmup-ui"):
            self.assertNotIn('src="' + gone, HTML)
        for f in ("data/lessons.js", "data/variant.js", "js/warmup-ui.js"):
            self.assertFalse((ROOT / f).exists(), f)
        self.assertFalse(list((ROOT / "media").glob("*.mp3")), "олимпиадное аудио убрано")

    def test_home_no_longer_stacks_practice_sections(self):
        self.assertNotIn('<h2 class="list-h">Practice</h2>', HTML)

    def test_bottom_bars_stack_above_the_tab_bar(self):
        # плеер и полоса «Check answers» не должны прятаться под вкладками
        self.assertIn("--tabbar", HTML)
        player = re.search(r"\.player\{[^}]*\}", HTML).group(0)
        actions = re.search(r"\.actions\{[^}]*\}", HTML).group(0)
        self.assertIn("var(--tabbar)", player)
        self.assertIn("var(--dock)", actions)


if __name__ == "__main__":
    unittest.main()
