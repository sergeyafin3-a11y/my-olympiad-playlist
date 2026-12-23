// IELTS lexis: слова и выражения, которые нужны на Reading, Writing и Speaking (Band 6–7). Устроено как остальная лексика:
// подсказка + 10 вопросов; проверка ответов — общая, из js/grammar.js.
window.LEXIS = window.LEXIS || [];
window.LEXIS.push(
  {
    id: "lx-ielts-syn-adj", group: "Synonyms & paraphrase",
    title: "Say it better: important, good, bad, big, small",
    rule: {
      intro: "In IELTS Writing and Speaking, examiners reward a range of vocabulary. Replace very simple words (important, good, bad, big) with more precise ones, but only when you are sure of the meaning.",
      blocks: [
        { h: "Instead of “important”", rows: [
          ["significant", "important enough to have a clear effect: a significant change"],
          ["essential / vital", "absolutely necessary: essential for health"],
          ["crucial", "decisive; everything depends on it: a crucial decision"]
        ] },
        { h: "Instead of “good” and “bad”", rows: [
          ["beneficial", "helpful, with a good result: beneficial for your health"],
          ["valuable", "very useful or worth a lot: valuable experience"],
          ["harmful / detrimental", "causing damage: harmful to the environment"],
          ["disastrous", "very bad, causing great damage: disastrous results"]
        ] },
        { h: "Instead of “big” and “small”", rows: [
          ["considerable / substantial", "large in amount: a considerable increase"],
          ["enormous / vast", "extremely large: a vast number of people"],
          ["slight / minor", "small and not serious: a slight difference"],
          ["negligible", "so small that it does not matter: a negligible cost"]
        ] }
      ],
      tips: [
        "Keep the collocation: we say a significant change, a crucial role, a vast majority. Learn the pair, not just the word.",
        "Do not replace every simple word: a mix of simple and precise words sounds natural."
      ]
    },
    items: [
      { type: "choice", q: "“The new law had a significant effect on traffic.” Significant means…", opts: ["difficult to see", "not important", "large enough to matter", "very slow"], a: 2, why: "significant = important enough to have a clear effect." },
      { type: "choice", q: "Sleep is ___ for good health: you cannot live without it.", opts: ["essential", "negligible", "minor", "optional"], a: 0, why: "essential = absolutely necessary; negligible and minor mean small, optional means you may choose." },
      { type: "choice", q: "Which word means “so small that it does not matter”?", opts: ["considerable", "substantial", "vast", "negligible"], a: 3, why: "negligible = too small to be important. The other three mean large." },
      { type: "choice", q: "Too much sugar is ___ to your teeth.", opts: ["crucial", "detrimental", "beneficial", "valuable"], a: 1, why: "detrimental = harmful (we say detrimental to). The others are positive or neutral." },
      { type: "choice", q: "The company made a ___ profit last year: more than twice as much as before.", opts: ["minor", "substantial", "negligible", "slight"], a: 1, why: "substantial = large. Slight, minor and negligible are all small." },
      { type: "text", q: "Reading widely gives students v_______ experience. (very useful; 8 letters)", accept: ["valuable"], why: "valuable = very useful or worth a lot: valuable experience." },
      { type: "text", q: "A balanced diet is b_________ for your health. (helpful; 10 letters)", accept: ["beneficial"], why: "beneficial = helpful, with a good result; we say beneficial for/to." },
      { type: "text", q: "Clear instructions are c______ in an emergency, because people must act quickly. (extremely important; 7 letters)", accept: ["crucial"], why: "crucial = decisive, extremely important." },
      { type: "choice", q: "“A vast number of people use the internet.” Vast means…", opts: ["quite small", "growing slowly", "easy to count", "extremely large"], a: 3, why: "vast = extremely large in amount or size." },
      { type: "choice", q: "There was only a ___ difference between the two prices: just ten pence.", opts: ["slight", "considerable", "enormous", "vast"], a: 0, why: "slight = small. The other options mean large, so they do not fit “just ten pence”." }
    ]
  },
  {
    id: "lx-ielts-syn-verbs", group: "Synonyms & paraphrase",
    title: "Stronger verbs: show, think, help, increase, decrease",
    rule: {
      intro: "Verbs carry the meaning of a sentence. Using a precise verb instead of show, think, help or go up makes your Writing sound more academic.",
      blocks: [
        { h: "Instead of “show”, “think”, “say”", rows: [
          ["demonstrate / illustrate / indicate", "show clearly: The data indicate a clear trend."],
          ["reveal / highlight", "make something known or noticeable: The report highlights the problem."],
          ["believe / consider / argue", "think, give an opinion: Experts argue that…"],
          ["claim / maintain", "say that something is true (sometimes without proof)"]
        ] },
        { h: "Instead of “help”, “go up”, “go down”", rows: [
          ["assist / support / contribute to", "help or add to something: contribute to pollution"],
          ["rise / climb / soar / surge", "go up (soar and surge = quickly, a lot)"],
          ["fall / decline / drop / dip / plummet", "go down (dip = a little, plummet = very quickly, a lot)"],
          ["diminish", "become smaller or less important"]
        ] }
      ],
      tips: [
        "Verbs such as indicate, show, argue and claim are followed by that: The results demonstrate that…, Some experts claim that….",
        "Soar, surge and plummet are strong. Use them only for a big, fast change; for small changes use rise, dip or decline."
      ]
    },
    items: [
      { type: "choice", q: "The graph ___ that car use has grown since 2000.", opts: ["assists", "plummets", "indicates", "contributes"], a: 2, why: "indicate (that) = show. Contribute and assist do not take that-clauses like this; plummet means fall quickly." },
      { type: "choice", q: "Some scientists ___ that the climate is changing faster than we think.", opts: ["diminish", "assist", "argue", "soar"], a: 2, why: "argue that = give reasons for an opinion." },
      { type: "choice", q: "Prices ___ after the news: they fell by half in one day.", opts: ["plummeted", "soared", "climbed", "indicated"], a: 0, why: "plummet = fall very fast; soar and climb mean go up." },
      { type: "choice", q: "House prices in the city centre have ___ in recent years: they are now double what they were.", opts: ["plummeted", "dipped", "diminished", "soared"], a: 3, why: "soar = go up very quickly and a lot." },
      { type: "choice", q: "Cars ___ to air pollution in big cities.", opts: ["illustrate", "contribute", "demonstrate", "maintain"], a: 1, why: "contribute to = help to cause something." },
      { type: "text", q: "Sales d_____ slightly in March, then recovered. (went down a little for a short time; 6 letters, past simple)", accept: ["dipped"], why: "dip = go down a little, usually for a short time; past simple dipped." },
      { type: "text", q: "The report h_________ the need for better public transport. (makes people notice; 10 letters)", accept: ["highlights"], why: "highlight = make people notice something important; the report → highlights." },
      { type: "text", q: "Studies r_____ that many teenagers sleep too little. (6 letters)", accept: ["reveal", "report"], why: "reveal = make known; report = say what was found. Plural subject studies → reveal / report." },
      { type: "choice", q: "Her fear of flying gradually ___ as she travelled more.", opts: ["claimed", "diminished", "surged", "soared"], a: 1, why: "diminish = become smaller or less strong." },
      { type: "choice", q: "He ___ that he had never seen the document, although we found his name on it.", opts: ["illustrated", "assisted", "declined", "maintained"], a: 3, why: "maintain that = keep saying something is true, even when others doubt it." }
    ]
  },
  {
    id: "lx-ielts-paraphrase", group: "Synonyms & paraphrase",
    title: "Paraphrase: the same meaning in different words",
    rule: {
      intro: "In IELTS Reading the question never copies the text: it paraphrases it. In Writing Task 1 and 2 you must also paraphrase the question instead of copying it. Look for the same idea in new words.",
      blocks: [
        { h: "Four ways to paraphrase", rows: [
          ["Synonyms", "rise → increase, a lot of → a large number of"],
          ["Word class", "to decide → a decision; economic growth → the economy grew"],
          ["Active ↔ passive", "Scientists discovered it → It was discovered by scientists"],
          ["Structure", "so ... that → too ... to; although → despite + noun / -ing"]
        ] },
        { h: "Numbers and amounts", rows: [
          ["a half / 50%", "one in two people"],
          ["the majority", "most; more than half"],
          ["a small number of", "few; hardly any"],
          ["doubled / trebled", "became two / three times as big"]
        ] }
      ],
      tips: [
        "Do not change the meaning, names or numbers. Change only the words around them.",
        "In Reading, key words like names and dates stay the same. Look for the paraphrase near them."
      ]
    },
    items: [
      { type: "choice", q: "“The number of cars has risen sharply.” Which sentence has the same meaning?", opts: ["There has been a sharp increase in the number of cars.", "There are fewer cars than before.", "Cars have become cheaper.", "The number of cars has stayed the same."], a: 0, why: "risen sharply → a sharp increase: verb → noun, same meaning." },
      { type: "choice", q: "“Most students live near the university.” Which sentence has the same meaning?", opts: ["All students live in the city centre.", "Some students travel a long way.", "The majority of students live close to the university.", "Few students live near the university."], a: 2, why: "most → the majority of; near → close to." },
      { type: "choice", q: "“Although it was expensive, they bought it.” Which sentence has the same meaning?", opts: ["They bought it, so it was cheap.", "It was expensive, so they waited.", "Despite the high price, they bought it.", "Because it was expensive, they did not buy it."], a: 2, why: "although + clause → despite + noun phrase." },
      { type: "choice", q: "“The report was written by experts.” Which sentence has the same meaning?", opts: ["Experts wrote the report.", "Experts read the report.", "The report was about experts.", "Experts did not write the report."], a: 0, why: "passive → active: the report was written by experts = experts wrote the report." },
      { type: "choice", q: "“Prices doubled between 2010 and 2020.” Which sentence has the same meaning?", opts: ["Prices fell by half.", "Prices rose by ten per cent.", "Prices stayed the same.", "Prices were twice as high in 2020 as in 2010."], a: 3, why: "doubled = became two times as much." },
      { type: "text", q: "“There was a rise in unemployment.” → Unemployment ___ . (use the verb rise, past simple)", accept: ["rose"], why: "noun → verb: a rise in → rose." },
      { type: "text", q: "“Few people attended the meeting.” → A small n_____ of people attended the meeting. (6 letters)", accept: ["number"], why: "few → a small number of." },
      { type: "text", q: "“The city decided to build a new bridge.” → The ___ was made to build a new bridge. (noun from decide)", accept: ["decision"], why: "verb → noun: decide → decision." },
      { type: "choice", q: "“It is too cold to swim.” Which sentence has the same meaning?", opts: ["It is warm enough to swim.", "It is so cold that we cannot swim.", "It is cold, but we can swim.", "It is not cold enough to swim."], a: 1, why: "too … to = so … that … cannot." },
      { type: "choice", q: "“Half of the people agreed.” Which sentence has the same meaning?", opts: ["Nobody agreed.", "One in two people agreed.", "One in five people agreed.", "Most people disagreed."], a: 1, why: "half = one in two." }
    ]
  },
  {
    id: "lx-ielts-linking", group: "Linking & Writing",
    title: "Linking words: however, although, despite, whereas…",
    rule: {
      intro: "Good linking words make your Writing and Speaking easy to follow. Choose the link by its meaning, and watch the grammar: some are followed by a clause (subject + verb), some by a noun or -ing.",
      blocks: [
        { h: "Contrast", rows: [
          ["however, nevertheless", "start a new sentence: It was cheap. However, it broke."],
          ["although, while, whereas", "+ clause: Although it was cheap, it broke."],
          ["despite, in spite of", "+ noun / -ing: Despite the price, we bought it."]
        ] },
        { h: "Reason and result", rows: [
          ["because, since, as", "+ clause: because it rained"],
          ["because of, due to, owing to", "+ noun: because of the rain"],
          ["so, therefore, as a result, consequently", "give the result: It rained. As a result, we stayed in."],
          ["so that, in order to", "purpose: We left early so that we could get seats."]
        ] },
        { h: "Adding and ordering", rows: [
          ["furthermore, moreover, in addition", "add a point"],
          ["firstly, secondly, finally", "put points in order"],
          ["in conclusion, to sum up", "end an essay"]
        ] }
      ],
      tips: [
        "However is not a conjunction: use a full stop or a semicolon before it, and a comma after it.",
        "Despite the fact that + clause = although."
      ]
    },
    items: [
      { type: "choice", q: "___ it was raining, we went for a walk.", opts: ["Despite", "However", "Because of", "Although"], a: 3, why: "although + clause (it was raining). Despite needs a noun; however starts a new sentence." },
      { type: "choice", q: "___ the heavy traffic, we arrived on time.", opts: ["Despite", "Although", "However", "Whereas"], a: 0, why: "despite + noun phrase (the heavy traffic)." },
      { type: "choice", q: "The ticket was cheap. ___, the seat was uncomfortable.", opts: ["Because", "So that", "However", "Although"], a: 2, why: "however starts a new sentence and shows contrast." },
      { type: "choice", q: "The match was cancelled ___ the weather.", opts: ["although", "so", "because of", "because"], a: 2, why: "because of + noun (the weather); because + clause." },
      { type: "choice", q: "Some people prefer cities, ___ others enjoy village life.", opts: ["whereas", "despite", "owing to", "so that"], a: 0, why: "whereas compares two different things." },
      { type: "choice", q: "We left early ___ we could get good seats.", opts: ["because of", "despite", "however", "so that"], a: 3, why: "so that + clause shows purpose." },
      { type: "text", q: "Public transport is cheap. M_______, it is better for the environment. (adding a point, formal; 8 letters)", accept: ["moreover"], why: "moreover = also, in addition (formal)." },
      { type: "text", q: "She was ill. As a r_____, she missed the exam. (what happened because of that; 6 letters)", accept: ["result"], why: "as a result = because of that." },
      { type: "text", q: "___ conclusion, the benefits of technology are greater than the risks. (one word)", accept: ["in"], why: "in conclusion = to end the essay." },
      { type: "choice", q: "He passed the test ___ not studying very hard.", opts: ["whereas", "despite", "however", "because"], a: 1, why: "despite + -ing (not studying) is the standard pattern. However starts a new sentence; because and whereas give the wrong meaning." }
    ]
  },
  {
    id: "lx-ielts-collocations", group: "Linking & Writing",
    title: "Collocations: make, do, take, have, give",
    rule: {
      intro: "A collocation is a pair of words that go together naturally. A wrong verb (do a decision) sounds odd to an examiner, while the right one (make a decision) shows a good command of English.",
      blocks: [
        { h: "make", rows: [
          ["make a decision / a choice / a mistake", "make a decision about your future"],
          ["make progress / an effort / a difference", "make progress in English"],
          ["make money / a profit", "make a profit"]
        ] },
        { h: "do, take, have, give", rows: [
          ["do research / homework / damage / your best", "do research on climate change"],
          ["take responsibility / advantage / part / place", "take advantage of cheap flights"],
          ["have an impact / an effect / access / a chance", "have access to the internet"],
          ["give priority / a speech / an example / advice", "give an example"]
        ] }
      ],
      tips: [
        "Learn collocations in whole phrases: make + decision, not “decision” alone.",
        "When unsure, check a collocation dictionary. Do not translate word for word from your own language."
      ]
    },
    items: [
      { type: "text", q: "She finally ___ a decision about university. (past simple)", accept: ["made", "took"], why: "make a decision (past simple made); in British English you can also say take a decision." },
      { type: "text", q: "Scientists ___ research on sleep every year. (present simple, plural)", accept: ["do", "conduct", "carry out"], why: "do research; the more formal verbs are conduct and carry out." },
      { type: "text", q: "Everyone should ___ responsibility for their own mistakes.", accept: ["take", "accept", "bear"], why: "take responsibility for (also accept / bear responsibility)." },
      { type: "text", q: "Social media has a big i_____ on teenagers. (noun; 6 letters)", accept: ["impact"], why: "have an impact on = have a strong effect on. (Also: have an influence / an effect on.)" },
      { type: "choice", q: "We should ___ priority to health care.", opts: ["take", "give", "make", "do"], a: 1, why: "give priority to." },
      { type: "choice", q: "I am trying to ___ progress with my English.", opts: ["do", "have", "give", "make"], a: 3, why: "make progress." },
      { type: "choice", q: "Students should ___ advantage of free online courses.", opts: ["take", "make", "do", "give"], a: 0, why: "take advantage of." },
      { type: "choice", q: "Not everyone has ___ to clean water.", opts: ["entrance", "arrival", "access", "approach"], a: 2, why: "have access to = be able to use or get something." },
      { type: "choice", q: "Exercise can ___ a big difference to your mood.", opts: ["give", "have", "make", "do"], a: 2, why: "make a difference (to)." },
      { type: "choice", q: "The storm ___ serious damage to the village.", opts: ["did", "made", "took", "had"], a: 0, why: "do damage (or cause damage). We do not say “make damage”." }
    ]
  }
);

