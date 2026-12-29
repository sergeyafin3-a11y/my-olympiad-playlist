"""Каникулярный урок i6 (учитель 29.12.2026): две недели дома, без учителя.

Все Reading-задания уроков 7, 14 и 21 декабря подряд — с двумя попытками, подсказкой и объяснением; потом тесты по
conditionals и слова из уроков в упражнениях. Тексты и вопросы Reading не переписываем: берём готовые задания из уроков как есть
(PRACTICE уроков i2–i4), своё здесь только подсказки, грамматика и слова.
"""
import re
import unittest

from helpers import ROOT
from test_ielts import ielts

READING = ["i2-tfng", "i2-endings", "i2-tfng2", "i3-notes", "i3-tfng1", "i3-sent", "i3-tfng2", "i3-home", "i4-head1", "i4-headhome", "i4-info"]
NEW = ["i6-gram1", "i6-gram2", "i6-gram3", "i6-words1", "i6-words2", "i6-words3"]
PAGE = "window.App.routes.ielts(['ielts', 'i6'])"


def norm(s):
    return re.sub(r"\s+", " ", re.sub(r"[‘’]", "'", s)).lower()


class HolidayLesson(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        d = ielts("i6", 0, expose="{lessons: window.IELTS, practice: window.PRACTICE}")["exposed"]
        cls.lessons = d["lessons"]
        cls.tasks = {t["id"]: t for p in d["practice"].values() for t in p["all"]}
        cls.l = [x for x in cls.lessons if x["id"] == "i6"][0]

    def blocks(self, kind="minitask"):
        return [(i, k, b) for i, s in enumerate(self.l["steps"]) for k, b in enumerate(s["blocks"]) if b["type"] == kind]

    # ---------- форма урока ----------
    def test_it_is_a_self_study_lesson_after_christmas(self):
        self.assertEqual(self.l["date"], "2026-12-29")
        self.assertEqual(self.l["span"], "2 weeks at home")
        self.assertEqual(self.l["cover"], "media/memes/u06-book-and-tea.jpg")
        self.assertTrue((ROOT / self.l["cover"]).exists())
        self.assertIn("u06-book-and-tea", (ROOT / "media" / "CREDITS.txt").read_text(encoding="utf-8"))
        self.assertEqual([s["title"] for s in self.l["steps"]], [
            "Your two weeks", "The sound of the city", "Pen or keyboard?", "The language of the honeybee", "Wild in the city",
            "The octopus", "Matching headings 1", "Matching headings 2", "Matching information", "Grammar: conditionals", "Words"])

    def test_every_section_is_at_home_with_two_tries(self):
        for s in self.l["steps"][1:]:
            self.assertTrue(s.get("home"), s["title"])
            self.assertEqual(s.get("tries"), 2, s["title"])
            self.assertIsInstance(s["minutes"], int)
        self.assertTrue(self.l["steps"][0].get("home"))

    def test_reading_comes_in_lesson_order_unchanged(self):
        got = [b["task"] for i, k, b in self.blocks() if 1 <= i <= 8]
        self.assertEqual(got, READING)
        originals = {b["task"]: b for l in self.lessons if l["id"] in ("i2", "i3", "i4") for s in l["steps"] for b in s["blocks"] if b["type"] == "minitask"}
        for i, k, b in self.blocks():
            if b["task"] not in READING:
                continue
            o = originals[b["task"]]
            for f in ("items", "paras", "label", "title", "source"):
                self.assertEqual(b.get(f), o.get(f), "%s: %s как в уроке" % (b["task"], f))

    def test_old_lessons_are_not_touched(self):
        o = [b for l in self.lessons if l["id"] == "i2" for s in l["steps"] for b in s["blocks"] if b.get("task") == "i2-tfng"][0]
        self.assertNotIn("help", o)
        self.assertEqual([s["title"] for s in [x for x in self.lessons if x["id"] == "i4"][0]["steps"]][:2], ["Warm-up", "Last week, differently"])

    def test_no_new_reading_text_is_invented(self):
        for t in NEW:
            self.assertNotIn("text", self.tasks[t], t)
            self.assertNotIn("textTitle", self.tasks[t], t)

    # ---------- подсказки ----------
    def test_every_question_has_a_hint_and_a_reason(self):
        self.assertEqual(len(self.blocks()), len(READING) + len(NEW))
        for i, k, b in self.blocks():
            t = self.tasks[b["task"]]
            self.assertEqual(sorted(int(n) for n in b["help"]), sorted(b["items"]), b["task"])
            for n in b["items"]:
                hint, why = b["help"][str(n)]
                self.assertTrue(hint.strip() and why.strip(), "%s %s" % (b["task"], n))
                self.assertNotEqual(hint, why)
                self.assertNotRegex(hint + why, "[А-Яа-яЁё]")
                it = [x for x in t["items"] if x["n"] == n][0]
                for a in it.get("accept", []):
                    self.assertNotRegex(norm(hint), r"\b%s\b" % re.escape(norm(a)), "подсказка не выдаёт ответ: %s %s" % (b["task"], n))

    def test_quotes_in_reasons_really_are_in_the_text(self):
        for i, k, b in self.blocks():
            t = self.tasks[b["task"]]
            if "text" not in t:
                continue
            text = norm(" ".join(t["text"]))
            for n, (hint, why) in b["help"].items():
                for q in re.findall(r"“([^”]+)”", hint + " " + why):
                    for part in [p.strip(" .,") for p in re.split(r"…", q) if p.strip(" .,")]:
                        self.assertIn(norm(part), text, "%s %s: «%s» нет в тексте" % (b["task"], n, part))

    # ---------- грамматика и слова ----------
    def test_new_tasks_have_the_planned_size(self):
        sizes = {t: len(self.tasks[t]["items"]) for t in NEW}
        self.assertEqual(sizes, {"i6-gram1": 8, "i6-gram2": 10, "i6-gram3": 8, "i6-words1": 8, "i6-words2": 8, "i6-words3": 8})
        self.assertEqual([b["task"] for i, k, b in self.blocks() if i == 9], NEW[:3])
        self.assertEqual([b["task"] for i, k, b in self.blocks() if i == 10], NEW[3:])

    def test_answers_are_valid_and_spread_over_the_letters(self):
        for t in NEW:
            task = self.tasks[t]
            letters = []
            for it in task["items"]:
                if task["type"] == "choice":
                    own = it.get("opts") or task["opts"]
                    ks = [o["k"] for o in own]
                    self.assertEqual(len(it["a"]), 1)
                    self.assertIn(it["a"][0], ks, "%s %s" % (t, it["n"]))
                    self.assertEqual(len(set(ks)), len(ks))
                    letters.append(it["a"][0])
                else:
                    self.assertTrue(it["accept"] and all(a.strip() for a in it["accept"]), "%s %s" % (t, it["n"]))
                    self.assertIn("______", it["q"])
            if letters:
                top = max(letters.count(x) for x in set(letters))
                self.assertLessEqual(top / float(len(letters)), 0.5, "%s: ответы не должны быть почти всегда одной буквой %s" % (t, letters))
                self.assertGreaterEqual(len(set(letters)), 3, t)

    def test_each_choice_has_one_correct_gap_sentence(self):
        for t in ("i6-gram2", "i6-words2"):
            for it in self.tasks[t]["items"]:
                self.assertIn("______", it["q"], "%s %s" % (t, it["n"]))
                self.assertEqual(len(it["opts"]), 3)

    def test_grammar_and_words_are_in_english_and_have_instructions(self):
        for t in NEW:
            task = self.tasks[t]
            self.assertTrue(task["intro"].strip())
            self.assertNotRegex(str(task), "[А-Яа-яЁё]")

    def test_words_come_from_the_lessons(self):
        words = " ".join(it["q"] + str(it.get("opts", "")) for it in self.tasks["i6-words1"]["items"]) + str(self.tasks["i6-words1"]["opts"])
        for w in ("vested interest", "diversify", "scrap", "drive up", "go hand in hand", "give rise to"):
            self.assertIn(w, words.lower())
        idioms = " ".join(it["q"] for it in self.tasks["i6-words3"]["items"])
        for w in ("learn the", "blue", "elephant", "square", "extra"):
            self.assertIn(w, idioms)

    # ---------- как это видно на экране ----------
    def test_list_and_lesson_say_two_weeks_not_zero_minutes(self):
        d = ielts("i6", 0, expose="{list: window.App.routes.ielts(['ielts']), page: " + PAGE + "}")["exposed"]
        card = d["list"].split('href="#/ielts/i6"')[1].split("</a>")[0]
        self.assertIn("11 steps · 2 weeks at home", card)
        self.assertNotIn("0 min", card)
        self.assertIn("u06-book-and-tea", card)
        self.assertIn("60 minutes each, plus holiday practice", d["list"])
        self.assertEqual(self.l["steps"][0]["blocks"][0]["title"], "🗓 Your plan")
        self.assertIn("2 weeks at home", d["page"].split('class="taskhead"')[1].split("</h1>")[0])
        self.assertNotIn("· 0 min", d["page"])

    def test_every_section_opens_in_english_without_errors(self):
        for i, s in enumerate(self.l["steps"]):
            html = ielts("i6", i, expose=PAGE)["exposed"]
            self.assertIn("Section %d of 11" % (i + 1), html)
            self.assertNotIn("undefined", html, s["title"])
            body = html.split('class="ls-head"')[1]
            self.assertNotRegex(body, "[А-Яа-яЁё]", s["title"])

    def test_two_tries_work_on_a_new_task(self):
        i = 9
        k = [j for j, b in enumerate(self.l["steps"][i]["blocks"]) if b.get("task") == "i6-gram2"][0]
        key = "i6:%d:%d" % (i, k)
        task = self.tasks["i6-gram2"]
        wrong = [["type", "lmsel", "%s:%d" % (key, n), [o["k"] for o in it["opts"] if o["k"] != it["a"][0]][0]] for n, it in enumerate(task["items"])]
        b = self.l["steps"][i]["blocks"][k]
        first = ielts("i6", i, events=wrong + [["click", "lstry", key]], expose=PAGE)["exposed"]
        self.assertIn("💡 " + b["help"]["1"][0], first)
        self.assertNotIn(b["help"]["1"][1], first)
        second = ielts("i6", i, events=wrong + [["click", "lstry", key], ["click", "lstry", key]], expose=PAGE)["exposed"]
        self.assertIn(b["help"]["1"][1], second)
        self.assertIn("Answer:", second)

    # ---------- замечания ревью ----------
    def test_review_fixes(self):
        sent = self.l["steps"][4]["blocks"][0]["help"]
        self.assertIn("second sentence", sent["15"][0])
        self.assertIn("second sentence", sent["19"][0])
        self.assertNotIn("was", [o["t"] for o in self.tasks["i6-gram2"]["items"][8]["opts"]])
        acc = {it["n"]: it["accept"] for it in self.tasks["i6-gram3"]["items"]}
        for n, a in ((4, "'d be"), (7, "would've missed"), (7, "'d have missed"), (8, "'ll call")):
            self.assertIn(a, acc[n])
        self.assertIn("last night", self.tasks["i6-gram3"]["items"][2]["q"])

    def test_repeated_tasks_give_points_once(self):
        # Те же вопросы Reading в i6 и в прежних уроках не удваивают очки: считается лучший результат.
        right = dict((str(n), it["a"][0]) for n, it in enumerate(self.tasks["i2-tfng"]["items"]))
        wrong = dict((str(n), "NG" if it["a"][0] != "NG" else "T") for n, it in enumerate(self.tasks["i2-tfng"]["items"]))
        games = {"i2:3:0": {"pick": right, "checked": True}, "i6:1:1": {"pick": wrong, "checked": True, "first": 0, "tries": 2}}
        both = ielts("i6", 0, init={"i1rev": 3, "i2rev": 3, "games": games}, expose="window.App.ieltsPoints()")["exposed"]
        only_old = ielts("i6", 0, init={"i1rev": 3, "i2rev": 3, "games": {"i2:3:0": games["i2:3:0"]}}, expose="window.App.ieltsPoints()")["exposed"]
        self.assertEqual(both, only_old)
        self.assertEqual(both["got"], 8)
        unique = {}
        for l in self.lessons:
            for st in l.get("steps", []):
                for b in st["blocks"]:
                    if b["type"] == "minitask":
                        unique[b["task"]] = len(b["items"])
        self.assertEqual(both["max"], sum(unique.values()))

    # ---------- проверка «ученицей B1–B2» (агенты 29.12): объём и спорные места ----------
    def test_no_section_is_too_long_for_a_holiday_day(self):
        minutes = [s["minutes"] for s in self.l["steps"]]
        self.assertLessEqual(max(minutes), 30)
        self.assertTrue(170 <= sum(minutes) <= 230, sum(minutes))
        self.assertIn("Sections 7–11", self.l["steps"][0]["blocks"][0]["items"][2])

    def test_correct_english_is_not_marked_wrong(self):
        acc = {it["n"]: it["accept"] for it in self.tasks["i6-gram3"]["items"]}
        for n, a in ((4, "might be"), (4, "could be"), (7, "might have missed"), (7, "could have missed"),
                     (8, "am going to call"), (8, "can call"), (8, "may call")):
            self.assertIn(a, acc[n])
        sent = dict((it["n"], it["accept"]) for it in self.tasks["i3-sent"]["items"])
        self.assertIn("bridge", sent[17])
        self.assertIn("wing", sent[18])

    def test_weak_hints_were_rewritten(self):
        rob = self.blocks()[8][2]["help"] if False else [b for i, k, b in self.blocks() if b["task"] == "i4-headhome"][0]["help"]
        self.assertNotIn("Official clue words", " ".join(h + w for h, w in rob.values()))
        self.assertIn("paster robot", rob["30"][1])
        self.assertIn("ii", rob["30"][1])
        self.assertIn("safety", rob["31"][1].lower())
        h = dict((b["task"], b["help"]) for i, k, b in self.blocks())
        self.assertIn("NG", h["i2-tfng"]["7"][1])
        self.assertIn("not the same", h["i3-tfng1"]["11"][1])
        self.assertIn("little space", h["i3-tfng2"]["22"][1])
        self.assertIn("size", h["i3-tfng2"]["24"][1])
        self.assertIn("distances", h["i4-info"]["14"][1])
        self.assertIn("short sound", h["i6-words3"]["1"][0])
        self.assertIn("in practice", h["i6-words2"]["8"][0])


if __name__ == "__main__":
    unittest.main()
