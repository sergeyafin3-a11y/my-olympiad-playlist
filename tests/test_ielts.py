"""Вкладка IELTS: разговорная практика по темам IELTS Speaking (учитель 25.11.2026).

После муниципального этапа — «а-ля репетиционная разговорная практика», одна тема на урок:
сначала Success and ambition, с 30.11 — урок-разминка Talk about anything. Урок — тем же движком, что и вкладка Lesson (js/lesson-ui.js),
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
    # Сброс прежнего варианта урока i1 (i1rev) — только для старых сохранений; по умолчанию сохранение уже новое.
    kw.setdefault("init", {"i1rev": 2})
    return render_step(lesson_id, step, pre=IELTS_SRC, **kw)


def data():
    out = ielts("l7", 0, expose="{lessons: window.IELTS}")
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
        # Учитель 30.11, позже: Picture talk убрать — картинки только заставками разделов.
        # Учитель 30.11, ещё позже: «последним разделом… реальную часть из спикинга IELTS… все 3 задания».
        self.assertEqual([s["title"] for s in self.l["steps"]], ["Warm-up"] + list(self.ROUL) + ["IELTS Speaking"])
        self.assertEqual(sum(s["minutes"] for s in self.l["steps"]), 60)
        self.assertFalse(any(s.get("home") for s in self.l["steps"]), "домашки нет")
        self.assertGreaterEqual(self.l["steps"][-1]["minutes"], 11, "настоящий Speaking — 11–14 минут")
        text = json.dumps(self.l, ensure_ascii=False).lower()
        for no in (r"\bband\b", r"\bgrammar\b", r"\bvocabulary\b(?!\.jpg)", r"\btips?\b", r"\bfeedback\b", r"\bexpressions?\b"):
            self.assertNotRegex(text.replace("p08-my-vocabulary", ""), no, "без советов, слов, грамматики и оценки")

    def test_only_talking_blocks(self):
        for st in self.l["steps"]:
            for b in st["blocks"]:
                self.assertIn(b["type"], ("brief", "roulette", "timer", "list", "talk", "speak"), st["title"])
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
        k = [j for j, b in enumerate(self.l["steps"][1]["blocks"]) if b["type"] == "roulette"][0]
        items = self.l["steps"][1]["blocks"][k]["items"]
        key = "i1:1:%d" % k
        page = "window.App.routes.ielts(['ielts', 'i1'])"
        before = ielts("i1", 1, expose=page)["exposed"]
        self.assertIn('data-lsspin="%s"' % key, before)
        self.assertFalse(any(q in before for q in items), "до первого Spin вопроса нет")
        out = ielts("i1", 1, events=[["click", "lsspin", key]] * len(items), expose="{html: %s, seen: JSON.parse(localStorage.getItem('olymp-lessons')).games['%s'].seen}" % (page, key))["exposed"]
        self.assertEqual(sorted(out["seen"]), list(range(len(items))), "за один круг — каждый вопрос ровно раз")
        self.assertTrue(any(q in out["html"] for q in items))
        # Проверка PR 90: новый круг после всех вопросов — без повтора подряд.
        nxt = ielts("i1", 1, events=[["click", "lsspin", key]] * (len(items) + 1),
                    expose="JSON.parse(localStorage.getItem('olymp-lessons')).games['%s']" % key)["exposed"]
        self.assertEqual(len(nxt["seen"]), 1, "новый круг")

    def test_old_layout_saved_today_does_not_open_mid_lesson(self):
        old = {"step": {"i1": 7}, "games": {"i1:7:1": {"tries": 1, "first": 3}, "i1:2:1": {"cur": 99, "seen": "x"}}, "timer": {"key": "i1:3:1", "end": 1}}
        out = ielts("i1", 0, init=old, expose="{html: window.App.routes.ielts(['ielts', 'i1']), st: JSON.parse(localStorage.getItem('olymp-lessons'))}")["exposed"]
        self.assertIn("Section 1 of 7", out["html"], "старая позиция прежнего урока сброшена")
        self.assertFalse([k for k in out["st"]["games"] if k.startswith("i1:")])
        out = ielts("i1", 1, init={"games": {"i1:1:1": {"cur": 99, "seen": "x"}}, "i1rev": 2}, events=[["click", "lsspin", "i1:1:1"]], expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
        self.assertNotIn("Press Spin", out, "испорченное состояние не ломает Spin")

    def test_spin_restarts_the_timer(self):
        st = [s for s in self.l["steps"] if s["title"] == "Just a minute"][0]
        i = self.l["steps"].index(st)
        k = [j for j, b in enumerate(st["blocks"]) if b["type"] == "roulette"][0]
        key = "i1:%d:%d" % (i, k)
        out = ielts("i1", i, events=[["click", "lstimer", key + "t"], ["click", "lsspin", key]], expose="JSON.parse(localStorage.getItem('olymp-lessons')).timer")["exposed"]
        self.assertIsNone(out, "новая тема — таймер с нуля")

    def test_think_timer_after_the_question(self):
        st = [s for s in self.l["steps"] if s["title"] == "Tell me about it"][0]
        types = [b["type"] for b in st["blocks"]]
        self.assertLess(types.index("roulette"), types.index("timer"), "сначала вопрос, потом минута подумать")

    def test_her_pictures_open_every_section(self):
        for st in self.l["steps"]:
            self.assertRegex(st.get("image", ""), r"^media/memes/p0[1-8]-", "у каждого раздела — её картинка: " + st["title"])
            self.assertTrue((ROOT / st["image"]).exists())
            self.assertNotIn("pics", [b["type"] for b in st["blocks"]], "разговора по мемам нет")
        imgs = [st["image"] for st in self.l["steps"]]
        self.assertEqual(len(set(imgs)), len(imgs), "картинки не повторяются")
        self.assertEqual(imgs[0], "media/memes/p01-choose-cake.jpg")
        self.assertRegex(self.l["cover"], r"^media/memes/p0[1-8]-")

    def test_last_section_is_the_official_ielts_speaking_sample(self):
        sample = re.sub(r"\s+", " ", (ROOT.parent / "source-ielts" / "ielts-speaking-sample-tasks-2023.txt").read_text(encoding="utf-8"))
        st = self.l["steps"][-1]
        talks = [b for b in st["blocks"] if b["type"] == "talk"]
        self.assertEqual(len(talks), 2, "Part 1 и Part 3")
        card = [b for b in st["blocks"] if b["type"] == "speak"][0]
        rounding = [b for b in st["blocks"] if b["type"] == "list"][0]["items"]
        qs = talks[0]["items"] + talks[1]["items"] + rounding + [card["title"].rstrip(".")] + [x.replace("You should say: ", "").rstrip(".") for x in card["plan"]]
        for q in qs:
            self.assertIn(q, sample, "дословно из официального образца: " + q)
        self.assertEqual((len(talks[0]["items"]), len(talks[1]["items"])), (8, 3), "все вопросы образца")
        self.assertIn("ielts.org", json.dumps(st, ensure_ascii=False))
        self.assertTrue([b for b in st["blocks"] if b["type"] == "timer"], "минута на подготовку к Part 2")

    def test_cake_has_no_channel_name(self):
        # Учитель 30.11: «обрежь… чтобы не было нижней части… название канала». Подпись была в нижних ~7% картинки 1100×1100.
        d = (ROOT / "media/memes/p01-choose-cake.jpg").read_bytes()
        i = 2
        while d[i] == 0xFF and d[i + 1] not in (0xC0, 0xC2):
            i += 2 + int.from_bytes(d[i + 2:i + 4], "big")
        h, w = int.from_bytes(d[i + 5:i + 7], "big"), int.from_bytes(d[i + 7:i + 9], "big")
        self.assertEqual(w, 1100)
        self.assertLessEqual(h, 940, "низ с названием канала обрезан")

    def test_every_section_renders_in_english(self):
        for i in range(len(self.l["steps"])):
            html = ielts("i1", i, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
            self.assertIn("Section %d of %d" % (i + 1, len(self.l["steps"])), html)
            self.assertNotRegex(html, "[А-Яа-яЁё]")
            self.assertNotIn("undefined", html)


if __name__ == "__main__":
    unittest.main()