window.LEXIS.push(
  {
    id: "lx-ielts-trends", group: "Linking & Writing",
    title: "Describing graphs: rise, fall, peak, remain stable",
    rule: {
      intro: "In Writing Task 1 you describe changes over time. You need verbs for the direction, adverbs or adjectives for the speed, and phrases for the highest and lowest points.",
      blocks: [
        { h: "Verbs for the direction", rows: [
          ["rise, increase, grow, climb", "go up"],
          ["fall, decrease, decline, drop", "go down"],
          ["remain stable / steady, level off", "stay the same"],
          ["fluctuate", "go up and down"]
        ] },
        { h: "Speed and size of the change", rows: [
          ["sharply, dramatically, rapidly", "very fast: rose sharply (verb + adverb)"],
          ["steadily, gradually", "slowly and regularly: a gradual increase (adjective + noun)"],
          ["slightly", "a little: fell slightly"]
        ] },
        { h: "Highest and lowest points", rows: [
          ["reach a peak of 40%", "the highest point"],
          ["hit a low of 5%", "the lowest point"],
          ["account for / make up", "be a part of the whole: Rent accounts for 30% of costs."]
        ] }
      ],
      tips: [
        "Verb + adverb (rose sharply) or adjective + noun (a sharp rise): both are correct, but do not mix them: not “a sharply rise”.",
        "Say from … to …, by 10% (the size of the change) and at 10% (the level)."
      ]
    },
    items: [
      { type: "choice", q: "The number of visitors ___ sharply in July, from 200 to 900.", opts: ["remained", "levelled", "accounted", "rose"], a: 3, why: "rose = went up. Remained and levelled off mean no change." },
      { type: "choice", q: "Sales ___ stable at about 50 thousand throughout the year.", opts: ["dropped", "remained", "plummeted", "soared"], a: 1, why: "remain stable = stay the same." },
      { type: "choice", q: "There was a ___ increase in prices: they went up a little each year.", opts: ["sharply", "gradual", "dramatic", "sudden"], a: 1, why: "gradual increase = slow and regular. Sharply is an adverb, so it cannot stand before the noun." },
      { type: "choice", q: "The figure ___ at 40 per cent in 2015, the highest point on the graph.", opts: ["bottomed", "levelled", "dipped", "peaked"], a: 3, why: "peak = reach the highest point (to peak at)." },
      { type: "choice", q: "Women ___ for 60 per cent of the students.", opts: ["account", "make", "give", "take"], a: 0, why: "account for = be a part of the total (we also say make up, without for)." },
      { type: "text", q: "Unemployment f_________ between 5% and 8% over the decade. (went up and down; 10 letters, past simple)", accept: ["fluctuated"], why: "fluctuate = go up and down; past simple fluctuated." },
      { type: "text", q: "The temperature d______ dramatically after midnight. (went down fast; 7 letters, past simple)", accept: ["dropped"], why: "drop = fall suddenly; past simple dropped." },
      { type: "text", q: "Sales rose ___ 15 per cent last year, from 200 to 230. (one word)", accept: ["by"], why: "rise by 15 per cent = the size of the change; rise from 200 to 230 = start and end." },
      { type: "text", q: "Prices rose from 20 pounds ___ 30 pounds over the period shown. (one word)", accept: ["to"], why: "from … to … shows the start and end of a change." },
      { type: "choice", q: "Which sentence is correct?", opts: ["Sales sharp rose.", "Sales rose sharp.", "There was a sharp rise in sales.", "There was a sharply rise in sales."], a: 2, why: "adjective + noun: a sharp rise. Adverb + verb: rose sharply." }
    ]
  },
  {
    id: "lx-ielts-confusing", group: "Linking & Writing",
    title: "Confusing words: affect/effect, advice/advise, economic/economical",
    rule: {
      intro: "Some words look or sound alike but are used differently. Mixing them up is a common mistake in IELTS Writing and costs marks for vocabulary and accuracy.",
      blocks: [
        { h: "Noun or verb?", rows: [
          ["affect (verb) / effect (noun)", "Noise affects sleep. Noise has a bad effect on sleep."],
          ["advice (noun) / advise (verb)", "She gave me good advice. I advise you to wait."],
          ["practice (noun) / practise (verb, UK)", "It needs a lot of practice. I practise every day."]
        ] },
        { h: "Similar words, different meaning", rows: [
          ["economic / economical", "economic = about the economy; economical = cheap to use: an economical car"],
          ["historic / historical", "historic = important in history: a historic day; historical = about the past: historical facts"],
          ["lose / loose", "lose = not win, not keep; loose = not tight"],
          ["quite / quiet", "quite = fairly; quiet = not noisy"],
          ["principal / principle", "principal = main; principle = a rule or belief"]
        ] }
      ],
      tips: [
        "For affect/effect: affect is the action, effect is the result. Test: can you put “the” or “an” before it? Then it is effect.",
        "Say the sentence in your head and check the part of speech: do we need a noun or a verb?"
      ]
    },
    items: [
      { type: "choice", q: "Heavy traffic can ___ our health.", opts: ["affects", "effects", "affect", "effect"], a: 2, why: "After can we need a verb: affect." },
      { type: "choice", q: "The new law had a positive ___ on schools.", opts: ["effect", "affect", "affected", "affecting"], a: 0, why: "after a positive we need a noun: effect." },
      { type: "choice", q: "My teacher gave me some useful ___ about the exam.", opts: ["advise", "advices", "advised", "advice"], a: 3, why: "advice is an uncountable noun (no plural: not advices)." },
      { type: "choice", q: "I would ___ you to book tickets early.", opts: ["advisement", "advise", "advice", "advices"], a: 1, why: "advise = the verb: I would advise you to…" },
      { type: "choice", q: "A small car is more ___ than a big one: it uses less petrol.", opts: ["economics", "economical", "economic", "economy"], a: 1, why: "economical = cheap to use; economic = about the economy." },
      { type: "choice", q: "The government announced a new ___ plan to help small businesses.", opts: ["economical", "economist", "economically", "economic"], a: 3, why: "economic plan = about the economy." },
      { type: "text", q: "Don’t ___ your keys again! (the opposite of find; 4 letters)", accept: ["lose"], why: "lose /luːz/ = not keep something; loose = not tight." },
      { type: "text", q: "The weather was ___ cold, but we enjoyed the walk. (fairly; 5 letters)", accept: ["quite"], why: "quite = fairly; quiet = silent." },
      { type: "text", q: "Honesty is a basic ___ in our family. (a rule or belief; 9 letters)", accept: ["principle"], why: "principle = a rule or belief; principal = main." },
      { type: "text", q: "You need a lot of p_______ to speak fluently. (noun; 8 letters)", accept: ["practice"], why: "practice = noun (UK); practise = verb (UK)." }
    ]
  },
  {
    id: "lx-ielts-env-tech", group: "Topic vocabulary",
    title: "Environment and technology: words you need",
    rule: {
      intro: "The same topics come back again and again in IELTS Writing Task 2 and Speaking Part 3. Learn the key words together with the words they go with.",
      blocks: [
        { h: "Environment", rows: [
          ["global warming / climate change", "the rise in the Earth’s temperature"],
          ["greenhouse gas emissions", "gases from cars and factories that warm the planet"],
          ["renewable energy / fossil fuels", "sun, wind, water / coal, oil, gas"],
          ["deforestation", "cutting down large areas of forest"],
          ["a carbon footprint", "the CO₂ that a person or company produces"]
        ] },
        { h: "Technology", rows: [
          ["artificial intelligence", "computers that do tasks that need human thinking"],
          ["to go viral", "to spread very fast on the internet"],
          ["online privacy", "keeping your information safe on the internet"],
          ["to rely on", "to depend on: rely on technology"],
          ["a breakthrough", "an important new discovery"]
        ] }
      ],
      tips: [
        "Use these words as collocations: reduce greenhouse gas emissions, invest in renewable energy, protect online privacy.",
        "Do not overuse topic words: explain ideas clearly first, then add a precise word."
      ]
    },
    items: [
      { type: "choice", q: "Burning coal and oil produces greenhouse gas ___ .", opts: ["emissions", "admissions", "omissions", "missions"], a: 0, why: "emissions = gases sent into the air." },
      { type: "choice", q: "Wind and solar power are examples of ___ energy.", opts: ["nuclear", "negative", "renewable", "fossil"], a: 2, why: "renewable = it does not run out: sun, wind, water." },
      { type: "choice", q: "Coal, oil and gas are called ___ fuels.", opts: ["green", "natural", "fossil", "renewable"], a: 2, why: "fossil fuels = made from the remains of ancient plants and animals." },
      { type: "choice", q: "___ is the cutting down of large areas of forest.", opts: ["Deforestation", "Pollution", "Recycling", "Irrigation"], a: 0, why: "deforestation = removing forests." },
      { type: "choice", q: "Flying a lot increases your carbon ___ .", opts: ["handprint", "pathway", "mark", "footprint"], a: 3, why: "a carbon footprint = the amount of CO₂ you cause." },
      { type: "text", q: "The video went v____ and had ten million views in two days. (spread very fast online; 5 letters)", accept: ["viral"], why: "go viral = spread quickly on the internet." },
      { type: "text", q: "Many people worry about online p______, because companies collect personal data. (7 letters)", accept: ["privacy"], why: "online privacy = keeping personal information safe." },
      { type: "text", q: "Modern life ___ heavily on technology. (rely, present simple)", accept: ["relies"], why: "rely on; subject life (it) → relies." },
      { type: "choice", q: "The discovery of antibiotics was a medical ___ .", opts: ["breakage", "breakthrough", "breakdown", "breakout"], a: 1, why: "a breakthrough = an important new discovery." },
      { type: "choice", q: "Governments should invest more in clean ___ sources.", opts: ["energies", "energy", "energetic", "energise"], a: 1, why: "energy sources = noun + noun. Energetic is an adjective for people." }
    ]
  },
  {
    id: "lx-ielts-edu-work", group: "Topic vocabulary",
    title: "Education, health and work: words you need",
    rule: {
      intro: "Education, health and work are favourite IELTS topics. These phrases are common in both Writing and Speaking.",
      blocks: [
        { h: "Education", rows: [
          ["compulsory subjects", "subjects all students must study"],
          ["extracurricular activities", "clubs and sports outside lessons"],
          ["distance learning", "studying from home online"],
          ["to meet a deadline", "to finish on time"],
          ["higher education", "university or college education"]
        ] },
        { h: "Health and work", rows: [
          ["a balanced diet", "the right amounts of different foods"],
          ["a sedentary lifestyle", "very little movement"],
          ["work-life balance", "the right balance between work and free time"],
          ["to be made redundant", "to lose your job because the company does not need you"],
          ["job satisfaction", "enjoying your work"]
        ] }
      ],
      tips: [
        "Remember the verb with each phrase: meet a deadline (not do), follow a diet, lead a sedentary lifestyle.",
        "In Speaking, give a short example after the phrase: “I have a heavy workload, so work-life balance is important to me.”"
      ]
    },
    items: [
      { type: "choice", q: "Maths and English are ___ subjects: every student must take them.", opts: ["optional", "elective", "voluntary", "compulsory"], a: 3, why: "compulsory = required by rule." },
      { type: "choice", q: "Chess club and football are examples of ___ activities.", opts: ["extracurricular", "compulsory", "academic", "domestic"], a: 0, why: "extracurricular = outside the normal curriculum." },
      { type: "choice", q: "More and more people choose ___ learning because they can study at home.", opts: ["long", "distant", "distance", "far"], a: 2, why: "distance learning = learning from a distance (online)." },
      { type: "choice", q: "She works hard to ___ every deadline.", opts: ["do", "get", "meet", "pass"], a: 2, why: "meet a deadline (we also say keep to a deadline)." },
      { type: "choice", q: "A ___ diet includes fruit, vegetables, protein and a little sugar.", opts: ["balanced", "sedentary", "compulsory", "heavy"], a: 0, why: "a balanced diet = the right amount of each kind of food." },
      { type: "text", q: "Sitting all day is part of a s________ lifestyle. (with very little movement; 9 letters)", accept: ["sedentary"], why: "sedentary lifestyle = sitting a lot, moving little." },
      { type: "text", q: "Good work-life b______ makes people happier. (7 letters)", accept: ["balance"], why: "work-life balance." },
      { type: "text", q: "Hundreds of workers were made r________ when the factory closed. (lost their jobs; 9 letters)", accept: ["redundant"], why: "be made redundant = lose your job because it is no longer needed." },
      { type: "choice", q: "Many young people want a job that gives them real job ___ , not only a high salary.", opts: ["satisfying", "satisfy", "satisfied", "satisfaction"], a: 3, why: "job satisfaction = noun (after the adjective real)." },
      { type: "choice", q: "After finishing school, more students go into ___ education.", opts: ["tall", "higher", "highest", "high"], a: 1, why: "higher education = university-level education." }
    ]
  },
  {
    id: "lx-ielts-speaking", group: "Speaking",
    title: "Speaking: natural phrases and idioms",
    rule: {
      intro: "In Speaking Part 1–3 examiners listen for natural, flexible language. A few well-used idioms and fillers help, but only if they fit and you say them naturally.",
      blocks: [
        { h: "Buying time (fillers)", rows: [
          ["That’s an interesting question.", "gives you a moment to think"],
          ["Let me think for a moment.", "same idea"],
          ["How can I put it?", "when you look for the right word"],
          ["What I mean is…", "to explain your idea again"]
        ] },
        { h: "Idioms you can use", rows: [
          ["a piece of cake", "very easy"],
          ["under the weather", "a little ill"],
          ["once in a blue moon", "very rarely"],
          ["in the same boat", "in the same difficult situation"],
          ["out of the blue", "suddenly, unexpectedly"],
          ["easier said than done", "difficult in practice"]
        ] }
      ],
      tips: [
        "Use an idiom only when you are sure of its meaning and form: it is a piece of cake (not a cake).",
        "One or two idioms in a whole test are enough. Fluent, clear speech matters more."
      ]
    },
    items: [
      { type: "choice", q: "“The test was a piece of cake.” This means the test was…", opts: ["very difficult", "very easy", "very sweet", "very long"], a: 1, why: "a piece of cake = something very easy." },
      { type: "choice", q: "“I’m feeling a bit under the weather.” This means I am…", opts: ["very happy", "angry", "wet", "slightly ill"], a: 3, why: "under the weather = not feeling well." },
      { type: "choice", q: "“We only go to the cinema once in a blue moon.” This means…", opts: ["very rarely", "every month", "at night", "with friends"], a: 0, why: "once in a blue moon = very rarely." },
      { type: "choice", q: "“Quitting sugar is easier said than done.” This means it is…", opts: ["hard to explain", "impossible to say", "difficult to do", "easy to do"], a: 2, why: "easier said than done = it sounds easy but is hard." },
      { type: "choice", q: "She called me out of the ___ after ten years.", opts: ["sky", "air", "blue", "red"], a: 2, why: "out of the blue = suddenly and unexpectedly." },
      { type: "text", q: "We are all in the same ___ before the exam. (a word for something that floats; 4 letters)", accept: ["boat"], why: "in the same boat = in the same difficult situation." },
      { type: "text", q: "Examiner: “Do you like cooking?” You: “That’s an ___ question! Let me think for a moment.” (adjective, 11 letters)", accept: ["interesting"], why: "That’s an interesting question = a filler that gives time to think." },
      { type: "text", q: "“It was, how can I ___ it, unforgettable.” (3 letters, starts with p)", accept: ["put"], why: "how can I put it = a filler when you look for the right word." },
      { type: "choice", q: "Which phrase helps you explain your idea again?", opts: ["What I mean is…", "Out of the blue…", "Once in a blue moon…", "Piece of cake…"], a: 0, why: "what I mean is = I will say it in other words." },
      { type: "choice", q: "Which sentence is correct?", opts: ["The exam was piece of cake.", "The exam was a cake piece.", "The exam was a piece cake.", "The exam was a piece of cake."], a: 3, why: "the idiom has a fixed form: a piece of cake." }
    ]
  }
);
