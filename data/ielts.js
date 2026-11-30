// Вкладка IELTS: разговорная практика по темам IELTS Speaking. Учитель 25.11.2026: после муниципального этапа —
// «репетиционная разговорная практика», одна тема на урок, «без воды»; ученица B2, цель — C1 и высокий балл IELTS.
// Учитель 30.11: урок i1 — «лёгкий свободный урок, чисто на говорение… вообще ничего не печатали, не писали», warm-up из Pinterest
// (её картинки media/memes/p01…p08 вместо прежних мемов), без правил IELTS. Новые слова — угадать значение и открыть, потом сказать о себе.
// Всё на английском, без пояснений учителю: ключи, образцы ответов и вопросы для разговора — в шпаргалке teacher/16-… (15 — к прежнему варианту урока).
// Уроки рисует js/lesson-ui.js (тот же движок, что вкладка Lesson); задания с проверкой — в PRACTICE["ielts-1"],
// вкладка Exam этот ключ не показывает.
(function () {
  function img(name) { return "media/memes/" + name + ".jpg"; }
  var TRIES = { type: "list", title: "📌 How it works", items: ["After each task, press ✓ Check answers.", "Red? Read the 💡 hint and try again.", "After the second try, you see the right answer and why."] };

  window.PRACTICE = window.PRACTICE || {};
  window.PRACTICE["ielts-1"] = { all: [
    { id: "i1-home", type: "choice", title: "Choose the expression", intro: "Choose the expression A–L that fits each gap.",
      opts: [
        { k: "A", t: "a high-flyer" }, { k: "B", t: "a late bloomer" }, { k: "C", t: "cut-throat competition" },
        { k: "D", t: "the rat race" }, { k: "E", t: "burn the candle at both ends" }, { k: "F", t: "burnout" },
        { k: "G", t: "go the extra mile" }, { k: "H", t: "rest on your laurels" }, { k: "I", t: "a double-edged sword" },
        { k: "J", t: "the be-all and end-all" }, { k: "K", t: "a big fish in a small pond" }, { k: "L", t: "no such thing as an overnight success" }
      ],
      items: [
        { n: 1, q: "She was average at school and only became successful in her thirties, much later than her classmates. She is ______.", a: ["B"] },
        { n: 2, q: "He won one tournament and stopped training. You can't ______ if you want to stay at the top.", a: ["H"] },
        { n: 3, q: "Social media is ______: it helps you find your people, but it can also make you anxious.", a: ["I"] },
        { n: 4, q: "After months of studying until 2 a.m., she reached the point of ______ and could not open a book.", a: ["F"] },
        { n: 5, q: "The band played in small pubs for ten years before their first hit. There's ______.", a: ["L"] },
        { n: 6, q: "If you want a great reference, ______: stay late, help others and do more than you are asked.", a: ["G"] },
        { n: 7, q: "Exams matter, but they are not ______ of your life.", a: ["J"] },
        { n: 8, q: "In my village team I was ______; at the national camp I was nobody.", a: ["K"] }
      ] }
  ] };

  var HELP = {
    1: ["Compare her with her classmates. When did her success come?", "A late bloomer becomes successful later in life than most people."],
    2: ["He stopped after one win. Which expression is about stopping because you are happy with the past?", "To rest on your laurels = to stop trying because you are happy with what you have already done."],
    3: ["The sentence gives one good side and one bad side.", "A double-edged sword has a good side and a bad side."],
    4: ["You need a noun. What happens to you after too much work?", "Burnout = total exhaustion after too much work or stress."],
    5: ["Ten years before the first hit: was their success sudden?", "Success that looks sudden takes years: there's no such thing as an overnight success."],
    6: ["Read the end of the sentence: “do more than you are asked”.", "To go the extra mile = to do more than people expect from you."],
    7: ["Are exams the only thing that matters in life?", "The be-all and end-all = the most important thing, the only thing that matters."],
    8: ["Compare the village team and the national camp.", "A big fish in a small pond is important, but only in a small group or place."]
  };

  window.IELTS = [
    {
      id: "i1", date: "2026-11-30", title: "Success and ambition", emoji: "🚀", cover: img("p01-cake"),
      aims: ["🎯 Goal: talk freely about success — and use 12 new expressions."],
      steps: [
        {
          stage: "warm-up", title: "Warm-up", minutes: 7, image: img("p01-cake"), imageFull: true,
          blocks: [
            { type: "brief", title: "Choose your piece of cake", items: ["Choose a piece of cake and answer the question.", "Then choose one for your teacher."] }
          ]
        },
        {
          stage: "warm-up", title: "Picture talk", minutes: 10,
          blocks: [
            { type: "brief", title: "Picture talk", items: ["Look, laugh, talk.", "Explain the joke in English."] },
            { type: "pics", items: [
              { src: img("p02-n-ice"), ask: "Read it aloud. What's the joke?" },
              { src: img("p04-pelmany"), ask: "Pel one, pel two… What's the joke? Make your own pun in English." },
              { src: img("p06-where-are-you"), ask: "Why is it funny? Have you ever answered like this?" },
              { src: img("p07-do-you-speak-english"), ask: "When do you feel like this?" },
              { src: img("p05-how-to-be-happy"), ask: "What would your note say? Say it in English." }
            ] }
          ]
        },
        {
          stage: "presentation", title: "Words", minutes: 10, image: img("p08-my-vocabulary"),
          blocks: [
            { type: "brief", title: "Guess the meaning", items: ["Read the expression and guess what it means.", "Then tap to check.", "Say who it describes: you, a friend, a famous person."] },
            { type: "reveal", label: "1 · a high-flyer", text: "a person who is very successful, or is going to be" },
            { type: "reveal", label: "2 · a late bloomer", text: "a person who becomes successful later in life than most people" },
            { type: "reveal", label: "3 · cut-throat competition", text: "very fierce competition: people do not care who they hurt" },
            { type: "reveal", label: "4 · the rat race", text: "the tiring, endless fight for money and a better job" },
            { type: "reveal", label: "5 · burn the candle at both ends", text: "work from early morning until late at night and get very tired" },
            { type: "reveal", label: "6 · burnout", text: "total exhaustion after too much work or stress" },
            { type: "reveal", label: "7 · go the extra mile", text: "do more than people expect from you" },
            { type: "reveal", label: "8 · rest on your laurels", text: "stop trying because you are happy with what you have already done" },
            { type: "reveal", label: "9 · a double-edged sword", text: "something that has a good side and a bad side" },
            { type: "reveal", label: "10 · the be-all and end-all", text: "the most important thing, the only thing that matters" },
            { type: "reveal", label: "11 · a big fish in a small pond", text: "an important person, but only in a small group or place" },
            { type: "reveal", label: "12 · there's no such thing as an overnight success", text: "success always takes years of hard work, even when it looks sudden" }
          ]
        },
        {
          stage: "production", title: "Part 2", minutes: 10,
          blocks: [
            { type: "brief", title: "Your card", items: ["Think for 1 minute. No notes.", "Speak for 2 minutes.", "Then listen to your teacher's card and ask 2 questions: What…? Why…? How…?"] },
            { type: "timer", minutes: 1, label: "Think: 1 minute" },
            { type: "speak", title: "Describe an achievement you are proud of.", seconds: 120,
              plan: ["You should say: what it was", "when it happened", "what difficulties you faced", "and explain why it matters to you."],
              phrases: ["What I'm most proud of is…", "It all started when…", "Looking back,…", "If I hadn't…, I wouldn't…"] },
            { type: "list", title: "Your teacher's card · Describe a time you failed at something but learnt from it.", items: ["You should say: what you tried to do", "what went wrong", "what you did next", "and explain what you learnt."] }
          ]
        },
        {
          stage: "production", title: "Part 3", minutes: 12, image: img("p03-deep-talk"),
          blocks: [
            { type: "brief", title: "Deep talk", items: ["Your opinion, a reason, an example.", "Disagree with your teacher if you want!"] },
            { type: "talk", items: [
              "Is success mostly about talent, hard work or luck?",
              "Does social media change what young people think success is?",
              "Is it better to be a big fish in a small pond?",
              "Should schools rank students by their results?",
              "Will AI change what counts as a successful career?"
            ] },
            { type: "list", title: "🪝 Phrases for a discussion", items: [
              "Broadly speaking, …",
              "It depends on how you define …",
              "There's a lot to be said for …",
              "I'd go as far as to say …",
              "To play devil's advocate, …",
              "On the flip side, …"
            ] }
          ]
        },
        {
          stage: "practice", title: "Say it better", minutes: 6,
          blocks: [
            { type: "brief", title: "Band 6 → band 8", items: ["Read each answer aloud.", "Now say it better: 2 of today's expressions and 1 structure from the box."] },
            { type: "list", title: "🗣️ Band-6 answers", items: [
              "**Is it important to be ambitious?** — Yes, I think it is important. Ambitious people work hard and they get good results. But sometimes it is bad, because they are very tired.",
              "**Does success make people happy?** — I think success makes people happy, but not always. Some successful people are not happy. Money is not everything."
            ] },
            { type: "list", title: "🧱 Grammar for band 8", items: [
              "What I find most … is …",
              "If I hadn't …, I wouldn't be …",
              "Not only … but also …",
              "I wish I had …",
              "It's not so much … as …"
            ] }
          ]
        },
        {
          stage: "feedback", title: "Feedback", minutes: 5,
          blocks: [
            { type: "list", title: "💬 Your teacher's feedback", items: ["3 things you did well.", "3 things to fix.", "3 new words to keep."] }
          ]
        },
        {
          stage: "homework", home: true, title: "Homework", minutes: 20, tries: 2,
          blocks: [
            TRIES,
            { type: "minitask", title: "Choose the expression", task: "i1-home", help: HELP, items: [1, 2, 3, 4, 5, 6, 7, 8], source: "IELTS Speaking · Success and ambition" },
            { type: "brief", title: "Part 2 at home", items: ["Plan in your head: 5–6 key words.", "Speak for 2 minutes with the timer. Then do it again, better."] },
            { type: "speak", title: "Describe a person you know who is very ambitious.", seconds: 120,
              plan: ["You should say: who this person is", "what they want to achieve", "what they do to get there", "and explain whether you would like to be like them."],
              phrases: ["a high-flyer", "go the extra mile", "burn the candle at both ends", "Not only … but also …"] }
          ]
        }
      ]
    }
  ];
})();
