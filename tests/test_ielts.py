"""Вкладка IELTS: разговорная практика по темам IELTS Speaking (учитель 25.11.2026).

После муниципального этапа — «а-ля репетиционная разговорная практика», одна тема на урок:
сначала Success and ambition, с 30.11 — урок-разминка Talk about anything. Урок — тем же движком, что и вкладка Lesson (js/lesson-ui.js),
но уроки свои (data/ielts.js) и список свой: олимпиадные уроки там не смешиваются.
"""
import json
import pathlib
import re
import subprocess
import unittest

from helpers import ROOT, render_step

HTML = (ROOT / "index.html").read_text(encoding="utf-8")
IELTS_SRC = (ROOT / "data" / "ielts.js").read_text(encoding="utf-8") if (ROOT / "data" / "ielts.js").exists() else ""


def ielts(lesson_id, step, **kw):
    # Сброс прежнего варианта урока i1 (i1rev) — только для старых сохранений; по умолчанию сохранение уже новое.
    kw.setdefault("init", {"i1rev": 3, "i2rev": 3})
    return render_step(lesson_id, step, pre=IELTS_SRC, **kw)


def data():
    out = ielts("l7", 0, expose="{lessons: window.IELTS, tasks: window.PRACTICE['ielts-1'] && window.PRACTICE['ielts-1'].all}")
    return out["exposed"]


SAMPLE = re.sub(r"\s+", " ", (ROOT.parent / "source-ielts" / "ielts-speaking-sample-tasks-2023.txt").read_text(encoding="utf-8"))


