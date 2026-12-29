// Вкладка Lesson: занятия по датам из data/lessons.js и урок по шагам — как на интерактивной
// платформе: сверху шаги с минутами, внутри блоки (викторина, пример, «крючки», таймер,
// настоящее олимпиадное задание), снизу «Back / Next». Шаг урока запоминается.
// Из урока задание открывается обычным экраном задания, а наверху там — «← Back to the lesson».
(function () {
  var A = window.App, esc = A.esc;
  // Уроки IELTS (data/ielts.js) — тем же движком, но со своей вкладкой и своим списком.
  var LS = (window.IELTS || []).map(function (l) { l.course = "ielts"; return l; });
  function home(l) { return "#/ielts"; }
  function courseOf(l) { return l.course || "lesson"; }
  var KEY = "olymp-lessons", COLOR = "#2EC4D6";
  var st = { step: {}, from: null, timer: null };
  try { var raw = JSON.parse(localStorage.getItem(KEY) || "{}"); if (raw && typeof raw === "object" && !Array.isArray(raw)) st = Object.assign(st, raw); } catch (e) {}
  if (!st.step || typeof st.step !== "object") st.step = {};
  // Учитель 09.11: в урок 9 ноября первым разделом добавлена разминка, номера разделов сдвинулись: старые ответы попали бы в другие задания.
  if (st.l5rev !== 2) {
    Object.keys(st).forEach(function (k) { var o = st[k]; if (o && typeof o === "object" && !Array.isArray(o)) Object.keys(o).forEach(function (x) { if (x.indexOf("l5:") === 0) delete o[x]; }); });
    st.l5rev = 2;
  }
  // Проверка PR 85: в домашний раздел урока 16 ноября сверху добавлено «How it works» — ответы Listening, сохранённые раньше, переезжают вслед за заданиями.
  if (st.l6rev !== 1) {
    var mv = function (k) { var m = /^l6:3:(\d+)(:.*)?$/.exec(k); return m ? "l6:3:" + (+m[1] + 1) + (m[2] || "") : k; };
    Object.keys(st).forEach(function (k) { var o = st[k]; if (k === "step" || !o || typeof o !== "object" || Array.isArray(o)) return;
      var moved = {}; Object.keys(o).forEach(function (x) { if (mv(x) !== x) { moved[mv(x)] = o[x]; delete o[x]; } });
      Object.keys(moved).forEach(function (x) { o[x] = moved[x]; }); });
    if (st.timer && st.timer.key) st.timer.key = mv(st.timer.key);
    st.l6rev = 1; save();
  }
  // Проверка PR 90: урок IELTS i1 30.11 пересобран целиком — ответы и позиция прежнего варианта («Success and ambition») не подходят.
  if (st.i1rev == null) {
    Object.keys(st).forEach(function (k) { var o = st[k]; if (!o || typeof o !== "object" || Array.isArray(o)) return;
      if (k === "step") { delete o.i1; return; }
      Object.keys(o).forEach(function (x) { if (x.indexOf("i1:") === 0) delete o[x]; }); });
    if (st.timer && typeof st.timer.key === "string" && st.timer.key.indexOf("i1:") === 0) st.timer = null;
    st.i1rev = 2; save();
  }
  // Проверка PR 96: в домашний раздел i1 сверху добавлены «What IELTS is made of» и «How you are scored» — сохранённые ответы переезжают вслед за заданиями.
  if (st.i1rev === 2) {
    var mi1 = function (k) { var m = /^i1:7:(\d+)(.*)$/.exec(k), to = m && { 1: 3, 2: 4, 7: 6, 8: 7 }[m[1]]; return to ? "i1:7:" + to + m[2] : k; };
    Object.keys(st).forEach(function (k) { var o = st[k]; if (k === "step" || !o || typeof o !== "object" || Array.isArray(o)) return;
      var moved = {}; Object.keys(o).forEach(function (x) { if (mi1(x) !== x) { moved[mi1(x)] = o[x]; delete o[x]; } });
      Object.keys(moved).forEach(function (x) { o[x] = moved[x]; }); });
    if (st.timer && typeof st.timer.key === "string") st.timer.key = mi1(st.timer.key);
    st.i1rev = 3; save();
  }
  // Урок IELTS i2 пересобран в день урока (7.12.2026): разделы и задания сдвинулись — прежние ответы и позиция не подходят.
  if (st.i2rev !== 2 && st.i2rev !== 3) {
    Object.keys(st).forEach(function (k) { var o = st[k]; if (!o || typeof o !== "object" || Array.isArray(o)) return;
      if (k === "step") { delete o.i2; return; }
      Object.keys(o).forEach(function (x) { if (x.indexOf("i2:") === 0) delete o[x]; }); });
    if (st.timer && typeof st.timer.key === "string" && st.timer.key.indexOf("i2:") === 0) st.timer = null;
    st.i2rev = 2; save();
  }
  // 7.12: перед разбором True / False / Not Given добавлен раздел про весь экзамен — всё с третьего раздела переезжает на один дальше.
  if (st.i2rev === 2) {
    var mi2 = function (k) { var m = /^i2:([234]):(.*)$/.exec(k); return m ? "i2:" + (+m[1] + 1) + ":" + m[2] : k; };
    Object.keys(st).forEach(function (k) { var o = st[k]; if (!o || typeof o !== "object" || Array.isArray(o)) return;
      if (k === "step") { delete o.i2; return; }
      var moved = {}; Object.keys(o).forEach(function (x) { if (mi2(x) !== x) { moved[mi2(x)] = o[x]; delete o[x]; } });
      Object.keys(moved).forEach(function (x) { o[x] = moved[x]; }); });
    if (st.timer && typeof st.timer.key === "string") st.timer.key = mi2(st.timer.key);
    st.i2rev = 3; save();
  }
  // Буквы, напечатанные в настоящем задании урока: "l2:1:1" → {"6": "D"}. Помнятся, пока ходим по шагам.
  if (!st.paper || typeof st.paper !== "object" || Array.isArray(st.paper)) st.paper = {};
  // Записи ученицы в уроке (карта сюжета, свои версии фраз, абзац): "l3:5:1" → {text: "…"}. Помнятся между шагами.
  if (!st.notes || typeof st.notes !== "object" || Array.isArray(st.notes)) st.notes = {};
  function notesOf(key) {
    var m = st.notes[key];
    if (!m || typeof m !== "object" || Array.isArray(m)) m = st.notes[key] = {};
    return m;
  }
  // Все ответы с этим началом ключа: "l3:2:" — раздел 3 урока l3, "l3:" — весь урок. Раздел, где остановились, остаётся.
  function clearAnswers(prefix) {
    [st.games, st.picked, st.notes, st.paper, st.pcheck].forEach(function (o) {
      Object.keys(o).forEach(function (k) { if (k.indexOf(prefix) === 0) delete o[k]; });
    });
    if (st.timer && st.timer.key && st.timer.key.indexOf(prefix) === 0) st.timer = null;
    save();
  }
  // Шкала жюри муниципального этапа (Writing, критерии 2–5): число ошибок → баллы.
  function points(n) { return n === 0 ? 4 : n <= 2 ? 3 : n <= 4 ? 2 : n <= 6 ? 1 : 0; }
  // Слова — как их считает жюри: заголовок и числа тоже слова, «didn't» и «well-known» — одно слово.
  function countWords(t) { return (String(t).match(/[A-Za-z0-9][A-Za-z0-9'\u2019-]*/g) || []).length; }
  function wcLine(t, min, max, label) { var n = countWords(t); return n + " word" + (n === 1 ? "" : "s") + " · " + (label || "aim") + ": " + min + "–" + max; }
  // Минуты урока — без домашнего раздела (home): он делается дома и в 50 минут не входит.
  function classMinutes(l) { return l.steps.reduce(function (a, s) { return a + (s.home || s.extra ? 0 : s.minutes); }, 0); }
  // Ответы одного листа — только буквы A–K: испорченное хранилище не должно ни ломать лист, ни глотать ввод.
  function sheetOf(key) {
    var m = st.paper[key];
    if (!m || typeof m !== "object" || Array.isArray(m)) m = st.paper[key] = {};
    Object.keys(m).forEach(function (g) { if (!/^[A-K]$/.test(m[g])) delete m[g]; });
    return m;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  // Ответы в заданиях урока — в памяти браузера, как план и тексты: учитель 26.10 — «перезагрузила страницу,
  // и все ответы сбросились; у ученицы так же?» Раньше выбор в вопросах и игры жили только до перезагрузки.
  if (!st.picked || typeof st.picked !== "object" || Array.isArray(st.picked)) st.picked = {};
  if (!st.games || typeof st.games !== "object" || Array.isArray(st.games)) st.games = {};
  // Проверенные листы настоящего задания: "l2:1:1" → true (учитель 26.10: ученица проверяет домашку сама).
  if (!st.pcheck || typeof st.pcheck !== "object" || Array.isArray(st.pcheck)) st.pcheck = {};
  var picked = st.picked; // ответы викторин: "l2:1:0:3" → индекс выбранного варианта
  var games = st.games;   // состояние игр (выбор, найденные слова, разложенные карточки, перефразирования)
  function game(k) { return games[k] || (games[k] = {}); }
  function blockOf(key) { var p = key.split(":"), l = byId(p[0]); return l && l.steps[+p[1]].blocks[+p[2]]; }
  var STAGE = { "warm-up": "☕", "presentation": "💡", "practice": "✏️", "production": "🏆", "feedback": "🔍", "wrap-up": "🏁", "homework": "🏠", "vocab": "💗", "new-year": "🎄" };

  var css = document.createElement("style");
  css.textContent = [
    ".ls-card{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:center;margin-top:10px;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--line);text-decoration:none;color:var(--ink)}",
    ".ls-card.today{border-color:var(--c);box-shadow:0 0 0 1px var(--c) inset}",
    ".ls-date{width:52px;text-align:center;font-weight:800;line-height:1.1}.ls-date b{display:block;font-family:var(--head);font-size:24px}.ls-date small{font-size:12px;color:var(--mute);text-transform:uppercase}",
    ".ls-title{font-family:var(--head);font-size:17px;font-weight:700;line-height:1.25}",
    ".ls-sub{display:block;margin-top:3px;font-size:13px;color:var(--mute)}",
    ".ls-badge{font-size:12px;font-weight:700;border-radius:999px;padding:3px 10px;white-space:nowrap}",
    ".ls-badge.now{background:var(--c);color:#0B0B0B}.ls-badge.done{color:var(--acc)}.ls-badge.soon{color:var(--dim)}",
    ".ls-steps{display:flex;gap:6px;overflow-x:auto;margin:14px -16px 0;padding:2px 16px 6px;scrollbar-width:none}",
    ".ls-steps::-webkit-scrollbar{display:none}",
    ".ls-steps button{flex:none;border-radius:999px;padding:7px 12px;border:1px solid var(--line);background:var(--card);color:var(--mute);font-size:13px;font-weight:600}",
    ".ls-steps button.on{background:var(--c);border-color:var(--c);color:#0B0B0B}",
    ".ls-steps button.past{color:var(--ink)}",
    ".ls-head{margin-top:16px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}",
    ".ls-head h2{font-size:26px;font-weight:800;line-height:1.1}.ls-head span{font-size:13px;color:var(--mute)}",
    ".ls-text{margin-top:12px;font-size:16px;line-height:1.5}",
    ".ls-box{margin-top:12px;padding:14px;border-radius:14px;background:var(--card)}",
    ".ls-box h3{font-size:15px;margin-bottom:6px}",
    ".ls-q{margin-top:12px;padding:14px;border-radius:14px;background:var(--card)}",
    ".ls-q .qq{font-size:16px;line-height:1.45}",
    ".ls-q .opts{display:grid;gap:6px;margin-top:10px}",
    ".ls-q .opts button{text-align:left;border-radius:10px;padding:10px 12px;border:1px solid var(--line);background:transparent;color:var(--ink);font-size:15px;line-height:1.35}",
    ".ls-q .opts button.right{border-color:var(--acc);background:rgba(61,220,151,.14)}",
    ".ls-q .opts button.wrong{border-color:var(--bad);background:rgba(255,92,92,.12)}",
    ".ls-q .why{margin-top:8px;font-size:14px;color:var(--mute);line-height:1.45}",
    ".ls-hooks{display:grid;gap:8px;margin-top:12px}",
    ".ls-hooks div{padding:12px 14px;border-radius:12px;background:var(--card);border-left:3px solid var(--c)}",
    ".ls-hooks b{display:block;margin-bottom:2px}",
    ".ls-gap{font-size:16px;line-height:1.5;padding:12px 14px;border-radius:12px;background:#101010;margin-top:8px}",
    ".ls-talkh{margin:14px 0 0;font-weight:700;line-height:1.4}",
    ".ls-voc .v{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.ls-voc .v p{margin:0;grid-column:1;line-height:1.45}.ls-voc .v .vx{font-size:13px;color:var(--mute);font-style:italic}.ls-voc .v button,.ls-voc .v .in{grid-column:2;grid-row:1/span 2;font-size:13px;white-space:nowrap}.ls-voc .v .in{color:#FF7AB6;font-weight:600}.ls-voc>.bigplay{margin-top:12px}.ls-voc .vp{display:block;margin:-6px 0 6px;font-size:12px;color:#FF7AB6}.ls-voc .v .vw{font-size:13px;color:#C98;opacity:.85}.ls-voc .v .vw s{text-decoration-thickness:2px}",
    ".ls-snow{position:fixed;top:0;left:0;right:0;bottom:0;overflow:hidden;pointer-events:none;z-index:9}.ls-snow i{position:absolute;top:-30px;font-style:normal;line-height:1;color:#fff;text-shadow:0 0 4px rgba(140,190,255,.8);animation:ls-fall linear infinite}@keyframes ls-fall{0%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(24px,55vh,0) rotate(180deg)}100%{transform:translate3d(-12px,110vh,0) rotate(360deg)}}@media (prefers-reduced-motion:reduce){.ls-snow{display:none}}",
    ".ls-split .ls-passage{margin-top:14px}@media (min-width:900px){.ls-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;align-items:start;width:min(1120px,100vw - 40px);margin-left:calc(50% - min(1120px,100vw - 40px)/2)}.ls-split .ls-passage{position:sticky;top:12px;max-height:calc(100vh - 130px);overflow:auto}}",
    ".ls-rec{margin-top:14px;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.ls-rec h3{font-size:16px;margin-bottom:6px}.ls-rec audio{display:block;width:100%;margin:8px 0}.ls-rec .listen{margin-top:8px}.ls-rec a.ghost{display:inline-block;margin:6px 8px 0 0;padding:8px 12px;border-radius:12px;border:1px solid var(--line);color:var(--ink);text-decoration:none}",
    ".ls-talk{margin:10px 0 0;padding-left:22px}.ls-talk li{margin:7px 0;font-size:16px;line-height:1.45}",
    ".ls-words{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}",
    ".ls-words button{border-radius:999px;padding:5px 12px;background:var(--card);border:1px solid var(--line);font-size:14px;color:var(--ink)}",
    ".ls-ol{margin:8px 0 0;padding-left:22px}.ls-ol li{margin:5px 0;line-height:1.45}",
    ".ls-task{display:flex;align-items:center;gap:12px;margin-top:12px;padding:16px;border-radius:14px;background:var(--c);color:#0B0B0B;text-decoration:none;font-weight:800;font-size:17px}",
    ".ls-timer{margin-top:12px;display:flex;align-items:center;gap:10px}",
    ".ls-timer b{font-family:var(--head);font-size:26px;font-variant-numeric:tabular-nums}",
    ".ls-links a{display:block;margin-top:8px;padding:12px 14px;border-radius:12px;background:var(--card);color:var(--ink);text-decoration:none}",
    ".ls-links a small{display:block;color:var(--mute);margin-top:2px}",
    ".ls-nav{display:flex;justify-content:space-between;gap:10px;margin-top:22px}",
    // Мемы учителя — с надписями: показываем целиком (contain), без обрезки, на мягком фоне.
    ".ls-hero{display:block;width:100%;height:auto;max-height:340px;object-fit:contain;border-radius:16px;margin-top:14px;background:#1d1d1d}",
    ".ls-thumb{width:64px;height:64px;border-radius:12px;object-fit:cover;background:#1d1d1d}",
    ".ls-card .ls-when{display:block;font-size:12px;font-weight:700;color:var(--c);letter-spacing:.02em;margin-bottom:2px}",
    ".ls-photo{position:relative}",
    ".ls-sticker{position:absolute;left:12px;bottom:12px;transform:rotate(-4deg);padding:6px 12px;border-radius:10px;background:#FFF3B0;color:#111;font-weight:800;font-size:15px;box-shadow:0 6px 18px rgba(0,0,0,.35);letter-spacing:.01em}",
    ".ls-meme{margin-top:12px;border-radius:16px;overflow:hidden;border:1px solid var(--line)}",
    ".ls-roul{margin-top:12px;padding:18px 16px;border-radius:16px;background:var(--card);border:1px solid var(--line);text-align:center}.ls-roul .q{font-size:22px;line-height:1.35;font-weight:700;min-height:60px;margin:0 0 14px}.ls-roul .q.idle{font-weight:400;color:var(--mute)}.ls-roul small{display:block;margin-top:8px;color:var(--mute)}",
    // Новогоднее колесо (учитель 21.12): ночь, гирлянда, колокольчики, 9 закрытых окошек; выпавшее распахивается во весь блок.
    ".ls-wheel{position:relative;margin-top:14px;padding:92px 16px 74px;border-radius:24px;overflow:hidden;text-align:center;color:#FFF6E0;background:radial-gradient(1.5px 1.5px at 12% 22%,#fff,transparent),radial-gradient(1.5px 1.5px at 83% 31%,#fff,transparent),radial-gradient(1px 1px at 27% 48%,#fff,transparent),radial-gradient(1px 1px at 91% 56%,#fff,transparent),radial-gradient(1.5px 1.5px at 7% 66%,#fff,transparent),radial-gradient(ellipse at 50% 45%,#2B4A86 0,#14264F 55%,#0B1533 100%)}",
    ".lw-lights{position:absolute;top:0;left:0;width:100%;height:84px}.lw-lights .b{animation:lw-glow 2.4s ease-in-out infinite}.lw-lights .b:nth-child(3n){animation-delay:-.8s}.lw-lights .b:nth-child(3n+1){animation-delay:-1.6s}@keyframes lw-glow{0%,100%{opacity:1}50%{opacity:.35}}",
    ".lw-bell{position:absolute;top:34px;width:92px;height:104px;transform-origin:50% 0;animation:lw-swing 3.2s ease-in-out infinite}.lw-bell.l{left:2.5%}.lw-bell.r{right:2.5%;animation-delay:-1.6s}.ls-wheel.ring .lw-bell{animation-duration:.7s}@keyframes lw-swing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}",
    ".lw-drift{position:absolute;left:0;bottom:0;width:100%;height:64px;pointer-events:none}",
    ".lw-disc{position:relative;width:min(470px,100%,max(280px,calc(100vh - 350px)));margin:0 auto}.lw-disc svg{display:block;width:100%;height:auto;filter:drop-shadow(0 14px 24px rgba(0,0,0,.45))}.lw-disc .lw-ptr{position:absolute;z-index:1;top:-6%;left:50%;width:15%;margin-left:-7.5%;transform-origin:50% 8%}",
    ".lw-num{font:800 15px var(--head);text-anchor:middle}",
    ".lw-sumbox{position:relative;z-index:1;margin:18px auto 0;max-width:520px;padding:16px 20px;border-radius:18px;background:#FFF6E0;color:#43170C;text-align:left}.lw-sumbox h3{font-family:var(--head);font-size:20px;margin:0 0 8px;text-align:center}.lw-sumbox ol{margin:0;padding-left:22px}.lw-sumbox li{margin-top:8px;font-size:17px;line-height:1.4}",
    ".lw-go{position:relative;z-index:1;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 14px;margin-top:20px}.lw-go .spin{border:0;border-radius:99px;padding:15px 34px;font:800 20px var(--head);color:#4A1206;background:linear-gradient(#FFE79A,#F2B632);box-shadow:0 6px 0 #A86E10,0 14px 24px rgba(0,0,0,.35);cursor:pointer}.lw-go .spin:active{transform:translateY(4px);box-shadow:0 2px 0 #A86E10}.lw-go .spin:disabled{opacity:.6;cursor:default}.lw-go .ghost{color:#FFF6E0;border-color:rgba(255,246,224,.5)}.lw-go small{flex-basis:100%;font-size:15px;color:#FFF6E0}",
    ".lw-show{position:absolute;z-index:3;top:0;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;padding:20px;background:rgba(8,15,38,.93);perspective:1400px}",
    ".lw-card{position:relative;box-sizing:border-box;width:min(520px,82%);min-height:340px;border:10px solid #FFF6E0;border-radius:50% 50% 10px 10px/34% 34% 3% 3%;box-shadow:0 0 90px rgba(255,205,96,.55);background:radial-gradient(ellipse at 50% 60%,#FFF9E6 0,#FFE6A6 70%,#FFCF6B 100%);transform-style:preserve-3d}",
    ".lw-card::after{content:'';position:absolute;left:-32px;right:-32px;bottom:-30px;height:24px;border-radius:14px 14px 6px 6px;background:linear-gradient(#fff,#DCE8FA)}",
    ".lw-in{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:320px;box-sizing:border-box;padding:64px 34px 30px;color:#43170C}.lw-in b{font:800 17px var(--head);color:#A3212B}.lw-in p{margin:0;font-size:clamp(20px,3.2vw,29px);line-height:1.32;font-weight:650;text-wrap:balance}",
    ".lw-sh{position:absolute;top:0;bottom:0;width:50%;box-sizing:border-box;border:3px solid #7E1620;background:repeating-linear-gradient(#C5303B 0 16px,#A9232E 16px 20px);transition:transform 1.5s cubic-bezier(.3,.05,.25,1)}.lw-sh.l{left:0;border-radius:100% 0 0 0/34% 0 0 0;transform-origin:0 50%;transform:rotateY(-112deg)}.lw-sh.r{right:0;border-radius:0 100% 0 0/0 34% 0 0;transform-origin:100% 50%;transform:rotateY(112deg)}",
    ".lw-show.shut .lw-sh{transform:rotateY(0);transition:none}.lw-show .lw-in,.lw-show .ghost{transition:opacity .7s .7s}.lw-show.shut .lw-in,.lw-show.shut .ghost{opacity:0;transition:none}.lw-show .ghost{color:#FFF6E0;border-color:rgba(255,246,224,.6);font-size:17px}",
    "@media (max-width:560px){.ls-wheel{padding-left:8px;padding-right:8px}.lw-bell{width:62px;height:70px}.lw-in{padding:56px 18px 22px}}",
    ".ls-pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:14px;margin-top:12px}.ls-pics figure{margin:0;border-radius:16px;overflow:hidden;background:var(--card);border:1px solid var(--line)}.ls-pics img{display:block;width:100%;height:auto}.ls-pics figcaption{padding:10px 12px;font-size:16px;line-height:1.4}",
    ".ls-meme .row{display:grid;grid-template-columns:72px 1fr;align-items:center;min-height:72px}",
    ".ls-meme .row span{font-size:42px;text-align:center}",
    ".ls-meme .row p{margin:0;padding:12px 14px;font-weight:700;font-size:16px;line-height:1.35}",
    ".ls-meme .no{background:#2b1f1f}.ls-meme .yes{background:#1f2b23}",
    ".ls-meme.pov{padding:16px;background:linear-gradient(135deg,#2a1a3a,#1a2a3a);font-weight:800;font-size:18px;line-height:1.35}",
    ".ls-meme.pov span{display:block;font-size:44px;margin-top:6px}",
    ".ls-credit{font-size:11px;color:var(--dim);margin-top:4px}",
    ".ls-tot{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}",
    ".ls-tot button{border-radius:14px;padding:14px 10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font-size:16px;font-weight:700}",
    ".ls-tot button.on{border-color:var(--c);background:rgba(46,196,214,.16)}",
    ".ls-tot .ask{grid-column:1/-1;font-size:15px;color:var(--ink);padding:2px 4px 8px}",
    ".ls-speak{margin-top:12px;padding:16px;border-radius:16px;background:linear-gradient(135deg,rgba(46,196,214,.18),rgba(199,125,255,.14));border:1px solid var(--line)}",
    ".ls-speak h3{font-size:18px;margin-bottom:6px}",
    ".ls-game{margin-top:12px;padding:14px;border-radius:16px;background:var(--card)}",
    ".ls-sent{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:17px}",
    ".ls-sent button.w{border:0;background:transparent;color:var(--ink);font-size:17px;padding:4px 3px;border-radius:6px}",
    ".ls-sent button.w:hover{background:rgba(255,255,255,.08)}",
    ".ls-sent button.w.bin{text-decoration:line-through;color:var(--bad);animation:lsBin .5s}",
    ".ls-sent button.w.hit{background:rgba(61,220,151,.22);color:var(--ink);font-weight:700}",
    ".ls-sent button.w.miss,.ls-chip.miss{animation:lsShake .35s;background:rgba(255,92,92,.18)}",
    ".ls-sent .ok{border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);padding:4px 10px;font-size:14px;margin-left:4px}",
    ".ls-sent .ok.hit{border-color:var(--acc);background:rgba(61,220,151,.18)}",
    ".ls-game .why{margin-top:6px;font-size:14px;color:var(--mute)}",
    ".ls-score{font-size:13px;color:var(--mute);margin-top:6px}",
    ".ls-pool{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;min-height:44px}",
    ".ls-chip{touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;border-radius:999px;padding:8px 14px;border:1px solid var(--line);background:#2a2a2a;color:var(--ink);font-weight:600;font-size:15px}",
    ".ls-chip.sel{border-color:var(--c);box-shadow:0 0 0 2px var(--c)}",
    ".ls-chip.card{border-radius:12px;font-weight:500;text-align:left;line-height:1.35}",
    ".ls-buckets{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}",
    ".ls-bucket{min-height:110px;border-radius:14px;border:2px dashed var(--line);padding:10px;display:flex;flex-direction:column;gap:6px;align-items:flex-start}",
    ".ls-bucket b{font-size:14px}",
    ".ls-bucket.over,.ls-slot.over{border-color:var(--c);background:rgba(46,196,214,.08)}",
    ".ls-bucket .ls-chip{cursor:default;background:rgba(61,220,151,.18);border-color:var(--acc)}",
    ".ls-gaptext{font-size:16px;line-height:1.9}",
    ".ls-slot{display:inline-block;min-width:90px;min-height:30px;vertical-align:middle;border-radius:10px;border:2px dashed var(--line);padding:2px 8px;margin:2px;font-size:14px;line-height:1.35;cursor:pointer}",
    ".ls-slot.full{border-style:solid;border-color:var(--c);background:rgba(46,196,214,.10)}",
    ".ls-slot.right{border-color:var(--acc);background:rgba(61,220,151,.16)}.ls-slot.wrong{border-color:var(--bad);background:rgba(255,92,92,.14)}",
    ".ls-ghost{position:fixed;z-index:50;pointer-events:none;opacity:.92;transform:translate(-50%,-50%) rotate(-2deg);box-shadow:0 10px 30px rgba(0,0,0,.5)}",
    ".ls-win{margin-top:10px;font-weight:800;color:var(--acc)}",
    "@keyframes lsShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}",
    "@keyframes lsBin{0%{transform:scale(1)}50%{transform:scale(1.25) rotate(-6deg)}100%{transform:scale(1)}}",
    "@media (prefers-reduced-motion: reduce){.ls-sent button.w.bin,.ls-sent button.w.miss,.ls-chip.miss{animation:none}}",
    ".ls-back{display:inline-block;margin-top:10px;padding:8px 14px;border-radius:999px;background:var(--card);border:1px solid #2EC4D6;color:var(--ink);text-decoration:none;font-weight:600;font-size:14px}",
    // Настоящее задание — светлым листом, как бланк олимпиады: сразу видно, что это не упражнение, а оно самое.
    ".ls-paper{margin-top:12px;padding:16px;border-radius:6px;background:#FBF8F1;color:#1A1A1A;font-family:Georgia,'Times New Roman',serif;font-size:15px;line-height:1.55;box-shadow:0 8px 24px rgba(0,0,0,.35)}",
    ".ls-paper .src{font-family:inherit;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#6B6457;border-bottom:1px solid #D9D2C3;padding-bottom:6px;margin-bottom:10px}",
    ".ls-ptask{margin-top:16px;font-size:16px}",
    ".ls-ptask small{font-weight:400;opacity:.7;font-size:13px;margin-left:6px}.ls-bscore{font-weight:700;margin:10px 0 0}",
    ".ls-part{margin-top:26px;padding-top:16px;border-top:2px solid rgba(127,127,127,.35)}.ls-part h2{margin:0 0 6px}.ls-part p{margin:4px 0}",
    ".ls-hero.ls-full{max-height:none}",
    // Картинка-разминка с вопросами (7.12): крупно, но целиком на одном экране — без прокрутки.
    ".ls-hero.ls-fit{max-height:calc(100vh - 100px);min-height:420px;background:none}",
    ".ls-bank h4{margin:16px 0 8px;font-size:15px}.ls-bank .it{margin:0 0 12px}.ls-bank .it p{margin:2px 0}",
    ".ls-paper p{margin:0 0 10px}.ls-paper .ins{font-weight:700}.ls-paper .ttl{font-weight:700;font-size:17px;text-align:center}",
    ".ls-paper .ls-popts{border-top:1px solid #D9D2C3;padding-top:10px;margin-top:4px}.ls-paper .ls-popts p{margin:0 0 7px}",
    ".ls-pgap{font-weight:700;color:#B3261E;white-space:nowrap}",
    ".ls-grid{display:grid;grid-template-columns:repeat(10,1fr);border:1px solid #8A8478;margin-top:10px;font-size:13px;text-align:center}",
    ".ls-grid span{border-left:1px solid #8A8478;padding:3px 0}.ls-grid span:nth-child(10n+1){border-left:0}.ls-grid .e{border-top:1px solid #8A8478;padding:0}",
    // Поля для букв: в пропуске текста и в клетке таблицы. 16px — чтобы iPhone не увеличивал страницу.
    ".ls-pin,.ls-cell{border:0;background:#FFF;color:#1A1A1A;font:700 16px/1 Georgia,'Times New Roman',serif;text-align:center;text-transform:uppercase;padding:0;margin:0}",
    ".ls-pin{width:30px;height:26px;margin-left:3px;border-bottom:2px solid #B3261E;border-radius:4px 4px 0 0;vertical-align:baseline}",
    ".ls-cell{display:block;width:100%;height:32px;background:transparent}",
    ".ls-pin:focus,.ls-cell:focus{outline:2px solid #2EC4D6;outline-offset:0}",
    ".ls-pin.dup,.ls-cell.dup{background:#F6D5D2;color:#B3261E}",
    ".ls-pclear{margin-top:8px;display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}",
    ".ls-pin.right,.ls-cell.right{background:#D7F2E2;color:#1F7A3F}.ls-pin.wrong,.ls-cell.wrong{background:#F6D5D2;color:#B3261E}",
    ".ls-pfb{margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--card)}.ls-pfb .tot{margin:0 0 4px;font-size:17px}.ls-pfb .gp{margin-top:10px;line-height:1.45}",
    ".ls-clear{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:24px}.ls-clear button{font-size:13px;padding:6px 12px}",
    // «What to do» перед каждым упражнением: что сделать, по пунктам, и пример.
    ".ls-brief{margin-top:14px;padding:14px;border-radius:14px;background:rgba(255,214,102,.10);border:1px solid rgba(255,214,102,.55)}",
    ".ls-brief h3{font-size:16px;margin-bottom:4px}.ls-brief .lbl{margin:6px 0 0;font-size:13px;font-weight:700;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}",
    ".ls-brief .ls-ex{margin-top:8px;font-size:15px;line-height:1.45}",
    ".ls-walk ol{margin:10px 0 0;padding-left:22px}.ls-walk li{margin:10px 0;line-height:1.45}.ls-walk li .why{margin-top:4px;font-size:15px;color:var(--ink)}",
    ".ls-walk .ls-pgap{color:var(--c)}",
    // Writing: объявление «Stories Wanted» на листе, жюри, карта сюжета, окно для письма, счётчик ошибок.
    ".ls-notice .au{display:block;text-align:right;margin-top:6px}",
    ".ls-notice{border:2px solid #1A1A1A;border-radius:4px;padding:10px 12px;margin:8px 0 10px}.ls-notice .nt{display:block;text-align:center;font-size:17px;margin-bottom:4px}",
    ".ls-paper ul{margin:0 0 10px;padding-left:22px}",
    ".ls-paper mark{color:inherit;padding:1px 2px;border-radius:3px}.ls-paper mark sup{font:700 10px/1 Arial,sans-serif;margin-left:2px}",
    ".ls-c-task{background:#A8E6CF}.ls-c-org{background:#FFCF99}.ls-c-lex{background:#F7B7B0}.ls-c-gram{background:#D6BCF5}.ls-c-spell{background:#B5D8F7}.ls-c-style{background:#FBE58A}",
    ".ls-marked{display:grid;gap:12px;grid-template-columns:minmax(0,1fr)}.ls-marked>.ls-paper{margin-top:12px}.ls-mside{display:grid;gap:12px;align-content:start}.ls-mside .ls-box{margin:0}",
    "@media (min-width:760px){.ls-marked{grid-template-columns:minmax(0,1fr) 250px}.ls-mside{margin-top:12px}}",
    ".ls-mkey p{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:8px;align-items:center;margin:0;padding:6px 0;border-top:1px solid rgba(255,255,255,.1);font-size:14px}.ls-mkey .sw{width:18px;height:18px;border-radius:4px}",
    ".ls-score p{display:flex;justify-content:space-between;gap:12px;margin:0;padding:6px 0;border-top:1px solid rgba(255,255,255,.1)}.ls-score p.tot{font-weight:700;font-size:17px}",
    ".ls-jury{margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--card)}",
    ".ls-jury .jr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:6px 0}.ls-jury .jr b{flex:1 1 160px}",
    ".ls-jury .jr button{min-width:38px;height:36px;border-radius:10px;border:1px solid var(--line);background:transparent;color:var(--ink);font-weight:700;font-size:15px}",
    ".ls-jury .jr button.on{background:var(--c);border-color:var(--c);color:#0B0B0B}.ls-jury .jr em{font-style:normal;font-weight:800;color:var(--acc);margin-left:4px}",
    ".ls-jury .tot{margin-top:6px;font-weight:700}",
    ".ls-verdict{margin-top:10px;padding:12px 14px;border-radius:12px;background:var(--card);border-left:3px solid var(--acc)}.ls-verdict ul{margin:4px 0 8px;padding-left:20px}.ls-verdict li{margin:4px 0;line-height:1.45}.ls-verdict s{color:var(--bad)}",
    ".ls-map label{display:block;margin-top:10px;font-size:15px}",
    ".ls-buckets.one{grid-template-columns:1fr}.ls-buckets.one .ls-bucket{min-height:64px}",
    ".ls-lm{margin-top:12px}.ls-lmr{padding:10px 12px;margin-top:8px;border-radius:12px;background:var(--card);border:1px solid var(--line)}.ls-lmr.right{border-color:var(--acc)}.ls-lmr.wrong{border-color:var(--bad)}",
    ".ls-lmr select{max-width:100%;font-size:16px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:#101010;color:var(--ink)}.ls-lmr .why{margin:6px 0 0;font-size:15px;line-height:1.4}",
    ".ls-map textarea,.ls-tf textarea,.ls-write textarea{display:block;width:100%;box-sizing:border-box;margin-top:6px;font-size:16px;line-height:1.45;font-family:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:#101010;color:var(--ink)}",
    ".ls-write{margin-top:12px}.ls-write .wc{margin-top:6px;font-size:14px;color:var(--mute)}",
    ".ls-counter{margin-top:12px;padding:6px 14px;border-radius:14px;background:var(--card)}",
    ".ls-counter .cr{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line)}.ls-counter .cr:last-child{border-bottom:0}",
    ".ls-counter .cr b{flex:1 1 150px}.ls-counter .pts{font-weight:700}.ls-counter .btns{display:flex;gap:6px}.ls-counter .btns button{width:42px;height:38px;padding:0;font-size:20px}",
    // Таблица-напоминание (герундий / инфинитив): колонки на широком экране, одна под другой на телефоне.
    ".ls-vt{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;margin-top:8px}",
    ".ls-vt>div{padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.04);border-left:3px solid var(--c)}",
    ".ls-vt b.h{display:block;margin-bottom:4px}.ls-vt ul{margin:0;padding-left:18px}.ls-vt li{margin:4px 0;line-height:1.4;font-size:15px}",
    ".ls-vt .note{margin:6px 0 0;font-size:13px;color:var(--mute)}",
    // Перефразирование в формате Use of English Task 2: поле ответа и проверка.
    ".ls-tf{margin-top:10px;padding:14px;border-radius:14px;background:var(--card);border:1px solid var(--line)}",
    ".ls-tf.right{border-color:var(--acc)}.ls-tf.wrong{border-color:var(--bad)}",
    ".ls-tries .ls-lmr.wrong,.ls-tries .ls-tf.wrong{background:rgba(255,92,92,.12)}.ls-tries .ls-lmr.right,.ls-tries .ls-tf.right{background:rgba(61,220,151,.10)}.ls-tries .why.hint{color:var(--ink)}",
    ".ls-tf .q{margin:0;line-height:1.45}.ls-tf .w{margin:8px 0 0;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--c)}",
    ".ls-tf .s{margin:6px 0 0;line-height:2.1}.ls-tf input{width:220px;max-width:100%;font-size:16px;padding:6px 8px;border-radius:8px;border:1px solid var(--line);background:#101010;color:var(--ink)}",
    ".ls-tf .row{display:flex;gap:10px;align-items:center;margin-top:8px;flex-wrap:wrap}.ls-tf .why{font-size:15px}",
    ".ls-wopts{margin-top:8px;padding:10px 14px;border-radius:12px;border:1px solid var(--line);font-size:15px;line-height:1.45}.ls-wopts p{margin:4px 0}"
  ].join("\n");
  document.head.appendChild(css);

  function today() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function dateParts(d) { var p = d.split("-"); return [String(+p[2]), MONTHS[+p[1] - 1]]; }
  function byId(id) { return LS.filter(function (l) { return l.id === id; })[0]; }
  // Задание варианта или тренировочного набора по id — для листа «paper» с настоящим текстом.
  function taskById(id) {
    var r = null;
    (window.VARIANTS || []).forEach(function (v) { v.parts.forEach(function (p) { p.tasks.forEach(function (x) { if (x.id === id) r = x; }); }); });
    Object.keys(window.PRACTICE || {}).forEach(function (v) { Object.keys(window.PRACTICE[v]).forEach(function (pid) {
      window.PRACTICE[v][pid].forEach(function (x) { if (x.id === id) r = x; }); }); });
    return r;
  }
  // «Сегодня» — урок с сегодняшней датой, а если сегодня урока нет — ближайший следующий.
  function current(ls) { ls = ls || LS.filter(function (l) { return !l.course; }); var t = today(); return ls.filter(function (l) { return l.date >= t; })[0] || ls[ls.length - 1]; }
  // **жирный** в тексте урока — без HTML в данных.
  // Обложка урока в списке — та же картинка, маленьким квадратом (обрезка через CSS).
  function thumb(u) { return u; }
  // Снег поверх урока (учитель 9.12: «чтобы в этом уроке шёл снег»; урок с флагом snow). Нажатиям не мешает.
  // Урок перерисовывается целиком после нажатий — задержка считается от часов, чтобы снежинки не прыгали в начало.
  function snow() {
    var now = Date.now() / 1000, h = '<div class="ls-snow" aria-hidden="true">';
    for (var n = 0; n < 36; n++) {
      var dur = 9 + (n * 7) % 11, size = 10 + (n * 5) % 13;
      h += '<i style="left:' + (n * 61) % 100 + '%;font-size:' + size + 'px;opacity:' + (0.35 + (n % 5) / 10) +
        ';animation-duration:' + dur + 's;animation-delay:-' + ((now + n * 1.7) % dur).toFixed(2) + 's">❄</i>';
    }
    return h + '</div>';
  }
  // Колесо с закрытыми окошками. В памяти: rot — угол, seen — открытые окошки, cur — последнее, open — послание на экране.
  function wheelState(key, n) {
    var g = game(key);
    if (!g || typeof g !== "object" || Array.isArray(g)) g = games[key] = {};
    g.seen = (Array.isArray(g.seen) ? g.seen : []).filter(function (x, i, a) { return typeof x === "number" && x % 1 === 0 && x >= 0 && x < n && a.indexOf(x) === i; });
    if (g.seen.indexOf(g.cur) < 0) g.cur = null;
    if (typeof g.rot !== "number" || !isFinite(g.rot)) g.rot = 0;
    g.rot %= 360;
    g.open = !!g.open && g.cur != null;
    return g;
  }
  var BELL = '<path d="M0-20C-13-20-14-5-16 7-17 13-22 15-22 19H22C22 15 17 13 16 7 14-5 13-20 0-20Z" fill="url(#lwGold)"/><path d="M-9-9C-11-3-11 3-12 10" fill="none" stroke="#FFF7D6" stroke-width="3" stroke-linecap="round"/><circle cy="22" r="5" fill="#A86E10"/>';
  // limit — сколько посланий можно открыть (учитель 23.12: «три предсказания на 2027 год»); без limit открываются все окошки.
  function wheelLimit(b, n) { var l = Math.floor(+b.limit); return l > 0 && l < n ? l : n; }
  // Коза в центре колеса: 2027-й — год козы.
  var GOAT = '<g class="lw-goat"><path d="M-8-22C-9-35-23-42-31-34-24-35-19-28-14-20Z" fill="#C98B1B"/><path d="M8-22C9-35 23-42 31-34 24-35 19-28 14-20Z" fill="#C98B1B"/>' +
    '<path d="M-14-30-20-33M-17-25-24-27" stroke="#8A5A0E" stroke-width="1.5" stroke-linecap="round"/><path d="M14-30 20-33M17-25 24-27" stroke="#8A5A0E" stroke-width="1.5" stroke-linecap="round"/>' +
    '<ellipse cx="-22" cy="-9" rx="11" ry="4.2" transform="rotate(18 -22 -9)" fill="#EBD5BC"/><ellipse cx="22" cy="-9" rx="11" ry="4.2" transform="rotate(-18 22 -9)" fill="#EBD5BC"/>' +
    '<path d="M-13-20C-13-28 13-28 13-20L10 10C9 19 4 22 0 22S-9 19-10 10Z" fill="#fff" stroke="#E4D6BC" stroke-width="1"/>' +
    '<ellipse cx="-6" cy="-9" rx="3.4" ry="2.6" fill="#F2B632"/><ellipse cx="6" cy="-9" rx="3.4" ry="2.6" fill="#F2B632"/><ellipse cx="-6" cy="-9" rx="2.2" ry=".9" fill="#2B1208"/><ellipse cx="6" cy="-9" rx="2.2" ry=".9" fill="#2B1208"/>' +
    '<path d="M-2.5 11.5h0M2.5 11.5h0" stroke="#43170C" stroke-width="2.4" stroke-linecap="round"/><path d="M-4 16Q0 18.5 4 16" fill="none" stroke="#43170C" stroke-width="1.3" stroke-linecap="round"/>' +
    '<path d="M-4.5 21Q0 40 4.5 21Z" fill="#fff" stroke="#CDBB95" stroke-width="1.3"/><path d="M-13 14Q0 22 13 14" fill="none" stroke="#D8333F" stroke-width="4" stroke-linecap="round"/></g>';
  function wheelBells(side) {
    return '<svg class="lw-bell ' + side + '" viewBox="-46 -12 92 104" aria-hidden="true"><path d="M0-12V20" stroke="#A3212B" stroke-width="4"/><g transform="translate(-15 47) rotate(20)">' + BELL + '</g><g transform="translate(15 47) rotate(-20)">' + BELL + '</g>' +
      '<path d="M0 20C-12 4-34 4-32 18-30 32-10 30 0 20 12 4 34 4 32 18 30 32 10 30 0 20ZM-2 22-16 46-8 44-4 50 2 24ZM2 22 16 46 8 44 4 50-2 24Z" fill="#D8333F"/><circle cy="20" r="6" fill="#A3212B"/></svg>';
  }
  function wheelLights() {
    var h = '<svg class="lw-lights" viewBox="0 0 900 84" preserveAspectRatio="xMidYMin slice" aria-hidden="true">', cols = ["#FF6B6B", "#FFD35C", "#6BE3A4", "#7CC4FF"];
    for (var k = 0; k < 6; k++) h += '<path d="M' + k * 150 + ' 6Q' + (k * 150 + 75) + ' 66 ' + (k + 1) * 150 + ' 6" fill="none" stroke="#2F7D5B" stroke-width="5"/>';
    for (var n = 0; n < 30; n++) {
      var t = (n % 5 + .5) / 5, x = 150 * (Math.floor(n / 5) + t), y = 6 + 120 * t * (1 - t);
      h += '<g class="b"><circle cx="' + x + '" cy="' + (y + 11).toFixed(1) + '" r="13" fill="' + cols[n % 4] + '" opacity=".28"/><ellipse cx="' + x + '" cy="' + (y + 11).toFixed(1) + '" rx="5.5" ry="8" fill="' + cols[n % 4] + '"/></g>';
    }
    return h + '</svg>';
  }
  function wheelBlock(key, b) {
    var n = b.items.length, a = 360 / n, g = wheelState(key, n), r = Math.PI * a / 360, X = (184 * Math.sin(r)).toFixed(2), Y = (184 * Math.cos(r)).toFixed(2), lim = wheelLimit(b, n), done = g.seen.length >= lim;
    var sect = ["#B3262E", "#F6E9CF", "#1F6048"], shut = ["#F6E9CF", "#B3262E", "#F2B632"], slat = ["#D9C7A2", "#8E1A22", "#B97F14"];
    var h = '<div class="ls-wheel" data-wheel="' + key + '">' + wheelLights() + wheelBells("l") + wheelBells("r") +
      '<svg class="lw-drift" viewBox="0 0 900 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C130 4 250 18 380 36S640 8 760 22 860 34 900 26V64H0Z" fill="#C9DAF5"/><path d="M0 50C160 28 300 34 450 48S720 34 900 46V64H0Z" fill="#fff"/></svg>' +
      '<div class="lw-disc"><svg class="lw-ptr" viewBox="-30 -26 60 78" aria-hidden="true">' + BELL + '<path d="M-9 28H9L0 48Z" fill="#fff"/></svg>' +
      '<svg viewBox="-206 -206 412 412" role="img" aria-label="A wheel with ' + n + ' windows, ' + g.seen.length + ' open"><defs><linearGradient id="lwGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE79A"/><stop offset=".5" stop-color="#F2B632"/><stop offset="1" stop-color="#C07C12"/></linearGradient></defs>' +
      '<circle r="204" fill="url(#lwGold)"/><circle r="187" fill="#7E1620"/>';
    for (var q = 0; q < 24; q++) h += '<circle cx="' + (195.5 * Math.sin(q * Math.PI / 12)).toFixed(1) + '" cy="' + (195.5 * Math.cos(q * Math.PI / 12)).toFixed(1) + '" r="4" fill="' + (q % 2 ? "#fff" : "#D8333F") + '"/>';
    h += '<g class="lw-rot" transform="rotate(' + g.rot.toFixed(2) + ')">';
    b.items.forEach(function (x, j) {
      var c = j % 3, open = g.seen.indexOf(j) >= 0;
      h += '<g transform="rotate(' + j * a + ')"><path d="M0 0L-' + X + '-' + Y + 'A184 184 0 0 1 ' + X + '-' + Y + 'Z" fill="' + sect[c] + '"/><g class="lw-win' + (open ? ' open' : '') + '" transform="translate(0 -122)">' +
        '<path d="M-28 33V-8A28 28 0 0 1 28-8V33Z" fill="#fff"/><path d="M-23 29V-8A23 23 0 0 1 23-8V29Z" fill="' + (open ? "#FFD35C" : shut[c]) + '"/>' +
        (open ? '<path d="M-23 29-35 35V-10L-23-8ZM23 29 35 35V-10L23-8Z" fill="' + shut[c] + '" stroke="' + slat[c] + '"/><path d="M0-15 5-3 18-3 8 5 12 17 0 10-12 17-8 5-18-3-5-3Z" fill="#fff"/>' :
          '<path d="M-19-9H-4M4-9H19M-19-1H-4M4-1H19M-19 16H-4M4 16H19M-19 23H-4M4 23H19M0-31V29" stroke="' + slat[c] + '" stroke-width="2.5"/><circle cy="7" r="12.5" fill="#fff"/><text class="lw-num" y="12.5" fill="#43170C" data-a="' + j * a + '" transform="rotate(' + (-(g.rot + j * a)).toFixed(2) + ' 0 7)">' + (j + 1) + '</text>') +
        '<path d="M-33 34C-33 28-20 31-12 30S8 31 16 29 33 28 33 34V39H-33Z" fill="#fff"/></g></g>';
    });
    h += '</g><circle r="34" fill="url(#lwGold)"/>' + GOAT + '</svg></div>' +
      '<div class="lw-go">' + (done ? '<button class="ghost" data-lswreset="' + key + '">' + (lim < n ? '↺ Spin again from the start' : '↺ Close all the windows') + '</button>' : '<button class="spin" data-lswheel="' + key + '"' + (SPIN ? ' disabled' : '') + '>Spin the wheel</button>') +
      (g.cur != null ? '<button class="ghost" data-lswopen="' + key + '">Read number ' + (g.cur + 1) + ' again</button>' : '') + '</div>';
    if (g.open) h += '<div class="lw-show"><div class="lw-card"><div class="lw-in" role="status"><b>Number ' + (g.cur + 1) + '</b><p>' + rich(b.items[g.cur]) + '</p></div><i class="lw-sh l"></i><i class="lw-sh r"></i></div><button class="ghost" data-lswclose="' + key + '">Back to the wheel</button></div>';
    if (done && !g.open && lim < n) h += '<div class="lw-sumbox"><h3>🐐 Your ' + lim + ' predictions for 2027</h3><ol>' + g.seen.slice(0, lim).map(function (j) { return '<li>' + rich(b.items[j]) + '</li>'; }).join("") + '</ol></div>';
    return h + '</div>';
  }
  var SPIN = false;   // колесо крутится: второе нажатие не считается
  // Послание: ставни закрыты, через миг распахиваются.
  function wheelReveal(key) {
    stay();
    var w = document.querySelector('[data-wheel="' + key + '"]'), c = w && w.querySelector(".lw-show");
    if (!c) return;
    c.classList.add("shut"); w.classList.add("ring"); void c.offsetWidth;
    setTimeout(function () { c.classList.remove("shut"); }, 500);
    setTimeout(function () { w.classList.remove("ring"); }, 3000);
  }
  function wheelSpin(key) {
    var wb = blockOf(key), n = wb.items.length, a = 360 / n, g = wheelState(key, n), pool = [];
    for (var j = 0; j < n; j++) if (g.seen.indexOf(j) < 0) pool.push(j);
    if (SPIN || g.open || !pool.length || g.seen.length >= wheelLimit(wb, n)) return;
    var win = pool[Math.floor(Math.random() * pool.length)], from = g.rot;
    // Останавливается не ровно посередине сектора, но и не у границы: спорить, что выпало, не придётся.
    var to = from + 2160 + (((-win * a + (Math.random() - .5) * a * .6 - from) % 360) + 360) % 360;
    var finish = function () { g.cur = win; g.seen.push(win); g.rot = to % 360; g.open = true; };
    var w = document.querySelector('[data-wheel="' + key + '"]'), disc = w && w.querySelector(".lw-rot"), ptr = w && w.querySelector(".lw-ptr");
    // Крутится и при системном «уменьшить движение»: ученица сама нажала Spin, без вращения колеса нет (проверка PR 109).
    if (!disc || !window.requestAnimationFrame) { finish(); stay(); return; }
    SPIN = true; w.classList.add("ring"); w.querySelector(".lw-go .spin").disabled = true;
    var t0 = null, sec = null, kick = 0, nums = w.querySelectorAll(".lw-num");
    var frame = function (now) {
      if (t0 == null) t0 = now;
      var t = Math.min(1, (now - t0) / 6200), rot = from + (to - from) * (1 - Math.pow(1 - t, 3.4)), cell = Math.floor((rot + a / 2) / a);
      if (cell !== sec) { sec = cell; kick = now; }
      disc.setAttribute("transform", "rotate(" + rot.toFixed(2) + ")");
      [].forEach.call(nums, function (x) { x.setAttribute("transform", "rotate(" + (-(rot + +x.getAttribute("data-a"))).toFixed(2) + " 0 7)"); });
      ptr.style.transform = "rotate(" + (-20 * Math.max(0, 1 - (now - kick) / 160)).toFixed(1) + "deg)";
      if (t < 1) { requestAnimationFrame(frame); return; }
      setTimeout(function () {
        SPIN = false; finish(); save();
        // Уходили из раздела и вернулись — колесо нарисовано заново: послание открывается на нём (проверка PR 109).
        if (document.querySelector('[data-wheel="' + key + '"]')) wheelReveal(key);
      }, 450);
    };
    requestAnimationFrame(frame);
  }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  // Перерисовка урока после нажатия — на том же месте. Учитель 26.10: «нажимаю на слово — вся страница едет
  // вниз». Разметка заменяется целиком, и новая картинка раздела, пока не догрузилась (Safari), — без высоты:
  // всё ниже неё съезжает. Пусть до загрузки держит высоту старой; прокрутку возвращаем как была.
  function stay() {
    save();
    var y = window.scrollY, old = document.querySelector(".ls-hero"), h0 = old ? old.offsetHeight : 0;
    // Окно с текстом (split) прокручивается само — после «Check» оно должно остаться на том же абзаце.
    var ps = document.querySelector(".ls-passage"), pt = ps ? ps.scrollTop : 0;
    A.render();
    ps = document.querySelector(".ls-passage");
    if (ps && pt) ps.scrollTop = pt;
    var img = document.querySelector(".ls-hero");
    if (img && h0 && !img.complete) {
      img.style.height = h0 + "px";
      img.addEventListener("load", function () { img.style.height = ""; });
    }
    window.scrollTo(0, y);
  }
  // Ответ перефразирования: без регистра, лишних пробелов и точки в конце; апостроф — любой.
  function norm(s) { return String(s).toLowerCase().replace(/\u2019/g, "'").replace(/[.,!?;:"]/g, " ").replace(/\s+/g, " ").trim(); }
  // Финальный тест (учитель 16.11): сколько верных ответов в задании урока; один пункт — один балл, как на олимпиаде.
  function miniScore(l, i, k, b) {
    var mi = taskById(b.task), key = l.id + ":" + i + ":" + k, g = game(key), got = 0;
    if (!mi) return { got: 0, max: 0, checked: false };
    b.items.forEach(function (num, n) { if (miniOk(mi, miniItem(mi, num), miniVal(mi, key, n))) got++; });
    return { got: got, first: g.first, max: b.items.length, checked: !!g.checked };
  }
  // Очки для вкладки Results: верные ответы в проверенных заданиях всех уроков (где две попытки — только с первой).
  A.ieltsPoints = function () {
    // Одно и то же задание в разных уроках (каникулярный i6 повторяет Reading прежних уроков) считается один раз: лучший результат.
    var best = {};
    LS.forEach(function (l) { (l.steps || []).forEach(function (s, i) { s.blocks.forEach(function (b, k) {
      if (b.type !== "minitask") return;
      var ms = miniScore(l, i, k, b), g = ms.checked ? (s.tries ? ms.first || 0 : ms.got) : 0, o = best[b.task];
      if (!o) o = best[b.task] = { got: 0, max: ms.max, done: 0 };
      if (ms.max > o.max) o.max = ms.max;
      if (ms.checked) { o.done = 1; if (g > o.got) o.got = g; }
    }); }); });
    var got = 0, max = 0, done = 0;
    Object.keys(best).forEach(function (t) { got += best[t].got; max += best[t].max; done += best[t].done; });
    return { got: got, max: max, done: done };
  };
  function miniItem(mi, num) { return mi.items.filter(function (x) { return x.n === num; })[0]; }
  function miniVal(mi, key, n) { return (mi.type === "choice" ? (game(key).pick || {})[n] : game(key + ":" + n).v) || ""; }
  function miniOk(mi, it, v) { return mi.type === "choice" ? v === it.a[0] : matches(it, v); }
  // Раздел с двумя попытками (учитель 17.11): ключ задания "l6:1:5" → есть ли у его раздела tries.
  function triesOn(key) { var p = key.split(":"), l = byId(p[0]), s = l && l.steps[+p[1]]; return !!(s && s.tries); }
  function matches(it, v) { return it.accept.some(function (a) { return norm(a) === norm(v); }); }
  // Разбор проверки листа: счёт; под каждым неверным или пустым пропуском — где искать и «как решать»
  // (официальный разбор с ответом — свёрнут: сначала попробовать самой).
  function sheetFeedback(key, akey, mine, ex) {
    var ns = Object.keys(akey).sort(function (a, b) { return a - b; }), ok = ns.filter(function (n) { return mine[n] === akey[n]; }).length;
    return '<div class="ls-pfb" data-pfb="' + key + '"><p class="tot"><b>' + ok + ' / ' + ns.length + '</b>' + (ok === ns.length ? ' 🎉 All correct!' : '') + '</p>' +
      ns.filter(function (n) { return mine[n] !== akey[n]; }).map(function (n) {
        return '<div class="gp"><b>Gap ' + n + '</b> ✗ ' + (mine[n] ? '— ' + esc(mine[n]) + ' does not fit.' : '— no answer.') + ' Read the sentences before and after the gap again: look for the hooks.' +
          (ex && ex[n] ? '<details class="ex"><summary>💡 Show how to solve</summary><pre>' + esc(ex[n]) + '</pre></details>' : '') + '</div>';
      }).join("") + '</div>';
  }
  // Пропуск [3] в тексте задания — как на бланке: «(3) ________».
  function gaps(html) { return html.replace(/\[(\d+)\]/g, '<span class="ls-pgap">($1) ________</span>'); }

  A.routes.ielts = function (parts) {
    var l = parts[1] && byId(parts[1]);
    return l && l.course === "ielts" ? lesson(l) : list("ielts");
  };

  function list(course) {
    var ls = LS.filter(function (l) { return courseOf(l) === course; }), cur = current(ls), t = today();
    var h = '<div style="--c:' + COLOR + '"><div class="tabtop"></div><div class="album"><span class="sq" aria-hidden="true">🗣️</span><div><span class="eyebrow" style="color:#DADADA">Speaking practice</span><h1>IELTS</h1><p>' + ls.length + (ls.length === 1 ? ' topic' : ' topics') + ' · 60 minutes each' + (ls.some(function (x) { return x.span; }) ? ', plus holiday practice' : '') + '</p></div></div>';
    h += A.streakBadge ? '<div class="ls-streakrow">' + A.streakBadge() + '</div>' : '';
    ls.forEach(function (l) {
      var dp = dateParts(l.date), isCur = l === cur, past = l.date < t && !isCur;
      var badge = isCur ? '<span class="ls-badge now">' + (l.date === t ? 'Today' : 'Next') + '</span>' : past ? '<span class="ls-badge done">✓ done</span>' : '<span class="ls-badge soon">soon</span>';
      h += '<a class="ls-card' + (isCur ? ' today' : '') + '" href="' + home(l) + '/' + l.id + '">' + (l.cover ? '<img class="ls-thumb" src="' + esc(thumb(l.cover)) + '" alt="" loading="lazy">' : '<span class="ls-date"><b>' + dp[0] + '</b><small>' + dp[1] + '</small></span>') +
        '<span><span class="ls-when">' + dp[0] + ' ' + dp[1] + (l.emoji ? ' · ' + l.emoji : '') + '</span><span class="ls-title">' + esc(l.title) + '</span><span class="ls-sub">' + (l.steps ? l.steps.length + ' steps · ' + (l.span || classMinutes(l) + ' min') : (l.summary || l.links ? 'Summary and links' : 'Coming soon')) + '</span></span>' + badge + '</a>';
    });
    return h + '</div>';
  }

  function lesson(l) {
    var dp = dateParts(l.date);
    var h = '<div style="--c:' + COLOR + '"><a class="back" href="' + home(l) + '">← ' + (l.course === "ielts" ? "IELTS" : "Lessons") + '</a>' +
      '<div class="taskhead"><span class="sq" aria-hidden="true">' + (l.course === "ielts" ? "🗣️" : "🎓") + '</span><div><span class="eyebrow">' + (l.course === "ielts" ? "IELTS" : "Lesson") + ' · ' + dp[0] + ' ' + dp[1] + (l.steps ? ' · ' + (l.span || classMinutes(l) + ' min') : '') + '</span><h1>' + esc(l.title) + '</h1></div></div>';
    if (!l.steps) {
      if (l.cover) h += '<img class="ls-hero" src="' + esc(l.cover) + '" alt="" loading="lazy">';
      if (l.summary) h += '<p class="ls-text">' + rich(l.summary) + '</p>';
      if (l.aims) h += '<div class="ls-box"><h3>' + (l.summary ? 'We did' : 'In this lesson') + '</h3><ul class="ls-ol">' + l.aims.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ul></div>';
      if (l.links) h += '<div class="ls-links">' + l.links.map(linkHTML).join("") + '</div>';
      return h + '</div>';
    }
    var i = Math.min(st.step[l.id] || 0, l.steps.length - 1), s = l.steps[i];
    if (l.snow || s.festive) h += snow();
    if (i === 0 && l.aims) h += '<div class="ls-box"><h3>Today\'s aims</h3><ul class="ls-ol">' + l.aims.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ul></div>';
    h += '<div class="ls-steps" role="tablist" aria-label="Lesson steps">' + l.steps.map(function (x, j) {
      return '<button class="' + (j === i ? 'on' : j < i ? 'past' : '') + '" data-lsgo="' + l.id + ':' + j + '" role="tab" aria-selected="' + (j === i) + '">' + (j + 1) + ' · ' + esc(x.title) + '</button>';
    }).join("") + '</div>';
    h += '<div class="ls-head"><h2>' + (STAGE[s.stage] || '') + ' ' + esc(s.title) + '</h2><span>Section ' + (i + 1) + ' of ' + l.steps.length + (s.extra ? '' : ' · ' + (s.home ? 'at home · ' : '') + s.minutes + ' min') + '</span></div>';
    if (s.image) h += '<div class="ls-photo"><img class="ls-hero' + (s.imageFull ? ' ls-full' : '') + (s.imageFit ? ' ls-fit' : '') + '" src="' + esc(s.image) + '" alt="">' + (s.sticker ? '<span class="ls-sticker">' + esc(s.sticker) + '</span>' : '') + '</div>';
    // Задания раздела нумеруются по порядку — Task 1, Task 2…: учитель задаёт на дом «Section 5 → Task 3».
    var tn = 0;
    // split (учитель 7.12: «один текст — и все вопросы к нему, удобно»): как на компьютерном IELTS — текст слева, вопросы справа.
    // Текст берётся из первого задания с paras и под ним не повторяется; на узком экране — просто сверху.
    var sp = s.split ? s.blocks.filter(function (b) { return b.type === "minitask" && b.paras; })[0] : null, spt = sp && taskById(sp.task);
    if (spt) h += '<div class="ls-split"><div class="ls-paper ls-passage" tabindex="0">' + (spt.textTitle ? '<p class="ttl">' + esc(spt.textTitle) + '</p>' : '') + sp.paras.map(function (n) { return '<p>' + esc(spt.text[n]) + '</p>'; }).join("") + '</div><div class="ls-qs">';
    s.blocks.forEach(function (b, k) {
      var shown = b === sp && spt ? Object.keys(b).reduce(function (o, x) { if (x !== "paras") o[x] = b[x]; return o; }, {}) : b;
      h += block(l, i, k, shown, b.type === "brief" || b.type === "paper" || b.type === "minitask" ? ++tn : 0);
    });
    if (spt) h += '</div></div>';
    // Финальный тест: после «Check answers» — баллы по частям и всего.
    if (s.test) {
      var tparts = [], tcur = null, tall = true;
      s.blocks.forEach(function (b, k) {
        if (b.type === "part") { tcur = { t: b.title, got: 0, max: 0 }; tparts.push(tcur); }
        if (b.type === "minitask" && tcur) { var ms = miniScore(l, i, k, b); tcur.got += s.tries ? ms.first || 0 : ms.got; tcur.max += ms.max; if (!(s.tries ? ms.first != null : ms.checked)) tall = false; }
      });
      if (tall && tparts.length) {
        var tgot = 0, tmax = 0;
        h += '<div class="ls-box ls-score ls-result"><h3>🏁 Your result' + (s.tries ? ' · first try' : '') + '</h3>' + tparts.map(function (p) { if (!p.max) return ""; tgot += p.got; tmax += p.max; return '<p><span>' + esc(p.t) + '</span><b>' + p.got + ' / ' + p.max + '</b></p>'; }).join("") +
          '<p class="tot"><span>Total</span><b>' + tgot + ' / ' + tmax + ' points</b></p></div>';
      }
    }
    // Учитель 26.10: «сейчас я себя проверяю, а завтра показываю экран ученице — ответы должны стереться».
    var canCheck = !s.tries && s.blocks.some(function (b) { return ["gapfill", "transform", "upgrade", "matchsheet", "minitask"].indexOf(b.type) >= 0 || (b.type === "paper" && b.task); });
    // В уроке-разборе заполнять нечего, кнопки стирания там не нужны. В остальных уроках они есть в каждом разделе.
    var hasWork = l.steps.some(function (st) { return st.blocks.some(function (b) { return ["brief", "wpaper", "links", "bank"].indexOf(b.type) < 0; }); });
    if (hasWork && !s.extra) h += '<div class="ls-clear">' + (canCheck ? '<button class="bigplay" data-lscheckall="' + l.id + ':' + i + '">✓ Check answers</button>' : '') +
      '<button class="ghost" data-lsclear="' + l.id + ':' + i + ':">↺ Clear answers in this section</button>' +
      '<button class="ghost" data-lsclear="' + l.id + ':">↺ Clear the whole lesson</button></div>';
    h += '<div class="ls-nav">' + (i > 0 ? '<button class="ghost" data-lsgo="' + l.id + ':' + (i - 1) + '">← Back</button>' : '<span></span>') +
      (i < l.steps.length - 1 ? '<button class="bigplay" data-lsgo="' + l.id + ':' + (i + 1) + '">Next: ' + esc(l.steps[i + 1].title) + ' →</button>' : '<a class="ghost" href="' + home(l) + '" style="text-decoration:none">Finish ✓</a>') + '</div>';
    return h + '</div>';
  }

  // Запись голоса (учитель 5.12.2026: «записывать и отправлять учителю — Speaking»). Сервера нет, как у «Отправить ответ»:
  // запись в браузере (MediaRecorder), послушать, «Поделиться» телефона или сохранить файлом. Запись живёт, пока открыта страница.
  var REC = {};
  function recSupported() { var n = window.navigator; return !!(window.MediaRecorder && n && n.mediaDevices && n.mediaDevices.getUserMedia); }
  function recExt(mime) { return /mp4/.test(mime) ? "m4a" : /ogg/.test(mime) ? "ogg" : "webm"; }
  function recName(key, mime) { return "ielts-" + key.replace(/:/g, "-") + "." + recExt(mime || ""); }
  function recBlock(key, b) {
    var r = REC[key] || {}, h = '<div class="ls-rec"><h3>🎙 ' + esc(b.title) + '</h3>';
    if (!recSupported()) return h + '<p class="why">Recording is not available in this browser. Record on your phone and send it to your teacher.</p></div>';
    if (r.state === "wait") return h + '<p class="why">Allow the microphone to start…</p></div>';
    if (r.state === "rec") return h + '<div class="listen"><button class="bigplay" data-lsrecstop="' + key + '">⏹ Stop</button></div><p class="why">Recording… speak now.</p></div>';
    if (r.state === "done") {
      var canShare = typeof navigator !== "undefined" && navigator.share;
      h += '<audio controls src="' + esc(r.url) + '"></audio>' +
        (canShare ? '<div class="listen"><button class="bigplay" data-lsrecshare="' + key + '">📤 Send to my teacher</button></div>' : '<p class="why">Save the recording and send the file to your teacher.</p>') +
        '<a class="ghost" download="' + esc(recName(key, r.mime)) + '" href="' + esc(r.url) + '">⬇ Save the recording</a>' +
        '<button class="ghost" data-lsrec="' + key + '">↺ Record again</button>' + (r.note ? '<p class="why">' + esc(r.note) + '</p>' : '');
      return h + '</div>';
    }
    return h + '<div class="listen"><button class="bigplay" data-lsrec="' + key + '">🎙 Record my answer</button></div>' +
      (r.state === "err" ? '<p class="why">The microphone is not available. Allow it in the browser settings and try again.</p>' : '') + '</div>';
  }
  // Микрофон гасим, когда уходим из раздела или начинаем другую запись: сама запись остаётся.
  function recStopAll() { Object.keys(REC).forEach(function (k) { var r = REC[k]; if (r && r.state === "rec" && r.mr) r.mr.stop(); }); }
  function recStart(key) {
    var cur = REC[key]; if (cur && (cur.state === "wait" || cur.state === "rec")) return;
    recStopAll();
    var got = null, had = cur && cur.state === "done" ? cur : null;
    REC[key] = { state: "wait" }; stay();
    window.navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      got = stream;
      var mr = new window.MediaRecorder(stream), chunks = [];
      mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = function () {
        stream.getTracks().forEach(function (t) { t.stop(); });
        var mime = mr.mimeType || "audio/webm", blob = new window.Blob(chunks, { type: mime });
        if (had && had.url && window.URL) window.URL.revokeObjectURL(had.url);
        REC[key] = { state: "done", blob: blob, mime: mime, url: window.URL.createObjectURL(blob) }; stay();
      };
      mr.start(); REC[key] = { state: "rec", mr: mr }; stay();
    }).catch(function () {
      if (got) got.getTracks().forEach(function (t) { t.stop(); });
      REC[key] = had ? { state: "done", blob: had.blob, mime: had.mime, url: had.url, note: "The microphone is not available. Allow it in the browser settings and try again." } : { state: "err" };
      stay();
    });
  }
  function recShare(key) {
    var r = REC[key]; if (!r || !r.blob) return;
    var f = new window.File([r.blob], recName(key, r.mime), { type: r.mime });
    var saveNote = function () { r.note = "Sharing is not available here. Press “Save the recording” and send the file."; stay(); };
    if (navigator.canShare && !navigator.canShare({ files: [f] })) { saveNote(); return; }
    navigator.share({ files: [f], title: "My speaking answer" }).then(function () {}, function (err) { if (!err || err.name !== "AbortError") saveNote(); });
  }

  // Ссылка наружу (официальное задание ielts.org) — в новой вкладке, чтобы урок не потерялся.
  function linkHTML(x) { return '<a href="' + esc(x.href) + '"' + (/^https?:/.test(x.href) ? ' target="_blank" rel="noopener"' : ' data-lsfrom="1"') + '>' + esc(x.label) + (x.note ? '<small>' + esc(x.note) + '</small>' : '') + '</a>'; }

  // Варианты викторины показываем в своём порядке для каждого вопроса: в данных верный — первый,
  // и без перемешивания ответ угадывался бы по месту.
  function order(n, seed) { var o = []; for (var j = 0; j < n; j++) o.push(j); var r = seed % n; return o.slice(r).concat(o.slice(0, r)); }
  // Сдвиг зависит от текста вопроса, а не только от номера: иначе место верного ответа шло бы по кругу.
  function seedOf(s) { var h = 0; for (var c = 0; c < s.length; c++) h = (h * 31 + s.charCodeAt(c)) % 9973; return h; }

  function block(l, i, k, b, num) {
    var key = l.id + ":" + i + ":" + k;
    if (b.type === "text") return '<p class="ls-text">' + rich(b.text) + '</p>';
    if (b.type === "list") return '<div class="ls-box"><h3>' + esc(b.title) + '</h3><ul class="ls-ol">' + b.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ul></div>';
    if (b.type === "steps") return '<div class="ls-box"><h3>📘 ' + esc(b.title) + '</h3><ol class="ls-ol">' + b.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ol></div>';
    // Рулетка (учитель 30.11: «рулетка, рандомные вопросы»): Spin — случайный вопрос; пока не прошли все, вопросы не повторяются.
    if (b.type === "roulette") {
      var rg = game(key), rq = rg.cur != null ? b.items[rg.cur] : null;
      return '<div class="ls-roul"><p class="q' + (rq ? '' : ' idle') + '">' + (rq ? rich(rq) : '🎲 Press Spin') + '</p>' +
        '<button class="bigplay" data-lsspin="' + key + '">🎲 Spin</button><small>' + (rg.seen || []).length + ' / ' + b.items.length + '</small>' +
        (b.seconds ? block(l, i, k + "t", { type: "timer", minutes: b.seconds / 60, label: "Start talking" }) : '') + '</div>';
    }
    if (b.type === "wheel") return wheelBlock(key, b);
    // Картинки для разговора (учитель 30.11: «warm-up из Pinterest», её мемы): картинка и вопрос к ней, без полей для ответа.
    if (b.type === "pics") return '<div class="ls-pics">' + b.items.map(function (x) { return '<figure><img src="' + esc(x.src) + '" alt="" loading="lazy"><figcaption>💬 ' + rich(x.ask) + '</figcaption></figure>'; }).join("") + '</div>';
    if (b.type === "talk") return (b.title ? '<p class="ls-talkh">' + esc(b.title) + '</p>' : '') + '<ol class="ls-talk"' + (b.start > 1 ? ' start="' + (b.start | 0) + '"' : '') + '>' + b.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ol>';
    // Vocabulary pack: выражение, объяснение и пример по-английски; перевод уходит только в словарик.
    if (b.type === "vocab") {
      var has = function (x) { return !!(A.words && A.words.has && A.words.has(x.e)); };
      return '<div class="ls-box ls-voc"><h3>' + esc(b.title) + '</h3>' + (b.pack ? '<small class="vp">My words pack: ' + esc(b.pack) + '</small>' : '') + b.items.map(function (x, n) {
        return '<div class="v"><p><b>' + esc(x.e) + '</b> — ' + esc(x.m) + '</p>' + (x.was ? '<p class="vw"><s>' + esc(x.was) + '</s></p>' : '') + '<p class="vx">' + esc(x.ex) + '</p>' +
          (has(x) ? '<span class="in">✓ In My words</span>' : '<button class="ghost" data-lsvadd="' + key + ':' + n + '">＋ Add</button>') + '</div>';
      }).join("") + (b.items.every(has) ? '' : '<button class="bigplay" data-lsvall="' + key + '">＋ Add all ' + b.items.length + '</button>') + '</div>';
    }
    if (b.type === "words") return '<div class="ls-words">' + b.items.map(function (x) { return '<button type="button" data-lsword="' + esc(x) + '">' + esc(x) + '</button>'; }).join("") + '</div>';
    if (b.type === "hooks") return '<div class="ls-hooks">' + b.items.map(function (x) { return '<div><b>' + esc(x.h) + '</b>' + rich(x.t) + '</div>'; }).join("") + '</div>';
    if (b.type === "reveal") return '<details class="ls-box"><summary><b>' + esc(b.label) + '</b></summary><p class="ls-text">' + rich(b.text) + '</p></details>';
    // Настоящее задание: букву можно напечатать прямо в пропуске или в таблице — это одно и то же поле.
    // Проверки нет нарочно: у задания урока (2025/26) и домашнего пирога (2024/25) шесть общих букв в ключе —
    // проверка на уроке выдала бы больше половины домашнего задания.
    // Текст берётся из самого задания (b.task) — тот же, что на его странице, без копии в уроке.
    if (b.type === "paper") {
      var src = b.task ? taskById(b.task) : b;
      if (!src) return "";
      var paras = src.paras || src.text.map(function (x) { return x.replace(/\((\d+)\)\s*_+/g, "[$1]"); });
      var mine = sheetOf(key), cnt = {};
      // Ключ — из самого задания; проверка — по кнопке, уже напечатанные буквы не трогаются.
      var akey = null; if (src.items) { akey = {}; src.items.forEach(function (it) { akey[it.n] = it.a[0]; }); }
      var checked = akey && st.pcheck[key], ex = akey && window.EXPLAIN && window.EXPLAIN[b.task];
      Object.keys(mine).forEach(function (g) { cnt[mine[g]] = (cnt[mine[g]] || 0) + 1; });
      var pin = function (n, cls) {
        var v = mine[n] || "";
        return '<input class="' + cls + (checked ? (v === akey[n] ? ' right' : ' wrong') : '') + (v && cnt[v] > 1 ? ' dup' : '') + '" data-pin="' + key + ':' + n + '" value="' + esc(v) + '" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" aria-label="Gap ' + n + '">';
      };
      var cells = ""; for (var c = 1; c <= 10; c++) cells += '<span>' + c + '</span>';
      for (c = 1; c <= 10; c++) cells += '<span class="e">' + pin(c, "ls-cell") + '</span>';
      return (num ? '<h3 class="ls-ptask">📋 Task ' + num + ' · ' + esc(b.title || "The olympiad task") + '</h3>' : '') + '<div class="ls-paper"><div class="src">' + esc(b.source) + '</div><p class="ins">' + esc(src.instruction || src.intro) + '</p>' +
        (src.textTitle ? '<p class="ttl">' + esc(src.textTitle) + '</p>' : '') +
        paras.map(function (x) { return '<p>' + esc(x).replace(/\[(\d+)\]/g, function (_, n) { return '<span class="ls-pgap">(' + n + ') ' + pin(n, "ls-pin") + '</span>'; }) + '</p>'; }).join("") +
        '<div class="ls-popts">' + src.opts.map(function (o) { return '<p><b>' + esc(o.k) + ')</b> ' + esc(o.t) + '</p>'; }).join("") + '</div>' +
        '<div class="ls-grid" aria-label="Answer table">' + cells + '</div></div>' +
        '<div class="ls-pclear">' + (akey ? '<button class="bigplay" data-lspcheck="' + key + '">✓ Check answers</button>' : '') +
        '<button class="ghost" data-lspclear="' + key + '">↺ Clear the answers</button></div>' + (checked ? sheetFeedback(key, akey, mine, ex) : '');
    }
    if (b.type === "vtable") return '<div class="ls-box"><h3>' + esc(b.title) + '</h3><div class="ls-vt">' + b.cols.map(function (c) {
      return '<div><b class="h">' + esc(c.h) + '</b><ul>' + c.lines.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ul>' + (c.note ? '<p class="note">' + rich(c.note) + '</p>' : '') + '</div>';
    }).join("") + '</div></div>';
    // Ответ виден только после «Check»: верный — зелёным, неверный — красным и с правильным ответом.
    if (b.type === "transform") return b.items.map(function (it, n) {
      var tg = game(key + ":" + n), val = tg.v || "", ok = tg.checked && matches(it, val);
      return '<div class="ls-tf' + (tg.checked ? (ok ? ' right' : ' wrong') : '') + '"><p class="q"><b>' + (n + 1) + '.</b> ' + esc(it.q) + '</p><p class="w">' + esc(it.word) + '</p>' +
        '<p class="s">' + (it.before ? esc(it.before) + ' ' : '') + '<input data-tfin="' + key + ':' + n + '" value="' + esc(val) + '" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Answer ' + (n + 1) + '"> ' + esc(it.after) + (it.n > 1 ? ' <small>(' + it.n + ' words)</small>' : '') + '</p>' +
        '<div class="row"><button class="ghost" data-tfcheck="' + key + ':' + n + '">✓ Check</button>' +
        (tg.checked ? '<span class="why">' + (ok ? '✓ Right!' : '✗ Answer: <b>' + esc(it.accept[0]) + '</b>') + '</span>' : '') + '</div>' +
        (tg.checked && it.note ? '<p class="why">' + rich(it.note) + '</p>' : '') + '</div>';
    }).join("");
    // Задание Writing — тоже светлым листом; объявление в рамке, заданная фраза — жирным.
    if (b.type === "wpaper") {
      var w = b.task ? taskById(b.task) : b;
      if (!w) return "";
      // Эссе по цитате: цитата и автор — в рамке, как на бланке; дальше объём и план.
      if (w.quote) return '<div class="ls-paper"><div class="src">' + esc(b.source) + '</div><p class="ins">' + esc(w.intro) + '</p>' +
        '<div class="ls-notice"><i>' + esc(w.quote) + '</i><b class="au">' + esc(w.author) + '</b></div><p>' + esc(w.outro) + '</p>' +
        '<p class="ins">' + esc(w.pointsLabel) + '</p><ul>' + w.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>';
      var dot = w.plain ? -1 : w.premise.indexOf(". "), head = dot > 0 ? w.premise.slice(0, dot) : "", rest = dot > 0 ? w.premise.slice(dot + 2) : w.premise;
      return '<div class="ls-paper"><div class="src">' + esc(b.source) + '</div><p>' + esc(w.intro) + '</p><div class="ls-notice">' +
        (head ? '<b class="nt">' + esc(head) + '</b>' : '') + esc(rest).replace(/(sentence: )(.+)$/, '$1<b>$2</b>') + '</div>' +
        '<p class="ins">' + esc(w.pointsLabel) + '</p><ul>' + w.points.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><p>' + esc(w.outro) + '</p></div>';
    }
    // Жюри: ученица ставит баллы сама; по кнопке — баллы жюри и сколько ошибок. Какие именно — ищут
    // с учителем: учитель 25.10 — «чтобы без меня никак»; исправления у неё, на экране их нет.
    if (b.type === "jury") {
      // Баллы ученицы и открытый вердикт — в записях урока: переживают перезагрузку страницы на звонке.
      var jg = notesOf(key), pick = jg.pick || {}, CR = [["task", "Task completion"], ["org", "Organisation"], ["lex", "Vocabulary"], ["gram", "Grammar"], ["spell", "Spelling and punctuation"]];
      var mineSum = 0, all = true, jurySum = 0;
      var found = function (c) { var n = (b.mistakes[c] || []).length; return c === "task" ? n + (n === 1 ? " thing" : " things") + " missing" : n + " mistake" + (n === 1 ? "" : "s"); };
      CR.forEach(function (c) { if (pick[c[0]] == null) all = false; else mineSum += pick[c[0]]; jurySum += b.score[c[0]]; });
      // «0 за содержание = 0 за всю работу» — как на предыдущем слайде.
      if (pick.task === 0) mineSum = 0;
      var jh = '<div class="ls-paper"><p class="ttl">' + esc(b.title) + '</p>' + b.story.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join("") + '</div>' +
        '<div class="ls-jury">' + CR.map(function (c) {
          return '<div class="jr"><b>' + c[1] + '</b><span>' + [0, 1, 2, 3, 4].map(function (v) {
            return '<button class="' + (pick[c[0]] === v ? 'on' : '') + '" data-lsjury="' + key + ':' + c[0] + ':' + v + '">' + v + '</button>';
          }).join(" ") + '</span>' + (jg.verdict ? '<em>Jury: ' + b.score[c[0]] + ' · ' + found(c[0]) + '</em>' : '') + '</div>';
        }).join("") + (all ? '<p class="tot">Your score: ' + mineSum + ' / 20' + (jg.verdict ? ' · Jury: ' + jurySum + ' / 20' : '') + '</p>' : '') + '</div>';
      if (!jg.verdict) return jh + '<div class="listen"><button class="bigplay" data-lsverdict="' + key + '">⚖️ Show the jury\'s verdict</button></div>';
      return jh + '<div class="ls-verdict"><b>🔎 Now find every mistake in the story — and correct it.</b></div>';
    }
    // «Найди ошибку»: нашла — слово зачёркнуто и назван критерий жюри; исправление — вслух, ключ у учителя.
    if (b.type === "spot") return b.items.map(function (it, n) {
      var pg = game(key + ":" + n), pw = it.text.split(" ");
      return '<div class="ls-game"><div class="ls-sent">' + pw.map(function (w, j) {
        return '<button class="w' + (pg.done && j === it.at ? ' bin' : pg.miss === j ? ' miss' : '') + '" data-lsspot="' + key + ':' + n + ':' + j + '"' + (pg.done ? ' disabled' : '') + '>' + esc(w) + '</button>';
      }).join("") + '</div>' + (pg.done ? '<p class="why">✏️ ' + (it.why ? rich(it.why) : esc(it.cat) + ' mistake — ' + esc(b.then || "correct it aloud.")) + '</p>' : '') + '</div>';
    }).join("");
    // Сопоставление в формате Use of English Task 4: явления A–N листом, как на бланке; у каждого пункта — выбор буквы.
    // Сопоставление как на бланке: текст и ключ — из самого задания (b.task), копии в уроке нет.
    if (b.type === "matchsheet") {
      var mt = taskById(b.task);
      if (!mt) return "";
      var mg = game(key), mp = mg.pick || {};
      return '<div class="ls-paper"><div class="src">' + esc(b.source) + '</div><p class="ins">' + esc(mt.intro) + '</p><div class="ls-popts">' +
        mt.opts.map(function (o) { return '<p><b>' + esc(o.k) + ')</b> ' + esc(o.t) + '</p>'; }).join("") + '</div></div>' +
        '<div class="ls-lm">' + mt.items.map(function (it, n) {
          var right = it.a[0], ok = mp[n] === right;
          return '<div class="ls-lmr' + (mg.checked ? (ok ? ' right' : ' wrong') : '') + '"><label><b>' + (n + 1) + '.</b> ' + esc(it.q) + ' <select data-lmsel="' + key + ':' + n + '"><option value="">–</option>' +
            mt.opts.map(function (o) { return '<option value="' + esc(o.k) + '"' + (mp[n] === o.k ? ' selected' : '') + '>' + esc(o.k) + '</option>'; }).join("") + '</select></label>' +
            (mg.checked ? '<p class="why">' + (ok ? '✓' : '✗ <b>' + esc(right) + '</b>') + '</p>' : '') + '</div>';
        }).join("") + '<div class="listen"><button class="ghost" data-lscheck="' + key + '">✓ Check</button></div></div>';
    }
    // Несколько пунктов настоящего задания: инструкция, текст и пункты — из самого задания (b.task), копии в уроке нет. Их решают: у выбора — список букв,
    // у письменных — поле; по кнопке виден верный ответ. Почему — говорит учитель. У Listening — отрезок записи, он играет только эти пункты.
    if (b.type === "minitask") {
      var mi = taskById(b.task);
      if (!mi) return "";
      var mig = game(key), mip = mig.pick || {}, shared = mi.opts && mi.opts.length > 2 ? mi.opts : null;
      var olist = function (os) { return '<div class="ls-popts">' + os.map(function (o) { return '<p><b>' + esc(o.k) + ')</b> ' + esc(o.t) + '</p>'; }).join("") + '</div>'; };
      var mtries = l.steps[i].tries, mt = mig.tries || 0, mvals = mig.vals || {}, mwrong = mig.wrong1 || [];
      // Две попытки: после первой — красным ошибка и подсказка, куда смотреть; после второй — ответ и почему.
      // Цвет — только пока ответ тот же, что проверяли: перебором вариантов верный не найти, проверка — по кнопке.
      var verdict = function (n, it, cur) {
        var ok = miniOk(mi, it, cur), fresh = mt > 0 && mvals[n] === cur, help = (b.help || {})[it.n] || [];
        var cls = fresh ? (ok ? ' right' : ' wrong') : '', note = '';
        if (mt === 1) note = fresh && ok ? '<p class="why">✓</p>' : mwrong.indexOf(n) >= 0 ? '<p class="why hint">💡 ' + esc(help[0] || "Read it again and look for the words that help.") + '</p>' : '';
        if (mt === 2) {
          var ans = mi.type === "choice" ? (it.opts || mi.opts).filter(function (o) { return o.k === it.a[0]; }).map(function (o) { return o.k + (o.t.length < 8 ? ' ' + o.t : ''); })[0] : it.accept[0] === "v" ? "V" : it.accept[0];
          note = ok ? '<p class="why">' + (mwrong.indexOf(n) >= 0 ? '✓ Fixed!' : '✓') + '</p>' : '<p class="why">✗ Answer: <b>' + esc(ans) + '</b>' + (help[1] ? ' — ' + esc(help[1]) : '') + '</p>';
        }
        return { cls: cls, note: note, off: mt === 2 || (mt === 1 && !mwrong.length) ? ' disabled' : '' };
      };
      var rows = b.items.map(function (num, i) {
        var it = mi.items.filter(function (x) { return x.n === num; })[0], own = it.opts || mi.opts;
        if (mtries) {
          var vd = verdict(i, it, miniVal(mi, key, i));
          if (mi.type === "choice") return '<div class="ls-lmr' + vd.cls + '"><label><b>' + it.n + '.</b> ' + (/^Gap /.test(it.q) ? it.q : esc(it.q)) + ' <select data-lmsel="' + key + ':' + i + '"' + vd.off + '><option value="">–</option>' +
            own.map(function (o) { return '<option value="' + esc(o.k) + '"' + (mip[i] === o.k ? ' selected' : '') + '>' + esc(o.k) + (o.t.length < 8 ? ' ' + esc(o.t) : '') + '</option>'; }).join("") + '</select></label>' +
            (it.opts ? olist(it.opts) : '') + vd.note + '</div>';
          return '<div class="ls-tf' + vd.cls + '"><p class="q"><b>' + it.n + '.</b> ' + esc(it.q) + '</p><p class="s"><input data-tfin="' + key + ':' + i + '" value="' + esc(game(key + ":" + i).v || "") + '" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Answer ' + it.n + '"' + vd.off + '></p>' + vd.note + '</div>';
        }
        if (mi.type === "choice") {
          var good = mip[i] === it.a[0], label = /^Gap /.test(it.q) ? it.q : esc(it.q);
          return '<div class="ls-lmr' + (mig.checked ? (good ? ' right' : ' wrong') : '') + '"><label><b>' + it.n + '.</b> ' + label + ' <select data-lmsel="' + key + ':' + i + '"><option value="">–</option>' +
            own.map(function (o) { return '<option value="' + esc(o.k) + '"' + (mip[i] === o.k ? ' selected' : '') + '>' + esc(o.k) + (o.t.length < 8 ? ' ' + esc(o.t) : '') + '</option>'; }).join("") + '</select></label>' +
            (it.opts ? olist(it.opts) : '') + (mig.checked ? '<p class="why">' + (good ? '✓' : '✗ <b>' + esc(it.a[0]) + '</b>') + '</p>' : '') + '</div>';
        }
        var tg = game(key + ":" + i), val = tg.v || "", ok = mig.checked && matches(it, val);
        return '<div class="ls-tf' + (mig.checked ? (ok ? ' right' : ' wrong') : '') + '"><p class="q"><b>' + it.n + '.</b> ' + esc(it.q) + '</p><p class="s"><input data-tfin="' + key + ':' + i + '" value="' + esc(val) + '" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Answer ' + it.n + '"></p>' +
          (mig.checked ? '<p class="why">' + (ok ? '✓ Right!' : '✗ Answer: <b>' + esc(it.accept[0]) + '</b>') + '</p>' : '') + '</div>';
      }).join("");
      // label — как в олимпиаде («Task 2»), без своих слов (учитель 16.11); без него — номер по уроку и название.
      var mtest = l.steps[i].test;
      return '<h3 class="ls-ptask">📋 ' + (b.label ? esc(b.label) : 'Task ' + num + ' · ' + esc(b.title)) + (mtest ? ' <small>' + b.items.length + (b.items.length > 1 ? ' points' : ' point') + '</small>' : '') + '</h3><div class="ls-paper"><div class="src">' + esc(b.source) + '</div><p class="ins">' + esc(mi.intro) + '</p>' +
        (mi.example ? '<p>' + esc(mi.example) + '</p>' : '') +
        (mi.examples || []).map(function (e) { return '<p><b>' + esc(e.label) + '.</b> ' + esc(e.show) + ' — ' + esc(e.answer || 'V') + '</p>'; }).join("") +
        (b.paras ? (mi.textTitle ? '<p class="ttl">' + esc(mi.textTitle) + '</p>' : '') + (mi.textSubtitle ? '<p>' + esc(mi.textSubtitle) + '</p>' : '') + b.paras.map(function (n) { return '<p>' + esc(mi.text[n]) + '</p>'; }).join("") : '') +
        (shared ? olist(shared) : '') + '</div>' +
        (b.audio ? '<div class="listen"><button class="bigplay" data-play="' + b.audio.from + '" data-label="' + esc(b.audio.label) + '" data-src="' + esc(b.audio.src) + '" data-stop="' + b.audio.stop + '" data-sub="' + esc(b.source) + '">▶ ' + esc(b.audio.label) + '</button></div>' : '') +
        '<div class="ls-lm' + (mtries ? ' ls-tries' : '') + '">' + rows + (mtries ? (mt ? '<p class="ls-bscore">First try: ' + mig.first + ' / ' + b.items.length + ' points' + (mt === 2 ? ' · Second try: ' + miniScore(l, i, k, b).got + ' / ' + b.items.length : '') + ((mt === 2 ? miniScore(l, i, k, b).got : mig.first) === b.items.length ? ' 🎉' : '') + '</p>' : '') +
          (mt === 0 || (mt === 1 && mwrong.length) ? '<div class="listen"><button class="bigplay" data-lstry="' + key + '">✓ ' + (mt ? 'Check again' : 'Check answers') + '</button></div>' : '') :
        mtest ? (mig.checked ? '<p class="ls-bscore">' + miniScore(l, i, k, b).got + ' / ' + b.items.length + ' points</p>' : '') :
        '<div class="listen"><button class="ghost" data-lscheck="' + key + '">✓ Check</button></div>') + '</div>';
    }
    // Работа ученицы с выделениями: цвет — тип ошибки, у каждой номер, чтобы учитель могла сказать «посмотри на третье». Справа — какие цвета что значат
    // и какие номера к какому типу; там все типы, даже те, которых в тексте нет. Нажимать не на что, объяснений нет: объясняет учитель. Ниже — баллы.
    if (b.type === "marked") {
      var mk = 0, mgot = 0, mmax = 0, mnums = {};
      b.score.forEach(function (r) { mgot += r.p; mmax += r.max; });
      var mtext = b.paras.map(function (pa) {
        return '<p>' + pa.map(function (x) {
          if (typeof x === "string") return esc(x);
          mk++; (mnums[x.c] = mnums[x.c] || []).push(mk);
          return '<mark class="ls-c-' + esc(x.c) + '">' + esc(x.t) + '<sup>' + mk + '</sup></mark>';
        }).join("") + '</p>';
      }).join("");
      return '<div class="ls-marked"><div class="ls-paper"><div class="src">' + esc(b.source) + '</div>' + (b.title ? '<p class="ttl">' + esc(b.title) + '</p>' : '') + mtext + '</div>' +
        '<div class="ls-mside"><div class="ls-box ls-mkey"><h3>🎨 Colours</h3>' + b.key.map(function (k) {
          return '<p><span class="sw ls-c-' + esc(k.c) + '"></span><span>' + esc(k.t) + '</span><b>' + (mnums[k.c] ? mnums[k.c].join(", ") : "—") + '</b></p>';
        }).join("") + '</div><div class="ls-box ls-score"><h3>⚖️ Your points</h3>' + b.score.map(function (r) {
          return '<p><span>' + esc(r.t) + '</span><b>' + r.p + ' / ' + r.max + '</b></p>';
        }).join("") + '<p class="tot"><span>Total</span><b>' + mgot + ' / ' + mmax + '</b></p></div></div></div>';
    }
    if (b.type === "storymap") {
      var sm = notesOf(key);
      return '<div class="ls-map">' + b.fields.map(function (f) {
        return '<label><b>' + esc(f.label) + '</b><textarea rows="2" data-lsnote="' + key + ':' + f.id + '">' + esc(sm[f.id] || "") + '</textarea></label>';
      }).join("") + '</div>';
    }
    // Своя версия — без автопроверки и без образца на экране: правильных вариантов много, решает учитель.
    if (b.type === "upgrade") {
      var um = notesOf(key);
      return b.items.map(function (it, n) {
        return '<div class="ls-tf"><p class="q"><b>' + (n + 1) + '.</b> ' + esc(it.plain) + '</p><p class="w">' + esc(it.tool) + '</p>' +
          '<textarea rows="2" data-lsnote="' + key + ':' + n + '" spellcheck="false" placeholder="Your version…">' + esc(um[n] || "") + '</textarea>' +
          (game(key + ":" + n).model ? '<p class="why">💡 One possible version: ' + esc(it.model) + '</p>' : '') + '</div>';
      }).join("");
    }
    // Окно для письма — как на олимпиаде в тестирующей системе: без подсказок орфографии.
    if (b.type === "writebox") {
      var wm = notesOf(key), wt = wm.text != null ? wm.text : (b.start || "");
      // Без «Т9» (учитель 27.10): ни подсказок орфографии, ни автоисправления, ни заглавных сами собой.
      var sent = game(key).sent, SENT = { shared: "✓ Sent.", copied: "✓ Copied — paste it into your chat with your teacher.",
        manual: "Select all the text in the box, copy it and send it to your teacher.", empty: "The box is empty — write your text first." };
      return '<div class="ls-write"><textarea rows="' + (b.max > 100 ? 16 : 9) + '" data-lsnote="' + key + ':text" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" data-gramm="false" placeholder="Start writing here…">' + esc(wt) + '</textarea>' +
        '<div class="wc" data-wc="' + key + ':text" data-min="' + b.min + '" data-max="' + b.max + '" data-label="' + esc(b.label || "") + '">' + wcLine(wt, b.min, b.max, b.label) + '</div>' +
        (b.send ? '<div class="listen"><button class="bigplay" data-lssend="' + key + '">📤 Send to my teacher</button></div>' + (sent ? '<p class="why">' + SENT[sent] + '</p>' : '') : '') + '</div>';
    }
    // Счётчик жюри: учитель отмечает ошибки, баллы — по шкале муниципального этапа.
    if (b.type === "counter") {
      var cn = notesOf(key).n || {}, ctot = 0;
      return '<div class="ls-counter">' + b.crits.map(function (c) {
        var n = cn[c.id] || 0, p = points(n); ctot += p;
        return '<div class="cr"><b>' + esc(c.t) + '</b> <span class="pts">' + n + ' mistake' + (n === 1 ? '' : 's') + ' → ' + p + ' point' + (p === 1 ? '' : 's') + '</span>' +
          '<span class="btns"><button class="ghost" data-lscount="' + key + ':' + c.id + ':-1" aria-label="One mistake less">−</button><button class="ghost" data-lscount="' + key + ':' + c.id + ':1" aria-label="One more mistake">+</button></span></div>';
      }).join("") + '<p class="tot"><b>Criteria 2–5: ' + ctot + ' / ' + b.crits.length * 4 + '</b> <button class="ghost" data-lscreset="' + key + '">↺ Start again</button></p></div>';
    }
    // Запас примеров для эссе: просто текст, нумерация сквозная, чтобы на уроке можно было назвать номер.
    if (b.type === "bank") {
      var bn = 0;
      return '<div class="ls-box ls-bank"><h3>📚 ' + esc(b.title) + '</h3><p>' + esc(b.intro) + '</p>' + b.groups.map(function (g) {
        return '<h4>' + esc(g.theme) + '</h4>' + g.items.map(function (it) {
          return '<div class="it"><p><b>' + (++bn) + '. “' + esc(it.work) + '”</b> by ' + esc(it.author) + '</p><p><b>Proves:</b> ' + esc(it.proves) + '</p><p><b>Example:</b> ' + esc(it.text) + '</p></div>';
        }).join("");
      }).join("") + '</div>';
    }
    if (b.type === "brief") return '<div class="ls-brief"><h3>📋 ' + (num ? 'Task ' + num + ' · ' : '') + esc(b.title) + '</h3><p class="lbl">What to do</p><ol class="ls-ol">' +
      b.items.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ol>' + (b.example ? '<p class="ls-ex"><b>Example:</b> ' + rich(b.example) + '</p>' : '') + '</div>';
    // Разбор пропуска по шагам: вопрос шага виден, ответ открывается по «Show», и только тогда — следующий шаг.
    if (b.type === "walk") {
      var wn = game(key).n || 0;
      return '<div class="ls-game ls-walk"><div class="ls-gap">' + gaps(esc(b.context)) + '</div>' +
        (b.opts ? '<div class="ls-wopts">' + b.opts.map(function (o) { return '<p><b>' + esc(o.k) + ')</b> ' + esc(o.t) + '</p>'; }).join("") + '</div>' : '') + '<ol>' + b.steps.map(function (x, j) {
        return j > wn ? '' : '<li><b>' + rich(x.q) + '</b>' + (j < wn ? '<p class="why">' + rich(x.a) + '</p>' : '') + '</li>';
      }).join("") + '</ol>' + (wn < b.steps.length ? '<button class="bigplay" data-lswalk="' + key + '">👀 Show</button>' : '<p class="ls-win">✅ Gap ' + esc(b.gap) + ' = ' + esc(b.answer) + '</p>') + '</div>';
    }
    // Часть финального теста: время и баллы олимпиады, подсказка и таймер на сегодня.
    if (b.type === "part") {
      var pon = st.timer && st.timer.key === key;
      return '<div class="ls-part"><h2>' + esc(b.icon) + ' ' + esc(b.title) + '</h2><p><b>At the olympiad:</b> ' + esc(b.olympiad) + '.</p>' + (b.tip ? '<p>' + esc(b.tip) + '</p>' : '') +
        '<div class="ls-timer"><b class="ls-clock" data-key="' + key + '">' + (pon ? left(st.timer.end) : b.minutes + ':00') + '</b><button class="ghost" data-lstimer="' + key + '" data-min="' + b.minutes + '">' + (pon ? '↺ Restart' : '▶ ' + (b.extra ? '' : 'Today: ') + b.minutes + ' minutes') + '</button></div></div>';
    }
    if (b.type === "timer") {
      var on = st.timer && st.timer.key === key;
      return '<div class="ls-timer"><b class="ls-clock" data-key="' + key + '">' + (on ? left(st.timer.end) : b.minutes + ':00') + '</b><button class="ghost" data-lstimer="' + key + '" data-min="' + b.minutes + '">' + (on ? '↺ Restart' : '▶ ' + esc(b.label)) + '</button></div>';
    }
    if (b.type === "task") return '<a class="ls-task" href="#/t/' + esc(b.task) + '" data-lsfrom="1"><span aria-hidden="true">📖</span>' + esc(b.label) + ' →</a>';
    if (b.type === "links") return '<div class="ls-box ls-links"><h3>' + esc(b.title) + '</h3>' + b.items.map(linkHTML).join("") + '</div>';
    // Мемы — в форматах на эмодзи и тексте (без чужих фото): «🙅 / 😎», «POV», «Me … / Me after».
    if (b.type === "meme") {
      if (b.style === "drake") return '<div class="ls-meme"><div class="row no"><span aria-hidden="true">🙅‍♀️</span><p>' + rich(b.no) + '</p></div><div class="row yes"><span aria-hidden="true">😎</span><p>' + rich(b.yes) + '</p></div></div>';
      if (b.style === "pov") return '<div class="ls-meme pov">' + rich(b.text) + '<span aria-hidden="true">' + esc(b.emoji) + '</span></div>';
      if (b.style === "me") return '<div class="ls-meme"><div class="row no"><span aria-hidden="true">' + esc(b.a) + '</span><p>' + rich(b.top) + '</p></div><div class="row yes"><span aria-hidden="true">' + esc(b.b) + '</span><p>' + rich(b.bottom) + '</p></div></div>';
    }
    if (b.type === "thisorthat") return '<div>' + b.items.map(function (it, n) {
      var g = game(key + ":" + n);
      return '<div class="ls-tot">' + ["a", "b"].map(function (side) { return '<button class="' + (g.side === side ? 'on' : '') + '" data-lstot="' + key + ':' + n + ':' + side + '">' + esc(it[side]) + '</button>'; }).join("") +
        (g.side ? '<div class="ask">💬 ' + esc(it.ask) + '</div>' : '') + '</div>';
    }).join("") + '</div>';
    if (b.type === "record") return recBlock(key, b);
    if (b.type === "speak") return '<div class="ls-speak"><h3>' + esc(b.title) + '</h3><ol class="ls-ol">' + b.plan.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join("") + '</ol>' +
      '<div class="ls-words">' + b.phrases.map(function (x) { return '<button type="button" data-lsword="' + esc(x) + '">' + esc(x) + '</button>'; }).join("") + '</div>' +
      block(l, i, k + "s", { type: "timer", minutes: (b.seconds || 60) / 60, label: "Start talking" }) + '</div>';
    if (b.type === "binword") return b.items.map(function (it, n) {
      var g = game(key + ":" + n), words = it.text.split(" ");
      return '<div class="ls-game"><div class="ls-sent">' + words.map(function (w, j) {
        var clean = w.replace(/[.,!?]/g, ""), cls = g.done && clean === it.extra ? ' bin' : g.miss === j ? ' miss' : '';
        return '<button class="w' + cls + '" data-lsbin="' + key + ':' + n + ':' + j + '"' + (g.done ? ' disabled' : '') + '>' + esc(w) + '</button>';
      }).join("") + '<button class="ok' + (g.done && !it.extra ? ' hit' : g.miss === -1 ? ' miss' : '') + '" data-lsbin="' + key + ':' + n + ':-1"' + (g.done ? ' disabled' : '') + '>✓ correct</button></div>' +
        (g.done ? '<p class="why">' + (it.extra ? '🗑️ <b>' + esc(it.extra) + '</b> — ' : '✅ ') + rich(it.why) + '</p>' : '') + '</div>';
    }).join("");
    if (b.type === "hookhunt") {
      var hg = game(key), found = hg.found || {}, n = Object.keys(found).length;
      return '<div class="ls-game"><div class="ls-sent">' + b.text.split(" ").map(function (w, j) {
        return '<button class="w' + (found[j] ? ' hit' : hg.miss === j ? ' miss' : '') + '" data-lshook="' + key + ':' + j + '">' + esc(w) + '</button>';
      }).join("") + '</div><p class="ls-score">' + (n === b.hooks.length ? '<span class="ls-win">🎉 All ' + n + ' hooks found!</span>' : '🔎 Found ' + n + ' of ' + b.hooks.length) + '</p></div>';
    }
    if (b.type === "sort") {
      // rest, а не left: left — функция таймера, var здесь затенял её во всём block().
      var sg = game(key), placed = sg.placed || {}, rest = b.cards.filter(function (c, j) { return !placed[j]; });
      return '<div class="ls-game"><div class="ls-pool">' + b.cards.map(function (c, j) {
        return placed[j] ? '' : '<span class="ls-chip' + (b.long ? ' card' : '') + (sg.sel === j ? ' sel' : '') + (sg.miss === j ? ' miss' : '') + '" data-lsdrag="' + key + ':' + j + '" role="button" tabindex="0">' + esc(c.t) + '</span>';
      }).join("") + (rest.length ? '' : '<span class="ls-win">🎉 All sorted!</span>') + '</div><div class="ls-buckets' + (b.long ? ' one' : '') + '">' + b.buckets.map(function (bk) {
        return '<div class="ls-bucket" data-lsdrop="' + key + ':' + bk.id + '"><b>' + esc(bk.label) + '</b>' +
          b.cards.map(function (c, j) { return placed[j] === bk.id ? '<span class="ls-chip' + (b.long ? ' card' : '') + '">' + esc(c.t) + '</span>' : ''; }).join("") + '</div>';
      }).join("") + '</div></div>';
    }
    if (b.type === "gapfill") {
      var gg = game(key), fill = gg.fill || {}, used = {};
      Object.keys(fill).forEach(function (gap) { used[fill[gap]] = 1; });
      var txt = esc(b.text).replace(/\[(\d+)\]/g, function (_, gap) {
        var c = fill[gap], card = c && b.cards.filter(function (x) { return x.k === c; })[0];
        var cls = c ? (gg.checked ? (b.key[gap] === c ? ' right' : ' wrong') : ' full') : '';
        return '<span class="ls-slot' + cls + '" data-lsdrop="' + key + ':' + gap + '" role="button" tabindex="0">' + (card ? '<b>' + esc(card.k) + '.</b> ' + esc(card.t) : '(' + gap + ') drop here') + '</span>';
      });
      return '<div class="ls-game"><div class="ls-gaptext">' + txt + '</div><div class="ls-pool">' + b.cards.map(function (c) {
        return used[c.k] ? '' : '<span class="ls-chip card' + (gg.sel === c.k ? ' sel' : '') + '" data-lsdrag="' + key + ':' + c.k + '" role="button" tabindex="0"><b>' + esc(c.k) + '.</b> ' + esc(c.t) + '</span>';
      }).join("") + '</div><div class="listen">' + (gg.checked ? '<button class="ghost" data-lsreset="' + key + '">↺ Try again</button>' : '<button class="bigplay" data-lscheck="' + key + '">✓ Check</button>') + '</div>' +
        // askWhy: объяснения не на экране — ученица объясняет сама, учитель ведёт (ключ у учителя).
        (gg.checked ? (b.askWhy ? '<p class="why">🤔 Why? Explain each choice: which hook helped?</p>' : '<ul class="ls-ol">' + Object.keys(b.why).map(function (g) { return '<li>' + rich(b.why[g]) + '</li>'; }).join("") + '</ul>') : '') + '</div>';
    }
    if (b.type === "example") {
      var pk = key + ":0", sel = picked[pk];
      return '<div class="ls-q"><div class="qq"><b>' + esc(b.title) + '</b></div><div class="ls-gap">' + esc(b.text) + '</div><div class="opts">' +
        b.opts.map(function (o, j) { var c = sel == null ? '' : j === b.a ? 'right' : j === sel ? 'wrong' : ''; return '<button class="' + c + '" data-lspick="' + pk + ':' + j + '">' + "AB"[j] + '. ' + esc(o) + '</button>'; }).join("") +
        '</div>' + (sel != null ? '<p class="why">' + rich(b.why) + '</p>' : '') + '</div>';
    }
    if (b.type === "quiz") {
      return b.items.map(function (it, n) {
        var pk = key + ":" + n, sel = picked[pk];
        return '<div class="ls-q"><div class="qq">' + (b.items.length > 1 ? '<b>' + (n + 1) + '.</b> ' : '') + esc(it.q) + '</div><div class="opts">' +
          order(it.opts.length, seedOf(it.q)).map(function (j) { var c = sel == null ? '' : j === it.a ? 'right' : j === sel ? 'wrong' : ''; return '<button class="' + c + '" data-lspick="' + pk + ':' + j + '">' + esc(it.opts[j]) + '</button>'; }).join("") +
          '</div>' + (sel != null ? '<p class="why">' + (sel === it.a ? '✓ ' : '✗ ') + rich(it.why) + '</p>' : '') + '</div>';
      }).join("");
    }
    return "";
  }

  // Наверху задания, открытого из урока, — путь обратно на тот же шаг урока.
  A.taskTop = A.taskTop || [];
  A.taskTop.push(function (t) {
    if (!st.from || !st.from.lesson) return "";
    var l = byId(st.from.lesson); if (!l) return "";
    return '<a class="ls-back" href="' + home(l) + '/' + l.id + '">← Back to the lesson: ' + esc(l.steps ? l.steps[Math.min(st.step[l.id] || 0, l.steps.length - 1)].title : l.title) + '</a>' +
      (st.timer && st.timer.end > Date.now() ? ' <b class="ls-clock" data-key="' + st.timer.key + '" style="margin-left:8px;font-variant-numeric:tabular-nums">' + left(st.timer.end) + '</b>' : '');
  });

  // Таймер урока живёт по времени окончания, а не по элементу на экране: он идёт дальше,
  // пока ученица решает задание, и виден там рядом со ссылкой «назад».
  function left(end) {
    var s = Math.max(0, Math.round((end - Date.now()) / 1000));
    return s ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : "Time is up";
  }
  setInterval(function () {
    if (!st.timer) return;
    document.querySelectorAll(".ls-clock").forEach(function (el) { if (el.dataset.key === st.timer.key) el.textContent = left(st.timer.end); });
  }, 1000);
  window.addEventListener("hashchange", recStopAll);
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-lsfrom]");
    if (a) { var m = /^#\/(?:lesson|ielts)\/([^/]+)/.exec(location.hash); st.from = m ? { lesson: m[1] } : null; save(); return; }
    var b = e.target.closest("button"); if (!b) return;
    var d = b.dataset;
    if (d.lsgo) { recStopAll(); var p = d.lsgo.split(":"); st.step[p[0]] = +p[1]; save(); A.render(); window.scrollTo(0, 0); return; }
    if (d.lspick) { var q = d.lspick.split(":"), j = +q.pop(), pk = q.join(":"); if (picked[pk] == null) { picked[pk] = j; stay(); } return; }
    if (d.lstot) { var t3 = d.lstot.split(":"), side = t3.pop(); game(t3.join(":")).side = side; stay(); return; }
    if (d.lsbin) {
      var bp = d.lsbin.split(":"), wi = +bp.pop(), ni = +bp.pop(), bk = bp.join(":"), bb = blockOf(bk), it = bb.items[ni], g = game(bk + ":" + ni);
      var clean = wi < 0 ? null : it.text.split(" ")[wi].replace(/[.,!?]/g, "");
      if ((wi < 0 && !it.extra) || (wi >= 0 && clean === it.extra)) { g.done = true; g.miss = null; } else g.miss = wi;
      stay(); return;
    }
    if (d.lshook) {
      var hp = d.lshook.split(":"), wj = +hp.pop(), hk = hp.join(":"), hb = blockOf(hk), hg = game(hk);
      var word = hb.text.split(" ")[wj].replace(/[.,!?]/g, "");
      hg.found = hg.found || {};
      if (hb.hooks.indexOf(word) >= 0) { hg.found[wj] = 1; hg.miss = null; } else hg.miss = wj;
      stay(); return;
    }
    if (d.lscheck) { game(d.lscheck).checked = true; stay(); return; }
    if (d.lswheel) { wheelSpin(d.lswheel); return; }
    if (d.lswclose) { game(d.lswclose).open = false; stay(); return; }
    if (d.lswopen) { if (SPIN) return; game(d.lswopen).open = true; wheelReveal(d.lswopen); return; }
    if (d.lswreset) { games[d.lswreset] = {}; stay(); return; }
    if (d.lsspin) {
      // Испорченное сохранение (не массив, чужие номера) не ломает Spin; новая тема — таймер блока с нуля (проверка PR 90).
      var sg = game(d.lsspin), sn = blockOf(d.lsspin).items.length, pool = [];
      var seen = Array.isArray(sg.seen) ? sg.seen.filter(function (x) { return x >= 0 && x < sn; }) : [];
      if (seen.length >= sn) seen = [];
      for (var si = 0; si < sn; si++) if (seen.indexOf(si) < 0 && si !== sg.cur) pool.push(si);
      if (!pool.length) pool = [0];
      sg.cur = pool[Math.floor(Math.random() * pool.length)]; seen.push(sg.cur); sg.seen = seen;
      if (st.timer && st.timer.key === d.lsspin + "t") st.timer = null;
      stay(); return;
    }
    if (d.lstry) {
      var tk = d.lstry, tb = blockOf(tk), tmi = taskById(tb.task), tgm = game(tk), twrong = [];
      if (!tmi || (tgm.tries || 0) >= 2) return;
      // Пустые ответы: спросить; дописала часть, а пустые ещё есть — спросить снова.
      var tempty = tb.items.filter(function (num, n) { return !miniVal(tmi, tk, n).trim(); }).length;
      if (tempty && d.sure !== String(tempty)) { d.sure = String(tempty); b.textContent = (tempty === 1 ? "1 answer is" : tempty + " answers are") + " empty. Tap again to check"; return; }
      tgm.vals = {};
      tb.items.forEach(function (num, n) { var v = miniVal(tmi, tk, n); tgm.vals[n] = v; if (!miniOk(tmi, miniItem(tmi, num), v)) twrong.push(n); });
      tgm.tries = (tgm.tries || 0) + 1;
      if (tgm.tries === 1) { tgm.wrong1 = twrong; tgm.first = tb.items.length - twrong.length; }
      tgm.checked = true; stay(); return;
    }
    if (d.tfcheck) { game(d.tfcheck).checked = true; stay(); return; }
    if (d.lsjury) { var jp = d.lsjury.split(":"), jv = +jp.pop(), jc = jp.pop(), jgm = notesOf(jp.join(":")); jgm.pick = jgm.pick || {}; jgm.pick[jc] = jv; save(); stay(); return; }
    if (d.lsverdict) { notesOf(d.lsverdict).verdict = true; save(); stay(); return; }
    if (d.lscreset) { notesOf(d.lscreset).n = {}; save(); stay(); return; }
    if (d.lsspot) {
      var spp = d.lsspot.split(":"), spj = +spp.pop(), spn = +spp.pop(), spk = spp.join(":"), spg = game(spk + ":" + spn);
      if (spj === blockOf(spk).items[spn].at) { spg.done = true; spg.miss = null; } else spg.miss = spj;
      stay(); return;
    }
    if (d.lscount) { var cp = d.lscount.split(":"), cd = +cp.pop(), cc = cp.pop(), cgm = notesOf(cp.join(":")); cgm.n = cgm.n || {}; cgm.n[cc] = Math.max(0, (cgm.n[cc] || 0) + cd); save(); stay(); return; }
    if (d.lswalk) { var wg = game(d.lswalk); wg.n = (wg.n || 0) + 1; stay(); return; }
    // Стереть ответы раздела ("l3:2:") или всего урока ("l3:") — со второго касания.
    if (d.lsclear) {
      if (!d.sure) { d.sure = 1; b.textContent = "Sure? Tap again"; return; }
      clearAnswers(d.lsclear); stay(); return;
    }
    // Стереть все буквы — со второго касания, как «Start over» на экране задания.
    if (d.lspclear) {
      if (!d.sure) { d.sure = 1; b.textContent = "Sure? Tap again to clear all letters"; return; }
      delete st.paper[d.lspclear]; delete st.pcheck[d.lspclear]; save(); stay(); return;
    }
    if (d.lspcheck) { st.pcheck[d.lspcheck] = true; stay(); return; }
    // «Отправить ответ»: сервера нет — меню «Поделиться» телефона (Telegram, WhatsApp…); без него — копируем.
    if (d.lssend) {
      var sk = d.lssend, sb = blockOf(sk), stx = notesOf(sk).text || "", sgm = game(sk);
      if (!countWords(stx)) { sgm.sent = "empty"; stay(); return; }
      var msg = sb.send + "\n\n" + stx.trim() + "\n\n(" + countWords(stx) + " words)";
      // Без меню «Поделиться» и буфера — выделяем весь текст в поле: остаётся нажать «Копировать».
      var done = function (how) {
        sgm.sent = how; stay();
        var ta = how === "manual" && document.querySelector('[data-lsnote="' + sk + ':text"]');
        if (ta && ta.select) ta.select();
      };
      if (typeof navigator !== "undefined" && navigator.share) { navigator.share({ title: sb.send, text: msg }).then(function () { done("shared"); }, function () {}); return; }
      if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(msg).then(function () { done("copied"); }, function () { done("manual"); }); return; }
      done("manual"); return;
    }
    // «Check answers» внизу раздела — все задания раздела, где есть что проверять.
    if (d.lscheckall) {
      var ca = d.lscheckall.split(":"), cl = byId(ca[0]), ci = +ca[1];
      cl.steps[ci].blocks.forEach(function (bb, k) {
        var bk = cl.id + ":" + ci + ":" + k;
        if (bb.type === "paper" && bb.task) st.pcheck[bk] = true;
        if (bb.type === "gapfill" || bb.type === "matchsheet" || bb.type === "minitask") game(bk).checked = true;
        if (bb.type === "transform") bb.items.forEach(function (it, n) { game(bk + ":" + n).checked = true; });
        if (bb.type === "upgrade") bb.items.forEach(function (it, n) { game(bk + ":" + n).model = true; });
      });
      stay(); return;
    }
    if (d.lsreset) { games[d.lsreset] = {}; stay(); return; }
    if (d.lsvadd || d.lsvall) {
      var vp = (d.lsvadd || d.lsvall).split(":"), vl = byId(vp[0]), vb = vl && vl.steps[+vp[1]].blocks[+vp[2]];
      if (!vb || !A.words || !A.words.add) return;
      // «Add all» — с конца: новое кладётся наверх, и в My words выражения идут в порядке урока.
      var failed = (d.lsvadd ? [vb.items[+vp[3]]] : vb.items.slice().reverse()).filter(function (x) {
        return !A.words.has(x.e) && !A.words.add({ term: x.e, tr: x.tr, ctx: x.ex, src: vl.id, pack: vb.pack || "" });
      });
      if (failed.length) { b.textContent = "Couldn't save"; return; }
      stay(); return;
    }
    if (d.lsword) { if (A.words && A.words.offer) A.words.offer(d.lsword, "Lesson"); return; }
    if (d.lsrec) { recStart(d.lsrec); return; }
    if (d.lsrecstop) { var rr = REC[d.lsrecstop]; if (rr && rr.mr) rr.mr.stop(); return; }
    if (d.lsrecshare) { recShare(d.lsrecshare); return; }
    if (d.lstimer) { st.timer = { key: d.lstimer, end: Date.now() + (+d.min) * 60000 }; save(); stay(); return; }
  });
  // Буква в настоящем задании: только A–K, заглавная; в пропуске всегда одна буква — новая заменяет старую.
  // Страницу не перерисовываем — иначе пропал бы курсор; то же поле в таблице/тексте правим на месте.
  // Кириллица-двойник (экранная клавиатура в русской раскладке) — латиницей по виду.
  var CYR = { "\u0410": "A", "\u0412": "B", "\u0421": "C", "\u0415": "E", "\u041D": "H", "\u041A": "K" };
  // Выбор буквы в сопоставлении: сохраняем сразу; после проверки смена ответа снимает старый результат.
  function pickRow(e) {
    var el = e.target; if (!el.dataset || el.dataset.lmsel == null) return;
    var mp = el.dataset.lmsel.split(":"), mn = mp.pop(), mg = game(mp.join(":")), was = mg.checked;
    mg.pick = mg.pick || {}; mg.pick[mn] = el.value;
    if (triesOn(mp.join(":"))) { save(); if (mg.tries) stay(); return; }
    mg.checked = false; save();
    if (was) stay();
  }
  document.addEventListener("input", pickRow);
  document.addEventListener("change", pickRow);
  // Записи ученицы сохраняем сразу; у окна для письма — счётчик слов на месте, без перерисовки (курсор не прыгает).
  document.addEventListener("input", function (e) {
    var el = e.target; if (!el.dataset || el.dataset.lsnote == null) return;
    var np = el.dataset.lsnote.split(":"), nf = np.pop();
    notesOf(np.join(":"))[nf] = el.value; save();
    var wc = document.querySelector('[data-wc="' + el.dataset.lsnote + '"]');
    if (wc) wc.textContent = wcLine(el.value, wc.dataset.min, wc.dataset.max, wc.dataset.label);
  });
  // Ответ перефразирования помним, пока урок открыт; страницу не перерисовываем — иначе пропал бы курсор.
  document.addEventListener("input", function (e) {
    // Исправила ответ — старый ✓/✗ уже не про него: до нового «Check» поле снова не проверено.
    var el = e.target; if (el.dataset && el.dataset.tfin != null) { var tg = game(el.dataset.tfin); tg.v = el.value; tg.checked = false;
      if (triesOn(el.dataset.tfin)) {
        save();
        var trow = el.closest && el.closest(".ls-lm .ls-tf");
        if (trow) { trow.classList.remove("right", "wrong"); [].forEach.call(trow.querySelectorAll(".why"), function (w) { if (!w.classList.contains("hint")) w.parentNode.removeChild(w); }); }
        return;
      }
      // Исправила ответ в проверенном задании (проверка PR 83): задание снова не проверено, как при смене выбора в pickRow, и старые баллы с экрана уходят.
      var bkey = el.dataset.tfin.split(":").slice(0, -1).join(":"), bg = games[bkey], was = !!(bg && bg.checked);
      if (was) bg.checked = false;
      save();
      var lm = el.closest && el.closest(".ls-lm");
      if (lm && was) {
        [].forEach.call(lm.querySelectorAll(".right, .wrong"), function (r) { r.classList.remove("right", "wrong"); });
        [].forEach.call(lm.querySelectorAll(".why, .ls-bscore"), function (w) { w.parentNode.removeChild(w); });
        var rbox = document.querySelector(".ls-result"); if (rbox) rbox.parentNode.removeChild(rbox);
      } else {
        var row = el.closest && el.closest(".ls-lm .ls-tf"); if (row) { row.classList.remove("right", "wrong"); var w = row.querySelector(".why"); if (w) w.remove(); }
      } }
  });
  document.addEventListener("keydown", function (e) {
    var el = e.target; if (e.key !== "Enter" || !el.dataset || el.dataset.tfin == null) return;
    var c = document.querySelector('[data-tfcheck="' + el.dataset.tfin + '"]'); if (c) c.click();
  });
  document.addEventListener("input", function (e) {
    var el = e.target; if (!el.dataset || el.dataset.pin == null) return;
    var p = el.dataset.pin.split(":"), n = p.pop(), pk = p.join(":"), mine = sheetOf(pk);
    var got = el.value.toUpperCase().split("").map(function (ch) { return CYR[ch] || ch; }).filter(function (ch) { return /[A-K]/.test(ch); });
    // Не та клавиша (Z, цифра) — буква остаётся, как и в русской раскладке; стереть можно только стиранием.
    if (!got.length && el.value !== "") { el.value = mine[n] || ""; return; }
    // Без maxlength: в полное поле дописалась вторая буква — убираем старую, остаётся новая.
    if (got.length > 1 && got.indexOf(mine[n]) >= 0) got.splice(got.indexOf(mine[n]), 1);
    put(el, pk, n, got.length ? got[got.length - 1] : "");
  });
  // Физическая клавиатура в русской раскладке: клавиша D даёт «в», а по виду это B. Берём клавишу, а не символ.
  document.addEventListener("keydown", function (e) {
    var el = e.target; if (!el.dataset || el.dataset.pin == null) return;
    // Зажатая клавиша — автоповтор: без этого буква шла по клеткам и заполняла всю таблицу.
    if (e.repeat) { e.preventDefault(); return; }
    var m = /^Key([A-Z])$/.exec(e.code || "");
    if (!m || !e.key || e.key.length !== 1 || /[A-Za-z]/.test(e.key) || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    if (m[1] <= "K") { var p = el.dataset.pin.split(":"), n = p.pop(); put(el, p.join(":"), n, m[1]); }
  });
  function put(el, pk, n, v) {
    var mine = sheetOf(pk);
    if (st.pcheck[pk]) {
      delete st.pcheck[pk];
      var fb = document.querySelector('[data-pfb="' + pk + '"]'); if (fb && fb.parentNode) fb.parentNode.removeChild(fb);
      document.querySelectorAll('[data-pin^="' + pk + ':"]').forEach(function (x) { x.classList.remove("right"); x.classList.remove("wrong"); });
    }
    if (v) mine[n] = v; else delete mine[n];
    save();
    el.value = v;
    var cnt = {}; Object.keys(mine).forEach(function (g) { cnt[mine[g]] = (cnt[mine[g]] || 0) + 1; });
    document.querySelectorAll('[data-pin^="' + pk + ':"]').forEach(function (x) {
      if (x.dataset.pin === el.dataset.pin && x !== el) x.value = v;
      x.classList.toggle("dup", !!x.value && cnt[x.value] > 1);
    });
    // В таблице — сразу к следующей клетке, как на бланке.
    if (v && el.classList.contains("ls-cell")) { var nx = document.querySelector('.ls-cell[data-pin="' + pk + ':' + (+n + 1) + '"]'); if (nx) nx.focus(); }
  }
  document.addEventListener("focusin", function (e) { if (e.target.dataset && e.target.dataset.pin != null) e.target.select(); });
  // Перетаскивание: карточку можно тянуть мышкой или пальцем (pointer events) — или нажать на неё,
  // а потом на корзину / пропуск. Оба пути ведут в place().
  function place(cardRef, dropRef) {
    var cp = cardRef.split(":"), card = cp.pop(), key = cp.join(":");
    var dp2 = dropRef.split(":"), target = dp2.pop(), dkey = dp2.join(":");
    if (key !== dkey) return;
    var b = blockOf(key), g = game(key);
    if (b.type === "sort") {
      var j = +card;
      if (b.cards[j].b === target) { g.placed = g.placed || {}; g.placed[j] = target; g.miss = null; } else g.miss = j;
    } else if (b.type === "gapfill") {
      g.fill = g.fill || {}; g.checked = false;
      Object.keys(g.fill).forEach(function (gap) { if (g.fill[gap] === card) delete g.fill[gap]; });
      g.fill[target] = card;
    }
    g.sel = null;
    stay();
  }
  var drag = null;
  document.addEventListener("pointerdown", function (e) {
    var c = e.target.closest && e.target.closest("[data-lsdrag]"); if (!c) return;
    drag = { el: c, ref: c.dataset.lsdrag, x: e.clientX, y: e.clientY, moved: false, ghost: null };
  });
  document.addEventListener("pointermove", function (e) {
    if (!drag) return;
    if (!drag.moved && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) < 8) return;
    if (!drag.moved) { drag.moved = true; drag.ghost = drag.el.cloneNode(true); drag.ghost.classList.add("ls-ghost"); document.body.appendChild(drag.ghost); }
    drag.ghost.style.left = e.clientX + "px"; drag.ghost.style.top = e.clientY + "px";
    document.querySelectorAll(".over").forEach(function (x) { x.classList.remove("over"); });
    var under = document.elementFromPoint(e.clientX, e.clientY), drop = under && under.closest("[data-lsdrop]");
    if (drop) drop.classList.add("over");
    e.preventDefault();
  });
  document.addEventListener("pointerup", function (e) {
    if (!drag) return;
    var d = drag; drag = null;
    if (d.ghost) d.ghost.remove();
    document.querySelectorAll(".over").forEach(function (x) { x.classList.remove("over"); });
    var cp = d.ref.split(":"), card = cp.pop(), key = cp.join(":"), g = game(key);
    if (!d.moved) { g.miss = null; g.sel = g.sel === (blockOf(key).type === "sort" ? +card : card) ? null : (blockOf(key).type === "sort" ? +card : card); stay(); return; }
    var under = document.elementFromPoint(e.clientX, e.clientY), drop = under && under.closest("[data-lsdrop]");
    if (drop) place(d.ref, drop.dataset.lsdrop);
  });
  document.addEventListener("pointercancel", function () {
    if (drag && drag.ghost) drag.ghost.remove(); drag = null;
    document.querySelectorAll(".over").forEach(function (x) { x.classList.remove("over"); });
  });
  // Нажатие на корзину или пропуск, когда карточка выбрана нажатием; нажатие на занятый пропуск — вернуть карточку.
  document.addEventListener("click", function (e) {
    var drop = e.target.closest && e.target.closest("[data-lsdrop]"); if (!drop) return;
    var dp3 = drop.dataset.lsdrop.split(":"), target = dp3.pop(), key = dp3.join(":"), g = game(key), b = blockOf(key);
    if (g.sel != null) { place(key + ":" + g.sel, drop.dataset.lsdrop); return; }
    if (b.type === "gapfill" && g.fill && g.fill[target]) { delete g.fill[target]; g.checked = false; stay(); }
  });

  // Ушли из уроков не через задание урока — обратная ссылка больше не нужна.
  window.addEventListener("hashchange", function () {
    var h = location.hash;
    if (st.from && !/^#\/(t|full|lesson|ielts)\//.test(h) && h !== "#/lesson" && h !== "#/ielts") { st.from = null; save(); }
  });
  A.render();
})();
