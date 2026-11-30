"""Вкладка IELTS: разговорная практика по темам IELTS Speaking (учитель 25.11.2026).

После муниципального этапа — «а-ля репетиционная разговорная практика», одна тема на урок:
сначала Success and ambition. Урок — тем же движком, что и вкладка Lesson (js/lesson-ui.js),
но уроки свои (data/ielts.js) и список свой: олимпиадные уроки там не смешиваются.
"""
import json
import pathlib
import re
import unittest

from test_lessons import ROOT, render_step

HTML = (ROOT / "index.html").read_text(encoding="utf-8")
IELTS_SRC = (ROOT / "data" / "ielts.js").read_text(encoding="utf-8") if (ROOT / "data" / "ielts.js").exists() else ""


def ielts(lesson_id, step, **kw):
    return render_step(lesson_id, step, pre=IELTS_SRC, **kw)


def data():
    out = ielts("l7", 0, expose="{lessons: window.IELTS, tasks: window.PRACTICE['ielts-1'] && window.PRACTICE['ielts-1'].all}")
    return out["exposed"]


class IeltsTab(unittest.TestCase):
    def test_tab_after_lesson_and_script_before_engine(self):
        tabs = re.findall(r'\{ href: "(#/[a-z]*)", icon: "[^"]+", label: "([^"]+)"', HTML)
        self.assertEqual(tabs[:2], [("#/lesson", "Lesson"), ("#/ielts", "IELTS")])
        self.assertIn('src="data/ielts.js?v=', HTML)
        self.assertLess(HTML.index('src="data/ielts.js?v='), HTML.index('src="js/lesson-ui.js?v='))

    def test_lists_are_separate(self):
        out = ielts("l7", 0, expose="{ielts: window.App.routes.ielts(['ielts']), lesson: window.App.routes.lesson(['lesson'])}")["exposed"]
        self.assertIn('href="#/ielts/i1"', out["ielts"])
        self.assertNotIn("#/lesson/", out["ielts"])
        self.assertNotIn("i1", re.findall(r'href="#/lesson/([^"]+)"', out["lesson"]))
        self.assertIn('href="#/lesson/l7"', out["lesson"])
        # Проверка PR 87: урок IELTS открывается только во вкладке IELTS, а не под подсвеченной вкладкой Lesson.
        typed = ielts("i1", 0, expose="window.App.routes.lesson(['lesson', 'i1'])")["exposed"]
        self.assertNotIn("Talk about anything</h1>", typed)

    def test_lesson_page_leads_back_to_ielts(self):
        out = ielts("i1", 0, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
        self.assertIn('href="#/ielts"', out)
        self.assertNotIn('href="#/lesson"', out)
        self.assertIn("Talk about anything", out)
        last = len(data()["lessons"][0]["steps"]) - 1
        end = ielts("i1", last, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
        self.assertIn('<a class="ghost" href="#/ielts"', end, "Finish ведёт в список IELTS")


class ChillTalk(unittest.TestCase):
    """Учитель 30.11: «сегодня чиловый урок… просто болтать… разные кусочки разных тем… рулетка, рандомные вопросы…
    не подготовка к IELTS… без советов, слов, грамматики, без оценки… интересно и сложно». Её картинки — warm-up."""
    ROUL = ("Roulette", "Just a minute", "Would you rather", "Devil's advocate", "Tell me about it")

    def setUp(self):
        d = data()
        self.l = [x for x in d["lessons"] if x["id"] == "i1"][0]

    def test_whole_lesson_is_a_warm_up(self):
        self.assertEqual(self.l["date"], "2026-11-30")
        self.assertEqual([s["title"] for s in self.l["steps"]], ["Warm-up", "Picture talk"] + list(self.ROUL))
        self.assertEqual(sum(s["minutes"] for s in self.l["steps"]), 60)
        self.assertFalse(any(s.get("home") for s in self.l["steps"]), "домашки нет")
        text = json.dumps(self.l, ensure_ascii=False).lower()
        for no in ("band", "grammar", "vocabulary:", "tip", "feedback", "expression"):
            self.assertNotIn(no, text, "без советов, слов, грамматики и оценки: " + no)

    def test_only_talking_blocks(self):
        for st in self.l["steps"]:
            for b in st["blocks"]:
                self.assertIn(b["type"], ("brief", "pics", "roulette", "timer", "list"), st["title"])
            html = ielts("i1", self.l["steps"].index(st), expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
            self.assertNotRegex(html, r"<textarea|<input|<select", st["title"])

    def test_roulette_in_every_game_with_many_mixed_questions(self):
        total = 0
        for st in self.l["steps"]:
            if st["title"] in self.ROUL:
                r = [b for b in st["blocks"] if b["type"] == "roulette"]
                self.assertEqual(len(r), 1, st["title"])
                self.assertGreaterEqual(len(r[0]["items"]), 10, st["title"])
                self.assertEqual(len(set(r[0]["items"])), len(r[0]["items"]), "без повторов")
                total += len(r[0]["items"])
        self.assertGreaterEqual(total, 70)

    def test_spin_shows_a_random_question_and_never_repeats_until_all_seen(self):
        k = [j for j, b in enumerate(self.l["steps"][2]["blocks"]) if b["type"] == "roulette"][0]
        items = self.l["steps"][2]["blocks"][k]["items"]
        key = "i1:2:%d" % k
        page = "window.App.routes.ielts(['ielts', 'i1'])"
        before = ielts("i1", 2, expose=page)["exposed"]
        self.assertIn('data-lsspin="%s"' % key, before)
        self.assertFalse(any(q in before for q in items), "до первого Spin вопроса нет")
        out = ielts("i1", 2, events=[["click", "lsspin", key]] * len(items), expose="{html: %s, seen: JSON.parse(localStorage.getItem('olymp-lessons')).games['%s'].seen}" % (page, key))["exposed"]
        self.assertEqual(sorted(out["seen"]), list(range(len(items))), "за один круг — каждый вопрос ровно раз")
        self.assertTrue(any(q.replace("'", "&#39;") in out["html"] or q in out["html"] for q in items))

    def test_her_pictures(self):
        imgs = [st.get("image") for st in self.l["steps"] if st.get("image")] + [self.l["cover"]]
        for st in self.l["steps"]:
            for b in st["blocks"]:
                if b["type"] == "pics":
                    imgs += [x["src"] for x in b["items"]]
        self.assertGreaterEqual(len(set(imgs)), 8)
        for src in imgs:
            self.assertRegex(src, r"^media/memes/p0[1-8]-")
            self.assertTrue((ROOT / src).exists(), src)
        self.assertEqual(self.l["steps"][0]["image"], "media/memes/p01-cake.jpg")

    def test_every_section_renders_in_english(self):
        for i in range(len(self.l["steps"])):
            html = ielts("i1", i, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
            self.assertIn("Section %d of %d" % (i + 1, len(self.l["steps"])), html)
            self.assertNotRegex(html, "[А-Яа-яЁё]")
            self.assertNotIn("undefined", html)


if __name__ == "__main__":
    unittest.main()
