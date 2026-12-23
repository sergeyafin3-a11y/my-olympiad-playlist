# Lexicon Legend

Тренажёр по английскому для подготовки к IELTS Academic: уроки по датам (вкладка IELTS), лексика, грамматика A1–B2 и личный словарик.
Задания Reading и Listening в уроках — официальные материалы (Cambridge English и др.) без изменений.

## Олимпиадная часть (архив)
С 23.12.2026 вкладки Exam (варианты ВсОШ, аудио, разборы «как решать») и Lesson (уроки к олимпиаде) убраны с сайта: Варя дальше не прошла.
Всё сохранено в прежнем виде:
- git-тег `olympiad-archive-2026-12-23` (в нём приложение целиком на день перед удалением);
- копия папки вне репозитория: `~/Downloads/olymp-varya/archive/olympiad-app-2026-12-23`.

Вернуть всё целиком: `git fetch --tags && git checkout olympiad-archive-2026-12-23 -- data index.html js media tests tools`
(или взять файлы из папки-копии), затем `python3 tools/bump_version.py` и тесты. Внимание: так перезапишутся и IELTS-файлы
(`data/ielts.js`, `tests/test_ielts.py`, `js/lesson-ui.js`), то есть уроки после 23.12 пропадут. Чтобы их сохранить, верните всё, кроме них:
`git checkout olympiad-archive-2026-12-23 -- data/variant*.js data/howto*.js data/explain*.js data/practice-mun.js data/lessons.js data/lesson-mun-26-27.js data/warmups.js data/videos.js js/warmup-ui.js media`,
а затем вручную: вернуть `<script>` этих файлов в `index.html`, две вкладки в `TABS` (Lesson, Exam), в `render()` вместо `ROUTES.ielts(["ielts"])`
вызов `home()`, а в `js/lesson-ui.js` взять из тега строки про `window.LESSONS`, `A.routes.lesson` и ветку `list("lesson")`.
Проще всего попросить Claude: «верни олимпиадные Lesson и Exam из тега olympiad-archive-2026-12-23».
