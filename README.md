# Lexicon Legend

Тренажёр по английскому для подготовки к IELTS Academic: уроки по датам (вкладка IELTS), лексика, грамматика A1–B2 и личный словарик.
Задания Reading и Listening в уроках — официальные материалы (Cambridge English и др.) без изменений.

## Олимпиадная часть (архив)
С 23.12.2026 вкладки Exam (варианты ВсОШ, аудио, разборы «как решать») и Lesson (уроки к олимпиаде) убраны с сайта: Варя дальше не прошла.
Всё сохранено в прежнем виде:
- git-тег `olympiad-archive-2026-12-23` (в нём приложение целиком на день перед удалением);
- копия папки вне репозитория: `~/Downloads/olymp-varya/archive/olympiad-app-2026-12-23`.

Вернуть: `git fetch --tags && git checkout olympiad-archive-2026-12-23 -- data index.html js media tests tools` (или взять нужные файлы из папки-копии),
затем `python3 tools/bump_version.py` и тесты. Если нужны только вкладки Exam и Lesson, достаточно вернуть их файлы данных (`data/variant*.js`, `data/lessons.js`, `data/howto*.js`, `data/explain*.js`, `data/practice-mun.js`, `data/warmups.js`, `js/warmup-ui.js`, олимпиадное аудио в `media/`), строки `<script>` в `index.html` и две вкладки в списке `TABS`.

## Обновление
После любой правки в `js/` или `data/` — `python3 tools/bump_version.py`:
он ставит скриптам в `index.html` метку версии, чтобы браузер не смешивал
новую страницу со старыми файлами из кэша.
Он же пишет версию страницы в `version.json`: открытая старая страница
сверяется с ним и сама перезагружается на новую. Тесты: `python3 -m unittest discover -s tests`.
