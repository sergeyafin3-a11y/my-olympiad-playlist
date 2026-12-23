"""Общее для тестов уроков IELTS: корень проекта и прогон шага урока через js/lesson-ui.js в JavaScriptCore."""
import json
import pathlib
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent


def render_step(lesson_id, step, clicks=(), typed=(), with_store=False, events=(), init=None, pre="", expose=None):
    """HTML шага урока, как его рисует js/lesson-ui.js; clicks — data-атрибуты кнопок, нажатых по порядку,
    typed — [data-pin поля, что напечатали] по порядку."""
    stub = """
      var window = this, store = {}, handlers = [], inputs = [];
      var el = function(){ return {textContent: "", appendChild: function(){}, classList: {add: function(){}, remove: function(){}}}; };
      var document = {createElement: el, head: {appendChild: function(){}}, body: {appendChild: function(){}},
                      addEventListener: function(t, f){ if (t === "click") handlers.push(f); if (t === "input") inputs.push(f); }, querySelectorAll: function(){ return []; },
                      querySelector: function(){ return null; }};
      var localStorage = {getItem: function(k){ return store[k] || null; }, setItem: function(k, v){ store[k] = v; }};
      var location = {hash: "#/ielts/LID"};
      window.addEventListener = function(){}; var setInterval = function(){}; window.scrollTo = function(){};
      window.App = {esc: function(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); },
                    render: function(){}, keepScroll: function(f){ f(); }, routes: {}, words: {}};
    """.replace("LID", lesson_id)
    clicks_js = json.dumps(list(clicks))
    js = stub + pre + """
      var o = {}; o["LID"] = STEP; var st0 = INIT; st0.step = o; store["olymp-lessons"] = JSON.stringify(st0);
    """.replace("LID", lesson_id).replace("STEP", str(step)).replace("INIT", json.dumps(init or {})) + (ROOT / "js" / "lesson-ui.js").read_text(encoding="utf-8") + """
      JSON.parse(TYPED).forEach(function(t){
        var ds = {}; if (t.length === 3) ds[t[0]] = t[1]; else ds.pin = t[0];
        var el = {dataset: ds, value: t[t.length - 1], tagName: "INPUT", classList: {contains: function(){ return false; }}};
        inputs.forEach(function(h){ h({target: el}); });
      });
      JSON.parse(CLICKS).forEach(function(c){
        var ds = {}; ds[c[0]] = c[1];
        var btn = {dataset: ds, closest: function(sel){ return sel === "button" ? btn : null; }};
        handlers.forEach(function(h){ h({target: btn}); });
      });
      var btns = {};
      JSON.parse(EVENTS).forEach(function(ev){
        var ds = {}; ds[ev[1]] = ev[2];
        if (ev[0] === "type") { var el = {dataset: ds, value: ev[3], tagName: "INPUT", classList: {contains: function(){ return false; }}};
                                inputs.forEach(function(h){ h({target: el}); }); }
        else {
          var id = ev[1] + "=" + ev[2], btn = btns[id];
          if (!btn) { btn = btns[id] = {dataset: ds, textContent: ""}; btn.closest = function(sel){ return sel === "button" ? btn : null; }; }
          handlers.forEach(function(h){ h({target: btn}); });
        }
      });
      var html = window.App.routes.ielts(["ielts", "LID"]);
      WITH ? JSON.stringify({html: html, store: store, exposed: EXPOSE}) : html;
    """.replace("CLICKS", json.dumps(clicks_js)).replace("TYPED", json.dumps(json.dumps(list(typed)))) \
       .replace("WITH", "true" if with_store or expose else "false").replace("EXPOSE", expose or "null").replace("EVENTS", json.dumps(json.dumps(list(events)))).replace("LID", lesson_id)
    out = subprocess.run(["osascript", "-l", "JavaScript", "-e", js], capture_output=True, text=True)
    if out.returncode:
        raise AssertionError(out.stderr[-500:])
    return json.loads(out.stdout) if with_store or expose else out.stdout
