// Вкладка IELTS: разговорная практика. Учитель 25.11.2026: после муниципального этапа — разговорная практика, ученица B2, цель C1.
// Учитель 30.11: урок i1 — «чиловый» урок-разминка целиком: просто болтать, разные кусочки разных тем, рулетка случайных вопросов;
// без советов, слов, грамматики и оценки; на уроке ничего не печатаем. Её картинки (media/memes/p01…p08) — заставки разделов,
// «чисто по приколу», как в прошлых уроках; «Picture talk» по мемам она убрала («не интересно»).
// Последний раздел (её просьба 30.11) — настоящий IELTS Speaking, все 3 части: официальный образец ielts.org
// (source-ielts/ielts-speaking-sample-tasks-2023.pdf) — свежее официального в открытом доступе нет, реальные вопросы экзамена не публикуют.
// Уроки рисует js/lesson-ui.js (тот же движок, что вкладка Lesson). Шпаргалка — teacher/16-….
(function () {
  function img(name) { return "media/memes/" + name + ".jpg"; }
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
              "items": [
                "What kind of place is it?",
                "What’s the most interesting part of your town/village?",
                "What kind of jobs do the people in your town/village do?",
                "Would you say it’s a good place to live? (Why?)",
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
              "items": [
                "What kind of things give status to people in your country?",
                "Have things changed since your parents’ time?",
                "Do you think advertising influences what people buy?"
              ]
            }
          ]
        }
      ]
    }
  ];
})();
