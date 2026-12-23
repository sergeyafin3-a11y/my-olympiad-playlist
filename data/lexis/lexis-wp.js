window.LEXIS = window.LEXIS || [];
window.LEXIS.push(
  {
    id: "lx-collocations", group: "Collocations & idioms",
    title: "Collocations: make / do, take / have, heavy rain, strong coffee…",
    rule: {
      intro: "These tasks check fixed word pairs: which verb or adjective “goes with” a noun. Do not translate word for word from Russian. Learn the pairs as a whole.",
      blocks: [
        { h: "Make or do", rows: [
          ["make a mistake / a decision / a profit / a difference", "make = we create a result: She made a mistake."],
          ["do homework / the shopping / someone a favour / one's best", "do = we perform an action or a job: Could you do me a favour?"],
          ["make friends / an effort / a noise / progress", "He made a lot of progress this year."]
        ] },
        { h: "Take or have", rows: [
          ["take / have a break, a shower, a look", "both are possible (take is more common in AmE): Let's take a break."],
          ["take a photo / an exam / part in / place", "only take: The concert took place in May."],
          ["have breakfast / a party / a good time / fun", "only have: We had a great time."]
        ] },
        { h: "Adjective + noun", rows: [
          ["heavy rain / traffic / smoker", "a lot of something; not strong rain: heavy traffic."],
          ["strong coffee / wind / accent", "with a lot of power or taste: strong coffee."],
          ["high temperature, deep sleep, bitter disappointment", "high price, not expensive price."]
        ] }
      ],
      tips: [
        "Not sure about make/do? do is for jobs and tasks (do the washing), make is for something new that you create (make a cake).",
        "The Russian word for “strong” is not always strong in English: a lot of rain is heavy rain, very bad pain is severe/sharp pain.",
        "Learn word pairs inside sentences: I made a decision, not I did a decision."
      ]
    },
    items: [
      { type: "choice", q: "Could you ___ me a favour and close the window?", opts: ["make", "do", "give", "take"], a: 1, why: "do someone a favour is a fixed phrase." },
      { type: "choice", q: "We were caught in ___ rain on the way home.", opts: ["heavy", "strong", "thick", "big"], a: 0, why: "A lot of rain is heavy rain, not strong rain." },
      { type: "text", q: "She ___ two silly mistakes in the last exercise. (past tense)", accept: ["made"], why: "make a mistake → made." },
      { type: "text", q: "We need to ___ a final decision by Friday.", accept: ["make", "take", "reach", "come to"], why: "make a decision (BrE also allows take a decision; you can also reach / come to a decision)." },
      { type: "choice", q: "I can't sleep if I drink ___ coffee in the evening.", opts: ["strong", "powerful", "heavy", "thick"], a: 0, why: "Coffee with a lot of taste is strong coffee." },
      { type: "text", q: "Let's ___ a short break — we've been working for three hours.", accept: ["take", "have"], why: "take a break / have a break are both correct." },
      { type: "choice", q: "He ___ all his homework in twenty minutes.", opts: ["did", "made", "took", "had"], a: 0, why: "do homework → did." },
      { type: "choice", q: "The company ___ a profit for the first time last year.", opts: ["did", "made", "took", "had"], a: 1, why: "make a profit → made (not do a profit)." },
      { type: "choice", q: "My grandfather was a ___ smoker; he got through two packs a day.", opts: ["heavy", "strong", "large", "thick"], a: 0, why: "A person who smokes a lot is a heavy smoker." },
      { type: "text", q: "Don't worry, it doesn't ___ any difference to me.", accept: ["make"], why: "make a difference = matter, be important." }
    ]
  },
  {
    id: "lx-idioms", group: "Collocations & idioms",
    title: "Idioms: body, animals, colours, theatre",
    rule: {
      intro: "You cannot understand an idiom from its single words: the whole phrase has the meaning. In Speaking, one wrong word spoils an idiom, so remember the whole phrase.",
      blocks: [
        { h: "Parts of the body", rows: [
          ["not bat an eyelid", "show no surprise at all: He didn't bat an eyelid at the price."],
          ["catch someone red-handed", "catch someone while they are doing something wrong: She was caught red-handed."],
          ["pull someone's leg", "joke with someone, trick them for fun: Are you pulling my leg?"]
        ] },
        { h: "Animals", rows: [
          ["let the cat out of the bag", "tell a secret by mistake: Who let the cat out of the bag?"],
          ["a white elephant", "an expensive thing that is no use: The stadium became a white elephant."],
          ["the lion's share", "the biggest part: He took the lion's share of the profit."]
        ] },
        { h: "Colours and more", rows: [
          ["green with envy", "very jealous: She was green with envy."],
          ["under the weather", "a little ill: I'm a bit under the weather."],
          ["beat about the bush; a piece of cake", "not say directly what you mean; very easy"]
        ] },
        { h: "Theatre", rows: [
          ["break a leg", "good luck (to an actor before a show): Break a leg tonight!"],
          ["steal the show", "get the most attention, be the best: The child actor stole the show."],
          ["behind the scenes", "secretly, where the public cannot see: deals made behind the scenes"]
        ] }
      ],
      tips: [
        "Colours in idioms do not always match Russian, so learn them as whole phrases: green with envy, feel blue (sad), see red (get very angry).",
        "Look for clues in the context: “on stage”, “before the show” → a theatre idiom (break a leg).",
        "Learn an idiom with a little story: The surprise was ruined when Tom let the cat out of the bag."
      ]
    },
    items: [
      { type: "choice", q: "\"Break a ___!\" the director whispered to the actors before the curtain went up.", opts: ["leg", "arm", "neck", "nail"], a: 0, why: "Break a leg = good luck (said to an actor)." },
      { type: "text", q: "I'm feeling a bit under the ___ today, so I'll stay at home.", accept: ["weather"], why: "under the weather = a little ill." },
      { type: "choice", q: "When she saw the bill, she didn't bat an ___.", opts: ["eyelid", "ear", "eyebrow", "nose"], a: 0, why: "not bat an eyelid = show no surprise at all." },
      { type: "text", q: "Stop beating about the ___ and tell me what really happened.", accept: ["bush"], why: "beat about the bush = not say directly what you mean." },
      { type: "choice", q: "The old castle is a ___ elephant: it costs a fortune to maintain and nobody uses it.", opts: ["white", "grey", "pink", "black"], a: 0, why: "white elephant = an expensive thing that is no use." },
      { type: "text", q: "The boy was caught red-___ taking biscuits from the jar.", accept: ["handed"], why: "red-handed = while doing something wrong." },
      { type: "choice", q: "When she got the job, her rival was ___ with envy.", opts: ["green", "red", "blue", "yellow"], a: 0, why: "green with envy = very jealous." },
      { type: "text", q: "The youngest dancer stole the ___ — everyone was talking about her afterwards.", accept: ["show"], why: "steal the show = get the most attention, be the best." },
      { type: "choice", q: "After all that practice, the exam was a piece of ___ for her.", opts: ["cake", "pie", "bread", "biscuit"], a: 0, why: "a piece of cake = very easy." },
      { type: "text", q: "Don't let the ___ out of the bag — the party is supposed to be a surprise!", accept: ["cat"], why: "let the cat out of the bag = tell a secret by mistake." }
    ]
  }
);