class IeltsTab(unittest.TestCase):
    def test_ielts_is_the_first_tab_and_script_before_engine(self):
        tabs = re.findall(r'\{ href: "(#/[a-z]*)", icon: "[^"]+", label: "([^"]+)"', HTML)
        self.assertEqual(tabs[:1], [("#/ielts", "IELTS")])
        self.assertIn('src="data/ielts.js?v=', HTML)
        self.assertLess(HTML.index('src="data/ielts.js?v='), HTML.index('src="js/lesson-ui.js?v='))

    def test_only_the_ielts_list_exists(self):
        # Учитель 23.12: олимпиадные Lesson и Exam убраны (архив — git-тег olympiad-archive-2026-12-23).
        out = ielts("i1", 0, expose="{ielts: window.App.routes.ielts(['ielts']), lesson: typeof window.App.routes.lesson}")["exposed"]
        self.assertIn('href="#/ielts/i1"', out["ielts"])
        self.assertNotIn("#/lesson", out["ielts"])
        self.assertEqual(out["lesson"], "undefined")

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
        self.l = dict(self.l, steps=[s for s in self.l["steps"] if not s.get("extra")])

    def test_whole_lesson_is_a_warm_up(self):
        self.assertEqual(self.l["date"], "2026-11-30")
        # Учитель 30.11, позже: Picture talk убрать — картинки только заставками разделов.
        # Учитель 30.11, ещё позже: «последним разделом… реальную часть из спикинга IELTS… все 3 задания».
        self.assertEqual([s["title"] for s in self.l["steps"]], ["Warm-up"] + list(self.ROUL) + ["IELTS Speaking", "Homework"])
        self.assertEqual(sum(s["minutes"] for s in self.l["steps"] if not s.get("home")), 60)
        # Учитель 5.12: «добавить последней вкладкой your homework» — домашка последним разделом, после неё класс не идёт.
        self.assertTrue(self.l["steps"][-1].get("home"))
        self.assertEqual([s["title"] for s in self.l["steps"] if s.get("home")], ["Homework"])
        self.assertGreaterEqual(self.l["steps"][-2]["minutes"], 11, "настоящий Speaking — 11–14 минут")
        text = json.dumps(self.l["steps"][:-1], ensure_ascii=False).lower()
        for no in (r"\bband\b", r"\bgrammar\b", r"\bvocabulary\b(?!\.jpg)", r"\btips?\b", r"\bfeedback\b", r"\bexpressions?\b"):
            self.assertNotRegex(text.replace("p08-my-vocabulary", ""), no, "без советов, слов, грамматики и оценки")

    def test_only_talking_blocks(self):
        for st in self.l["steps"][:-1]:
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
        self.assertIn("Section 1 of 9", out["html"], "старая позиция прежнего урока сброшена")
        self.assertFalse([k for k in out["st"]["games"] if k.startswith("i1:")])
        out = ielts("i1", 1, init={"games": {"i1:1:1": {"cur": 99, "seen": "x"}}, "i1rev": 3}, events=[["click", "lsspin", "i1:1:1"]], expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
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
        for st in self.l["steps"][:-1]:  # у домашки заставки нет
            self.assertRegex(st.get("image", ""), r"^media/memes/p0[1-8]-", "у каждого раздела — её картинка: " + st["title"])
            self.assertTrue((ROOT / st["image"]).exists())
            self.assertNotIn("pics", [b["type"] for b in st["blocks"]], "разговора по мемам нет")
        imgs = [st["image"] for st in self.l["steps"][:-1]]
        self.assertEqual(len(set(imgs)), len(imgs), "картинки не повторяются")
        self.assertEqual(imgs[0], "media/memes/p01-choose-cake.jpg")
        self.assertRegex(self.l["cover"], r"^media/memes/p0[1-8]-")

    def test_last_section_is_the_official_ielts_speaking_sample(self):
        sample = SAMPLE
        st = self.l["steps"][-2]
        talks = [b for b in st["blocks"] if b["type"] == "talk"]
        self.assertEqual(len(talks), 4, "Part 1 (две темы) и Part 3 (две темы)")
        # Учитель 5.12: «what kind of place is it? Что это значит?» — без вводной фразы экзаменатора вопрос непонятен.
        self.assertEqual([b.get("title") for b in talks], [
            "Let’s talk about your home town or village.", "Let’s move on to talk about accommodation.",
            "Let’s consider first of all how people’s values have changed.", "Finally, let’s talk about the role of advertising."])
        for b in talks:
            self.assertIn(b["title"], sample, "вводная дословно из образца")
        card = [b for b in st["blocks"] if b["type"] == "speak"][0]
        rounding = [b for b in st["blocks"] if b["type"] == "list"][0]["items"]
        qs = sum((b["items"] for b in talks), []) + rounding + [card["title"].rstrip(".")] + [x.replace("You should say: ", "").rstrip(".") for x in card["plan"]]
        for q in qs:
            self.assertIn(q, sample, "дословно из официального образца: " + q)
        self.assertEqual([len(b["items"]) for b in talks], [4, 4, 2, 1], "все вопросы образца")
        self.assertEqual([b.get("start", 1) for b in talks], [1, 5, 1, 3], "нумерация как в образце")
        html = ielts("i1", len(self.l["steps"]) - 2, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
        self.assertRegex(html, r"home town or village\.</p>\s*<ol class=\"ls-talk\"><li>What kind of place is it\?")
        self.assertIn('<ol class="ls-talk" start="5">', html)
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
            self.assertIn("Section %d of %d" % (i + 1, len(self.l["steps"]) + 1), html)
            self.assertNotRegex(html, "[А-Яа-яЁё]")
            self.assertNotIn("undefined", html)


class Homework(unittest.TestCase):
    """Учитель 5.12: урок прошёл целиком, домашку забыла — «последним слайдом, вкладкой your homework»;
    задания как в IELTS, на экране только английский, ключи и объяснения — в шпаргалке."""

    def setUp(self):
        d = data()
        self.l = [x for x in d["lessons"] if x["id"] == "i1"][0]
        self.l = dict(self.l, steps=[s for s in self.l["steps"] if not s.get("extra")])
        self.tasks = {t["id"]: t for t in d["tasks"]}
        self.hw = self.l["steps"][-1]

    def mini(self):
        return [b for b in self.hw["blocks"] if b["type"] == "minitask"]

    def test_homework_is_the_last_section_with_two_tries(self):
        self.assertEqual(self.hw["title"], "Homework")
        self.assertTrue(self.hw.get("home"))
        self.assertEqual(self.hw.get("tries"), 2)
        self.assertEqual([b["task"] for b in self.mini()], ["i1-format", "i1-tfng"])

    def test_format_task_facts_have_one_valid_key_each(self):
        t = self.tasks["i1-format"]
        keys = [o["k"] for o in t["opts"]]
        self.assertEqual(len(t["items"]), 12)
        self.assertEqual(sorted(it["a"][0] for it in t["items"]), sorted(keys), "каждый вариант — ровно один раз")

    def test_tfng_has_all_three_answers_and_the_passage(self):
        t = self.tasks["i1-tfng"]
        self.assertEqual({it["a"][0] for it in t["items"]}, {"T", "F", "NG"})
        self.assertGreaterEqual(len(t["items"]), 6)
        self.assertTrue(t["text"][0])

    def test_hints_do_not_give_the_answer(self):
        for b in self.mini():
            t = self.tasks[b["task"]]
            opts = {o["k"]: o["t"] for o in t["opts"]}
            for it in t["items"]:
                hint, why = b["help"][str(it["n"])]
                self.assertTrue(why, it["n"])
                self.assertNotIn(opts[it["a"][0]].lower(), hint.lower(), (b["task"], it["n"]))

    def test_speaking_at_home_is_new_not_the_lesson_again(self):
        # Учитель 5.12: «Part 1 дома — это буквально то, что делали на уроке. Зачем опять?»
        class_talk = {q for st in self.l["steps"][:-1] for bl in st["blocks"] if bl["type"] == "talk" for q in bl["items"]}
        home_talk = [bl for bl in self.hw["blocks"] if bl["type"] == "talk"]
        self.assertTrue(home_talk, "Part 3 дома остаётся")
        for bl in home_talk:
            self.assertFalse(class_talk & set(bl["items"]), "вопросы урока дома не повторяются")
        self.assertFalse([bl for bl in self.hw["blocks"] if bl["type"] == "brief" and "Part 1" in bl["title"]])
        card = [bl for bl in self.hw["blocks"] if bl["type"] == "speak"][0]
        self.assertNotIn("something you own", card["title"], "карточка новая, не из урока")
        self.assertTrue([bl for bl in self.hw["blocks"] if bl["type"] == "timer"], "минута на подготовку")

    def test_homework_explains_the_exam_before_the_quiz(self):
        # Учитель 5.12: «сначала объяснение, из чего строится IELTS, а уже потом тест».
        kinds = [bl["type"] for bl in self.hw["blocks"]]
        first_task = kinds.index("minitask")
        self.assertTrue([bl for bl in self.hw["blocks"][:first_task] if bl["type"] == "vtable"], "таблица «из чего состоит IELTS» перед заданиями")
        text = json.dumps(self.hw["blocks"][:first_task], ensure_ascii=False)
        for fact in ("Listening", "Reading", "Writing", "Speaking", "30 minutes", "60 minutes", "11–14 minutes", "40 questions",
                     "150 words", "250 words", "0 to 9", "average", "4 parts", "3 parts", "2 tasks", "40 minutes"):
            self.assertIn(fact, text, "в объяснении есть факт для теста: " + fact)

    def test_homework_has_voice_recording_for_speaking(self):
        recs = [bl for bl in self.hw["blocks"] if bl["type"] == "record"]
        self.assertGreaterEqual(len(recs), 2, "запись Part 2 и Part 3")

    def test_homework_renders_in_english(self):
        html = ielts("i1", len(self.l["steps"]) - 1, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
        self.assertIn("Section 8 of 9", html)
        self.assertNotRegex(html, "[А-Яа-яЁё]")
        self.assertNotIn("undefined", html)
        self.assertIn("Homework", html)

    def test_tfng_passage_is_on_the_screen(self):
        # Проверка PR 94: без paras движок не рисует текст, и задание не решить.
        html = ielts("i1", len(self.l["steps"]) - 1, expose="window.App.routes.ielts(['ielts', 'i1'])")["exposed"]
        self.assertIn("IELTS: the basics", html)
        self.assertIn("jointly owned", html)
        self.assertLess(html.index("jointly owned"), html.index("IELTS belongs to more than one organisation"))

    def test_tfng_hints_never_name_the_verdict(self):
        b = [b for b in self.mini() if b["task"] == "i1-tfng"][0]
        for n, (hint, why) in b["help"].items():
            self.assertNotRegex(hint.lower(), r"\b(true|false|not given)\b", n)

    def test_format_hints_do_not_name_the_answer_shape(self):
        b = [b for b in self.mini() if b["task"] == "i1-format"][0]
        for n in ("6", "7"):
            self.assertNotRegex(b["help"][n][0].lower(), r"\b(three|two|3|2)\b", n)

    def test_two_tries_on_the_format_task(self):
        hw = len(self.l["steps"]) - 1
        k = [j for j, b in enumerate(self.hw["blocks"]) if b["type"] == "minitask"][0]
        key = "i1:%d:%d" % (hw, k)
        page = "window.App.routes.ielts(['ielts', 'i1'])"
        wrong = [["type", "lmsel", "%s:%d" % (key, n), "A"] for n in range(12)]
        t = self.tasks["i1-format"]
        bad = [n for n, it in enumerate(t["items"]) if it["a"][0] != "A"]
        first = ielts("i1", hw, events=wrong + [["click", "lstry", key]], expose=page)["exposed"]
        self.assertEqual(first.count('class="why hint"'), len(bad), "первая ошибка — подсказка")
        self.assertNotIn("✗ Answer", first)
        second = ielts("i1", hw, events=wrong + [["click", "lstry", key], ["click", "lstry", key]], expose=page)["exposed"]
        self.assertIn("✗ Answer", second)


def data2():
    out = ielts("i2", 0, expose="{lessons: window.IELTS, tasks: window.PRACTICE['ielts-2'] && window.PRACTICE['ielts-2'].all}")
    return out["exposed"]


OFFICIAL_LISTENING = "https://ielts.inspera.com/player/?assessmentRunId=189696078&context=exam#/section/184163671/question/184163670/scorableItem/1"


REC_STUB = """
  var navigator = {mediaDevices: {getUserMedia: function(){ window.__gum = (window.__gum || 0) + 1; return {then: function(f){ f({getTracks: function(){ return [{stop: function(){}}]; }}); return {catch: function(){}}; }}; }},
                   share: function(d){ window.__shared = (window.__shared || []).concat([d.files[0].name]); return {then: function(f){ f(); }}; },
                   canShare: function(){ return true; }};
  window.MediaRecorder = function(){ var me = this; this.mimeType = "audio/webm"; this.start = function(){}; this.stop = function(){ window.__stopped = (window.__stopped || 0) + 1; me.ondataavailable({data: {size: 3}}); me.onstop(); }; };
  var Blob = function(p, o){ this.type = o.type; }; window.Blob = Blob; var File = function(p, n, o){ this.name = n; this.type = o.type; }; window.File = File;
  var URL = {createObjectURL: function(){ return "blob:fake"; }, revokeObjectURL: function(){}}; window.URL = URL;
"""


class VoiceRecording(unittest.TestCase):
    """Учитель 5.12: «сделай навык: записывать и отправлять учителю — Speaking». Сервера нет, как у «Отправить ответ»:
    запись в браузере (MediaRecorder), прослушать, отправить через меню «Поделиться» телефона или сохранить файлом."""

    def setUp(self):
        d = data()
        self.l = [x for x in d["lessons"] if x["id"] == "i1"][0]
        self.l = dict(self.l, steps=[s for s in self.l["steps"] if not s.get("extra")])
        self.hw = len(self.l["steps"]) - 1
        self.k = [j for j, b in enumerate(self.l["steps"][-1]["blocks"]) if b["type"] == "record"][0]
        self.key = "i1:%d:%d" % (self.hw, self.k)
        self.page = "window.App.routes.ielts(['ielts', 'i1'])"

    def run_(self, events=(), stub=True, expose=None):
        return render_step("i1", self.hw, pre=(REC_STUB if stub else "") + IELTS_SRC, init={"i1rev": 3}, events=list(events),
                           expose=expose or self.page)["exposed"]

    def test_start_button_and_text_are_english(self):
        html = self.run_()
        self.assertIn('data-lsrec="%s"' % self.key, html)
        self.assertIn("Record", html)
        self.assertNotRegex(html, "[А-Яа-яЁё]")

    def test_no_recorder_in_the_browser_says_so(self):
        html = self.run_(stub=False)
        self.assertNotIn('data-lsrec="%s"' % self.key, html)
        self.assertIn("Recording is not available in this browser", html)

    def test_record_stop_then_listen_send_and_save(self):
        mid = self.run_([["click", "lsrec", self.key]])
        self.assertIn('data-lsrecstop="%s"' % self.key, mid)
        self.assertNotIn('data-lsrec="%s"' % self.key, mid)
        done = self.run_([["click", "lsrec", self.key], ["click", "lsrecstop", self.key]])
        self.assertIn('<audio controls src="blob:fake"', done)
        self.assertIn('data-lsrecshare="%s"' % self.key, done)
        self.assertIn("📤 Send to my teacher", done)
        self.assertRegex(done, r'<a class="ghost" download="[^"]+\.webm" href="blob:fake">')
        self.assertIn('data-lsrec="%s"' % self.key, done, "можно записать заново")

    def test_send_opens_the_share_menu_with_the_file(self):
        out = self.run_([["click", "lsrec", self.key], ["click", "lsrecstop", self.key], ["click", "lsrecshare", self.key]],
                        expose="window.__shared")
        self.assertEqual(len(out), 1)
        self.assertRegex(out[0], r"^ielts-i1-.*\.webm$")

    def test_each_record_block_keeps_its_own_recording(self):
        recs = [j for j, b in enumerate(self.l["steps"][-1]["blocks"]) if b["type"] == "record"]
        k1, k2 = ["i1:%d:%d" % (self.hw, j) for j in recs[:2]]
        html = self.run_([["click", "lsrec", k1], ["click", "lsrecstop", k1]])
        self.assertEqual(html.count("<audio"), 1)
        self.assertIn('data-lsrec="%s"' % k2, html)

    def test_double_tap_starts_one_recording_only(self):
        out = self.run_([["click", "lsrec", self.key], ["click", "lsrec", self.key]], expose="window.__gum")
        self.assertEqual(out, 1)

    def test_starting_another_recording_stops_the_first(self):
        recs = [j for j, b in enumerate(self.l["steps"][-1]["blocks"]) if b["type"] == "record"]
        k1, k2 = ["i1:%d:%d" % (self.hw, j) for j in recs[:2]]
        html = self.run_([["click", "lsrec", k1], ["click", "lsrec", k2]])
        self.assertEqual(html.count("<audio"), 1, "первая записана и остановлена")
        self.assertIn('data-lsrecstop="%s"' % k2, html)

    def test_leaving_the_section_stops_the_microphone(self):
        out = self.run_([["click", "lsrec", self.key], ["click", "lsgo", "i1:6"]], expose="window.__stopped")
        self.assertEqual(out, 1)

    def test_denied_microphone_is_explained_and_can_retry(self):
        deny = REC_STUB + 'navigator.mediaDevices.getUserMedia = function(){ return {then: function(){ return {catch: function(g){ g(); }}; }}; };'
        html = render_step("i1", self.hw, pre=deny + IELTS_SRC, init={"i1rev": 3}, events=[["click", "lsrec", self.key]], expose=self.page)["exposed"]
        self.assertIn("The microphone is not available", html)
        self.assertIn('data-lsrec="%s"' % self.key, html)

    def test_failed_share_points_to_save(self):
        bad = REC_STUB + 'navigator.share = function(){ return {then: function(a, b){ b({name: "NotAllowedError"}); }}; };'
        html = render_step("i1", self.hw, pre=bad + IELTS_SRC, init={"i1rev": 3},
                           events=[["click", "lsrec", self.key], ["click", "lsrecstop", self.key], ["click", "lsrecshare", self.key]], expose=self.page)["exposed"]
        self.assertIn("Press “Save the recording”", html)
        ok = REC_STUB + 'navigator.share = function(){ return {then: function(a, b){ b({name: "AbortError"}); }}; };'
        html = render_step("i1", self.hw, pre=ok + IELTS_SRC, init={"i1rev": 3},
                           events=[["click", "lsrec", self.key], ["click", "lsrecstop", self.key], ["click", "lsrecshare", self.key]], expose=self.page)["exposed"]
        self.assertNotIn("Press “Save the recording”", html, "отмена меню — не ошибка")

    def test_saved_answers_move_with_the_blocks(self):
        # Проверка PR 96: перед заданиями домашки добавлены два блока — ответы, сохранённые раньше, переезжают вслед за заданиями.
        init = {"i1rev": 2, "games": {"i1:7:1": {"tries": 1, "first": 3}, "i1:7:2": {"tries": 2}, "i1:7:2:4": {"v": "x"}, "i1:7:8s": {"x": 1}, "i1:1:1": {"cur": 1}},
                "picked": {"i1:7:1:0": 4}, "timer": {"key": "i1:7:7", "end": 1}}
        out = render_step("i1", self.hw, pre=IELTS_SRC, init=init, expose="JSON.parse(localStorage.getItem('olymp-lessons'))")["exposed"]
        self.assertEqual(sorted(out["games"]), ["i1:1:1", "i1:7:3", "i1:7:4", "i1:7:4:4", "i1:7:7s"])
        self.assertEqual(out["games"]["i1:7:3"]["first"], 3)
        self.assertEqual(list(out["picked"]), ["i1:7:3:0"])
        self.assertEqual(out["timer"]["key"], "i1:7:6")
        self.assertEqual(out["i1rev"], 3)


class ReadingLesson(unittest.TestCase):
    """Урок 7.12, пересобран в день урока. Учитель: «без скачков, по порядку»: разминка без домашки и без вопросов
    про школьные предметы; сначала как устроен экзамен; один текст и все вопросы к нему на одной странице
    (как в IELTS); официальный сайт — дома, а не посреди урока."""
    TITLES = ["Warm-up", "The IELTS test", "True / False / Not Given", "Passage 1", "Discussion", "Homework"]

    def setUp(self):
        d = data2()
        self.l = [x for x in d["lessons"] if x["id"] == "i2"][0]
        self.l = dict(self.l, steps=[s for s in self.l["steps"] if not s.get("extra")])
        self.tasks = {t["id"]: t for t in d["tasks"]}
        self.pages = "window.App.routes.ielts(['ielts', 'i2'])"

    def blocks(self, title):
        return [s for s in self.l["steps"] if s["title"] == title][0]["blocks"]

    def page(self, title, **kw):
        i = [s["title"] for s in self.l["steps"]].index(title)
        return ielts("i2", i, expose=self.pages, **kw)["exposed"]

    def test_lesson_shape(self):
        self.assertEqual(self.l["date"], "2026-12-07")
        self.assertEqual([s["title"] for s in self.l["steps"]], self.TITLES)
        self.assertEqual(sum(s["minutes"] for s in self.l["steps"] if not s.get("home")), 60)
        self.assertEqual(len(self.l["aims"]), 1)
        self.assertTrue(self.l["aims"][0].startswith("🎯 Goal:"))
        hw = self.l["steps"][-1]
        self.assertTrue(hw.get("home"))
        self.assertEqual(hw.get("tries"), 2)

    def test_warm_up_is_part_1_then_part_2_on_one_topic(self):
        # Учитель 7.12: «в warm-up в два раза больше… одна тема по спикингу, чтобы развивалась в течение урока;
        # сначала вопросы экзаменатора без подготовки, потом карточка».
        w = self.blocks("Warm-up")
        self.assertEqual([b["type"] for b in w], ["brief", "talk", "talk", "brief", "timer", "speak", "list"])
        self.assertEqual([w[0]["title"], w[3]["title"]], ["Speaking Part 1", "Speaking Part 2"])
        self.assertEqual(len(w[1]["items"]) + len(w[2]["items"]), 8)
        self.assertEqual(w[2]["start"], 5)
        self.assertIn("learning", w[1]["title"])
        self.assertIn("teacher", w[2]["title"])
        self.assertNotRegex(json.dumps(w), r"(?i)subject")
        speak = w[5]
        self.assertIn("taught you", speak["title"])
        self.assertEqual(speak["seconds"], 120)
        part3 = [b for b in self.blocks("Discussion") if b["type"] == "talk"][0]
        self.assertIn("teaching and learning", part3["title"], "та же тема до конца урока")

    def test_warm_up_starts_with_her_december_picture(self):
        # Учитель 7.12 прислала картинку «Plans for December»: сначала разговор по ней (целиком, без обрезки на экране),
        # потом остальная разминка. Название канала внизу отрезано.
        step = self.l["steps"][0]
        self.assertEqual(step.get("image"), "media/memes/p09-plans-for-december.jpg")
        self.assertTrue(step.get("imageFit"), "картинка с вопросами помещается на экране целиком")
        self.assertTrue((ROOT / step["image"]).exists())
        html = self.page("Warm-up")
        self.assertIn('class="ls-hero ls-fit" src="media/memes/p09-plans-for-december.jpg"', html)
        self.assertLess(html.index("p09-plans-for-december"), html.index("Speaking Part 1"))

    def test_the_whole_test_comes_first(self):
        html = self.page("The IELTS test")
        order = [html.index(x) for x in ("1 · Listening", "2 · Reading", "3 · Writing", "4 · Speaking")]
        self.assertEqual(order, sorted(order))
        for fact in ("4 parts", "3 long texts", "40 questions", "2 tasks", "Part 2", "11–14 minutes"):
            self.assertIn(fact, html)
        hrefs = [x["href"] for b in self.blocks("The IELTS test") if b["type"] == "links" for x in b["items"]]
        self.assertEqual(hrefs[:3], ["https://demo-ielts.inspera.com/player/?assessmentRunId=%d&context=exam" % n
                                     for n in (131012334, 131013388, 131013741)])
        # Учитель 7.12: «всё от первого задания Listening до финального Speaking» — Speaking сразу на все три части, не общая страница.
        self.assertEqual(hrefs[3], "https://ielts.org/cdn/ielts-downloadable-assets/ielts-sample-tests/ielts-speaking-sample-tasks-2023.pdf")
        self.assertIn("rounded to the nearest 0.5", html)
        self.assertIn("before or after", html)
        self.assertEqual([s["minutes"] for s in self.l["steps"] if not s.get("home")], [20, 10, 5, 20, 5])
        self.assertIn("NOT GIVEN", self.page("True / False / Not Given"))

    def test_one_passage_with_all_its_questions_on_one_page(self):
        m = [b for b in self.blocks("Passage 1") if b["type"] == "minitask"]
        self.assertEqual([b["task"] for b in m], ["i2-tfng", "i2-endings"])
        self.assertEqual(m[0]["paras"], [0, 1, 2])
        self.assertNotIn("paras", m[1], "текст один раз")
        self.assertEqual(m[0]["items"] + m[1]["items"], list(range(1, 15)), "сквозная нумерация, как в экзамене")
        html = self.page("Passage 1")
        self.assertEqual(html.count("For most of human history"), 1)
        self.assertLess(html.index("For most of human history"), html.index("Researchers now treat noise"))
        self.assertIn("Questions 1–8", html)
        self.assertIn("Questions 9–14", html)
        self.assertIn('class="ls-split"', html, "текст и вопросы рядом")

    def test_saved_answers_move_with_their_sections(self):
        # Добавлен раздел перед Passage 1: сохранённое переезжает вслед за заданиями.
        old = {"i1rev": 3, "i2rev": 2, "picks": {}, "step": {"i2": 4}, "timer": {"key": "i2:4:5", "end": 1},
               "games": {"i2:4:1": {"pick": {"0": "T"}}, "i2:2:0": {"pick": {"1": "F"}}}}
        saved = json.loads(ielts("i2", 0, init=old, with_store=True)["store"]["olymp-lessons"])
        self.assertEqual(sorted(saved["games"]), ["i2:3:0", "i2:5:1"])
        self.assertEqual(saved["timer"]["key"], "i2:5:5")

    def test_passage_keeps_its_place_after_check(self):
        # Проверка PR 97: «Check» перерисовывает страницу — прокрутка в окне текста не должна прыгать в начало.
        page = """
          var passage = {scrollTop: 123};
          document.querySelector = function(s){ return s === ".ls-passage" ? passage : null; };
          var renders = 0;  // первый вызов — при загрузке страницы; дальше окно текста каждый раз новое, с начала
          window.App.render = function(){ passage = {scrollTop: renders++ ? 0 : 123}; };
        """
        out = render_step("i2", 3, pre=IELTS_SRC + page, init={"i1rev": 3, "i2rev": 3},
                          events=[["click", "lscheck", "i2:3:0"]], expose="passage.scrollTop")
        self.assertEqual(out["exposed"], 123)

    def test_other_sites_only_for_the_overview_and_at_home(self):
        with_links = [s["title"] for s in self.l["steps"] if "links" in [b["type"] for b in s["blocks"]]]
        self.assertEqual(with_links, ["The IELTS test", "Homework"])
        hrefs = [x["href"] for b in self.blocks("Homework") if b["type"] == "links" for x in b["items"]]
        # Марию Кюри теперь видно в демо на уроке — дома её не повторяем.
        self.assertEqual(hrefs, [OFFICIAL_LISTENING])
        self.assertRegex(self.page("Homework"), r'<a href="https://ielts\.inspera\.com/[^"]*" target="_blank" rel="noopener"')

    def test_old_answers_of_the_first_version_are_dropped(self):
        old = {"i1rev": 3, "picks": {}, "step": {"i2": 6}, "game": {"i2:3:0": {"pick": {"0": "T"}, "checked": True}}}
        out = ielts("i2", 0, init=old, expose=self.pages)["exposed"]
        self.assertIn("Section 1 of 7", out)

    def test_listed_in_the_ielts_tab_after_the_first_lesson(self):
        html = ielts("i2", 0, expose="window.App.routes.ielts(['ielts'])")["exposed"]
        self.assertIn('href="#/ielts/i1"', html)
        self.assertIn('href="#/ielts/i2"', html)
        self.assertNotIn("#/lesson/i2", html)

    def test_task_keys_are_valid(self):
        for tid in ("i2-tfng", "i2-tfng2"):
            t = self.tasks[tid]
            self.assertEqual({o["k"] for o in t["opts"]}, {"T", "F", "NG"})
            self.assertEqual({it["a"][0] for it in t["items"]}, {"T", "F", "NG"}, tid)
            self.assertEqual(len(t["items"]), 8, tid)
            self.assertGreaterEqual(sum(len(x) for x in t["text"]), 1100, "настоящий академический текст, не короткая вставка")
        e = self.tasks["i2-endings"]
        self.assertEqual(len(e["opts"]), 8)
        used = [it["a"][0] for it in e["items"]]
        self.assertEqual(len(used), 6)
        self.assertEqual(len(set(used)), 6, "каждое окончание — одному предложению")
        self.assertEqual(len(set(o["k"] for o in e["opts"]) - set(used)), 2, "два лишних окончания, как в экзамене")
        w = self.tasks["i2-words"]
        self.assertEqual(sorted(it["a"][0] for it in w["items"]), sorted(o["k"] for o in w["opts"] if o["k"] not in ("I", "J")))

    def test_homework_shows_the_whole_second_text(self):
        # Проверка PR 95: в домашке видны все четыре абзаца текста 2.
        html = ielts("i2", len(self.l["steps"]) - 1, expose=self.pages)["exposed"]
        for start in ("Over the past two decades", "In one widely reported experiment", "Brain-imaging studies", "Few experts, therefore"):
            self.assertIn(start, html)

    def test_task_statements_are_not_reported_opinions(self):
        # Проверка PR 95: «F» нельзя строить на мнении «some scientists argue…» — утверждение само должно быть про это мнение.
        t = self.tasks["i2-tfng"]["items"][2]["q"]
        self.assertTrue(t.startswith("Some scientists"), t)

    def test_discussion_is_part_3(self):
        part3 = [b for b in self.blocks("Discussion") if b["type"] == "talk"][0]
        self.assertTrue(part3["title"].startswith("Let’s talk about"))
        self.assertGreaterEqual(len(part3["items"]), 4)

    def test_every_section_renders_in_english(self):
        for i in range(len(self.l["steps"])):
            html = ielts("i2", i, expose=self.pages)["exposed"]
            self.assertIn("Section %d of %d" % (i + 1, len(self.l["steps"]) + 1), html)
            self.assertNotRegex(html, "[А-Яа-яЁё]", "на экране только английский")
            self.assertNotIn("undefined", html)

    def test_hints_do_not_give_the_answer(self):
        hw = self.l["steps"][-1]
        for b in [b for b in hw["blocks"] if b["type"] == "minitask"]:
            t = self.tasks[b["task"]]
            opts = {o["k"]: o["t"] for o in t["opts"]}
            for it in t["items"]:
                hint, why = b["help"][str(it["n"])]
                self.assertTrue(why)
                self.assertNotIn(opts[it["a"][0]].lower(), hint.lower(), (b["task"], it["n"]))
                if b["task"] == "i2-tfng2":
                    self.assertNotRegex(hint.lower(), r"\b(true|false|not given)\b", it["n"])

    def test_homework_two_tries(self):
        hw = len(self.l["steps"]) - 1
        k = [j for j, b in enumerate(self.l["steps"][-1]["blocks"]) if b["type"] == "minitask"][0]
        key = "i2:%d:%d" % (hw, k)
        wrong = [["type", "lmsel", "%s:%d" % (key, n), "T"] for n in range(8)]
        bad = [n for n, it in enumerate(self.tasks["i2-tfng2"]["items"]) if it["a"][0] != "T"]
        first = ielts("i2", hw, events=wrong + [["click", "lstry", key]], expose=self.pages)["exposed"]
        self.assertEqual(first.count('class="why hint"'), len(bad))
        self.assertNotIn("✗ Answer", first)
        second = ielts("i2", hw, events=wrong + [["click", "lstry", key], ["click", "lstry", key]], expose=self.pages)["exposed"]
        self.assertIn("✗ Answer", second)


class CompletionLesson(unittest.TestCase):
    """Урок 14.12 (учитель 9.12: «следующий урок — снова отработка reading»; после 7.12: «час с одним типом — мало»).
    Разминка Speaking Part 1 → Part 2 на одну тему, Part 3 в конце; два текста, 26 вопросов, текст и вопросы рядом."""
    TITLES = ["Warm-up", "Completion tasks", "Passage 1", "Passage 2", "Discussion", "Homework"]

    def setUp(self):
        d = ielts("i3", 0, expose="{lessons: window.IELTS, tasks: window.PRACTICE['ielts-3'].all}")["exposed"]
        self.l = [x for x in d["lessons"] if x["id"] == "i3"][0]
        self.l = dict(self.l, steps=[s for s in self.l["steps"] if not s.get("extra")])
        self.tasks = {t["id"]: t for t in d["tasks"]}
        self.pages = "window.App.routes.ielts(['ielts', 'i3'])"

    def blocks(self, title):
        return [s for s in self.l["steps"] if s["title"] == title][0]["blocks"]

    def page(self, title):
        return ielts("i3", [s["title"] for s in self.l["steps"]].index(title), expose=self.pages)["exposed"]

    def test_shape(self):
        self.assertEqual(self.l["date"], "2026-12-14")
        self.assertEqual([s["title"] for s in self.l["steps"]], self.TITLES)
        self.assertEqual([s["minutes"] for s in self.l["steps"] if not s.get("home")], [15, 5, 18, 17, 5])
        self.assertTrue(self.l["aims"][0].startswith("🎯 Goal:"))
        self.assertEqual(self.l["steps"][-1].get("tries"), 2)

    def test_speaking_is_one_topic_through_the_lesson(self):
        w = self.blocks("Warm-up")
        self.assertEqual([b["type"] for b in w], ["brief", "talk", "talk", "brief", "timer", "speak", "list"])
        self.assertIn("animals", w[1]["title"])
        self.assertIn("animal", w[5]["title"])
        self.assertIn("animals", [b for b in self.blocks("Discussion") if b["type"] == "talk"][0]["title"])

    def test_two_passages_with_26_questions_side_by_side(self):
        numbers = []
        for title in ("Passage 1", "Passage 2"):
            step = [s for s in self.l["steps"] if s["title"] == title][0]
            self.assertTrue(step.get("split"))
            m = [b for b in step["blocks"] if b["type"] == "minitask"]
            self.assertEqual(len(m), 2)
            text = self.tasks[m[0]["task"]]["text"]
            self.assertGreaterEqual(sum(len(p.split()) for p in text), 480, "настоящий объём текста: " + title)
            self.assertEqual(m[0]["paras"], list(range(len(text))))
            self.assertNotIn("paras", m[1])
            numbers += m[0]["items"] + m[1]["items"]
            html = self.page(title)
            self.assertIn('class="ls-split"', html)
            self.assertEqual(html.count(text[0][:40]), 1)
        self.assertEqual(numbers, list(range(1, 27)))

    def test_completion_answers_are_one_word_from_the_text_in_order(self):
        checked = 0
        for t in self.tasks.values():
            if t["type"] == "choice":
                continue
            checked += 1
            self.assertIn("ONE WORD ONLY", t["intro"])
            text = " ".join(t["text"]).lower()
            pos = []
            for it in t["items"]:
                self.assertEqual(it["q"].count("______"), 1, it["q"])
                word = it["accept"][0].lower()
                self.assertRegex(word, r"^[a-z]+$", "одно слово")
                m = re.search(r"\b%s\b" % word, text)
                self.assertTrue(m, "слова нет в тексте: " + word)
                self.assertNotRegex(it["q"].lower(), r"\b%s\b" % word, "ответ виден в самом вопросе")
                pos.append(m.start())
            self.assertEqual(pos, sorted(pos), "ответы идут по порядку текста: " + t["id"])
        self.assertEqual(checked, 3)

    def test_no_answer_is_printed_in_another_question(self):
        # Проверка PR 101: ответы одного задания не должны читаться в соседних вопросах той же страницы.
        for s in self.l["steps"]:
            items = [it for b in s["blocks"] if b["type"] == "minitask" for it in self.tasks[b["task"]]["items"] if b["task"] != "i3-words"]
            for it in items:
                for word in it.get("accept", []):
                    for other in items:
                        self.assertNotRegex(other["q"].lower(), r"\b%s\b" % word, (s["title"], it["n"], word, other["n"]))

    def test_passages_are_close_to_exam_length(self):
        for tid in ("i3-notes", "i3-sent"):
            self.assertGreaterEqual(sum(len(p.split()) for p in self.tasks[tid]["text"]), 600, tid)

    def test_rule_about_order_is_only_for_sentences(self):
        text = json.dumps(self.blocks("Completion tasks"), ensure_ascii=False)
        self.assertIn("Sentence completion follows the order of the text", text)
        self.assertIn("different order", text)

    def test_it_snows_in_this_lesson_only(self):
        # Учитель 9.12: «чтобы в этом уроке шёл снег… только в следующем уроке».
        for i in range(len(self.l["steps"])):
            html = ielts("i3", i, expose=self.pages)["exposed"]
            self.assertEqual(html.count('class="ls-snow"'), 1, i)
        self.assertIn('aria-hidden="true"', html)
        self.assertGreaterEqual(html.count("<i style="), 30, "снежинки")
        for other in ("i1", "i2"):
            self.assertNotIn("ls-snow", ielts(other, 0, expose="window.App.routes.ielts(['ielts', '%s'])" % other)["exposed"])
        self.assertNotIn("ls-snow", ielts("i3", 0, expose="window.App.routes.ielts(['ielts'])")["exposed"])
        src = (ROOT / "js" / "lesson-ui.js").read_text(encoding="utf-8")
        self.assertRegex(src, r"\.ls-snow\{[^}]*pointer-events:none", "снег не мешает нажимать")
        self.assertRegex(src, r"prefers-reduced-motion[^\"]*\.ls-snow\{display:none")

    def test_choice_keys(self):
        for t in self.tasks.values():
            if t["type"] != "choice":
                continue
            keys = {o["k"] for o in t["opts"]}
            for it in t["items"]:
                self.assertIn(it["a"][0], keys, t["id"])
            if keys == {"T", "F", "NG"}:
                self.assertEqual({it["a"][0] for it in t["items"]}, keys, t["id"])
            else:
                used = [it["a"][0] for it in t["items"]]
                self.assertEqual(len(set(used)), len(used))

    def test_typed_answer_is_checked(self):
        i = self.TITLES.index("Passage 1")
        ev = [["type", "tfin", "i3:%d:0:0" % i, "Entrance"], ["click", "lscheck", "i3:%d:0" % i]]
        html = ielts("i3", i, events=ev, expose=self.pages)["exposed"]
        self.assertIn("✓ Right!", html)

    def test_homework(self):
        hw = self.l["steps"][-1]
        self.assertTrue(hw.get("home"))
        minis = [b for b in hw["blocks"] if b["type"] == "minitask"]
        self.assertEqual(len(minis), 2)
        for b in minis:
            for it in self.tasks[b["task"]]["items"]:
                hint, why = b["help"][str(it["n"])]
                self.assertTrue(why)
                if "accept" in it:
                    self.assertNotRegex(hint.lower(), r"\b%s\b" % it["accept"][0].lower(), it["n"])
        self.assertIn("record", [b["type"] for b in hw["blocks"]])

    def test_every_section_renders_in_english(self):
        for i in range(len(self.l["steps"])):
            html = ielts("i3", i, expose=self.pages)["exposed"]
            self.assertIn("Section %d of %d" % (i + 1, len(self.l["steps"]) + 1), html)
            self.assertNotRegex(html, "[А-Яа-яЁё]")
            self.assertNotIn("undefined", html)


class VocabularyPack(unittest.TestCase):
    """Учитель 9.12: «в конце каждого урока — vocabulary pack: выражения и идиомы по теме, а не I like cats;
    и чтобы каждую фразу можно было добавить в словарик». Вкладка последняя, после домашки: номера домашки не сдвигаются."""
    STUB = """
      var saved = [];
      window.App.words = {add: function(e){ saved.push(e); return true; },
                          has: function(t){ return saved.some(function(x){ return x.term === t; }); }};
    """

    def lessons(self):
        # i6 — каникулярный урок для самостоятельной работы: пака нет, слова даны упражнениями
        return [l for l in data2()["lessons"] if not l.get("span")]

    def run_pack(self, lesson, events=(), expose=None):
        l = [x for x in self.lessons() if x["id"] == lesson][0]
        i = [j for j, s in enumerate(l["steps"]) if s["title"] == "Vocabulary pack"][0]
        out = render_step(lesson, i, pre=IELTS_SRC + self.STUB, init={"i1rev": 3, "i2rev": 3}, events=list(events),
                          expose=expose or "window.App.routes.ielts(['ielts', '%s'])" % lesson)
        return i, out["exposed"]

    def test_every_ielts_lesson_ends_with_a_pack(self):
        for l in self.lessons():
            k = [j for j, s in enumerate(l["steps"]) if s["title"] == "Vocabulary pack"][0]
            last = l["steps"][k]
            # после пака может стоять только новогоднее колесо (урок 28.12)
            self.assertTrue(all(s.get("festive") for s in l["steps"][k + 1:]), l["id"])
            self.assertTrue(last.get("extra"), "не входит в 60 минут урока")
            if l["id"] != "i5":
                self.assertTrue(l["steps"][k - 1].get("home"), "домашка на прежнем месте")
            items = [x for b in last["blocks"] if b["type"] == "vocab" for x in b["items"]]
            self.assertGreaterEqual(len(items), 18, l["id"])
            self.assertEqual(len({x["e"].lower() for x in items}), len(items), "без повторов")
            for x in items:
                self.assertGreaterEqual(len(x["e"].split()), 2, "выражение, а не отдельное слово: " + x["e"])
                self.assertTrue(x["m"] and x["ex"], x["e"])
                self.assertNotRegex(x["e"] + x["m"] + x["ex"], "[А-Яа-яЁё]", x["e"])
                self.assertRegex(x["tr"], "[а-яё]", "перевод для словарика: " + x["e"])
            self.assertIn("Idioms", " ".join(b["title"] for b in last["blocks"]), l["id"])

    def test_screen_is_english_with_add_buttons(self):
        for l in self.lessons():
            i, html = self.run_pack(l["id"])
            self.assertNotRegex(html, "[А-Яа-яЁё]")
            self.assertNotIn("undefined", html)
            n = sum(len(b["items"]) for b in [s for s in l["steps"] if s["title"] == "Vocabulary pack"][0]["blocks"] if b["type"] == "vocab")
            self.assertEqual(html.count("data-lsvadd="), n)
            self.assertNotIn("Clear answers", html)
            self.assertNotIn("0 min", html.split('class="ls-head"')[1][:200])

    def test_one_tap_saves_the_phrase_with_translation_and_example(self):
        l = [x for x in self.lessons() if x["id"] == "i3"][0]
        item = l["steps"][-1]["blocks"][0]["items"][1]
        i = len(l["steps"]) - 1
        _, saved = self.run_pack("i3", events=[["click", "lsvadd", "i3:%d:0:1" % i]], expose="saved")
        self.assertEqual(saved, [{"term": item["e"], "tr": item["tr"], "ctx": item["ex"], "src": "i3", "pack": l["steps"][-1]["blocks"][0]["pack"]}])
        _, html = self.run_pack("i3", events=[["click", "lsvadd", "i3:%d:0:1" % i]])
        self.assertEqual(html.count("✓ In My words"), 1)

    def test_add_all_saves_a_whole_group(self):
        l = [x for x in self.lessons() if x["id"] == "i3"][0]
        i, group = len(l["steps"]) - 1, l["steps"][-1]["blocks"][0]
        _, saved = self.run_pack("i3", events=[["click", "lsvall", "i3:%d:0" % i]], expose="saved")
        self.assertEqual([x["term"] for x in saved], [x["e"] for x in reversed(group["items"])], "в My words — в порядке урока: новое кладётся сверху")

    def test_dictionary_add_has_and_a_failed_save(self):
        # Настоящий js/vocab-ui.js с заглушкой страницы: без дублей, старая запись без перевода его получает, сбой не врёт.
        js = """
          var window = this, store = {}, fail = false;
          var el = function(){ return {appendChild: function(){}, textContent: "", style: {}, setAttribute: function(){}}; };
          var document = {createElement: el, head: {appendChild: function(){}}, body: {appendChild: function(){}},
                          addEventListener: function(){}, getElementById: function(){ return el(); }};
          var localStorage = {getItem: function(k){ return store[k] || null; },
                              setItem: function(k, v){ if (fail) throw new Error("full"); store[k] = v; }};
          window.addEventListener = function(){};
          store["olymp-words"] = JSON.stringify([{id: "a", term: "in the wild", tr: "", ctx: ""}]);
          window.App = {esc: String, routes: {}, keepScroll: function(f){ f(); }, render: function(){}};
        """ + (ROOT / "js" / "vocab.js").read_text(encoding="utf-8") + (ROOT / "js" / "vocab-ui.js").read_text(encoding="utf-8") + """
          var w = window.App.words, out = [];
          out.push(w.has("in the wild"));
          out.push(w.add({term: "in the wild", tr: "x", ctx: "ex"}), w.has("In the Wild"), w.all().length);
          w.add({term: "a role model", tr: "y"}); w.add({term: "a role model", tr: "y"}); out.push(w.all().length);
          fail = true; out.push(w.add({term: "a night owl", tr: "z"}), w.has("a night owl"));
          JSON.stringify(out);
        """
        r = subprocess.run(["osascript", "-l", "JavaScript", "-e", js], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr[-400:])
        self.assertEqual(json.loads(r.stdout), [False, True, True, 1, 2, False, False])

    def test_typed_quiz_forgives_to_articles_and_something(self):
        # Проверка PR 102: «role model» вместо «a role model» — не ошибка.
        pairs = [("a role model", "role model"), ("to move house", "Move house."), ("to learn something from scratch", "learn from scratch"),
                 ("the elephant in the room", "elephant in the room"), ("to bring out the best in someone", "bring out the best in"),
                 ("a role model", "role"), ("to move house", ""), ("in the wild", "wild"), ("not only … but also", "not only but also"), ("not only … but also", "not only... but also")]
        js = "var window = this;" + (ROOT / "js" / "vocab.js").read_text(encoding="utf-8") + \
             "JSON.stringify(%s.map(function(p){ return window.Vocab.checkTyped({term: p[0]}, p[1]); }));" % json.dumps(pairs)
        r = subprocess.run(["osascript", "-l", "JavaScript", "-e", js], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr[-400:])
        self.assertEqual(json.loads(r.stdout), [True, True, True, True, True, False, False, False, True, True])

    def test_failed_save_is_said_on_the_button(self):
        src = (ROOT / "js" / "lesson-ui.js").read_text(encoding="utf-8")
        self.assertIn("Couldn't save", src)

class WordPacks(unittest.TestCase):
    """Учитель 15.12: слова в «My words» — разными паками («IELTS: Linking words», «IELTS: Opinion phrases»…),
    а не одной кучей; фраза — в контексте, а слабая «I think…» зачёркнута рядом с лучшей."""
    FUNCTION = ["IELTS: Opinion phrases", "IELTS: Linking words", "IELTS: Useful synonyms"]

    def blocks(self, lesson):
        l = [x for x in data2()["lessons"] if x["id"] == lesson][0]
        return [b for b in [s for s in l["steps"] if s["title"] == "Vocabulary pack"][0]["blocks"] if b["type"] == "vocab"]

    def test_every_block_belongs_to_a_named_pack(self):
        names = set()
        for l in [x for x in data2()["lessons"] if not x.get("span")]:
            for b in self.blocks(l["id"]):
                self.assertRegex(b.get("pack", ""), r"^IELTS: [A-Z]", l["id"] + " " + b["title"])
                names.add(b["pack"])
        self.assertLessEqual(len(names), 6, "паков мало и они по назначению, а не по теме каждого урока: %s" % names)

    def test_lesson_3_has_function_packs_first(self):
        packs = [b["pack"] for b in self.blocks("i3")]
        for name in self.FUNCTION:
            self.assertIn(name, packs)
        self.assertEqual(packs[:3], sorted(set(packs[:3]), key=packs.index), "связки и замены «I think» идут первыми")
        self.assertIn(packs[0], self.FUNCTION)

    def test_function_packs_are_phrases_in_context_with_a_weak_version(self):
        for name, least in [(self.FUNCTION[0], 8), (self.FUNCTION[1], 10), (self.FUNCTION[2], 16)]:
            items = [x for b in self.blocks("i3") if b["pack"] == name for x in b["items"]]
            self.assertGreaterEqual(len(items), least, name)
            for x in items:
                self.assertTrue(x.get("was"), "что зачеркнуть: " + x["e"])
                self.assertNotEqual(x["was"].lower(), x["ex"].lower())
                self.assertGreaterEqual(len(x["ex"].split()), 6, "целое предложение, не голое слово: " + x["e"])
                self.assertNotRegex(x["was"] + x["ex"] + x["m"], "[А-Яа-яЁё]")

    def test_opinion_pack_replaces_i_think_and_in_my_opinion(self):
        items = [x for b in self.blocks("i3") if b["pack"] == self.FUNCTION[0] for x in b["items"]]
        for x in items:
            self.assertNotRegex(x["e"].lower(), r"^i think|in my opinion", x["e"])

    def test_screen_shows_the_weak_phrase_crossed_out(self):
        l = [x for x in data2()["lessons"] if x["id"] == "i3"][0]
        i = len(l["steps"]) - 1
        out = render_step("i3", i, pre=IELTS_SRC + VocabularyPack.STUB, init={"i1rev": 3, "i2rev": 3}, events=[],
                          expose="window.App.routes.ielts(['ielts', 'i3'])")["exposed"]
        n = sum(1 for b in self.blocks("i3") for x in b["items"] if x.get("was"))
        self.assertGreaterEqual(n, 30)
        self.assertEqual(out.count("<s>"), n)
        self.assertNotRegex(out, "[А-Яа-яЁё]")
        self.assertIn("IELTS: Linking words", out, "название пака видно на экране")

    def test_translation_in_the_list_is_not_squeezed_into_a_28px_column(self):
        # .tr на главной — строка-сетка с первой колонкой 28px; в списке слов перевод должен быть обычным текстом.
        src = (ROOT / "js" / "vocab-ui.js").read_text(encoding="utf-8")
        self.assertIn(".wrow .tr{display:inline;padding:0;margin:0", src)

    def test_words_screen_has_an_ielts_dropdown_and_own_words(self):
        # Учитель 15.12: «IELTS» нажимаешь — выпадает список (Opinion phrases, Linking words, синонимы…);
        # слова, которые она сама добавляет тапом по слову, падают в «My own words».
        js = """
          var window = this, store = {}, click = null;
          var el = function(){ return {appendChild: function(){}, textContent: "", style: {}, setAttribute: function(){}}; };
          var document = {createElement: el, head: {appendChild: function(){}}, body: {appendChild: function(){}},
                          addEventListener: function(t, f){ if (t === "click") click = f; }, getElementById: function(){ return el(); }};
          var localStorage = {getItem: function(k){ return store[k] || null; }, setItem: function(k, v){ store[k] = v; }};
          var location = {hash: "#/words"};
          window.addEventListener = function(){};
          store["olymp-words"] = JSON.stringify([{id: "a", term: "in the wild", tr: "в дикой природе", ctx: "", level: 0}]);
          window.App = {esc: String, routes: {}, keepScroll: function(f){ f(); }, render: function(){}};
          function tap(data){ click({target: {closest: function(sel){ return sel === "button" ? {dataset: data, closest: function(){ return null; }, textContent: ""} : null; }}}); }
        """ + (ROOT / "js" / "vocab.js").read_text(encoding="utf-8") + (ROOT / "js" / "vocab-ui.js").read_text(encoding="utf-8") + """
          var w = window.App.words, out = {}, screen = function(){ return window.App.routes.words(["words"]); };
          w.add({term: "on the other hand", tr: "с другой стороны", ctx: "x", pack: "IELTS: Linking words"});
          w.add({term: "as a result", tr: "в результате", ctx: "x", pack: "IELTS: Linking words"});
          w.add({term: "from my point of view", tr: "с моей точки зрения", ctx: "x", pack: "IELTS: Opinion phrases"});
          out.packs = w.packs();
          out.closed = screen();
          tap({wgroup: "IELTS"});
          out.open = screen();
          tap({wpack: "IELTS: Linking words"});
          out.filtered = w.all().map(function(x){ return x.term; }).sort();
          out.afterPick = screen();
          tap({wpack: "IELTS:*"});
          out.group = w.all().length;
          tap({wpack: "-"});
          out.own = w.all().map(function(x){ return x.term; });
          tap({wpack: "*"});
          out.all = w.all().length;
          tap({wpack: "-"}); w.add({term: "brand new", tr: "новое"}); out.afterAdd = w.all().length;
          // слово без пака, добавленное из урока, получает пак
          w.add({term: "in the wild", tr: "в дикой природе", pack: "IELTS: Topic phrases"});
          out.retag = w.packs();
          JSON.stringify(out);
        """
        r = subprocess.run(["osascript", "-l", "JavaScript", "-e", js], capture_output=True, text=True)
        self.assertEqual(r.returncode, 0, r.stderr[-500:])
        o = json.loads(r.stdout)
        self.assertEqual(o["packs"], [{"name": "IELTS: Linking words", "count": 2}, {"name": "IELTS: Opinion phrases", "count": 1}, {"name": "", "count": 1}])
        c = o["closed"]
        self.assertIn('data-wgroup="IELTS"', c)
        self.assertIn("My own words", c)
        self.assertNotIn("Linking words", c.split('<div class="packs">')[1].split('id="wSearch"')[0], "пока не нажала IELTS, список закрыт")
        op = o["open"].split('<div class="packs">')[1].split('id="wSearch"')[0]
        for name in ["Opinion phrases", "Linking words", "All IELTS"]:
            self.assertIn(name, op)
        self.assertEqual(op.count('data-wpack="IELTS: '), 2)
        self.assertEqual(o["filtered"], ["as a result", "on the other hand"])
        self.assertNotIn("from my point of view", o["afterPick"].split('id="wList"')[1])
        self.assertNotIn('class="packmenu"', o["afterPick"], "после выбора список закрывается")
        self.assertIn("Linking words · 2", o["afterPick"], "выбранный пак виден на кнопке IELTS")
        self.assertEqual(o["group"], 3)
        self.assertEqual(o["own"], ["in the wild"])
        self.assertEqual(o["all"], 4)
        self.assertEqual(o["afterAdd"], 5, "после добавления слова фильтр сброшен: новое слово не прячется")
        self.assertEqual([p["name"] for p in o["retag"]], ["IELTS: Linking words", "IELTS: Opinion phrases", "IELTS: Topic phrases", ""])

class HeadingsLesson(unittest.TestCase):
    """Урок 21.12. Учитель 17.12: задания Reading только официальные и без изменений — «не придумывай сам».
    Здесь это Cambridge English (UCLES 2009; разрешено копировать без изменений для занятий, бесплатно): Matching headings (Academic, Passage 6),
    Matching information (Academic, Passage 7), Matching headings (General Training, «Robots at work») в домашке.
    Вокруг заданий — наше: Speaking, отработка домашки, слова, листы ответов. Тексты и вопросы сверяются с официальными PDF в source-ielts/official-samples."""
    TITLES = ["Warm-up", "Last week, differently", "Headings and information", "Passage 1", "Passage 2", "Grammar", "Discussion", "Homework"]
    OFFICIAL = ROOT.parent / "source-ielts" / "official-samples"

    @staticmethod
    def norm(t):
        t = re.sub(r"(?<=\w)-\s*\n\s*(?=[a-z])", "-", t)
        return re.sub(r"\s+", " ", t).strip()

    def official(self, name):
        return self.norm((self.OFFICIAL / name).read_text(encoding="utf-8"))

    def setUp(self):
        d = ielts("i4", 0, expose="{lessons: window.IELTS, tasks: window.PRACTICE['ielts-4'].all}")["exposed"]
        self.l = [x for x in d["lessons"] if x["id"] == "i4"][0]
        self.full = self.l
        self.l = dict(self.l, steps=[s for s in self.l["steps"] if not s.get("extra")])
        self.tasks = {t["id"]: t for t in d["tasks"]}

    def step(self, title):
        return [s for s in self.l["steps"] if s["title"] == title][0]

    def test_shape(self):
        self.assertEqual(self.l["date"], "2026-12-21")
        self.assertEqual([s["title"] for s in self.l["steps"]], self.TITLES)
        self.assertEqual([s["minutes"] for s in self.l["steps"] if not s.get("home")], [8, 5, 5, 14, 11, 12, 5])
        self.assertTrue(self.l["aims"][0].startswith("🎯 Goal:"))
        self.assertEqual(self.l["steps"][-1].get("tries"), 2)
        self.assertFalse(self.l.get("snow"), "снег был только в уроке 14.12")
        self.assertEqual(self.full["steps"][-1]["title"], "Vocabulary pack")

    def test_official_passages_and_questions_are_word_for_word(self):
        sources = {"i4-head1": ("academic-type5-matching-headings.txt", "Sample Task"), "i4-info": ("academic-type4-matching-information.txt", "Sample Task"),
                   "i4-headhome": ("general-training-type5-matching-headings.txt", "ROBOTS AT WORK")}
        for tid, (name, before) in sources.items():
            t, src = self.tasks[tid], self.official(name)
            joined = self.norm(" ".join(t["text"]))
            at = src.index(joined)  # весь текст — одним куском, без пропусков и вставок
            self.assertTrue(src[:at].rstrip().endswith(before), "текст начинается не с начала: " + tid)
            tail = src[at + len(joined):].strip()
            self.assertTrue(tail == "" or tail.startswith("Questions"), "текст оборван: " + tid)
            self.assertGreaterEqual(len(joined.split()), 250)

    def test_official_instructions_headings_and_questions_are_exact(self):
        h6 = ["The probable effects of the new international trade agreement", "The environmental impact of modern farming", "Farming and soil erosion", "The effects of government policy in rich countries", "Governments and management of the environment", "The effects of government policy in poor countries", "Farming and food output", "The effects of government policy on food output", "The new prospects for world trade"]
        hr = ["Robots working together", "Preparing LGVs for take-over", "Looking ahead", "The LGVs’ main functions", "Split location for newspaper production", "Newspapers superseded by technology", "Getting the newspaper to the printing centre", "Controlling the robots", "Beware of robots!"]
        roman = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"]
        self.assertEqual([(o["k"], o["t"]) for o in self.tasks["i4-head1"]["opts"]], list(zip(roman, h6)))
        self.assertEqual([(o["k"], o["t"]) for o in self.tasks["i4-headhome"]["opts"]], list(zip(roman, hr)))
        self.assertEqual(self.tasks["i4-head1"]["intro"], "Sample Passage 6 has six sections A-F. Choose the correct heading for sections A-D and F from the list of headings below. Write the correct number i-ix in boxes 1-5 on your answer sheet. Example: Section E — vi")
        self.assertEqual(self.tasks["i4-info"]["intro"], "Sample Passage 7 has eight paragraphs labelled A-H. Which paragraphs contains the following information? Write the correct letter A-H in boxes 14-19 on your answer sheet. NB You may use any letter more than once.")
        self.assertEqual(self.tasks["i4-headhome"]["intro"], "The text has seven paragraphs A-G. Choose the correct heading for paragraphs A, B and D-G from the list of headings below. Write the correct number, i-ix, in boxes 27-32 on your answer sheet. Example: Paragraph C — ix")
        self.assertEqual([it["q"] for it in self.tasks["i4-head1"]["items"]], ["Section A", "Section B", "Section C", "Section D", "Section F"])
        self.assertEqual([it["q"] for it in self.tasks["i4-info"]["items"]], ["a comparison of past and present transportation methods", "how driving habits contribute to road problems", "the relative merits of cars and public transport", "the writer’s prediction on future solutions", "the increasing use of motor vehicles", "the impact of the car on city development"])
        self.assertEqual([it["q"] for it in self.tasks["i4-headhome"]["items"]], ["Paragraph A", "Paragraph B", "Paragraph D", "Paragraph E", "Paragraph F", "Paragraph G"])
        self.assertEqual(self.tasks["i4-info"]["textTitle"], "The Motor Car")
        for name, task in (("academic-type5-matching-headings.txt", "i4-head1"), ("academic-type4-matching-information.txt", "i4-info"), ("general-training-type5-matching-headings.txt", "i4-headhome")):
            src = self.official(name)
            for needle in [self.tasks[task]["intro"].split(" Example")[0]] + [it["q"] for it in self.tasks[task]["items"]] + [o["t"] for o in self.tasks[task]["opts"] if len(o["t"]) > 12]:
                self.assertIn(self.norm(needle), src, needle[:60])

    def test_homework_hints_are_found_by_question_number(self):
        # Проверка PR 105: подсказки ищутся по номеру вопроса it.n — у «Robots at work» это 27–32.
        for step in self.l["steps"]:
            for b in step["blocks"]:
                if b["type"] == "minitask" and b.get("help"):
                    for it in self.tasks[b["task"]]["items"]:
                        self.assertTrue(b["help"].get(str(it["n"]), [""])[0], "нет подсказки к вопросу %s" % it["n"])

    def test_official_keys(self):
        keys = {"i4-head1": ["v", "vii", "ii", "iv", "i"], "i4-info": ["C", "F", "E", "H", "A", "D"], "i4-headhome": ["v", "vii", "iv", "i", "viii", "iii"]}
        for tid, k in keys.items():
            self.assertEqual([it["a"][0] for it in self.tasks[tid]["items"]], k, tid)
        self.assertEqual([it["n"] for it in self.tasks["i4-head1"]["items"]], [1, 2, 3, 4, 5])
        self.assertEqual([it["n"] for it in self.tasks["i4-info"]["items"]], [14, 15, 16, 17, 18, 19])
        self.assertEqual([it["n"] for it in self.tasks["i4-headhome"]["items"]], [27, 28, 29, 30, 31, 32])
        self.assertIn("Example", self.tasks["i4-head1"]["intro"])
        self.assertIn("Section E", self.tasks["i4-head1"]["intro"])

    def test_nothing_in_the_reading_tasks_is_invented(self):
        # Учитель 17.12: никаких своих текстов и вопросов в Reading.
        for tid, t in self.tasks.items():
            if tid in ("i4-words", "i4-gram"):
                continue
            self.assertIn(tid, ("i4-head1", "i4-info", "i4-headhome"), "лишнее задание Reading: " + tid)
        for step in self.full["steps"]:
            for b in step["blocks"]:
                if b.get("task"):
                    self.assertIn(b["task"], ("i4-head1", "i4-info", "i4-headhome", "i4-words", "i4-gram"))
        self.assertIn("UCLES", json.dumps([b.get("source") for s in self.l["steps"] for b in s["blocks"] if b["type"] == "minitask"]))

    def test_pictures_are_not_repeated_from_other_lessons(self):
        # Учитель 17.12: «ты одни и те же картинки используешь? зачем?» — раздел 3 получил бесплатное фото Unsplash (Ian Ward).
        d = ielts("i4", 0, expose="window.IELTS")["exposed"]
        mine = [self.l.get("cover")] + [s.get("image") for s in self.l["steps"]]
        others = [x for l in d if l["id"] != "i4" for x in [l.get("cover")] + [s.get("image") for s in l["steps"]]]
        for pic in mine:
            if pic:
                self.assertNotIn(pic, others, "картинка уже была в другом IELTS-уроке: " + pic)
        self.assertEqual(self.step("Headings and information")["image"], "media/memes/u01-signpost.jpg")
        self.assertTrue((ROOT / "media" / "memes" / "u01-signpost.jpg").is_file())
        credits = (ROOT / "media" / "CREDITS.txt").read_text(encoding="utf-8")
        self.assertIn("u01-signpost.jpg", credits)
        self.assertIn("Ian Ward", credits)

    def test_homework_is_recycled_not_repeated(self):
        step = self.step("Last week, differently")
        self.assertNotIn("minitask", [b["type"] for b in step["blocks"]], "задание из домашки заново не решаем")
        self.assertFalse([b for b in step["blocks"] if b.get("task")])
        text = json.dumps(step, ensure_ascii=False).lower()
        for word in ["instinctive", "pinpoint", "inherited", "habitats", "drown out", "sharply", "imitation", "clinging"]:
            self.assertIn(word, text, "слово прошлой домашки: " + word)
        self.assertIn("roulette", [b["type"] for b in step["blocks"]], "игра со словами прошлой недели")
        self.assertTrue(any(b["type"] == "reveal" for b in step["blocks"]))
        self.assertNotIn("Note completion", text)

    def test_last_week_has_no_octopus_no_friend_no_filler(self):
        # Учитель 17.12: «нафига рассказывать про осьминога… какому другу — у нас репетиторство… зачем эта вода».
        step = self.step("Last week, differently")
        text = json.dumps(step, ensure_ascii=False).lower()
        for bad in ("octopus", "🐙", "friend", "no checking today", "we don’t open it again", "we don't open it again", "is done"):
            self.assertNotIn(bad, text, bad)
        self.assertEqual(step["blocks"][0]["title"], "🔁 Say it better", "сразу к делу, без вводной «воды»")

    def test_say_it_better_is_about_last_weeks_animals_with_last_weeks_phrases(self):
        # Учитель 21.12: «про транспорт мы же в прошлый раз не говорили… вроде про животных… распространённые предложения…
        # чтобы она перефразировала это на уровень IELTS» новыми фразами из прошлого урока.
        blocks = self.step("Last week, differently")["blocks"]
        said = [b for b in blocks if b["type"] == "talk"][0]["items"]
        ideas = [b for b in blocks if b["type"] == "reveal"][0]["text"].split(" / ")
        self.assertEqual((len(said), len(ideas)), (8, 8))
        for bad in ("transport", "traffic", "cars"):
            self.assertNotIn(bad, " ".join(said + ideas).lower())
        # Учитель 21.12: цель 6–7 баллов — «на хорошем уверенном уровне», без разнобоя, слова пригодятся и в ЕГЭ.
        self.assertEqual([y.split(". ", 1)[1] for y in ideas], ["From my point of view, animals shouldn’t be kept in zoos.", "It is essential to protect wild animals.", "Cutting down forests is a growing threat to many species.", "Having a dog has a positive effect on your health.", "Plastic rubbish is harmful to birds.", "A large number of people in my city keep cats.", "The number of bees has declined.", "Dogs are loyal companions. On the other hand, they need a lot of time."])
        d = ielts("i4", 0, expose="window.IELTS")["exposed"]
        pack = " ".join(x["e"] for b in [l for l in d if l["id"] == "i3"][0]["steps"][-1]["blocks"] for x in b.get("items", [])).replace("’", "'").lower()
        for stem in ("from my point of view", "it is essential to", "a growing threat to", "a positive effect on", "harmful to", "decline", "loyal companion", "on the other hand"):
            self.assertIn(stem, pack, "фраза из прошлого урока: " + stem)
        for x in said:
            self.assertIn("**", x, "выделено, что заменить: " + x)
        for heavy in ("considerable", "steadily", "poses", "convinced", "crucial", "lots of"):
            self.assertNotIn(heavy, " ".join(ideas).lower())

    def test_speaking_is_one_topic_through_the_lesson(self):
        w = json.dumps(self.step("Warm-up")["blocks"]).lower()
        d = json.dumps(self.step("Discussion")["blocks"]).lower()
        for part in (w, d):
            self.assertIn("transport", part)
        self.assertEqual(self.step("Warm-up")["blocks"][0]["type"], "brief")
        self.assertIn("speak", [b["type"] for b in self.step("Warm-up")["blocks"]])

    def test_passage_steps(self):
        for title, ids in (("Passage 1", ["i4-head1"]), ("Passage 2", ["i4-info"])):
            step = self.step(title)
            self.assertTrue(step.get("split"))
            m = [b for b in step["blocks"] if b["type"] == "minitask"]
            self.assertEqual([b["task"] for b in m], ids)
            self.assertEqual(m[0]["paras"], list(range(len(self.tasks[ids[0]]["text"]))))
            html = ielts("i4", [s["title"] for s in self.l["steps"]].index(title), expose="window.App.routes.ielts(['ielts', 'i4'])")["exposed"]
            self.assertIn('class="ls-split"', html)
            self.assertIn("UCLES", html, "источник виден на экране")

    def test_headings_options_are_roman_and_letters_are_a_to_h(self):
        for tid in ("i4-head1", "i4-headhome"):
            t = self.tasks[tid]
            self.assertEqual([o["k"] for o in t["opts"]], ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix"])
        self.assertEqual([o["k"] for o in self.tasks["i4-info"]["opts"]], list("ABCDEFGH"))

    def test_grammar_section_conditionals(self):
        # Учитель 17.12: уровень почти C1 — present perfect слишком просто; нужны conditionals 0–3, без mixed.
        step = self.step("Grammar")
        m = [b for b in step["blocks"] if b["type"] == "minitask"]
        self.assertEqual([b["task"] for b in m], ["i4-gram"])
        t = self.tasks["i4-gram"]
        self.assertEqual(t["title"], "Conditionals")
        self.assertEqual(len(t["items"]), 10)
        ans = {1: "boils", 2: "builds", 3: "had", 4: "had been widened", 5: "were", 6: "takes", 7: "would have bought",
               8: "would give", 9: "will cancel", 10: "had taken"}
        for it in t["items"]:
            self.assertEqual(it["q"].count("______"), 1)
            self.assertEqual(len(it["opts"]), 3)
            self.assertEqual([o["t"] for o in it["opts"] if o["k"] == it["a"][0]][0], ans[it["n"]])
            self.assertNotRegex(it["q"], "[А-Яа-я]")
        counts = [sum(1 for it in t["items"] if it["a"][0] == k) for k in "ABC"]
        self.assertLessEqual(max(counts), 4, "ответы не должны быть одной буквой")
        self.assertEqual(len({it["a"][0] for it in t["items"]}), 3, "встречаются A, B и C")
        text = json.dumps(step, ensure_ascii=False)
        low = text.lower()
        for must in ("zero", "first", "second", "third"):
            self.assertIn(must, low)
        self.assertIn("were", low)
        self.assertNotIn("present perfect", low)
        self.assertNotIn("past simple?", low)
        self.assertRegex(low, "mixed", "сказано, что mixed — не сегодня")
        types = [b["type"] for b in step["blocks"]]
        self.assertIn("talk", types, "после теста — устно, 3 вопроса на conditionals")
        html = ielts("i4", [s["title"] for s in self.full["steps"]].index("Grammar"), expose="window.App.routes.ielts(['ielts', 'i4'])")["exposed"]
        self.assertIn("Conditionals", html)
        self.assertNotRegex(html, "[А-Яа-яЁё]")
        end = json.dumps(self.step("Discussion"), ensure_ascii=False).lower()
        self.assertIn("conditional", end)
        self.assertNotIn("present perfect", end)

    FRAG = {"to go hand in hand": "go hand in hand", "a vested interest": "vested interest", "to scrap a policy": "scrapped most farm support",
            "to drive up prices": "drive up the price", "to diversify": "diversify", "sustainable in the long run": "sustainable in the long run",
            "to give rise to": "given rise to", "excessive levels of": "excessive levels of", "to be locked into": "locked into",
            "in terms of": "in terms of", "to be blessed with": "blessed with", "to predominate": "predominate"}

    def test_word_summaries_after_each_text(self):
        # Учитель 17.12: после текста — сводка полезных слов: слово из текста, значение по-английски, наш пример; ＋ в словарик.
        src = {"Passage 1": self.official("academic-type5-matching-headings.txt"), "Passage 2": self.official("academic-type4-matching-information.txt")}
        for title, text in src.items():
            blocks = [b for b in self.step(title)["blocks"] if b["type"] == "vocab"]
            self.assertEqual(len(blocks), 1)
            self.assertEqual(blocks[0]["pack"], "IELTS: Words from texts")
            self.assertGreaterEqual(len(blocks[0]["items"]), 6)
            for x in blocks[0]["items"]:
                self.assertTrue(x["m"] and x["ex"] and re.search("[а-яё]", x["tr"]), x["e"])
                self.assertNotRegex(x["e"] + x["m"] + x["ex"], "[А-Яа-яЁё]")
                frag = self.FRAG[x["e"]]
                self.assertIn(frag.lower(), text.lower().replace("’", "'"), "фраза взята из текста: " + x["e"])
                self.assertNotIn(x["ex"], text, "пример наш, не из текста")
            html = ielts("i4", [s["title"] for s in self.full["steps"]].index(title), expose="window.App.routes.ielts(['ielts', 'i4'])")["exposed"]
            self.assertIn("Useful words from", html)
            self.assertEqual(html.count("data-lsvadd="), len(blocks[0]["items"]))

    def test_discussion_ends_with_a_today_you_can_summary(self):
        last = self.step("Discussion")["blocks"][-1]
        self.assertEqual(last["type"], "list")
        self.assertIn("Today you can", last["title"])
        self.assertGreaterEqual(len(last["items"]), 4)

    def test_every_section_renders(self):
        for n in range(len(self.full["steps"])):
            html = ielts("i4", n, expose="window.App.routes.ielts(['ielts', 'i4'])")["exposed"]
            self.assertNotRegex(html, r"undefined|NaN|\[object", "раздел %d" % (n + 1))
            self.assertGreater(len(html), 800)

    def test_homework_has_headings_words_and_speaking(self):
        step = self.l["steps"][-1]
        kinds = [b.get("task") or b["type"] for b in step["blocks"]]
        for k in ("i4-headhome", "i4-words", "record"):
            self.assertIn(k, kinds)
        self.assertEqual(len(self.tasks["i4-words"]["items"]), 8)
        for it in self.tasks["i4-words"]["items"]:
            quote = re.findall("“([^”]+)”", it["q"])[1].strip("….").strip()
            src = self.official("academic-type5-matching-headings.txt") + " " + self.official("academic-type4-matching-information.txt")
            self.assertIn(quote.split("…")[-1].strip(" .”"), src.replace("’", "'"), "цитата из официального текста: " + it["q"])

    def test_pack_at_the_end_follows_the_pack_rules(self):
        blocks = [b for b in self.full["steps"][-1]["blocks"] if b["type"] == "vocab"]
        items = [x for b in blocks for x in b["items"]]
        self.assertGreaterEqual(len(items), 20)
        packs = {b["pack"] for b in blocks}
        self.assertIn("IELTS: Useful synonyms", packs)
        self.assertIn("IELTS: Linking words", packs)
        self.assertTrue(all(b["pack"].startswith("IELTS: ") for b in blocks))
        for x in items:
            self.assertTrue(x["m"] and x["ex"] and re.search("[а-яё]", x["tr"]), x["e"])
        for b in blocks:
            if b["pack"] in ("IELTS: Linking words", "IELTS: Useful synonyms"):
                for x in b["items"]:
                    self.assertTrue(x.get("was"), "слабая фраза рядом с сильной: " + x["e"])


class EngineKept(unittest.TestCase):
    """Общий движок уроков (js/lesson-ui.js) после удаления олимпиадных уроков: проверки перенесены на уроки IELTS."""
    def lessons(self):
        return ielts("i5", 0, expose="window.IELTS")["exposed"]

    def test_every_step_renders_while_its_timer_runs(self):
        # Ревью PR 32: var left в игре «sort» затенял функцию таймера left(end) — шаг с идущим таймером падал.
        stub = """
          var window = this, store = {};
          var el = function(){ return {textContent: "", appendChild: function(){}, classList: {add: function(){}, remove: function(){}}}; };
          var document = {createElement: el, head: {appendChild: function(){}}, body: {appendChild: function(){}},
                          addEventListener: function(){}, querySelectorAll: function(){ return []; }, querySelector: function(){ return null; }};
          var localStorage = {getItem: function(k){ return store[k] || null; }, setItem: function(k, v){ store[k] = v; }};
          var location = {hash: "#/ielts/i1"};
          window.addEventListener = function(){}; var setInterval = function(){};
          window.App = {esc: function(s){ return String(s); }, render: function(){}, keepScroll: function(f){ f(); }, routes: {}, words: {}};
        """
        ui = (ROOT / "js" / "lesson-ui.js").read_text(encoding="utf-8")
        js = stub + IELTS_SRC + """
          var errs = [], n = 0;
          window.IELTS.forEach(function(l){ l.steps.forEach(function(s, i){
            var keys = [null];
            s.blocks.forEach(function(b, k){ if (b.type === "timer") keys.push(l.id + ":" + i + ":" + k); if (b.type === "speak") keys.push(l.id + ":" + i + ":" + k + "s"); });
            keys.forEach(function(key){
              var o = {}; o[l.id] = i; n++;
              store["olymp-lessons"] = JSON.stringify({i1rev: 3, i2rev: 3, step: o, timer: key ? {key: key, end: Date.now() + 60000} : null});
              window.App.routes = {};
              (function(){ """ + ui + """ })();
              try { var html = window.App.routes.ielts(["ielts", l.id]); if (key && html.indexOf("ls-clock") < 0) errs.push(l.id + ":" + i + " no clock"); }
              catch (e) { errs.push(l.id + ":" + i + " timer " + key + ": " + e.message); }
            });
          }); });
          JSON.stringify({errs: errs, n: n});
        """
        out = subprocess.run(["osascript", "-l", "JavaScript", "-e", js], capture_output=True, text=True)
        self.assertEqual(out.returncode, 0, out.stderr[-500:])
        res = json.loads(out.stdout)
        self.assertEqual(res["errs"], [])
        self.assertGreater(res["n"], 40)

    def spin_target(self):
        l = [x for x in self.lessons() if x["id"] == "i5"][0]
        i = [j for j, s in enumerate(l["steps"]) if s["title"] == "Awards of 2026"][0]
        k = [j for j, b in enumerate(l["steps"][i]["blocks"]) if b["type"] == "roulette"][0]
        return i, k

    def test_every_working_section_has_both_clear_buttons(self):
        l = [x for x in self.lessons() if x["id"] == "i5"][0]
        for i, s in enumerate(l["steps"]):
            html = ielts("i5", i, expose="window.App.routes.ielts(['ielts', 'i5'])")["exposed"]
            if s.get("extra"):
                self.assertNotIn("data-lsclear", html, s["title"])
            else:
                self.assertIn('data-lsclear="i5:%d:"' % i, html, s["title"])
                self.assertIn('data-lsclear="i5:"', html, s["title"])

    def test_clear_this_section_asks_twice_and_keeps_other_sections(self):
        i, k = self.spin_target()
        key = "i5:%d:%d" % (i, k)
        spin = ["click", "lsspin", key]
        g = "JSON.parse(store['olymp-lessons']).games"
        once = ielts("i5", i, events=[spin, ["click", "lsclear", "i5:%d:" % i]], expose=g)["exposed"]
        self.assertIn(key, once, "одно касание — ещё не стёрто")
        twice = ielts("i5", i, events=[spin, ["click", "lsclear", "i5:%d:" % i], ["click", "lsclear", "i5:%d:" % i]], expose=g)["exposed"]
        self.assertEqual([x for x in (twice or {}) if x.startswith("i5:%d:" % i)], [])

    def test_clear_the_whole_lesson_keeps_other_lessons(self):
        i, k = self.spin_target()
        ev = [["click", "lsspin", "i5:%d:%d" % (i, k)], ["click", "lsclear", "i5:"], ["click", "lsclear", "i5:"]]
        out = ielts("i5", i, events=ev, init={"i1rev": 3, "i2rev": 3, "games": {"i4:1:1": {"seen": [0]}}}, expose="JSON.parse(store['olymp-lessons']).games")["exposed"]
        self.assertEqual([x for x in out if x.startswith("i5:")], [])
        self.assertEqual(out["i4:1:1"], {"seen": [0]}, "другие уроки не трогаем")



class ChristmasLesson(unittest.TestCase):
    """Урок 28.12 (учитель 23.12 и 24.12): рождественский урок — лёгкий, игровой, весёлый, «минимум IELTS»: без Describe the picture и Part 2/3.
    Игры: Two truths and a lie (с рулеткой тем для учителя), Awards of 2026, Explain without saying, Emoji stories, Would you rather с картинками.
    В конце — колесо на три предсказания. Reading-заданий нет; домашку (Reading-тесты на каникулы) учитель задаёт сама."""
    TITLES = ["Warm-up", "Last week’s words", "Two truths and a lie", "Awards of 2026", "Explain without saying", "Emoji stories", "Would you rather", "Plans for 2027"]

    def setUp(self):
        d = ielts("i5", 0, expose="window.IELTS")["exposed"]
        self.all = d
        self.full = [x for x in d if x["id"] == "i5"][0]
        self.steps = [s for s in self.full["steps"] if not s.get("extra")]

    def step(self, title):
        return [s for s in self.full["steps"] if s["title"] == title][0]

    def roulette(self, title):
        return [b for b in self.step(title)["blocks"] if b["type"] == "roulette"][0]

    def test_shape_is_one_hour_without_homework(self):
        self.assertEqual(self.full["date"], "2026-12-28")
        self.assertEqual([s["title"] for s in self.steps], self.TITLES)
        self.assertEqual([s["minutes"] for s in self.steps], [6, 5, 10, 7, 8, 6, 9, 9])
        self.assertEqual(sum(s["minutes"] for s in self.steps), 60)
        self.assertEqual([s["title"] for s in self.full["steps"]][-2:], ["Vocabulary pack", "New Year wheel"])
        self.assertFalse([s for s in self.full["steps"] if s.get("home")], "домашку (Reading-тесты) задаёт учитель сама")
        self.assertFalse(self.full.get("snow"), "снег по экрану не идёт; он только внутри колеса")
        self.assertTrue(self.full["aims"][0].startswith("🎯 Goal:"))
        self.assertIn("have fun", self.full["aims"][0])

    def test_it_is_a_game_lesson_not_an_exam_lesson(self):
        text = json.dumps(self.steps, ensure_ascii=False).lower()
        for bad in ("speaking part", "describe the picture", "describe a ", "band ", "examiner", "ielts", "part 2", "part 3", "in the foreground"):
            self.assertNotIn(bad, text, bad)
        for s in self.steps:
            for b in s["blocks"]:
                self.assertIn(b["type"], ("brief", "list", "talk", "timer", "roulette", "pics"), s["title"])
                self.assertFalse(b.get("task"))
        games = sum(1 for s in self.steps for b in s["blocks"] if b["type"] == "roulette")
        self.assertGreaterEqual(games, 6, "много игр с рулеткой")

    def test_two_truths_and_a_lie_has_ideas_for_the_teacher_too(self):
        st = self.step("Two truths and a lie")
        text = json.dumps(st, ensure_ascii=False)
        for must in ("two are true, one is a lie", "Never have I ever", "Fact or fib", "Lie detector"):
            self.assertIn(must, text)
        r = self.roulette("Two truths and a lie")
        self.assertGreaterEqual(len(r["items"]), 10, "темы для трёх предложений: подсказки, чтобы не придумывать на ходу")
        self.assertEqual(len(set(r["items"])), len(r["items"]))
        self.assertIn("timer", [b["type"] for b in st["blocks"]])

    def test_awards_include_what_you_ate_or_cooked(self):
        r = self.roulette("Awards of 2026")
        self.assertGreaterEqual(len(r["items"]), 8)
        self.assertTrue(any("ate or cooked" in i for i in r["items"]))
        self.assertTrue(any("funniest" in i for i in r["items"]))
        self.assertEqual(len(set(r["items"])), len(r["items"]))

    def test_explain_without_saying_cards_have_forbidden_words(self):
        r = self.roulette("Explain without saying")
        self.assertGreaterEqual(len(r["items"]), 10)
        for i in r["items"]:
            self.assertRegex(i, r"^\*\*[^*]+\*\* — don’t say: \w+, \w+, \w+$", i)
            word = re.match(r"\*\*(?:an? )?([^*]+)\*\*", i).group(1).lower()
            for banned in re.findall(r"\w+", i.split("don’t say:")[1].lower()):
                self.assertNotIn(banned, word, "запретное слово входит в само слово: " + i)

    def test_screen_rule_and_conditionals_are_in_the_lesson(self):
        self.assertIn("must not see it", json.dumps(self.step("Explain without saying"), ensure_ascii=False))
        self.assertIn("If I had to choose, I would", json.dumps(self.step("Would you rather"), ensure_ascii=False))

    def test_emoji_stories_are_three_emojis_each(self):
        r = self.roulette("Emoji stories")
        self.assertGreaterEqual(len(r["items"]), 8)
        for i in r["items"]:
            self.assertEqual(i.count("→"), 2, i)
            self.assertNotRegex(i, "[A-Za-z]", i)

    def test_would_you_rather_has_pictures_and_cards(self):
        st = self.step("Would you rather")
        pics = [b for b in st["blocks"] if b["type"] == "pics"][0]["items"]
        self.assertEqual(len(pics), 3)
        self.assertTrue(all(x["ask"].startswith("Would you rather") for x in pics))
        r = self.roulette("Would you rather")
        self.assertGreaterEqual(len(r["items"]), 8)
        self.assertTrue(all(i.startswith("Would you rather") for i in r["items"]))

    def test_pictures_are_free_photos_not_repeated(self):
        mine = [self.full["cover"]] + [s["image"] for s in self.steps if s.get("image")] + [x["src"] for s in self.steps for b in s["blocks"] if b["type"] == "pics" for x in b["items"]]
        self.assertEqual(len([x for x in mine if "memes/u0" in x]), len(mine), "только бесплатные фото Unsplash")
        others = [x for l in self.all if l["id"] != "i5" for x in [l.get("cover")] + [s.get("image") for s in l["steps"]]]
        credits = (ROOT / "media" / "CREDITS.txt").read_text(encoding="utf-8")
        for p in set(mine):
            self.assertTrue((ROOT / p).is_file(), p)
            self.assertNotIn(p, others, "уже было в другом уроке: " + p)
            self.assertIn(p.split("/")[-1], credits, "источник фото записан")
        pics = [b for s in self.steps for b in s["blocks"] if b["type"] == "pics"][0]["items"]
        self.assertFalse(set(s["image"] for s in self.steps if s.get("image")) & {x["src"] for x in pics}, "та же картинка сверху и в карточке")
        inside = mine[1:]  # обложка совпадает с картинкой разминки — так и задумано
        self.assertEqual(len(inside), len(set(inside)), "внутри урока нет двух одинаковых картинок")

    def test_last_week_words_come_back_as_a_game(self):
        r = self.roulette("Last week’s words")
        text = json.dumps(r, ensure_ascii=False).lower()
        for w in ("subsidise", "exacerbate", "contaminate", "diminish", "congestion", "afflicted", "depletion", "surpass"):
            self.assertIn(w, text, "слово домашки 21.12: " + w)
        self.assertNotIn("minitask", [b["type"] for b in self.step("Last week’s words")["blocks"]])

    def test_plans_are_light_and_end_with_what_we_did_today(self):
        text = json.dumps(self.step("Plans for 2027"), ensure_ascii=False)
        for must in ("Today you", "headlines", "looking forward to", "Fingers crossed", "31 December 2027"):
            self.assertIn(must, text)

    def test_every_screen_is_english_except_the_pack_translations(self):
        for i, s in enumerate(self.full["steps"]):
            html = ielts("i5", i, expose="window.App.routes.ielts(['ielts', 'i5'])")["exposed"]
            if s["title"] == "Vocabulary pack":
                continue
            self.assertNotRegex(html, "[А-Яа-яЁё]", s["title"])
            self.assertNotRegex(html, "undefined|NaN", s["title"])

    def test_vocabulary_pack_b1_b2_with_strong_and_weak_phrases(self):
        blocks = [b for b in self.step("Vocabulary pack")["blocks"] if b["type"] == "vocab"]
        self.assertEqual({b["pack"] for b in blocks}, {"IELTS: Topic phrases", "IELTS: Useful synonyms", "IELTS: Linking words", "IELTS: Idioms"})
        earlier = " ".join(json.dumps(s, ensure_ascii=False) for l in self.all if l["id"] != "i5" for s in l["steps"])
        seen = set()
        for b in blocks:
            for x in b["items"]:
                self.assertTrue(x["m"] and x["ex"] and re.search("[а-яё]", x["tr"]), x["e"])
                self.assertNotRegex(x["e"] + x["m"] + x["ex"], "[А-Яа-яЁё]")
                self.assertNotIn('"e": "%s"' % x["e"], earlier, "фраза уже была в прошлых паках: " + x["e"])
                self.assertNotIn(x["e"], seen)
                seen.add(x["e"])
                if b["pack"] in ("IELTS: Useful synonyms", "IELTS: Linking words"):
                    self.assertTrue(x.get("was"), "слабая фраза рядом с сильной: " + x["e"])
        self.assertGreaterEqual(len(seen), 20)


class NewYearWheel(unittest.TestCase):
    """Учитель 21.12 (колесо вернулось в рождественский урок 28.12, PR 109/110): «колесо рандома… в конце урока… закрытые окошки… на чём остановится, то и выпадет, красиво… новогоднее оформление,
    колокольчики»; тексты B1–B2, вперемешку пожелания и предсказания на 2027; «без звука»; «в конце просто самым», грамматику не трогать."""
    PAGE = "window.App.routes.ielts(['ielts', 'i5'])"

    def setUp(self):
        self.lessons = ielts("i5", 0, expose="window.IELTS")["exposed"]
        self.l = [x for x in self.lessons if x["id"] == "i5"][0]
        self.i = len(self.l["steps"]) - 1
        self.s = self.l["steps"][self.i]
        self.k = [j for j, b in enumerate(self.s["blocks"]) if b["type"] == "wheel"][0]
        self.items = self.s["blocks"][self.k]["items"]
        self.key = "i5:%d:%d" % (self.i, self.k)

    def page(self, events=(), extra=None):
        return ielts("i5", self.i, events=list(events), expose=extra or self.PAGE)["exposed"]

    def spin(self, n):
        # «Spin» и «к колесу» по очереди: пока открыто послание, колесо под ним не крутят.
        return ([["click", "lswheel", self.key], ["click", "lswclose", self.key]] * n)[:-1]

    def test_very_last_section_and_the_lesson_is_still_an_hour(self):
        self.assertTrue(self.s["festive"])
        self.assertEqual([s["title"] for s in self.l["steps"]][-3:], ["Plans for 2027", "Vocabulary pack", self.s["title"]])
        self.assertTrue(self.s["extra"], "не входит в 60 минут")
        self.assertEqual(sum(s["minutes"] for s in self.l["steps"] if not s.get("home") and not s.get("extra")), 60)
        for l in self.lessons:
            if l["id"] != "i5":
                self.assertFalse([s for s in l["steps"] if s.get("festive")])

    def test_nine_different_grand_messages_in_simple_english(self):
        # Учитель 24.12: «что-то побольше, грандиознее»; на экране открываются три из девяти.
        self.assertEqual(len(self.items), 9)
        self.assertEqual(len(set(self.items)), 9)
        for t in self.items:
            self.assertNotRegex(t, "[А-Яа-яЁё]")
            self.assertLessEqual(len(t.split()), 30, "прочитать с экрана за один вдох: " + t)
            self.assertGreaterEqual(len(t.split()), 14, "послание должно быть крупным, а не в одну строку: " + t)
        self.assertGreaterEqual(sum(t.startswith("May ") or " May " in t for t in self.items), 2, "пожелания")
        self.assertGreaterEqual(sum(" will " in t for t in self.items), 5, "предсказания")
        self.assertIn("2027", " ".join(self.items))

    def test_messages_are_for_varya_not_random(self):
        # Учитель 23.12: «не просто рандомные предсказания, а то, что она реально любит»; художку она уже закончила, олимпиада — не вспоминаем.
        text = " ".join(self.items).lower()
        for theme in ("subtitles", "english", "animal", "trip", "goat", "snacks", "story"):
            self.assertIn(theme, text, theme)
        for bad in ("olympiad", "drawing", "painting", "art school", "ielts", "score", "exam"):
            self.assertNotIn(bad, text, "урок без экзамена: послания не обещают баллов")

    def test_wheel_gives_three_predictions_and_a_goat_is_drawn(self):
        block = self.s["blocks"][self.k]
        self.assertEqual(block["limit"], 3)
        self.assertIn("Year of the Goat", json.dumps(self.s, ensure_ascii=False))
        html = self.page()
        self.assertIn('class="lw-goat"', html, "коза в центре колеса")
        self.assertEqual(html.count('class="lw-win"'), 9)

    def test_windows_are_closed_before_the_first_spin(self):
        html = self.page()
        self.assertEqual(html.count('class="lw-win"'), 9)
        self.assertNotIn("lw-win open", html)
        self.assertFalse([t for t in self.items if t[:20] in html], "послания не подсмотреть")
        self.assertIn('data-lswheel="%s"' % self.key, html)
        self.assertNotRegex(html, "[А-Яа-яЁё]|undefined|NaN")
        self.assertNotIn("Clear answers", html)
        self.assertNotIn("0 min", html.split('class="ls-head"')[1][:200])

    def test_spin_opens_one_window_with_its_message(self):
        for _ in range(3):
            out = self.page(self.spin(1), "{html: %s, g: JSON.parse(store['olymp-lessons']).games['%s']}" % (self.PAGE, self.key))
            cur = out["g"]["cur"]
            self.assertEqual(out["g"]["seen"], [cur])
            self.assertIn(self.items[cur], out["html"])
            self.assertEqual(out["html"].count("lw-win open"), 1)
            # колесо стоит так, что выпавшее окошко — под стрелкой сверху
            off = (out["g"]["rot"] + cur * 40) % 360
            self.assertLess(min(off, 360 - off), 16, "стрелка внутри сектора")

    def test_three_spins_then_the_three_predictions_are_listed(self):
        g = "JSON.parse(store['olymp-lessons']).games['%s']" % self.key
        out = self.page(self.spin(3), "{html: %s, g: %s}" % (self.PAGE, g))
        self.assertEqual(len(set(out["g"]["seen"])), 3)
        # четвёртое и пятое нажатия ничего не открывают
        more = self.page(self.spin(5), "{g: %s}" % g)
        self.assertEqual(len(more["g"]["seen"]), 3, "после трёх предсказаний колесо больше не крутится")
        both = self.page(self.spin(3) + [["click", "lswclose", self.key]], "{html: %s, g: %s}" % (self.PAGE, g))
        done = both["html"]
        self.assertNotIn("data-lswheel=", done)
        self.assertIn("data-lswreset=", done)
        self.assertIn("Your 3 predictions for 2027", done)
        for j in both["g"]["seen"]:
            self.assertTrue(self.items[j][:30] in done, "все три послания перечислены в конце: " + self.items[j][:30])
        self.assertEqual(done.count("lw-win open"), 3)
        again = self.page(self.spin(3) + [["click", "lswclose", self.key], ["click", "lswreset", self.key]], self.PAGE)
        self.assertNotIn("lw-win open", again)
        self.assertNotIn("Your 3 predictions", again)
        self.assertIn("data-lswheel=", again)

    def test_old_save_with_more_than_three_windows_shows_only_three(self):
        old = {"seen": [0, 1, 2, 3, 4], "cur": 4, "rot": 10, "open": False}
        out = ielts("i5", self.i, init={"i1rev": 3, "i2rev": 3, "games": {self.key: old}}, expose=self.PAGE)["exposed"]
        self.assertIn("Your 3 predictions for 2027", out)
        self.assertEqual(out.split("lw-sumbox")[1].count("<li>"), 3, "в списке ровно три послания")

    def test_broken_saved_state_does_not_break_the_wheel(self):
        for bad in ({"seen": "x", "cur": 99, "rot": "y", "open": True}, {"seen": [1, 1, 50, None], "cur": 1, "rot": 5}):
            out = ielts("i5", self.i, init={"i1rev": 3, "i2rev": 3, "games": {self.key: bad}}, expose=self.PAGE)["exposed"]
            self.assertNotRegex(out, "undefined|NaN")
            self.assertEqual(out.count("lw-win"), 9)

    # Проверка PR 109. Здесь колесо крутится по-настоящему: кадры и таймеры — по очереди вручную.
    def animated(self, calm=False, leave=False):
        pre = """
          var frames = [], timers = [];
          window.requestAnimationFrame = function(f){ frames.push(f); };
          var setTimeout = function(f){ timers.push(f); };
          window.matchMedia = function(){ return {matches: CALM}; };
          function node(){ var n = {isConnected: true, shut: 0, classList: {add: function(c){ if (c === "shut") n.shut++; }, remove: function(){}}, style: {}, setAttribute: function(){},
              querySelectorAll: function(){ return []; }}; var kids = {}; n.querySelector = function(q){ return kids[q] || (kids[q] = node()); }; return n; }
          var shown = node();
          document.querySelector = function(q){ return q.indexOf("[data-wheel=") === 0 ? shown : null; };
        """.replace("CALM", "true" if calm else "false")
        leave_js = "var old = shown; old.isConnected = false; shown = node();" if leave else "var old = shown;"
        expose = """(function(){ var spinning = frames.length, drawn = %s; %s var t = 0;
            while (frames.length) { t += 7000; frames.shift()(t); } while (timers.length) timers.shift()();
            return {spinning: spinning, drawn: drawn, shut: shown.querySelector(".lw-show").shut, g: JSON.parse(store['olymp-lessons']).games['%s'], after: %s}; })()""" % (self.PAGE, leave_js, self.key, self.PAGE)
        return render_step("i5", self.i, pre=IELTS_SRC + pre, init={"i1rev": 3, "i2rev": 3}, events=[["click", "lswheel", self.key]], expose=expose)["exposed"]

    def test_leaving_the_section_mid_spin_still_shows_the_message(self):
        out = self.animated(leave=True)
        self.assertRegex(out["drawn"], r'class="spin" data-lswheel="[^"]+" disabled', "пока крутится, кнопка заблокирована и после перерисовки")
        self.assertEqual(out["shut"], 1, "послание открывается на заново нарисованном колесе")
        self.assertTrue(out["g"]["open"])
        self.assertIn("lw-show", out["after"])

    def test_wheel_spins_even_with_reduced_motion(self):
        out = self.animated(calm=True)
        self.assertTrue(out["spinning"], "учитель: «покрутили колесо» — крутится и при «уменьшить движение»")
        self.assertEqual(out["shut"], 1)

    def test_angle_is_right_after_every_spin(self):
        g = "JSON.parse(store['olymp-lessons']).games['%s']" % self.key
        for n in (1, 2, 3):
            st = self.page(self.spin(n), g)
            off = (st["rot"] + st["cur"] * 40) % 360
            self.assertLess(min(off, 360 - off), 16, n)

    def test_a_number_instead_of_saved_state_does_not_crash(self):
        for bad in (5, "x", [1]):
            out = ielts("i5", self.i, init={"i1rev": 3, "i2rev": 3, "games": {self.key: bad}}, expose=self.PAGE)["exposed"]
            self.assertEqual(out.count("lw-win"), 9, bad)

    def test_new_year_look_only_here_and_no_sound(self):
        html = self.page()
        self.assertEqual(html.count('class="ls-snow"'), 1)
        self.assertIn("lw-bell", html)
        self.assertIn("lw-lights", html)
        for i in range(self.i):
            other = ielts("i5", i, expose=self.PAGE)["exposed"]
            self.assertNotIn("ls-snow", other)
            self.assertNotIn("lw-", other)
        src = (ROOT / "js" / "lesson-ui.js").read_text(encoding="utf-8")
        self.assertNotIn("AudioContext", src, "учитель: без звука")



if __name__ == "__main__":
    unittest.main()
