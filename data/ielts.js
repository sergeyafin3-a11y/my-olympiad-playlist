// Вкладка IELTS: разговорная практика. Учитель 25.11.2026: после муниципального этапа — разговорная практика, ученица B2, цель C1.
// Учитель 30.11: урок i1 — «чиловый» урок-разминка целиком: просто болтать, разные кусочки разных тем, рулетка случайных вопросов;
// без советов, слов, грамматики и оценки; на уроке ничего не печатаем. Её картинки (media/memes/p01…p08) — заставки разделов,
// «чисто по приколу», как в прошлых уроках; «Picture talk» по мемам она убрала («не интересно»).
// Последний раздел (её просьба 30.11) — настоящий IELTS Speaking, все 3 части: официальный образец ielts.org
// (source-ielts/ielts-speaking-sample-tasks-2023.pdf) — свежее официального в открытом доступе нет, реальные вопросы экзамена не публикуют.
// 5.12: вводные фразы экзаменатора перед вопросами (без них «What kind of place is it?» непонятен) и последним разделом — Homework
// (формат экзамена, True/False/Not Given, Speaking Part 1–3 дома). Шпаргалка — teacher/17-….
// Уроки рисует js/lesson-ui.js (тот же движок, что вкладка Lesson). Шпаргалка — teacher/16-….
(function () {
  function img(name) { return "media/memes/" + name + ".jpg"; }
  var TRIES = { type: "list", title: "📌 How it works", items: ["After each task, press ✓ Check answers.", "Red? Read the 💡 hint and try again.", "After the second try, you see the right answer and why."] };

  // Домашка (учитель 5.12.2026): структура IELTS и True / False / Not Given по короткому тексту.
  // Ключи и объяснения — в шпаргалке teacher/17-….
  window.PRACTICE = window.PRACTICE || {};
  window.PRACTICE["ielts-1"] = { all: [
    { id: "i1-format", type: "choice", title: "The IELTS test", intro: "Complete each sentence about IELTS Academic. Choose A–L.",
      opts: [
        { k: "A", t: "30 minutes" }, { k: "B", t: "40 minutes" }, { k: "C", t: "60 minutes" }, { k: "D", t: "11–14 minutes" },
        { k: "E", t: "four parts" }, { k: "F", t: "three parts" }, { k: "G", t: "two tasks" }, { k: "H", t: "150 words" },
        { k: "I", t: "250 words" }, { k: "J", t: "nine (9)" }, { k: "K", t: "the average of the four skills" }, { k: "L", t: "40 questions" }
      ],
      items: [
        { n: 1, q: "The Listening test lasts ______ (not counting the time to copy answers on paper).", a: ["A"] },
        { n: 2, q: "The Listening test is divided into ______.", a: ["E"] },
        { n: 3, q: "The Reading test lasts ______.", a: ["C"] },
        { n: 4, q: "Listening and Reading each have ______ in total.", a: ["L"] },
        { n: 5, q: "The Speaking test lasts ______.", a: ["D"] },
        { n: 6, q: "The Speaking test has ______.", a: ["F"] },
        { n: 7, q: "The Writing test has ______.", a: ["G"] },
        { n: 8, q: "In Writing Task 1 you must write at least ______.", a: ["H"] },
        { n: 9, q: "In Writing Task 2 you must write at least ______.", a: ["I"] },
        { n: 10, q: "The highest possible band score is ______.", a: ["J"] },
        { n: 11, q: "Your overall band score is ______.", a: ["K"] },
        { n: 12, q: "You should spend about ______ on Writing Task 2.", a: ["B"] }
      ] },
    { id: "i1-tfng", type: "choice", title: "True / False / Not Given", textTitle: "IELTS: the basics",
      intro: "Do the statements agree with the text? Choose T (True), F (False) or NG (Not Given).",
      text: ["IELTS is jointly owned by the British Council, IDP IELTS and Cambridge University Press & Assessment. It is accepted by thousands of universities and employers around the world and can be taken on paper or on a computer. Candidates choose between two versions: Academic, which is required by most universities, and General Training, which is used for work and migration purposes. The Listening and Speaking tests are identical in both versions, while Reading and Writing differ. Results are reported as band scores from 0 to 9. They are valid for two years, although many institutions ask for a more recent certificate."],
      opts: [{ k: "T", t: "agrees with the text" }, { k: "F", t: "contradicts the text" }, { k: "NG", t: "is not in the text" }],
      items: [
        { n: 1, q: "IELTS belongs to more than one organisation.", a: ["T"] },
        { n: 2, q: "All universities require candidates to take the Academic version.", a: ["F"] },
        { n: 3, q: "The Listening test is the same in both versions of IELTS.", a: ["T"] },
        { n: 4, q: "The computer-based test is cheaper than the paper-based one.", a: ["NG"] },
        { n: 5, q: "A band score can be used for an unlimited period.", a: ["F"] },
        { n: 6, q: "The majority of candidates choose the General Training version.", a: ["NG"] },
        { n: 7, q: "Reading and Writing are the same in both versions.", a: ["F"] }
      ] }
  ] };

  var HELP_FORMAT = {
    1: ["Think about the test where you listen to recordings.", "Listening: 30 minutes, plus extra time to copy answers on paper."],
    2: ["Count how many recordings or sections you hear.", "Listening has 4 parts."],
    3: ["Reading is longer than Listening. It has three long texts.", "Reading: 60 minutes, and no extra time at the end."],
    4: ["The same number of questions in two different tests.", "Listening and Reading: 40 questions each."],
    5: ["This test is a conversation with an examiner, so it is the shortest.", "Speaking: 11–14 minutes."],
    6: ["Think about how the test is built: it starts with an interview and ends with a discussion.", "Speaking has 3 parts."],
    7: ["What do you have to produce? A description of a chart or graph, and an essay.", "Writing has 2 tasks."],
    8: ["Task 1 is the shorter one: you describe a graph, chart, table or diagram.", "Task 1: at least 150 words."],
    9: ["Task 2 is the essay. It needs more words than Task 1.", "Task 2: at least 250 words."],
    10: ["Bands go from 0 to the top.", "The highest band is 9."],
    11: ["Four separate scores become one. How?", "The overall band is the average of the four skills."],
    12: ["The whole Writing test is 60 minutes. Task 2 counts for more, so it gets more time.", "About 40 minutes for Task 2 and about 20 for Task 1."]
  };

  var HELP_TFNG = {
    1: ["Look at the first sentence. How many names are there?", "True: three organisations own IELTS together."],
    2: ["Find the words before “universities”: required by ... universities.", "False: the text says “most universities”, not all."],
    3: ["Find the sentence about Listening and Speaking.", "True: both tests are identical in the two versions."],
    4: ["Does the text say anything about price?", "Not Given: the text does not mention the price."],
    5: ["Look at the last two sentences of the text.", "False: results are valid for two years."],
    6: ["The text says which version is for work. Does it say how many people choose each?", "Not Given: the text gives no numbers of candidates."],
    7: ["Compare with the sentence about Listening and Speaking.", "False: Reading and Writing differ between the versions."]
  };

  window.IELTS = [
    {
      "id": "i1",
      "date": "2026-11-30",
      "title": "Talk about anything",
      "emoji": "🎲",
      "cover": img("p04-pelmany"),
      "aims": [
        "🎯 Goal: talk, talk, talk — about anything at all."
      ],
      "steps": [
        {
          "stage": "warm-up",
          "title": "Warm-up",
          "minutes": 5,
          "image": img("p01-choose-cake"),
          "imageFull": true,
          "blocks": [
            {
              "type": "brief",
              "title": "Choose your piece of cake",
              "items": [
                "Choose a piece of cake and answer the question.",
                "Then choose one for your teacher."
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Roulette",
          "minutes": 10,
          "image": img("p06-where-are-you"),
          "blocks": [
            {
              "type": "brief",
              "title": "Question roulette",
              "items": [
                "Spin and answer: at least 4 sentences.",
                "Then spin for your teacher."
              ]
            },
            {
              "type": "roulette",
              "items": [
                "If you could delete one app from everyone's phone, which one would it be and why?",
                "What's a school rule you would change tomorrow?",
                "What's something everyone loves that you secretly don't?",
                "If you could live in any decade, which one would you choose?",
                "What's the most useless thing you know a lot about?",
                "Would the world be better without social media? Convince me.",
                "What would you do with a free day in Moscow and no money?",
                "What's a skill that schools should teach but don't?",
                "If animals could talk, which one would be the rudest?",
                "What's the best advice you've ever ignored?",
                "What's a small thing that makes you irrationally angry?",
                "What would you put in a time capsule for 2050?",
                "Which fictional world would you live in, and what would your job be there?",
                "Name one thing that's overrated and one that's underrated.",
                "If you were the head of your school for a week, what would you change first?",
                "What's a family tradition that other people find strange?",
                "Is it ever OK to lie? Give an example.",
                "What would you invent if you had unlimited money?",
                "Which famous person would you swap lives with for a day?",
                "What will people in 100 years laugh at about us?",
                "If you could master one more language overnight, which one would it be?",
                "Should 16-year-olds be allowed to vote?",
                "What makes a good friend? Name three things, in order.",
                "Would you go to Mars if you could never come back?",
                "What's a film everyone should watch at least once?",
                "If you could ask your future self one question, what would it be?",
                "Cats or dogs? Defend your answer like a lawyer.",
                "What's the hardest decision you've ever made?",
                "What's the best compliment you've ever received?",
                "If you could be world-class at one thing, what would it be?"
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Just a minute",
          "minutes": 8,
          "blocks": [
            {
              "type": "brief",
              "title": "Just a minute",
              "items": [
                "Spin a topic and talk about it for 1 minute.",
                "No long pauses. Don't change the topic."
              ]
            },
            {
              "type": "roulette",
              "items": [
                "Breakfast",
                "The internet",
                "Winter",
                "Shoes",
                "Robots",
                "Money",
                "Sleep",
                "Music",
                "Rules",
                "Mistakes",
                "Heroes",
                "Time",
                "Cities",
                "Friendship",
                "Food from your childhood",
                "Fame",
                "Silence",
                "Queues",
                "Birthdays",
                "Rain"
              ],
              "seconds": 60
            }
          ],
          "image": img("p05-how-to-be-happy")
        },
        {
          "stage": "practice",
          "title": "Would you rather",
          "minutes": 7,
          "blocks": [
            {
              "type": "brief",
              "title": "Would you rather",
              "items": [
                "Spin, choose and give two reasons.",
                "Your teacher will choose the other one. Argue!"
              ]
            },
            {
              "type": "roulette",
              "items": [
                "Would you rather speak every language in the world or play every musical instrument?",
                "Would you rather live without music or without films?",
                "Would you rather be respected or be liked?",
                "Would you rather have a rewind button or a pause button for your life?",
                "Would you rather live in a huge city or on a quiet island?",
                "Would you rather give up social media or TV shows forever?",
                "Would you rather be the smartest person in the room or the funniest?",
                "Would you rather travel 100 years into the past or into the future?",
                "Would you rather have unlimited money or unlimited time?",
                "Would you rather lose all your photos or all your messages?",
                "Would you rather read minds or be invisible?",
                "Would you rather have a boring job for a lot of money or a dream job for very little?",
                "Would you rather know every answer or ask perfect questions?",
                "Would you rather never be cold again or never be tired again?"
              ]
            }
          ],
          "image": img("p02-n-ice")
        },
        {
          "stage": "production",
          "title": "Devil's advocate",
          "minutes": 8,
          "image": img("p03-deep-talk"),
          "blocks": [
            {
              "type": "brief",
              "title": "Devil's advocate",
              "items": [
                "Spin. Do you agree?",
                "Now argue for the opposite side for 1 minute!"
              ]
            },
            {
              "type": "roulette",
              "items": [
                "Homework should be banned.",
                "School should start at 11 a.m.",
                "Phones should not be allowed in schools at all.",
                "Everyone should learn to cook before they turn 16.",
                "Video games are a kind of art.",
                "It's better to be excellent at one thing than good at many.",
                "Tourists ruin the places they love.",
                "Films are better than the books they're based on.",
                "Money can buy happiness.",
                "Every teenager should have a part-time job.",
                "Robots will be better teachers than people.",
                "School uniforms should be compulsory everywhere."
              ],
              "seconds": 60
            }
          ]
        },
        {
          "stage": "production",
          "title": "Tell me about it",
          "minutes": 8,
          "blocks": [
            {
              "type": "brief",
              "title": "Tell me about it",
              "items": [
                "Spin, then think for 1 minute.",
                "Then talk for 2 minutes."
              ]
            },
            {
              "type": "roulette",
              "items": [
                "Describe a time you changed your mind about something important.",
                "Describe a place you would like to visit but haven't yet.",
                "Describe a person who made you laugh a lot.",
                "Describe a skill you would like to learn.",
                "Describe a time you were proud of someone else.",
                "Describe a piece of technology you can't live without.",
                "Describe an interesting conversation you had with a stranger.",
                "Describe a rule you think is unfair.",
                "Describe a book or a film that surprised you.",
                "Describe a time you helped someone."
              ],
              "seconds": 120
            },
            {
              "type": "timer",
              "minutes": 1,
              "label": "Think: 1 minute"
            }
          ],
          "image": img("p07-do-you-speak-english")
        },
        {
          "stage": "production",
          "title": "IELTS Speaking",
          "minutes": 14,
          "image": img("p08-my-vocabulary"),
          "blocks": [
            {
              "type": "brief",
              "title": "A real IELTS Speaking test",
              "items": [
                "Three parts, like in the exam: 11–14 minutes.",
                "Your teacher is the examiner."
              ]
            },
            {
              "type": "brief",
              "title": "Part 1 · Official IELTS sample · ielts.org",
              "items": [
                "Questions about you. Answer in 2–3 sentences."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s talk about your home town or village.",
              "items": [
                "What kind of place is it?",
                "What’s the most interesting part of your town/village?",
                "What kind of jobs do the people in your town/village do?",
                "Would you say it’s a good place to live? (Why?)"
              ]
            },
            {
              "type": "talk",
              "title": "Let’s move on to talk about accommodation.",
              "start": 5,
              "items": [
                "Tell me about the kind of accommodation you live in?",
                "How long have you lived there?",
                "What do you like about living there?",
                "What sort of accommodation would you most like to live in?"
              ]
            },
            {
              "type": "brief",
              "title": "Part 2 · Official IELTS sample · ielts.org",
              "items": [
                "You have 1 minute to think. Then talk for 1–2 minutes."
              ]
            },
            {
              "type": "timer",
              "minutes": 1,
              "label": "Think: 1 minute"
            },
            {
              "type": "speak",
              "title": "Describe something you own which is very important to you.",
              "seconds": 120,
              "plan": [
                "You should say: where you got it from",
                "how long you have had it",
                "what you use it for",
                "and explain why it is important to you."
              ],
              "phrases": []
            },
            {
              "type": "list",
              "title": "Rounding off",
              "items": [
                "Is it valuable in terms of money?",
                "Would it be easy to replace?"
              ]
            },
            {
              "type": "brief",
              "title": "Part 3 · Official IELTS sample · ielts.org",
              "items": [
                "A discussion: bigger questions on the same topic."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s consider first of all how people’s values have changed.",
              "items": [
                "What kind of things give status to people in your country?",
                "Have things changed since your parents’ time?"
              ]
            },
            {
              "type": "talk",
              "title": "Finally, let’s talk about the role of advertising.",
              "start": 3,
              "items": [
                "Do you think advertising influences what people buy?"
              ]
            }
          ]
        },
        {
          "stage": "homework",
          "home": true,
          "title": "Homework",
          "minutes": 30,
          "tries": 2,
          "blocks": [
            TRIES,
            { "type": "minitask", "title": "The IELTS test", "task": "i1-format", "help": HELP_FORMAT, "items": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "source": "IELTS · Test format" },
            { "type": "minitask", "title": "True / False / Not Given", "task": "i1-tfng", "help": HELP_TFNG, "paras": [0], "items": [1, 2, 3, 4, 5, 6, 7], "source": "IELTS Reading · True / False / Not Given" },
            {
              "type": "brief",
              "title": "Speaking Part 1 at home",
              "items": [
                "Record yourself on your phone. Answer in 2–3 sentences. Don’t read.",
                "Listen once. Write down 3 mistakes you hear."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s talk about your home town or village.",
              "items": [
                "What kind of place is it?",
                "What’s the most interesting part of your town/village?",
                "What kind of jobs do the people in your town/village do?",
                "Would you say it’s a good place to live? (Why?)"
              ]
            },
            {
              "type": "talk",
              "title": "Let’s move on to talk about accommodation.",
              "start": 5,
              "items": [
                "Tell me about the kind of accommodation you live in?",
                "How long have you lived there?",
                "What do you like about living there?",
                "What sort of accommodation would you most like to live in?"
              ]
            },
            {
              "type": "brief",
              "title": "Speaking Part 2 at home",
              "items": [
                "Make notes for 1 minute: 5–6 key words, not sentences.",
                "Speak for 2 minutes. Then do it again, better."
              ]
            },
            { "type": "timer", "minutes": 1, "label": "Think: 1 minute" },
            {
              "type": "speak",
              "title": "Describe a place you visited that you would like to go back to.",
              "seconds": 120,
              "plan": [
                "You should say: where it is",
                "when you went there",
                "what you did there",
                "and explain why you would like to go back."
              ],
              "phrases": []
            },
            {
              "type": "brief",
              "title": "Speaking Part 3 at home",
              "items": [
                "Answer each question: your opinion, a reason, an example.",
                "Talk for 30–40 seconds on each."
              ]
            },
            {
              "type": "talk",
              "title": "We’ve been talking about places. Let’s discuss travel in general.",
              "items": [
                "Why do so many people like visiting other countries?",
                "Do you think tourism does more good than harm to a place?",
                "How might the way people travel change in the next 20 years?"
              ]
            }
          ]
        }
      ]
    }
  ];
})();
