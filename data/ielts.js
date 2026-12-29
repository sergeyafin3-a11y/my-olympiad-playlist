// Вкладка IELTS: разговорная практика. Учитель 25.11.2026: после муниципального этапа — разговорная практика, ученица B2, цель C1.
// Учитель 30.11: урок i1 — «чиловый» урок-разминка целиком: просто болтать, разные кусочки разных тем, рулетка случайных вопросов;
// без советов, слов, грамматики и оценки; на уроке ничего не печатаем. Её картинки (media/memes/p01…p08) — заставки разделов,
// «чисто по приколу», как в прошлых уроках; «Picture talk» по мемам она убрала («не интересно»).
// Последний раздел (её просьба 30.11) — настоящий IELTS Speaking, все 3 части: официальный образец ielts.org
// (source-ielts/ielts-speaking-sample-tasks-2023.pdf) — свежее официального в открытом доступе нет, реальные вопросы экзамена не публикуют.
// 5.12: вводные фразы экзаменатора перед вопросами (без них «What kind of place is it?» непонятен) и последним разделом — Homework
// (формат экзамена, True/False/Not Given, Speaking Part 1–3 дома). Шпаргалка — teacher/17-….
// 9.12: в конце каждого урока — «Vocabulary pack» (выражения и идиомы по теме, ＋ в словарик), после домашки.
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

  // Урок 7.12.2026: Reading, Passage 1 — один текст и два типа вопросов на одной странице (как в экзамене). Тексты наши,
  // в стиле IELTS Academic Reading; пересобрано по замечаниям учителя 7.12:
  // разминка — Speaking Part 1 и Part 2 на одну тему
  // (учёба и учителя; вопросы и карточка наши: официальные уже брали 30.11), в конце урока Part 3 на ту же тему, затем весь экзамен с официальной демо ielts.org. Ключи и места в тексте — в шпаргалке teacher/18-….
  var TEXT1 = ["For most of human history, the loudest sounds that people heard were thunder and the occasional avalanche. Today, the average city resident lives with a constant background of traffic, construction and amplified music, and researchers increasingly regard noise as a pollutant in its own right. Studies conducted in several European cities suggest that long-term exposure to road noise above 55 decibels is associated with raised blood pressure, although the precise mechanism remains unclear. Some scientists argue that the body interprets unwanted sound as a threat, triggering the release of stress hormones even during sleep, when the individual is unaware of the disturbance.", "The effects on children appear to be particularly worrying. A frequently cited survey of primary schools near a major airport found that pupils in the noisiest classrooms were, on average, several months behind in reading compared with peers at quieter schools. Critics have pointed out, however, that the schools in the noisiest areas also tended to serve poorer communities, which makes it difficult to isolate the effect of noise from other disadvantages.", "Attempts to reduce urban noise have produced mixed results. Quieter road surfaces and electric buses have lowered levels on some streets, but planners note that most complaints from residents concern neighbours rather than traffic. In one northern city, an experiment in which residents were encouraged to report loud sources through a smartphone app led to a significant fall in complaints, yet the council later withdrew funding for the project. A growing number of architects now favour a different approach: instead of removing noise altogether, they design courtyards and parks in which pleasant natural sounds, such as running water, mask the sound of traffic."];
  var TEXT2 = ["Over the past two decades, the keyboard has largely replaced the pen in classrooms and offices, and many schools now teach typing earlier than cursive handwriting. Advocates of the change point out that typing is faster and that it allows students with poor motor control to produce legible work. Yet a growing body of research suggests that something may be lost.", "In one widely reported experiment, students who took notes by hand during a lecture performed better on conceptual questions a week later than those who typed, even though the typists had recorded considerably more of the lecture. The researchers proposed that, because handwriting is slow, students are forced to summarise ideas in their own words, which deepens understanding. Typists, by contrast, tend to transcribe the lecturer almost word for word, a process that requires little thought. However, a later attempt to repeat the study failed to reproduce the original result, and some psychologists now believe the effect was exaggerated.", "Brain-imaging studies offer another line of evidence. When children draw letters by hand, regions associated with reading become more active than when they simply type the same letters, an observation that has led some educators to argue that handwriting supports early literacy. Nevertheless, scientists caution that these findings are based on small samples, and no one has yet shown that the difference persists into adulthood.", "Few experts, therefore, are calling for the keyboard to be abandoned. Most suggest a balance: handwriting for learning and thinking, typing for producing long documents quickly."];
  window.PRACTICE["ielts-2"] = { all: [
    { id: "i2-tfng", type: "choice", title: "True / False / Not Given", textTitle: "The sound of the city",
      intro: "Do the statements agree with the text? Choose T (True), F (False) or NG (Not Given).", text: TEXT1,
      opts: [{ k: "T", t: "agrees with the text" }, { k: "F", t: "contradicts the text" }, { k: "NG", t: "is not in the text" }],
      items: [
        { n: 1, q: "Researchers now treat noise as a form of pollution.", a: ["T"] },
        { n: 2, q: "The way in which road noise raises blood pressure is fully understood.", a: ["F"] },
        { n: 3, q: "Some scientists think that stress hormones are released only while a person is awake.", a: ["F"] },
        { n: 4, q: "Pupils in the noisiest classrooms near the airport were, on average, behind in reading.", a: ["T"] },
        { n: 5, q: "Electric buses are cheaper to run than diesel buses.", a: ["NG"] },
        { n: 6, q: "Most complaints from residents are about traffic.", a: ["F"] },
        { n: 7, q: "The smartphone project was stopped because residents stopped using the app.", a: ["NG"] },
        { n: 8, q: "Some architects want to cover unpleasant sounds rather than remove them.", a: ["T"] }
      ] },
    { id: "i2-endings", type: "choice", title: "Matching sentence endings", textTitle: "The sound of the city",
      intro: "Complete each sentence with the correct ending, A–H. There are two extra endings.", text: TEXT1,
      opts: [ { k: "A", t: "have lowered noise on some streets." }, { k: "B", t: "reduced complaints but lost its funding." }, { k: "C", t: "is treated by the body as a possible danger." }, { k: "D", t: "are about neighbours, not about traffic." }, { k: "E", t: "pleasant sounds cover the noise of traffic." }, { k: "F", t: "the noisiest schools also served poorer areas." }, { k: "G", t: "cost more than the council had planned." }, { k: "H", t: "caused pupils to stop going to classes." } ],
      items: [
        { n: 9, q: "Some scientists believe that unwanted sound", a: ["C"] },
        { n: 10, q: "The airport survey is difficult to interpret because", a: ["F"] },
        { n: 11, q: "Quieter road surfaces and electric buses", a: ["A"] },
        { n: 12, q: "Most complaints from residents", a: ["D"] },
        { n: 13, q: "The smartphone project in the northern city", a: ["B"] },
        { n: 14, q: "Some architects now design parks and courtyards in which", a: ["E"] }
      ] },
    { id: "i2-tfng2", type: "choice", title: "True / False / Not Given", textTitle: "Pen or keyboard?",
      intro: "Do the statements agree with the text? Choose T (True), F (False) or NG (Not Given).", text: TEXT2,
      opts: [{ k: "T", t: "agrees with the text" }, { k: "F", t: "contradicts the text" }, { k: "NG", t: "is not in the text" }],
      items: [
        { n: 1, q: "Many schools now begin teaching typing before cursive handwriting.", a: ["T"] },
        { n: 2, q: "In the lecture experiment, the students who typed wrote less than those who used pens.", a: ["F"] },
        { n: 3, q: "The researchers believed that slow writing makes students think about ideas.", a: ["T"] },
        { n: 4, q: "Every later study has confirmed the result of the note-taking experiment.", a: ["F"] },
        { n: 5, q: "The brain-imaging studies used large groups of children.", a: ["F"] },
        { n: 6, q: "Typing is more popular in offices than in schools.", a: ["NG"] },
        { n: 7, q: "Most experts believe that keyboards should be removed from classrooms.", a: ["F"] },
        { n: 8, q: "Teaching typing costs schools more than teaching handwriting.", a: ["NG"] }
      ] },
    { id: "i2-words", type: "choice", title: "Words from the texts", intro: "Choose the meaning, A–J, for each word or phrase. Two meanings are extra.",
      opts: [ { k: "A", t: "to write down exactly what you hear" }, { k: "B", t: "a person who publicly supports an idea" }, { k: "C", t: "clear enough to be read" }, { k: "D", t: "to separate one thing from others so you can study it alone" }, { k: "E", t: "to make something seem bigger or more important than it is" }, { k: "F", t: "to continue to exist for a long time" }, { k: "G", t: "to cover a sound so that it is less noticeable" }, { k: "H", t: "considered separately, not as part of something else" }, { k: "I", t: "to remove something completely" }, { k: "J", t: "to make a problem worse" } ],
      items: [
        { n: 1, q: "The word “mask” in: “…pleasant natural sounds, such as running water, mask the sound of traffic.”", a: ["G"] },
        { n: 2, q: "The word “isolate” in: “…which makes it difficult to isolate the effect of noise from other disadvantages.”", a: ["D"] },
        { n: 3, q: "The word “exaggerated” in: “…some psychologists now believe the effect was exaggerated.”", a: ["E"] },
        { n: 4, q: "The word “legible” in: “…to produce legible work.”", a: ["C"] },
        { n: 5, q: "The word “transcribe” in: “Typists, by contrast, tend to transcribe the lecturer almost word for word.”", a: ["A"] },
        { n: 6, q: "The word “persist” in: “…the difference persists into adulthood.”", a: ["F"] },
        { n: 7, q: "The word “advocate” in: “Advocates of the change point out that typing is faster…”", a: ["B"] },
        { n: 8, q: "The phrase “in its own right” in: “…noise as a pollutant in its own right.”", a: ["H"] }
      ] }
  ] };

  var HELP_TFNG2 = {
    1: ["Find the sentence about schools. What do they teach earlier?", "The text says many schools now teach typing earlier than cursive handwriting."],
    2: ["Compare how much the typists and the pen users wrote down.", "The typists recorded considerably more, so the statement says the opposite."],
    3: ["Look for the researchers’ explanation of why slow writing helps.", "They proposed that slow handwriting makes students put ideas in their own words, which deepens understanding."],
    4: ["Look at what happened when the study was repeated.", "A later attempt failed to reproduce the original result, so not every study confirmed it."],
    5: ["Check the size of the groups in the brain-imaging studies.", "Scientists say the findings are based on small samples."],
    6: ["Does the text compare offices and schools?", "The text says nothing about where typing is more popular."],
    7: ["Read the last paragraph. What do most experts suggest?", "Few experts call for the keyboard to be abandoned; most suggest a balance."],
    8: ["Does the text mention what either skill costs?", "The text says nothing about the cost of teaching either skill."]
  };
  var HELP_WORDS = {
    1: ["Running water and traffic noise: what happens to the traffic noise?", "To mask a sound = to cover it so that it is less noticeable."],
    2: ["Poverty and noise appear together in the text. What is hard to do with the effect of noise?", "To isolate = to separate one thing from others so you can study it alone."],
    3: ["A later attempt did not reproduce the result. What do some psychologists then think about the effect?", "To exaggerate = to make something seem bigger or more important than it is."],
    4: ["Think about handwriting: who must be able to read it?", "Legible = clear enough to be read."],
    5: ["Typists follow the lecturer almost word for word. What do they do with the words?", "To transcribe = to write down exactly what you hear."],
    6: ["Will the difference still exist when children grow up?", "To persist = to continue to exist for a long time."],
    7: ["Who points out that typing is faster?", "An advocate is a person who publicly supports an idea."],
    8: ["Look at the words before it. Is noise treated as an extra effect of something, or as a problem by itself?", "In its own right = considered separately, not as part of something else."]
  };

  // Урок 14.12.2026: Reading — completion (ONE WORD ONLY) и True / False / Not Given, два текста по 13 вопросов, тема дня — животные.
  // Тексты наши, в стиле IELTS Academic Reading (не официальные). Ключи и места в тексте — в шпаргалке teacher/20-….
  var BEES = [
    "When a honeybee returns to the hive after finding a rich patch of flowers, she does not keep the discovery to herself. On the vertical surface of the comb, usually close to the entrance, she performs a series of movements that other bees follow closely. The Austrian scientist Karl von Frisch spent more than two decades working out what these movements mean, and in 1973 his research earned him a share of a Nobel Prize.",
    "If the food is very near the hive, the returning bee performs a simple round dance, turning in circles first one way and then the other. This tells her companions that something worth visiting is close by, and the scent of the flowers clinging to her body helps them to recognise it. For more distant sources she uses the waggle dance. She runs in a straight line while shaking her abdomen, loops back to the starting point and repeats the run. The angle of this line, measured from the vertical, matches the angle between the food and the sun. The duration of the run indicates distance: the longer the bee waggles, the farther her sisters will have to fly.",
    "All of this takes place in darkness, so the audience cannot simply watch. Instead, followers crowd around the dancer and detect her movements through touch, vibrations in the comb and tiny currents of air. The system also copes with the passing of time. Because the sun moves across the sky, a bee that dances for a long period gradually changes the angle of her run. When cloud hides the sun, bees can still locate it by reading patterns of polarised light in any patch of blue sky.",
    "For many years, some researchers doubted that bees actually used the information in the dance, suggesting that new foragers simply followed the smell of flowers. The argument was largely settled in 2005, when scientists used radar to track bees that had watched a dancer advertising a feeder with no scent. Most set off towards the area the dance had indicated. Once there, however, they spent some time searching and few found the feeder itself, which suggests that sight and smell are needed to pinpoint the exact spot.",
    "Bees dance about more than food. When a colony splits in two, thousands of workers leave with the old queen and hang together in a cluster while a few hundred scouts search for a new home. A scout that finds a suitable hollow advertises it with waggle dances, and the better the site, the longer and more energetically she performs. Other scouts go to inspect the places on offer and, if they are impressed, dance for them too. Support for poorer sites gradually dies away. Once enough bees have gathered at one of them, the choice is made and the whole swarm takes off. The biologist Thomas Seeley, who studied this process for many years, has described it as a form of democracy in which the best option usually wins.",
    "Not every signal on the comb sends bees out to collect more. A forager who returns with nectar and has to wait too long for another worker to take it from her may begin a tremble dance, walking slowly across the comb while her body shakes. This appears to recruit more bees to the job of receiving and storing food. There is also a warning of a different kind. A bee that has been attacked at a feeding site may push her head against a dancer who is advertising the same place and give a brief buzz. Dancers who receive this stop signal are more likely to give up, so that fewer of their sisters are sent into danger.",
    "The dance is not entirely instinctive. For a study published in 2023, researchers set up colonies in which young bees had no experienced dancers to follow. Their first dances were far more disorderly than usual. With practice they improved the accuracy of the angle, but they never learned to signal distance correctly. Like human speech, it seems, the language of the honeybee has to be partly learned from others."
  ];
  var CITY = [
    "Cities are usually described as places that drive wildlife away. Roads divide habitats, artificial light turns night into day and concrete replaces soil. Yet a surprising number of animals have not only survived in towns but appear to be changing in response to them. For biologists, the city has become an unplanned laboratory in which adaptation can be watched as it happens.",
    "Sound is one of the clearest examples. Traffic produces a low rumble that can drown out the deeper notes of birdsong. In a study of great tits in the Dutch city of Leiden, males living in noisy neighbourhoods were found to sing at a higher pitch than those in quieter ones. A higher song is less likely to be masked, so it stands a better chance of reaching a potential mate or warning off a rival.",
    "Bodies may change too. In Nebraska, cliff swallows often build their nests under road bridges, where passing vehicles are a constant danger. Over some thirty years, researchers who collected dead birds noticed that the number killed by traffic fell sharply. They also found that the wings of the surviving population had become shorter. Shorter wings allow a bird to take off more steeply and turn more quickly, which may help it to avoid an approaching car.",
    "Temperature plays a part as well. Because buildings and pavements store heat, city centres are often several degrees warmer than the surrounding countryside. Tiny acorn ants, whose whole colony can live inside a single acorn, have been studied in Cleveland, in the United States. Ants taken from the city coped with high temperatures better than ants from rural woodland, and the difference remained in young raised in the laboratory, which indicates that it is inherited.",
    "Light is another force at work. Many night-flying insects are drawn to street lamps, where they circle until they are exhausted or eaten. For a Swiss study published in 2016, researchers collected young ermine moth caterpillars and raised them all under identical conditions. As adults, those from places with strong light pollution were considerably less attracted to a lamp than those from dark sites. This suggests that, over many generations, the insects which resisted the glow left more descendants. The change may have a price, however. A moth that flies less is also likely to visit fewer flowers and to travel a shorter distance in search of a mate.",
    "Isolation can leave a mark as well. In New York, white-footed mice live in parks that are surrounded by busy streets and tall buildings. Because they seldom travel from one green space to another, the groups living in different parks have gradually become genetically distinct. Researchers comparing them with mice from the countryside have also found differences in genes connected with the way food is processed, which may reflect what is available to eat in town. A park, in other words, can act rather like an island. Scientists are now looking for the same pattern in other places, since a large city offers many separate patches of habitat that can easily be compared with one another over a number of years.",
    "Not every change should be called evolution. An animal may simply learn a new habit, such as a crow that drops hard nuts on a road and waits for passing cars to crack them. Such behaviour can spread through a population by imitation without any change in its genes. Telling the two apart is difficult, and it often requires raising animals from both environments under identical conditions. Even so, many researchers believe that cities, which continue to expand, will shape the future of numerous species."
  ];
  var OCTOPUS = [
    "The octopus is often described as the most intelligent animal without a backbone. It has three hearts: two push blood through the gills, while the third sends it around the body. The blood itself is blue, because it carries oxygen using copper rather than iron.",
    "Its nervous system is just as unusual. A common octopus has about five hundred million neurons, and roughly two thirds of them are located not in the head but in the arms. As a result, an arm can explore a crack and react to what it touches with little instruction from the brain.",
    "Octopuses are also masters of disguise. Special cells in the skin allow them to change colour in less than a second, and they can alter their texture to resemble rocks or weed. Strangely, most scientists believe that they cannot see colour at all, and how they match their surroundings so well remains a puzzle.",
    "In captivity they have learned to unscrew the lids of jars to reach food, and keepers tell stories of animals escaping from their tanks. Their lives, however, are short. Most species live for only one or two years, and a female usually stops eating while she guards her eggs, dying soon after they hatch."
  ];
  var TFNG_OPTS = [{ k: "T", t: "agrees with the text" }, { k: "F", t: "contradicts the text" }, { k: "NG", t: "is not in the text" }];
  var TFNG_INTRO = "Do the statements agree with the text? Choose T (True), F (False) or NG (Not Given).";
  window.PRACTICE["ielts-3"] = { all: [
    { id: "i3-notes", type: "text", title: "Note completion", textTitle: "The language of the honeybee", text: BEES,
      intro: "Complete the notes. Choose ONE WORD ONLY from the passage for each answer.",
      items: [
        { n: 1, q: "Dances are usually performed on the comb near the ______ of the hive.", accept: ["entrance"] },
        { n: 2, q: "Round dance: followers recognise the flowers by their ______.", accept: ["scent", "smell"] },
        { n: 3, q: "Waggle dance: the bee shakes her ______ as she runs in a straight line.", accept: ["abdomen"] },
        { n: 4, q: "The angle of the run shows the difference between the direction of the food and that of the ______.", accept: ["sun"] },
        { n: 5, q: "The length of time the run lasts shows the ______ to the food.", accept: ["distance"] },
        { n: 6, q: "Followers sense the dancer through touch, currents of air and ______ in the comb.", accept: ["vibrations"] },
        { n: 7, q: "Even when it is cloudy, bees can get their bearings from ______ light.", accept: ["polarised", "polarized"] }
      ] },
    { id: "i3-tfng1", type: "choice", title: "True / False / Not Given", textTitle: "The language of the honeybee", text: BEES,
      intro: TFNG_INTRO, opts: TFNG_OPTS,
      items: [
        { n: 8, q: "Von Frisch did not have to share his Nobel Prize with anyone.", a: ["F"] },
        { n: 9, q: "The bees around the dancer can see her movements clearly.", a: ["F"] },
        { n: 10, q: "Some researchers once believed that new foragers were guided by flower odour, not by the dance.", a: ["T"] },
        { n: 11, q: "The researchers who used radar had themselves doubted the importance of the dance.", a: ["NG"] },
        { n: 12, q: "Bees that reached the indicated area always found the exact spot immediately.", a: ["F"] },
        { n: 13, q: "Practice alone was not enough for untaught bees to communicate how far away food was.", a: ["T"] }
      ] },
    { id: "i3-sent", type: "text", title: "Sentence completion", textTitle: "Wild in the city", text: CITY,
      intro: "Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.",
      items: [
        { n: 14, q: "For scientists who study adaptation, a city works like a ______ that nobody planned.", accept: ["laboratory"] },
        { n: 15, q: "The deeper notes of a bird’s song may be hard to hear because of ______.", accept: ["traffic"] },
        { n: 16, q: "In louder areas, the songs of male great tits had a higher ______.", accept: ["pitch"] },
        { n: 17, q: "Cliff swallows in Nebraska frequently nest underneath road ______.", accept: ["bridges", "bridge"] },
        { n: 18, q: "Over about three decades, the swallows’ ______ became shorter.", accept: ["wings", "wing"] },
        { n: 19, q: "City centres are hotter partly because man-made structures and surfaces retain ______.", accept: ["heat"] }
      ] },
    { id: "i3-tfng2", type: "choice", title: "True / False / Not Given", textTitle: "Wild in the city", text: CITY,
      intro: TFNG_INTRO, opts: TFNG_OPTS,
      items: [
        { n: 20, q: "Fewer cliff swallows were being killed by vehicles by the end of the study.", a: ["T"] },
        { n: 21, q: "The Nebraska swallows now raise more young each year than they did thirty years ago.", a: ["NG"] },
        { n: 22, q: "Acorn ants need very little space to house an entire colony.", a: ["T"] },
        { n: 23, q: "Young ants bred indoors from city and rural colonies no longer differed from each other.", a: ["F"] },
        { n: 24, q: "The moths from brightly lit places were smaller than those from dark sites.", a: ["NG"] },
        { n: 25, q: "A new habit can only spread if the animals’ genes change.", a: ["F"] },
        { n: 26, q: "Scientists can easily tell whether a change has been learned or inherited.", a: ["F"] }
      ] },
    { id: "i3-home", type: "text", title: "Sentence completion", textTitle: "The octopus", text: OCTOPUS,
      intro: "Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.",
      items: [
        { n: 1, q: "Two of an octopus’s three hearts send blood through its ______.", accept: ["gills"] },
        { n: 2, q: "Its blood has an unusual colour because it relies on ______, not iron, to transport oxygen.", accept: ["copper"] },
        { n: 3, q: "Most of the animal’s neurons are found in its ______.", accept: ["arms"] },
        { n: 4, q: "Colour changes are produced by special cells in the ______.", accept: ["skin"] },
        { n: 5, q: "An octopus can change its texture to look like rocks or ______.", accept: ["weed"] },
        { n: 6, q: "Some captive octopuses have worked out how to open ______ to get a meal.", accept: ["jars"] },
        { n: 7, q: "While watching over their ______, females generally give up feeding.", accept: ["eggs"] }
      ] },
    { id: "i3-words", type: "choice", title: "Words from the texts", intro: "Choose the meaning, A–J, for each word or phrase. Two meanings are extra.",
      opts: [ { k: "A", t: "to find the exact position of something" }, { k: "B", t: "done naturally, without being taught" }, { k: "C", t: "to be so loud that another sound cannot be heard" }, { k: "D", t: "the natural home of an animal or plant" }, { k: "E", t: "by a large amount" }, { k: "F", t: "the act of copying what others do" }, { k: "G", t: "passed from parents to their young" }, { k: "H", t: "to hold on tightly or stay stuck to something" }, { k: "I", t: "to disappear completely" }, { k: "J", t: "to make something stronger" } ],
      items: [
        { n: 1, q: "The word “clinging” in: “…the scent of the flowers clinging to her body…”", a: ["H"] },
        { n: 2, q: "The word “pinpoint” in: “…sight and smell are needed to pinpoint the exact spot.”", a: ["A"] },
        { n: 3, q: "The word “instinctive” in: “The dance is not entirely instinctive.”", a: ["B"] },
        { n: 4, q: "The word “habitats” in: “Roads divide habitats…”", a: ["D"] },
        { n: 5, q: "The phrase “drown out” in: “…a low rumble that can drown out the deeper notes of birdsong.”", a: ["C"] },
        { n: 6, q: "The word “sharply” in: “…the number killed by traffic fell sharply.”", a: ["E"] },
        { n: 7, q: "The word “imitation” in: “Such behaviour can spread through a population by imitation…”", a: ["F"] },
        { n: 8, q: "The word “inherited” in: “…which indicates that it is inherited.”", a: ["G"] }
      ] }
  ] };

  var HELP_I3 = {
    1: ["Look at the first paragraph. What do two of the hearts push blood through?", "“two push blood through the gills”."],
    2: ["Find the word “blue”. What does the blood use instead of iron?", "“using copper rather than iron”."],
    3: ["Find the number of neurons. Where are two thirds of them?", "“located not in the head but in the arms”."],
    4: ["Look for the paragraph about disguise: where are the special cells?", "“Special cells in the skin”."],
    5: ["What two things can they look like? One is given.", "“resemble rocks or weed”."],
    6: ["Read the sentence about captivity. Lids of what?", "“unscrew the lids of jars”."],
    7: ["Read the last sentence. What does the female guard?", "“while she guards her eggs”."]
  };
  var HELP_WORDS3 = {
    1: ["Why can the others still smell the flowers when she is back in the hive?", "clinging = holding on, staying stuck."],
    2: ["The bees are already in the right area. What is still left to do?", "pinpoint = find the exact position."],
    3: ["In class you read that bees with no older dancers to copy danced badly at first. What does that tell you about the dance?", "instinctive = natural, not taught."],
    4: ["What does a new road cut through in a forest?", "habitat = natural home."],
    5: ["What happens to a quiet voice next to a loud engine?", "drown out = be louder than another sound."],
    6: ["Imagine the numbers on a graph. What would the line look like?", "sharply = by a large amount."],
    7: ["How could one crow get the idea from another?", "imitation = copying."],
    8: ["In class you read about young city ants raised in a laboratory, away from the city. Where could their ability come from?", "inherited = passed from parents."]
  };

  // Урок 21.12.2026 (учитель 17.12: «только официальные задания, без изменений»). Задания Reading — Cambridge English, © UCLES 2009,
  // «may be photocopied (without alteration) and distributed for classroom use provided no charge is made»: IELTS Academic Reading Task Type 5 (Matching Headings),
  // Task Type 4 (Matching Information), General Training Task Type 5 (Matching Headings) — source-ielts/official-samples/. Слова в «Words from the texts» и всё вокруг заданий — наше.
  var PASSAGE6 = [
    "Section A",
    "The role of governments in environmental management is difficult but inescapable. Sometimes, the state tries to manage the resources it owns, and does so badly. Often, however, governments act in an even more harmful way. They actually subsidise the exploitation and consumption of natural resources. A whole range of policies, from farm-price support to protection for coal-mining, do environmental damage and (often) make no economic sense. Scrapping them offers a two-fold bonus: a cleaner environment and a more efficient economy. Growth and environmentalism can actually go hand in hand, if politicians have the courage to confront the vested interest that subsidies create.",
    "Section B",
    "No activity affects more of the earth's surface than farming. It shapes a third of the planet's land area, not counting Antarctica, and the proportion is rising. World food output per head has risen by 4 per cent between the 1970s and 1980s mainly as a result of increases in yields from land already in cultivation, but also because more land has been brought under the plough. Higher yields have been achieved by increased irrigation, better crop breeding, and a doubling in the use of pesticides and chemical fertilisers in the 1970s and 1980s.",
    "Section C",
    "All these activities may have damaging environmental impacts. For example, land clearing for agriculture is the largest single cause of deforestation; chemical fertilisers and pesticides may contaminate water supplies; more intensive farming and the abandonment of fallow periods tend to exacerbate soil erosion; and the spread of monoculture and use of high-yielding varieties of crops have been accompanied by the disappearance of old varieties of food plants which might have provided some insurance against pests or diseases in future. Soil erosion threatens the productivity of land in both rich and poor countries. The United States, where the most careful measurements have been done, discovered in 1982 that about one-fifth of its farmland was losing topsoil at a rate likely to diminish the soil's productivity. The country subsequently embarked upon a program to convert 11 per cent of its cropped land to meadow or forest. Topsoil in India and China is vanishing much faster than in America.",
    "Section D",
    "Government policies have frequently compounded the environmental damage that farming can cause. In the rich countries, subsidies for growing crops and price supports for farm output drive up the price of land. The annual value of these subsidies is immense: about $250 billion, or more than all World Bank lending in the 1980s. To increase the output of crops per acre, a farmer's easiest option is to use more of the most readily available inputs: fertilisers and pesticides. Fertiliser use doubled in Denmark in the period 1960-1985 and increased in The Netherlands by 150 per cent. The quantity of pesticides applied has risen too: by 69 per cent in 1975-1984 in Denmark, for example, with a rise of 115 per cent in the frequency of application in the three years from 1981.",
    "In the late 1980s and early 1990s some efforts were made to reduce farm subsidies. The most dramatic example was that of New Zealand, which scrapped most farm support in 1984. A study of the environmental effects, conducted in 1993, found that the end of fertiliser subsidies had been followed by a fall in fertiliser use (a fall compounded by the decline in world commodity prices, which cut farm incomes). The removal of subsidies also stopped land-clearing and over-stocking, which in the past had been the principal causes of erosion. Farms began to diversify. The one kind of subsidy whose removal appeared to have been bad for the environment was the subsidy to manage soil erosion.",
    "In less enlightened countries, and in the European Union, the trend has been to reduce rather than eliminate subsidies, and to introduce new payments to encourage farmers to treat their land in environmentally friendlier ways, or to leave it fallow. It may sound strange but such payments need to be higher than the existing incentives for farmers to grow food crops. Farmers, however, dislike being paid to do nothing. In several countries they have become interested in the possibility of using fuel produced from crop residues either as a replacement for petrol (as ethanol) or as fuel for power stations (as biomass). Such fuels produce far less carbon dioxide than coal or oil, and absorb carbon dioxide as they grow. They are therefore less likely to contribute to the greenhouse effect. But they are rarely competitive with fossil fuels unless subsidised - and growing them does no less environmental harm than other crops.",
    "Section E",
    "In poor countries, governments aggravate other sorts of damage. Subsidies for pesticides and artificial fertilisers encourage farmers to use greater quantities than are needed to get the highest economic crop yield. A study by the International Rice Research Institute of pesticide use by farmers in South East Asia found that, with pest-resistant varieties of rice, even moderate applications of pesticide frequently cost farmers more than they saved. Such waste puts farmers on a chemical treadmill: bugs and weeds become resistant to poisons, so next year's poisons must be more lethal. One cost is to human health. Every year some 10,000 people die from pesticide poisoning, almost all of them in the developing countries, and another 400,000 become seriously ill. As for artificial fertilisers, their use world-wide increased by 40 per cent per unit of farmed land between the mid 1970s and late 1980s, mostly in the developing countries. Overuse of fertilisers may cause farmers to stop rotating crops or leaving their land fallow. That, in turn, may make soil erosion worse.",
    "Section F",
    "A result of the Uruguay Round of world trade negotiations is likely to be a reduction of 36 per cent in the average levels of farm subsidies paid by the rich countries in 1986-1990. Some of the world's food production will move from Western Europe to regions where subsidies are lower or non-existent, such as the former communist countries and parts of the developing world. Some environmentalists worry about this outcome. It will undoubtedly mean more pressure to convert natural habitat into farmland. But it will also have many desirable environmental effects. The intensity of farming in the rich world should decline, and the use of chemical inputs will diminish. Crops are more likely to be grown in the environments to which they are naturally suited. And more farmers in poor countries will have the money and the incentive to manage their land in ways that are sustainable in the long run. That is important. To feed an increasingly hungry world, farmers need every incentive to use their soil and water effectively and efficiently."
  ];
  var PASSAGE7 = [
    "A There are now over 700 million motor vehicles in the world - and the number is rising by more than 40 million each year. The average distance driven by car users is growing too - from 8km a day per person in western Europe in 1965 to 25 km a day in 1995. This dependence on motor vehicles has given rise to major problems, including environmental pollution, depletion of oil resources, traffic congestion and safety.",
    "B While emissions from new cars are far less harmful than they used to be, city streets and motorways are becoming more crowded than ever, often with older trucks, buses and taxis which emit excessive levels of smoke and fumes. This concentration of vehicles makes air quality in urban areas unpleasant and sometimes dangerous to breathe. Even Moscow has joined the list of capitals afflicted by congestion and traffic fumes. In Mexico City, vehicle pollution is a major health hazard.",
    "C Until a hundred years ago, most journeys were in the 20km range, the distance conveniently accessible by horse. Heavy freight could only be carried by water or rail. Invention of the motor vehicle brought personal mobility to the masses and made rapid freight delivery possible over a much wider area. In the United Kingdom, about 90 per cent of inland freight is carried by road. The world cannot revert to the horse-drawn wagon. Can it avoid being locked into congested and polluting ways of transporting people and goods?",
    "D In Europe most cities are still designed for the old modes of transport. Adaptation to the motor car has involved adding ring roads, one-way systems and parking lots. In the United States, more land is assigned to car use than to housing. Urban sprawl means that life without a car is next to impossible. Mass use of motor vehicles has also killed or injured millions of people. Other social effects have been blamed on the car such as alienation and aggressive human behaviour.",
    "E A 1993 study by the European Federation for Transport and Environment found that car transport is seven times as costly as rail travel in terms of the external social costs it entails - congestion, accidents, pollution, loss of cropland and natural habitats, depletion of oil resources, and so on. Yet cars easily surpass trains or buses as a flexible and convenient mode of personal transport. It is unrealistic to expect people to give up private cars in favour of mass transit.",
    "F Technical solutions can reduce the pollution problem and increase the fuelled efficiency of engines. But fuel consumption and exhaust emissions depend on which cars are preferred by customers and how they are driven. Many people buy larger cars than they need for daily purposes or waste fuel by driving aggressively. Besides, global car use is increasing at a faster rate than the improvement in emissions and fuel efficiency which technology is now making possible.",
    "G Some argue that the only long-term solution is to design cities and neighbourhoods so that car journeys are not necessary - all essential services being located within walking distance or easily accessible by public transport. Not only would this save energy and cut carbon dioxide emissions, it would also enhance the quality of community life, putting the emphasis on people instead of cars. Good local government is already bringing this about in some places. But few democratic communities are blessed with the vision – and the capital – to make such profound changes in modern lifestyles.",
    "H A more likely scenario seems to be a combination of mass transit systems for travel into and around cities, with small ‘low emission’ cars for urban use and larger hybrid or lean burn cars for use elsewhere. Electronically tolled highways might be used to ensure that drivers pay charges geared to actual road use. Better integration of transport systems is also highly desirable - and made more feasible by modern computers. But these are solutions for countries which can afford them. In most developing countries, old cars and old technologies continue to predominate"
  ];
  var ROBOTS = [
    "A",
    "The newspaper production process has come a long way from the old days when the paper was written, edited, typeset and ultimately printed in one building with the journalists working on the upper floors and the printing presses going on the ground floor. These days the editor, sub-editors and journalists who put the paper together are likely to find themselves in a totally different building or maybe even in a different city. This is the situation which now prevails in Sydney. The daily paper is compiled at the editorial headquarters, known as the pre-press centre, in the heart of the city, but printed far away in the suburbs at the printing centre. Here human beings are in the minority as much of the work is done by automated machines controlled by computers.",
    "B",
    "Once the finished newspaper has been created for the next morning’s edition, all the pages are transmitted electronically from the pre-press centre to the printing centre. The system of transmission is an update on the sophisticated page facsimile system already in use on many other newspapers. An image-setter at the printing centre delivers the pages as film. Each page takes less than a minute to produce, although for colour pages four versions, once each for black, cyan, magenta and yellow are sent. The pages are then processed into photographic negatives and the film is used to produce aluminium printing plates ready for the presses.",
    "C",
    "A procession of automated vehicles is busy at the new printing centre where the Sydney Morning Herald is printed each day. With lights flashing and warning horns honking, the robots (to give them their correct name, the LGVs or laser guided vehicles) look for all the world like enthusiastic machines from a science fiction movie, as they follow their own random paths around the plant busily getting on with their jobs. Automation of this kind is now standard in all modern newspaper plants. The robots can detect unauthorised personnel and alert security staff immediately if they find an “intruder”; not surprisingly, tall tales are already being told about the machines starting to take on personalities of their own.",
    "D",
    "The robots’ principal job, however, is to shift the newsprint (the printing paper) that arrives at the plant in huge reels and emerges at the other end some time later as newspapers. Once the size of the day’s paper and the publishing order are determined at head office, the information is punched into the computer and the LGVs are programmed to go about their work. The LGVs collect the appropriate size paper reels and take them where they have to go. When the press needs another reel its computer alerts the LGV system. The Sydney LGVs move busily around the press room fulfilling their two key functions - to collect reels of newsprint either from the reel stripping stations, or from the racked supplies in the newsprint storage area. At the stripping station the tough wrapping that helps to protect a reel of paper from rough handling is removed. Any damaged paper is peeled off and the reel is then weighed.",
    "E",
    "Then one of the four paster robots moves in. Specifically designed for the job, it trims the paper neatly and prepares the reel for the press. If required the reel can be loaded directly onto the press; if not needed immediately, an LGV takes it to the storage area. When the press computer calls for a reel, an LGV takes it to the reel loading area of the presses. It lifts the reel into the loading position and places it in the correct spot with complete accuracy. As each reel is used up, the press drops the heavy cardboard core into a waste bin. When the bin is full, another LGV collects it and deposits the cores into a shredder for recycling.",
    "F",
    "The LGVs move at walking speed. Should anyone step in front of one or get too close, sensors stop the vehicle until the path is clear. The company has chosen a laser-guide function system for the vehicles because, as the project development manager says “The beauty of it is that if you want to change the routes, you can work out a new route on your computer and lay it down for them to follow”. When an LGV’s batteries run low, it will take itself off line and go to the nearest battery maintenance point for replacement batteries. And all this is achieved with absolute minimum human input and a much reduced risk of injury to people working in the printing centres.",
    "G",
    "The question newspaper workers must now ask, however is, “how long will it be before the robots are writing the newspapers as well as running the printing centre, churning out the latest edition every morning and distributing the papers to sales outlets?”"
  ];
  var HELP_ROB4 = {
    "27": [
        "Paragraph A says how the paper was made in the old days and how it is made now. Where is the paper made today?",
        "“these days the editor, sub-editors and journalists who put the paper together are likely to find themselves in a totally different building or maybe even in a different city” — the paper is made in one place and printed in another → v: Split location for newspaper production."
    ],
    "28": [
        "In paragraph B, how do the finished pages travel, and where to?",
        "“all the pages are transmitted electronically from the pre-press centre to the printing centre” → vii: Getting the newspaper to the printing centre."
    ],
    "29": [
        "Look for the robots’ two key jobs in paragraph D.",
        "“The robots’ principal job, however, is to shift the newsprint” and “their two key functions”: the LGVs collect the reels and take them where they have to go → iv: The LGVs’ main functions."
    ],
    "30": [
        "In paragraph E, which machines work on the same reel, one after the other?",
        "A paster robot prepares the reel, then an LGV takes it away: “one of the four paster robots moves in”, “an LGV takes it to the storage area”. The robots work together, one after another → i: Robots working together. Heading ii is a trap: the paster robot prepares the reel, but nothing in the paragraph prepares the LGVs."
    ],
    "31": [
        "Paragraph F: how can people tell the robots where to go? Safety is only one detail.",
        "“if you want to change the routes, you can work out a new route on your computer and lay it down for them to follow” → viii: Controlling the robots. Safety (sensors) is mentioned, but it is not the main idea, so ix ‘Beware of robots!’ is wrong."
    ],
    "32": [
        "What do the workers ask in the last paragraph: about now or about the future?",
        "“how long will it be before the robots are writing the newspapers” — a question about the future → iii: Looking ahead."
    ]
  };
  var HELP_WORDS4 = {
    "1": [
        "The sentence says that governments do something harmful with public money. What do they do with natural resources?",
        "subsidise = to help to pay for something with public money."
    ],
    "2": [
        "Farming without rest periods for the land and soil erosion: does the situation get better or worse?",
        "exacerbate = to make a bad situation worse."
    ],
    "3": [
        "What happens to drinking water when chemicals get into it?",
        "contaminate = to make something dirty or poisonous."
    ],
    "4": [
        "The soil loses its top layer. What happens to its productivity?",
        "diminish = to become smaller or weaker."
    ],
    "5": [
        "Crowded city streets: what is happening to the traffic?",
        "congestion = too much traffic, so that vehicles move slowly."
    ],
    "6": [
        "Moscow is in a list of capitals with traffic fumes. Is that good or bad for them?",
        "afflicted = badly affected by something unpleasant."
    ],
    "7": [
        "Oil resources are used all the time. What is left at the end?",
        "depletion = using something up so that very little is left."
    ],
    "8": [
        "Cars are compared with trains and buses, and cars are better. Which meaning fits?",
        "surpass = to be greater or better than something."
    ]
  };
  window.PRACTICE["ielts-4"] = { all: [
    {"id": "i4-head1", "type": "choice", "title": "Matching headings", "textTitle": "Sample Passage 6", "text": PASSAGE6, "intro": "Sample Passage 6 has six sections A-F. Choose the correct heading for sections A-D and F from the list of headings below. Write the correct number i-ix in boxes 1-5 on your answer sheet. Example: Section E — vi", "opts": [{"k": "i", "t": "The probable effects of the new international trade agreement"}, {"k": "ii", "t": "The environmental impact of modern farming"}, {"k": "iii", "t": "Farming and soil erosion"}, {"k": "iv", "t": "The effects of government policy in rich countries"}, {"k": "v", "t": "Governments and management of the environment"}, {"k": "vi", "t": "The effects of government policy in poor countries"}, {"k": "vii", "t": "Farming and food output"}, {"k": "viii", "t": "The effects of government policy on food output"}, {"k": "ix", "t": "The new prospects for world trade"}], "items": [{"n": 1, "q": "Section A", "a": ["v"]}, {"n": 2, "q": "Section B", "a": ["vii"]}, {"n": 3, "q": "Section C", "a": ["ii"]}, {"n": 4, "q": "Section D", "a": ["iv"]}, {"n": 5, "q": "Section F", "a": ["i"]}]},
    {"id": "i4-info", "type": "choice", "title": "Matching information", "textTitle": "The Motor Car", "text": PASSAGE7, "intro": "Sample Passage 7 has eight paragraphs labelled A-H. Which paragraphs contains the following information? Write the correct letter A-H in boxes 14-19 on your answer sheet. NB You may use any letter more than once.", "opts": [{"k": "A", "t": "Paragraph A"}, {"k": "B", "t": "Paragraph B"}, {"k": "C", "t": "Paragraph C"}, {"k": "D", "t": "Paragraph D"}, {"k": "E", "t": "Paragraph E"}, {"k": "F", "t": "Paragraph F"}, {"k": "G", "t": "Paragraph G"}, {"k": "H", "t": "Paragraph H"}], "items": [{"n": 14, "q": "a comparison of past and present transportation methods", "a": ["C"]}, {"n": 15, "q": "how driving habits contribute to road problems", "a": ["F"]}, {"n": 16, "q": "the relative merits of cars and public transport", "a": ["E"]}, {"n": 17, "q": "the writer’s prediction on future solutions", "a": ["H"]}, {"n": 18, "q": "the increasing use of motor vehicles", "a": ["A"]}, {"n": 19, "q": "the impact of the car on city development", "a": ["D"]}]},
    {"id": "i4-headhome", "type": "choice", "title": "Matching headings", "textTitle": "ROBOTS AT WORK", "text": ROBOTS, "intro": "The text has seven paragraphs A-G. Choose the correct heading for paragraphs A, B and D-G from the list of headings below. Write the correct number, i-ix, in boxes 27-32 on your answer sheet. Example: Paragraph C — ix", "opts": [{"k": "i", "t": "Robots working together"}, {"k": "ii", "t": "Preparing LGVs for take-over"}, {"k": "iii", "t": "Looking ahead"}, {"k": "iv", "t": "The LGVs’ main functions"}, {"k": "v", "t": "Split location for newspaper production"}, {"k": "vi", "t": "Newspapers superseded by technology"}, {"k": "vii", "t": "Getting the newspaper to the printing centre"}, {"k": "viii", "t": "Controlling the robots"}, {"k": "ix", "t": "Beware of robots!"}], "items": [{"n": 27, "q": "Paragraph A", "a": ["v"]}, {"n": 28, "q": "Paragraph B", "a": ["vii"]}, {"n": 29, "q": "Paragraph D", "a": ["iv"]}, {"n": 30, "q": "Paragraph E", "a": ["i"]}, {"n": 31, "q": "Paragraph F", "a": ["viii"]}, {"n": 32, "q": "Paragraph G", "a": ["iii"]}]},
    {"id": "i4-words", "type": "choice", "title": "Words from the texts", "intro": "Choose the meaning, A–J, for each word or phrase. Two meanings are extra.", "opts": [{"k": "A", "t": "to make something dirty or poisonous"}, {"k": "B", "t": "to be greater or better than something"}, {"k": "C", "t": "the process of using something up so that very little is left"}, {"k": "D", "t": "to make a bad situation worse"}, {"k": "E", "t": "to help to pay for something with public money"}, {"k": "F", "t": "badly affected by something unpleasant"}, {"k": "G", "t": "too much traffic, so that vehicles move slowly"}, {"k": "H", "t": "to make something smaller or weaker"}, {"k": "I", "t": "to go back to an earlier state"}, {"k": "J", "t": "to move something from one place to another"}], "items": [{"n": 1, "q": "The word “subsidise” in: “They actually subsidise the exploitation and consumption of natural resources.”", "a": ["E"]}, {"n": 2, "q": "The word “exacerbate” in: “…the abandonment of fallow periods tend to exacerbate soil erosion…”", "a": ["D"]}, {"n": 3, "q": "The word “contaminate” in: “…chemical fertilisers and pesticides may contaminate water supplies…”", "a": ["A"]}, {"n": 4, "q": "The word “diminish” in: “…losing topsoil at a rate likely to diminish the soil's productivity.”", "a": ["H"]}, {"n": 5, "q": "The word “congestion” in: “…environmental pollution, depletion of oil resources, traffic congestion and safety.”", "a": ["G"]}, {"n": 6, "q": "The word “afflicted” in: “Even Moscow has joined the list of capitals afflicted by congestion and traffic fumes.”", "a": ["F"]}, {"n": 7, "q": "The word “depletion” in: “…environmental pollution, depletion of oil resources, traffic congestion and safety.”", "a": ["C"]}, {"n": 8, "q": "The word “surpass” in: “Yet cars easily surpass trains or buses as a flexible and convenient mode of personal transport.”", "a": ["B"]}]},
    {"id": "i4-gram", "type": "choice", "title": "Conditionals", "intro": "Choose the correct form, A–C.", "items": [{"n": 1, "q": "If you heat water to 100 °C, it ______.", "opts": [{"k": "A", "t": "boils"}, {"k": "B", "t": "would boil"}, {"k": "C", "t": "will have boiled"}], "a": ["A"]}, {"n": 2, "q": "If the city ______ more bus lanes, traffic will move faster.", "opts": [{"k": "A", "t": "will build"}, {"k": "B", "t": "builds"}, {"k": "C", "t": "built"}], "a": ["B"]}, {"n": 3, "q": "If I ______ a car, I would drive to work every day.", "opts": [{"k": "A", "t": "will have"}, {"k": "B", "t": "have"}, {"k": "C", "t": "had"}], "a": ["C"]}, {"n": 4, "q": "If the road ______ earlier, the traffic jam wouldn’t have happened.", "opts": [{"k": "A", "t": "would widen"}, {"k": "B", "t": "had been widened"}, {"k": "C", "t": "was widened"}], "a": ["B"]}, {"n": 5, "q": "If petrol ______ twice as expensive, more people would use public transport.", "opts": [{"k": "A", "t": "were"}, {"k": "B", "t": "is"}, {"k": "C", "t": "will be"}], "a": ["A"]}, {"n": 6, "q": "Unless the government ______ action, air pollution will get worse.", "opts": [{"k": "A", "t": "takes"}, {"k": "B", "t": "will take"}, {"k": "C", "t": "took"}], "a": ["A"]}, {"n": 7, "q": "If cars hadn’t been so cheap in the 1960s, fewer families ______ one at that time.", "opts": [{"k": "A", "t": "would buy"}, {"k": "B", "t": "will buy"}, {"k": "C", "t": "would have bought"}], "a": ["C"]}, {"n": 8, "q": "I ______ you a lift if I had a car, but I don’t.", "opts": [{"k": "A", "t": "will give"}, {"k": "B", "t": "would give"}, {"k": "C", "t": "would have given"}], "a": ["B"]}, {"n": 9, "q": "If it rains tomorrow, we ______ the picnic.", "opts": [{"k": "A", "t": "would have cancelled"}, {"k": "B", "t": "had cancelled"}, {"k": "C", "t": "will cancel"}], "a": ["C"]}, {"n": 10, "q": "She wouldn’t have been late if she ______ the earlier bus.", "opts": [{"k": "A", "t": "took"}, {"k": "B", "t": "would take"}, {"k": "C", "t": "had taken"}], "a": ["C"]}]}
  ] };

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
            {
              "type": "vtable",
              "title": "📚 What IELTS is made of",
              "cols": [
                { "h": "Listening", "lines": ["30 minutes", "4 parts, 40 questions", "You hear each recording once."] },
                { "h": "Reading", "lines": ["60 minutes", "3 long texts, 40 questions", "No extra time at the end."] },
                { "h": "Writing", "lines": ["60 minutes, 2 tasks", "Task 1: describe a graph, chart, table or diagram. At least 150 words (about 20 minutes).", "Task 2: an essay. At least 250 words (about 40 minutes)."] },
                { "h": "Speaking", "lines": ["11–14 minutes", "3 parts: interview, long turn, discussion", "Face to face with an examiner."] }
              ]
            },
            {
              "type": "list",
              "title": "⚖️ How you are scored",
              "items": [
                "Each skill gets a band score from 0 to 9, in steps of 0.5.",
                "Your overall band is the average of the four skills.",
                "Task 2 counts for twice as much as Task 1 in Writing."
              ]
            },
            TRIES,
            { "type": "minitask", "title": "The IELTS test", "task": "i1-format", "help": HELP_FORMAT, "items": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "source": "IELTS · Test format" },
            { "type": "minitask", "title": "True / False / Not Given", "task": "i1-tfng", "help": HELP_TFNG, "paras": [0], "items": [1, 2, 3, 4, 5, 6, 7], "source": "IELTS Reading · True / False / Not Given" },
            {
              "type": "brief",
              "title": "Speaking Part 2 at home",
              "items": [
                "Make notes for 1 minute: 5–6 key words, not sentences.",
                "Speak for 2 minutes. Record yourself below.",
                "Listen once, then send the recording to your teacher."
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
            { "type": "record", "title": "Part 2 · Record your answer" },
            {
              "type": "brief",
              "title": "Speaking Part 3 at home",
              "items": [
                "Answer each question: your opinion, a reason, an example.",
                "Talk for 30–40 seconds on each. Record all three answers and send them to your teacher."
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
            },
            { "type": "record", "title": "Part 3 · Record your answers" }
          ]
        },
        {
          "stage": "vocab",
          "extra": true,
          "title": "Vocabulary pack",
          "minutes": 0,
          "blocks": [
            { "type": "vocab", "title": "🏙 Your home town", "pack": "IELTS: Topic phrases", "items": [
              {"e": "a bustling city centre", "m": "a very busy, lively centre", "ex": "I love the bustling city centre at weekends.", "tr": "оживлённый центр города"},
              {"e": "a close-knit community", "m": "people who know and help each other", "ex": "I grew up in a close-knit community.", "tr": "сплочённое сообщество, где все друг друга знают"},
              {"e": "within walking distance", "m": "near enough to walk", "ex": "Everything I need is within walking distance.", "tr": "в шаговой доступности"},
              {"e": "to have a lot going for it", "m": "to have many good points", "ex": "My town is small, but it has a lot going for it.", "tr": "иметь много достоинств"},
              {"e": "the cost of living", "m": "how expensive everyday life is", "ex": "The cost of living has gone up a lot.", "tr": "стоимость жизни"}
            ] },
            { "type": "vocab", "title": "🏠 Home and things", "pack": "IELTS: Topic phrases", "items": [
              {"e": "to feel at home", "m": "to feel comfortable and relaxed", "ex": "I feel most at home in my own room.", "tr": "чувствовать себя как дома"},
              {"e": "a cosy little flat", "m": "a small, warm and comfortable flat", "ex": "We live in a cosy little flat on the fifth floor.", "tr": "уютная маленькая квартира"},
              {"e": "to move house", "m": "to start living in a different home", "ex": "We moved house when I was seven.", "tr": "переехать (в другое жильё)"},
              {"e": "to have sentimental value", "m": "to be important because of memories", "ex": "The watch isn't expensive, but it has sentimental value.", "tr": "быть дорогим как память"},
              {"e": "I couldn't do without it", "m": "it is necessary for me", "ex": "My laptop? I couldn't do without it.", "tr": "я без этого не обойдусь"},
              {"e": "to take something for granted", "m": "not to appreciate something because you are so used to it", "ex": "We take clean water for granted.", "tr": "принимать как должное"}
            ] },
            { "type": "vocab", "title": "📣 Values and advertising", "pack": "IELTS: Topic phrases", "items": [
              {"e": "a consumer society", "m": "a society focused on buying things", "ex": "We live in a consumer society.", "tr": "общество потребления"},
              {"e": "to keep up with the latest trends", "m": "to follow what is fashionable", "ex": "Teenagers often try to keep up with the latest trends.", "tr": "следить за модными тенденциями"},
              {"e": "to be bombarded with adverts", "m": "to see far too many advertisements", "ex": "Online we are bombarded with adverts.", "tr": "быть заваленным рекламой"},
              {"e": "to give in to peer pressure", "m": "to do something because friends expect it", "ex": "Some people give in to peer pressure and buy expensive brands.", "tr": "поддаваться давлению сверстников"},
              {"e": "to splash out on something", "m": "to spend a lot of money on something nice", "ex": "I sometimes splash out on good headphones.", "tr": "раскошелиться на что-то"}
            ] },
            { "type": "vocab", "title": "💬 Idioms", "pack": "IELTS: Idioms", "items": [
              {"e": "a home from home", "m": "a place where you feel as comfortable as at home", "ex": "My grandma's flat is a home from home for me.", "tr": "второй дом"},
              {"e": "to cost an arm and a leg", "m": "to be very expensive", "ex": "A flat in the centre costs an arm and a leg.", "tr": "стоить бешеных денег"},
              {"e": "once in a blue moon", "m": "very rarely", "ex": "I go shopping once in a blue moon.", "tr": "очень редко, раз в сто лет"}
            ] }
          ]
        }
      ]
    },
    {
      "id": "i2",
      "date": "2026-12-07",
      "title": "Reading: True / False / Not Given",
      "emoji": "📖",
      "cover": img("m02-reading"),
      "aims": [
        "🎯 Goal: decide True, False or Not Given — and find the proof in the text."
      ],
      "steps": [
        {
          "stage": "warm-up",
          "title": "Warm-up",
          "minutes": 20,
          "image": img("p09-plans-for-december"),
          "imageFit": true,
          "blocks": [
            { "type": "brief", "title": "Speaking Part 1", "items": ["No time to prepare. Answer each question in 2–3 sentences."] },
            {
              "type": "talk",
              "title": "Let’s talk about learning.",
              "items": [
                "Do you enjoy learning new things? (Why?)",
                "What is the last new thing you learned?",
                "Do you prefer learning from a person or from videos? (Why?)",
                "Is there something you would like to learn but haven’t had time for?"
              ]
            },
            {
              "type": "talk",
              "title": "Now let’s talk about teachers.",
              "start": 5,
              "items": [
                "Do you remember your first day at school? (What happened?)",
                "What do you think makes a good teacher?",
                "Do you find it easy to explain things to other people? (Why / Why not?)",
                "Would you like to be a teacher one day? (Why / Why not?)"
              ]
            },
            { "type": "brief", "title": "Speaking Part 2", "items": ["Read the card. You have 1 minute to think and make notes.", "Then talk for 1–2 minutes. Your teacher will not stop you before that."] },
            { "type": "timer", "minutes": 1, "label": "Think: 1 minute" },
            {
              "type": "speak",
              "title": "Describe a person who has taught you something useful.",
              "seconds": 120,
              "plan": ["You should say: who this person is", "what they taught you", "how they taught you", "and explain why it has been useful to you."],
              "phrases": []
            },
            { "type": "list", "title": "Rounding off", "items": ["Do you still see this person often?", "Have you ever taught the same thing to someone else?"] }
          ]
        },
        {
          "stage": "presentation",
          "title": "The IELTS test",
          "minutes": 10,
          "blocks": [
            { "type": "vtable", "title": "🗺 IELTS Academic: four sections", "cols": [
              { "h": "1 · Listening", "lines": ["30 minutes, 40 questions", "4 parts: an everyday conversation, an everyday talk, a study discussion, a lecture", "You hear each recording **once**.", "Forms and notes, multiple choice, matching, maps"] },
              { "h": "2 · Reading", "lines": ["60 minutes, 40 questions", "3 long texts, usually harder one after another", "True / False / Not Given, headings, matching, gaps, multiple choice", "No extra time at the end"] },
              { "h": "3 · Writing", "lines": ["60 minutes, 2 tasks", "Task 1: describe a graph, table, map or process. 150+ words, about 20 minutes", "Task 2: an essay. 250+ words, about 40 minutes", "Task 2 counts twice as much."] },
              { "h": "4 · Speaking", "lines": ["11–14 minutes, with an examiner", "Part 1: questions about you", "Part 2: a card, 1 minute to think, up to 2 minutes to talk", "Part 3: a discussion on the same topic", "It can be before or after the others, even on a different day."] }
            ] },
            { "type": "list", "title": "⚖️ How you are scored", "items": [
              "Each section gets a band from 0 to 9, in steps of 0.5.",
              "Your overall band is the average of the four, rounded to the nearest 0.5."
            ] },
            { "type": "brief", "title": "The whole test, from start to finish", "items": ["Open 1 → 4 in order: from the first Listening question to the last Speaking question.", "You don’t need to answer. Find the parts and the question types."] },
            { "type": "links", "title": "💻 The full official demo · ielts.org", "items": [
              { "href": "https://demo-ielts.inspera.com/player/?assessmentRunId=131012334&context=exam", "label": "1 · Listening: the whole test", "note": "Computer demo · 4 parts, questions 1–40 · with sound" },
              { "href": "https://demo-ielts.inspera.com/player/?assessmentRunId=131013388&context=exam", "label": "2 · Reading: the whole test", "note": "Computer demo · 3 texts, questions 1–40" },
              { "href": "https://demo-ielts.inspera.com/player/?assessmentRunId=131013741&context=exam", "label": "3 · Writing: the whole test", "note": "Computer demo · Task 1 and Task 2" },
              { "href": "https://ielts.org/cdn/ielts-downloadable-assets/ielts-sample-tests/ielts-speaking-sample-tasks-2023.pdf", "label": "4 · Speaking: Parts 1, 2 and 3", "note": "Official sample tasks (PDF): there is no computer demo" }
            ] }
          ]
        },
        {
          "stage": "presentation",
          "title": "True / False / Not Given",
          "minutes": 5,
          "image": img("m09-focus"),
          "blocks": [
            { "type": "list", "title": "📖 One passage, several question types", "items": [
              "Each passage has about 13 questions.",
              "They usually come in 2 or 3 groups of different types, all about **the same text**.",
              "Today: Passage 1 → True / False / Not Given, then sentence endings."
            ] },
            { "type": "vtable", "title": "✅ True / False / Not Given", "cols": [
              { "h": "TRUE", "lines": ["The text says the same thing."] },
              { "h": "FALSE", "lines": ["The text says the opposite."] },
              { "h": "NOT GIVEN", "lines": ["The text says nothing about it."] }
            ] },
            { "type": "list", "title": "🔍 Four steps", "items": [
              "Read the statement. Underline the key words.",
              "Find the place in the text.",
              "Compare the **meaning**, not the words.",
              "Decide: the same, the opposite, or nothing."
            ] }
          ]
        },
        {
          "stage": "practice",
          "title": "Passage 1",
          "minutes": 20,
          "split": true,
          "blocks": [
            { "type": "minitask", "label": "Questions 1–8 · True / False / Not Given", "title": "True / False / Not Given", "task": "i2-tfng", "paras": [0, 1, 2], "items": [1, 2, 3, 4, 5, 6, 7, 8], "source": "IELTS Reading · Passage 1" },
            { "type": "minitask", "label": "Questions 9–14 · Sentence endings", "title": "Matching sentence endings", "task": "i2-endings", "items": [9, 10, 11, 12, 13, 14], "source": "IELTS Reading · Passage 1" }
          ]
        },
        {
          "stage": "production",
          "title": "Discussion",
          "minutes": 5,
          "blocks": [
            { "type": "brief", "title": "Speaking Part 3 · Learning", "items": ["Answer each question: your opinion, a reason, an example."] },
            {
              "type": "talk",
              "title": "Let’s talk about teaching and learning.",
              "items": [
                "Are there any practical skills that schools should spend more time on?",
                "Do you think technology will replace teachers one day? (Why / Why not?)",
                "Why do some adults stop learning new things?",
                "Is it better to learn from your own mistakes or from other people’s advice?",
                "How has the way people learn changed since your parents were young?"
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
            { "type": "minitask", "title": "True / False / Not Given", "task": "i2-tfng2", "paras": [0, 1, 2, 3], "help": HELP_TFNG2, "items": [1, 2, 3, 4, 5, 6, 7, 8], "source": "IELTS Reading · True / False / Not Given" },
            { "type": "minitask", "title": "Words from the texts", "task": "i2-words", "help": HELP_WORDS, "items": [1, 2, 3, 4, 5, 6, 7, 8], "source": "IELTS Reading · Vocabulary" },
            { "type": "links", "title": "🎧 Official Listening practice · ielts.org", "items": [
              { "href": "https://ielts.inspera.com/player/?assessmentRunId=189696078&context=exam#/section/184163671/question/184163670/scorableItem/1", "label": "Listening: note completion", "note": "Real computer test screen · listen once" }
            ] },
            { "type": "brief", "title": "Speaking Part 2 at home", "items": ["Make notes for 1 minute: 5–6 key words.", "Speak for 2 minutes. Record yourself below.", "Listen once and send the recording to your teacher. Write down 3 mistakes you hear."] },
            { "type": "timer", "minutes": 1, "label": "Think: 1 minute" },
            {
              "type": "speak",
              "title": "Describe a place where you go when you want some peace and quiet.",
              "seconds": 120,
              "plan": ["You should say: where it is", "how often you go there", "what you do there", "and explain why it is so peaceful for you."],
              "phrases": []
            },
            { "type": "record", "title": "Part 2 · Record your answer" }
          ]
        },
        {
          "stage": "vocab",
          "extra": true,
          "title": "Vocabulary pack",
          "minutes": 0,
          "blocks": [
            { "type": "vocab", "title": "📚 Learning", "pack": "IELTS: Topic phrases", "items": [
              {"e": "to pick up a skill", "m": "to learn something without formal lessons", "ex": "I picked up basic cooking from my mum.", "tr": "освоить навык между делом"},
              {"e": "to learn something from scratch", "m": "to start from zero", "ex": "I had to learn the guitar from scratch.", "tr": "учить с нуля"},
              {"e": "a steep learning curve", "m": "a lot to learn in a short time", "ex": "Learning to drive was a steep learning curve for me.", "tr": "когда приходится очень быстро многому учиться"},
              {"e": "to get the hang of something", "m": "to begin to understand how to do it", "ex": "It took me a week to get the hang of it.", "tr": "наловчиться, приноровиться"},
              {"e": "to broaden your horizons", "m": "to learn about new things and ideas", "ex": "Travelling really broadens your horizons.", "tr": "расширять кругозор"},
              {"e": "by trial and error", "m": "by trying and learning from mistakes", "ex": "I learned to edit videos by trial and error.", "tr": "методом проб и ошибок"}
            ] },
            { "type": "vocab", "title": "🧑‍🏫 People who teach us", "pack": "IELTS: Topic phrases", "items": [
              {"e": "to have a knack for explaining", "m": "to be naturally good at explaining", "ex": "My aunt has a knack for explaining things simply.", "tr": "уметь здорово объяснять"},
              {"e": "to lead by example", "m": "to show people what to do by doing it", "ex": "Good teachers lead by example.", "tr": "показывать пример своими делами"},
              {"e": "to bring out the best in someone", "m": "to help someone show their strengths", "ex": "She really brings out the best in her students.", "tr": "раскрывать в человеке лучшее"},
              {"e": "a role model", "m": "a person you want to be like", "ex": "My older sister is my role model.", "tr": "пример для подражания"},
              {"e": "to go the extra mile", "m": "to make more effort than necessary", "ex": "He always goes the extra mile to help us.", "tr": "делать больше, чем требуется"}
            ] },
            { "type": "vocab", "title": "🎄 December plans", "pack": "IELTS: Topic phrases", "items": [
              {"e": "to count down the days until something", "m": "to wait excitedly for something", "ex": "I'm already counting down the days until the holidays.", "tr": "считать дни до чего-то"},
              {"e": "to wind down", "m": "to relax after a busy period", "ex": "In December I like to wind down at home.", "tr": "расслабиться, сбавить темп"},
              {"e": "a festive atmosphere", "m": "a happy holiday feeling", "ex": "The whole city has a festive atmosphere.", "tr": "праздничная атмосфера"},
              {"e": "to see the New Year in", "m": "to celebrate the start of the year", "ex": "We usually see the New Year in with family.", "tr": "встречать Новый год"}
            ] },
            { "type": "vocab", "title": "💬 Idioms", "pack": "IELTS: Idioms", "items": [
              {"e": "it suddenly clicked", "m": "I suddenly understood", "ex": "I was lost for weeks, and then it suddenly clicked.", "tr": "и вдруг до меня дошло"},
              {"e": "to learn the ropes", "m": "to learn how a job or activity works", "ex": "It takes a while to learn the ropes.", "tr": "освоить азы дела"},
              {"e": "practice makes perfect", "m": "you improve by doing something often", "ex": "I was terrible at first, but practice makes perfect.", "tr": "повторение — мать учения"},
              {"e": "to hit the books", "m": "to study hard", "ex": "I need to hit the books before the exam.", "tr": "засесть за учебники"}
            ] }
          ]
        }
      ]
    },
    {
      "id": "i3",
      "date": "2026-12-14",
      "title": "Reading: completion tasks",
      "emoji": "🐝",
      "snow": true,
      "cover": img("m03-studying"),
      "aims": [
        "🎯 Goal: find the exact word in the text — and keep True / False / Not Given accurate."
      ],
      "steps": [
        {
          "stage": "warm-up",
          "title": "Warm-up",
          "minutes": 15,
          "blocks": [
            { "type": "brief", "title": "Speaking Part 1", "items": ["No time to prepare. Answer each question in 2–3 sentences."] },
            {
              "type": "talk",
              "title": "Let’s talk about animals.",
              "items": [
                "Are you more of a cat person or a dog person? (Why?)",
                "Did you have a pet when you were a child?",
                "What animals can you see where you live?",
                "Do you enjoy watching programmes about nature? (Why / Why not?)"
              ]
            },
            {
              "type": "talk",
              "title": "Now let’s talk about being outdoors.",
              "start": 5,
              "items": [
                "How often do you spend time in parks or in the countryside?",
                "What do you like doing there?",
                "Is there a natural place you would love to see? (Why?)",
                "Do you think children spend enough time outdoors? (Why / Why not?)"
              ]
            },
            { "type": "brief", "title": "Speaking Part 2", "items": ["Read the card. You have 1 minute to think and make notes.", "Then talk for 1–2 minutes."] },
            { "type": "timer", "minutes": 1, "label": "Think: 1 minute" },
            {
              "type": "speak",
              "title": "Describe an animal that you find interesting.",
              "seconds": 120,
              "plan": ["You should say: what the animal is", "where it lives", "how you found out about it", "and explain why you find it interesting."],
              "phrases": []
            },
            { "type": "list", "title": "Rounding off", "items": ["Would you like to see it in real life?", "Do your friends like this animal too?"] }
          ]
        },
        {
          "stage": "presentation",
          "title": "Completion tasks",
          "minutes": 5,
          "image": img("m08-brain"),
          "blocks": [
            { "type": "list", "title": "✏️ Notes, sentences, tables: fill the gap from the text", "items": [
              "**ONE WORD ONLY** means exactly one word.",
              "Copy the word from the text: same form, same spelling.",
              "Sentence completion follows the order of the text. In notes, tables and summaries the answers may come in a different order."
            ] },
            { "type": "list", "title": "🔍 Four steps", "items": [
              "Read the instruction: how many words?",
              "Underline the key words around the gap.",
              "Guess what is missing: a thing, a place, a number, a describing word?",
              "Find the place, choose the word, read your sentence again."
            ] },
            { "type": "list", "title": "✅ Remember True / False / Not Given", "items": ["The same → TRUE. The opposite → FALSE. Nothing about it → NOT GIVEN."] }
          ]
        },
        {
          "stage": "practice",
          "title": "Passage 1",
          "minutes": 18,
          "split": true,
          "blocks": [
            { "type": "minitask", "label": "Questions 1–7 · Note completion", "title": "Note completion", "task": "i3-notes", "paras": [0, 1, 2, 3, 4, 5, 6], "items": [1, 2, 3, 4, 5, 6, 7], "source": "IELTS Reading · Passage 1" },
            { "type": "minitask", "label": "Questions 8–13 · True / False / Not Given", "title": "True / False / Not Given", "task": "i3-tfng1", "items": [8, 9, 10, 11, 12, 13], "source": "IELTS Reading · Passage 1" }
          ]
        },
        {
          "stage": "practice",
          "title": "Passage 2",
          "minutes": 17,
          "split": true,
          "blocks": [
            { "type": "minitask", "label": "Questions 14–19 · Sentence completion", "title": "Sentence completion", "task": "i3-sent", "paras": [0, 1, 2, 3, 4, 5, 6], "items": [14, 15, 16, 17, 18, 19], "source": "IELTS Reading · Passage 2" },
            { "type": "minitask", "label": "Questions 20–26 · True / False / Not Given", "title": "True / False / Not Given", "task": "i3-tfng2", "items": [20, 21, 22, 23, 24, 25, 26], "source": "IELTS Reading · Passage 2" }
          ]
        },
        {
          "stage": "production",
          "title": "Discussion",
          "minutes": 5,
          "blocks": [
            { "type": "brief", "title": "Speaking Part 3 · Animals", "items": ["Answer each question: your opinion, a reason, an example."] },
            {
              "type": "talk",
              "title": "Let’s talk about animals and people.",
              "items": [
                "Why do so many people keep pets?",
                "Do you think animals should be kept in zoos? (Why / Why not?)",
                "What problems can wild animals cause in cities?",
                "Who should be responsible for protecting endangered species?",
                "How might the relationship between people and animals change in the future?"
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
            { "type": "minitask", "title": "Sentence completion", "task": "i3-home", "paras": [0, 1, 2, 3], "help": HELP_I3, "items": [1, 2, 3, 4, 5, 6, 7], "source": "IELTS Reading · Sentence completion" },
            { "type": "minitask", "title": "Words from the texts", "task": "i3-words", "help": HELP_WORDS3, "items": [1, 2, 3, 4, 5, 6, 7, 8], "source": "IELTS Reading · Vocabulary" },
            { "type": "brief", "title": "Speaking Part 2 at home", "items": ["Make notes for 1 minute: 5–6 key words.", "Speak for 2 minutes. Record yourself below.", "Listen once and send the recording to your teacher."] },
            { "type": "timer", "minutes": 1, "label": "Think: 1 minute" },
            {
              "type": "speak",
              "title": "Describe a time when you saw a wild animal.",
              "seconds": 120,
              "plan": ["You should say: when and where it was", "what animal it was", "what it was doing", "and explain how you felt when you saw it."],
              "phrases": []
            },
            { "type": "record", "title": "Part 2 · Record your answer" }
          ]
        },
        {
          "stage": "vocab",
          "extra": true,
          "title": "Vocabulary pack",
          "minutes": 0,
          "blocks": [
            { "type": "vocab", "title": "🗣 Instead of “I think”, and when you need a moment", "pack": "IELTS: Opinion phrases", "items": [
              {"e": "as far as I'm concerned", "m": "this is my own view", "was": "I think zoos are good.", "ex": "As far as I'm concerned, zoos do more good than harm.", "tr": "что касается меня; на мой взгляд"},
              {"e": "from my point of view", "m": "this is how I see it", "was": "In my opinion, pets teach children responsibility.", "ex": "From my point of view, pets teach children to be responsible.", "tr": "с моей точки зрения"},
              {"e": "I'm convinced that", "m": "I am very sure that", "was": "I think cities need more parks.", "ex": "I'm convinced that cities need more green space.", "tr": "я убеждён(а), что"},
              {"e": "I tend to think that", "m": "I usually feel that", "was": "I think wild animals are better in nature.", "ex": "I tend to think that wild animals are better off in nature.", "tr": "я склонен(на) думать, что"},
              {"e": "it seems to me that", "m": "this is how it looks to me", "was": "I think most people don't take this problem seriously.", "ex": "It seems to me that most people underestimate this problem.", "tr": "мне кажется, что"},
              {"e": "I would argue that", "m": "I want to give a strong opinion with a reason", "was": "I think education is more important than money.", "ex": "I would argue that education matters more than money.", "tr": "я бы утверждал(а), что"},
              {"e": "I'm inclined to agree", "m": "I mostly agree", "was": "I think so too.", "ex": "Some say zoos protect species, and I'm inclined to agree.", "tr": "я склонен(на) согласиться"},
              {"e": "I'm not entirely convinced", "m": "I am not sure this is right", "was": "I don't think zoos are the answer.", "ex": "I'm not entirely convinced that zoos are the answer.", "tr": "я не совсем уверен(а)"},
              {"e": "to a certain extent", "m": "partly, but not completely", "was": "I partly agree.", "ex": "I agree with this idea to a certain extent.", "tr": "до определённой степени"},
              {"e": "that's a tricky one", "m": "this is hard to answer, so I need a moment", "was": "Um… I don't know…", "ex": "That's a tricky one, but I'd say it depends on the age.", "tr": "это непростой вопрос (выиграть время)"}
            ] },
            { "type": "vocab", "title": "🔗 Linking words: instead of “and”, “but”, “so”", "pack": "IELTS: Linking words", "items": [
              {"e": "on the other hand", "m": "to show a different side", "was": "Cities are exciting, but they are noisy.", "ex": "Cities are exciting; on the other hand, they are very noisy.", "tr": "с другой стороны"},
              {"e": "having said that", "m": "however, after what I have just said", "was": "But I wouldn't want to live there.", "ex": "The town is lovely. Having said that, I wouldn't want to live there.", "tr": "тем не менее; при этом"},
              {"e": "in addition to this", "m": "to add one more point", "was": "And also keeping a pet costs money.", "ex": "In addition to this, keeping a pet costs a lot of money.", "tr": "вдобавок к этому"},
              {"e": "what is more", "m": "to add a stronger point", "was": "And also it is good for your health.", "ex": "Walking is fun. What is more, it is good for your health.", "tr": "более того"},
              {"e": "as a result", "m": "to show the result", "was": "So fewer people can have a pet.", "ex": "Prices went up. As a result, fewer people can afford a pet.", "tr": "в результате"},
              {"e": "owing to", "m": "because of (formal)", "was": "Because there is less habitat, many species are in danger.", "ex": "Owing to habitat loss, many species are in danger.", "tr": "из-за; вследствие"},
              {"e": "for instance", "m": "to give an example", "was": "Like, many cities have green roofs.", "ex": "Many cities are greener now. For instance, they have green roofs.", "tr": "например"},
              {"e": "in contrast", "m": "to compare two different things", "was": "Dogs need walks but cats are independent.", "ex": "Dogs need long walks. In contrast, cats are more independent.", "tr": "напротив; в отличие от этого"},
              {"e": "despite this", "m": "even though that is true", "was": "But still many people choose cities.", "ex": "Cities are expensive. Despite this, many people choose to live in them.", "tr": "несмотря на это"},
              {"e": "in the long run", "m": "after a long time; in the future", "was": "Later it will help everyone.", "ex": "In the long run, protecting wildlife benefits everyone.", "tr": "в конечном счёте; в перспективе"},
              {"e": "not only … but also", "m": "to add two good points together", "was": "It is fun and it is good for you.", "ex": "Not only is hiking fun, but it is also good for your health.", "tr": "не только … но и"},
              {"e": "to sum up", "m": "to finish your answer", "was": "So, that's all.", "ex": "To sum up, both sides have some good arguments.", "tr": "подводя итог"}
            ] },
            { "type": "vocab", "title": "⭐ Instead of “important”", "pack": "IELTS: Useful synonyms", "items": [
              {"e": "to play a crucial role in", "m": "to be extremely important for something", "was": "Parks are very important for city life.", "ex": "Parks play a crucial role in city life.", "tr": "играть решающую роль в"},
              {"e": "of vital importance", "m": "absolutely necessary", "was": "Clean water is very important.", "ex": "Clean water is of vital importance to every community.", "tr": "жизненно важный"},
              {"e": "a key factor", "m": "one of the most important things", "was": "Price is very important when you choose a pet.", "ex": "Price is a key factor when people choose a pet.", "tr": "ключевой фактор"},
              {"e": "it is essential to", "m": "it is absolutely necessary to", "was": "It's important to protect natural habitats.", "ex": "It is essential to protect natural habitats.", "tr": "крайне необходимо"}
            ] },
            { "type": "vocab", "title": "⚠️ Instead of “a big problem”", "pack": "IELTS: Useful synonyms", "items": [
              {"e": "a major concern", "m": "a serious worry", "was": "Plastic is a big problem.", "ex": "Plastic pollution is a major concern for many countries.", "tr": "серьёзная проблема; повод для тревоги"},
              {"e": "a growing threat to", "m": "a danger that is getting bigger", "was": "Noise is a big problem for birds.", "ex": "Noise is a growing threat to city birds.", "tr": "растущая угроза для"},
              {"e": "to pose a serious risk", "m": "to be dangerous", "was": "Climate change is a big problem for wildlife.", "ex": "Climate change poses a serious risk to wildlife.", "tr": "представлять серьёзную опасность"},
              {"e": "a significant issue", "m": "a problem that matters a lot", "was": "Traffic is a big problem in my city.", "ex": "Traffic is a significant issue in my city.", "tr": "существенная проблема"}
            ] },
            { "type": "vocab", "title": "👍 Instead of “good”", "pack": "IELTS: Useful synonyms", "items": [
              {"e": "to have a positive effect on", "m": "to make something better", "was": "Being outside is good for your mood.", "ex": "Spending time outdoors has a positive effect on your mood.", "tr": "положительно влиять на"},
              {"e": "to be beneficial for", "m": "to be useful and helpful for", "was": "Walking is good for you.", "ex": "Walking every day is beneficial for your health.", "tr": "быть полезным для"},
              {"e": "a rewarding experience", "m": "an experience that makes you feel happy or proud", "was": "Looking after a puppy is a good experience.", "ex": "Looking after a puppy can be a very rewarding experience.", "tr": "полезный и приносящий удовлетворение опыт"},
              {"e": "an obvious advantage", "m": "a clear good point", "was": "A good thing about a small town is that it's quiet.", "ex": "An obvious advantage of a small town is the peace and quiet.", "tr": "очевидное преимущество"}
            ] },
            { "type": "vocab", "title": "👎 Instead of “bad”", "pack": "IELTS: Useful synonyms", "items": [
              {"e": "to have a negative impact on", "m": "to make something worse", "was": "Cars are bad for the air.", "ex": "Cars have a negative impact on air quality.", "tr": "негативно влиять на"},
              {"e": "to be harmful to", "m": "to damage or hurt", "was": "Plastic is bad for fish.", "ex": "Plastic is harmful to marine life.", "tr": "вредить; быть вредным для"},
              {"e": "a major drawback", "m": "a big disadvantage", "was": "A bad thing about big cities is that they are expensive.", "ex": "A major drawback of big cities is the cost of living.", "tr": "серьёзный недостаток"}
            ] },
            { "type": "vocab", "title": "📈 Instead of “a lot of” and “went up / down”", "pack": "IELTS: Useful synonyms", "items": [
              {"e": "a considerable number of", "m": "quite a large number of", "was": "A lot of people keep exotic pets.", "ex": "A considerable number of people keep exotic pets.", "tr": "значительное число"},
              {"e": "the vast majority of", "m": "almost everyone or almost everything", "was": "Many people prefer a quiet home.", "ex": "The vast majority of people prefer a quiet home.", "tr": "подавляющее большинство"},
              {"e": "a wide range of", "m": "many different kinds of", "was": "The zoo has a lot of different activities.", "ex": "The zoo offers a wide range of activities for children.", "tr": "широкий спектр"},
              {"e": "a sharp increase in", "m": "a very quick rise", "was": "Prices went up fast.", "ex": "There has been a sharp increase in the price of pet food.", "tr": "резкий рост"},
              {"e": "to decline steadily", "m": "to get smaller little by little", "was": "The number of bees went down.", "ex": "The number of wild bees has declined steadily over the years.", "tr": "постепенно сокращаться"}
            ] },
            { "type": "vocab", "title": "🐾 Pets and animals", "pack": "IELTS: Topic phrases", "items": [
              {"e": "to be a dog person", "m": "to like dogs more than other pets", "ex": "I'm definitely a dog person because dogs are so affectionate.", "tr": "быть «собачником»"},
              {"e": "a loyal companion", "m": "a friend who is always with you", "ex": "For my grandad, his dog is a loyal companion.", "tr": "верный спутник"},
              {"e": "to be part of the family", "m": "to be treated like a relative", "ex": "Our cat is very much part of the family.", "tr": "быть членом семьи"},
              {"e": "to have a soft spot for", "m": "to feel special affection for", "ex": "I've always had a soft spot for hedgehogs.", "tr": "питать слабость к"},
              {"e": "in the wild", "m": "living freely in nature", "ex": "I'd love to see dolphins in the wild.", "tr": "в дикой природе"},
              {"e": "to adapt to its surroundings", "m": "to change to suit the place", "ex": "The octopus can quickly adapt to its surroundings.", "tr": "приспосабливаться к окружающей среде"}
            ] },
            { "type": "vocab", "title": "🌿 Being outdoors", "pack": "IELTS: Topic phrases", "items": [
              {"e": "to blow away the cobwebs", "m": "to go outside to feel fresh and awake again", "ex": "A walk by the river helps me blow away the cobwebs.", "tr": "проветрить голову"},
              {"e": "to recharge your batteries", "m": "to get your energy back", "ex": "A walk in the woods helps me recharge my batteries.", "tr": "восстановить силы"},
              {"e": "breathtaking scenery", "m": "extremely beautiful views", "ex": "The mountains offer breathtaking scenery.", "tr": "захватывающие дух пейзажи"},
              {"e": "off the beaten track", "m": "far from where most people go", "ex": "We like places that are off the beaten track.", "tr": "вдали от проторённых дорог"}
            ] },
            { "type": "vocab", "title": "🌍 Big ideas for Part 3", "pack": "IELTS: Topic phrases", "items": [
              {"e": "an endangered species", "m": "a kind of animal that may disappear", "ex": "Giant pandas used to be classed as an endangered species.", "tr": "вид под угрозой исчезновения"},
              {"e": "on the brink of extinction", "m": "very close to disappearing completely", "ex": "Some species of rhino are on the brink of extinction.", "tr": "на грани исчезновения"},
              {"e": "the loss of natural habitat", "m": "the destruction of the places where animals live", "ex": "The main threat is the loss of natural habitat.", "tr": "утрата естественной среды обитания"},
              {"e": "to raise awareness of", "m": "to help people know about a problem", "ex": "Documentaries raise awareness of these problems.", "tr": "привлекать внимание к проблеме"},
              {"e": "to strike a balance between", "m": "to find a fair middle way", "ex": "Cities need to strike a balance between people and wildlife.", "tr": "найти баланс между"}
            ] },
            { "type": "vocab", "title": "💬 Idioms", "pack": "IELTS: Idioms", "items": [
              {"e": "the elephant in the room", "m": "an obvious problem nobody wants to mention", "ex": "Nobody mentioned money at dinner, although it was the elephant in the room.", "tr": "очевидная проблема, о которой молчат"},
              {"e": "to let the cat out of the bag", "m": "to tell a secret by accident", "ex": "My brother let the cat out of the bag about the present.", "tr": "проболтаться"},
              {"e": "to be a guinea pig", "m": "to be the first person something is tested on", "ex": "I'm usually the guinea pig for my sister's new recipes.", "tr": "быть подопытным кроликом"},
              {"e": "to kill two birds with one stone", "m": "to do two things with one action", "ex": "Walking the dog kills two birds with one stone: exercise and fresh air.", "tr": "убить двух зайцев одним выстрелом"}
            ] }
          ]
        }
      ]
    },
    {
      "id": "i4",
      "date": "2026-12-21",
      "title": "Reading: matching headings",
      "emoji": "🚦",
      "cover": img("m07-morning"),
      "aims": [
        "🎯 Goal: find the main idea of a paragraph and match it with the right heading — then find the paragraph that holds a given piece of information."
      ],
      "steps": [
        {
          "stage": "warm-up",
          "title": "Warm-up",
          "minutes": 8,
          "blocks": [
            {
              "type": "brief",
              "title": "Speaking Part 1",
              "items": [
                "No time to prepare. Answer each question in 2–3 sentences."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s talk about transport.",
              "items": [
                "How do you usually get to school or to your lessons?",
                "Do you prefer travelling by car, by bus or by train? (Why?)",
                "Is there a lot of traffic where you live?"
              ]
            },
            {
              "type": "brief",
              "title": "Speaking Part 2",
              "items": [
                "Read the card. You have 1 minute to think and make notes.",
                "Then talk for 1–2 minutes."
              ]
            },
            {
              "type": "timer",
              "minutes": 1,
              "label": "Think: 1 minute"
            },
            {
              "type": "speak",
              "title": "Describe a journey that you remember well.",
              "seconds": 120,
              "plan": [
                "You should say: where you went",
                "how you travelled",
                "who you were with",
                "and explain why you remember this journey."
              ],
              "phrases": []
            }
          ]
        },
        {
          "stage": "feedback",
          "title": "Last week, differently",
          "minutes": 5,
          "blocks": [
            {
              "type": "brief",
              "title": "🔁 Say it better",
              "items": [
                "Say each sentence again at IELTS level: change the **bold** words. Use the phrases from last week’s Vocabulary pack (Section 7).",
                "Try first — then open the ideas."
              ]
            },
            {
              "type": "talk",
              "title": "Make these sentences stronger.",
              "items": [
                "“**I think** animals shouldn’t be kept in zoos.”",
                "“Protecting wild animals is **very important**.”",
                "“Cutting down forests is **a big problem** for many species.”",
                "“Having a dog is **good** for your health.”",
                "“Plastic rubbish is **bad** for birds.”",
                "“**A lot of** people in my city keep cats.”",
                "“The number of bees **went down**.”",
                "“Dogs are **great company**, **but** they need a lot of time.”"
              ]
            },
            {
              "type": "reveal",
              "label": "Some ideas",
              "text": "1. From my point of view, animals shouldn’t be kept in zoos. / 2. It is essential to protect wild animals. / 3. Cutting down forests is a growing threat to many species. / 4. Having a dog has a positive effect on your health. / 5. Plastic rubbish is harmful to birds. / 6. A large number of people in my city keep cats. / 7. The number of bees has declined. / 8. Dogs are loyal companions. On the other hand, they need a lot of time."
            },
            {
              "type": "brief",
              "title": "🎲 Last week’s words",
              "items": [
                "Spin, say one true sentence with the word, then spin again — as many times as the time allows."
              ]
            },
            {
              "type": "roulette",
              "seconds": 30,
              "items": [
                "**instinctive** — What do you do instinctively, without thinking?",
                "**pinpoint** — Pinpoint the moment when you decided to prepare for IELTS.",
                "**habitats** — Choose an animal and describe its natural habitat.",
                "**drown out** — What sounds drown out other sounds where you live?",
                "**sharply** — What has gone up or down sharply recently? (prices, temperature…)",
                "**imitation** — Have you ever learned something by imitation?",
                "**inherited** — What did you inherit from your parents: looks, a talent, a habit?",
                "**clinging** — What kind of smell clings to your clothes after cooking or a trip?"
              ]
            },
            {
              "type": "list",
              "title": "🎧 Your own voice",
              "items": [
                "Open your Part 2 recording from 14 December (Homework → Record) and listen for 30 seconds.",
                "Choose one sentence you can say better — and say it again now."
              ]
            }
          ]
        },
        {
          "stage": "presentation",
          "title": "Headings and information",
          "minutes": 5,
          "image": "media/memes/u01-signpost.jpg",
          "blocks": [
            {
              "type": "list",
              "title": "🧭 Two task types",
              "items": [
                "**Matching headings:** every paragraph has one main idea. Choose the heading that fits the **whole** paragraph. There are more headings than paragraphs, and each heading is used once.",
                "**Matching information:** you get a piece of information and find the paragraph that contains it. A letter can be used more than once, and the order is not the order of the text."
              ]
            },
            {
              "type": "list",
              "title": "🔍 Headings: four steps",
              "items": [
                "Skim the whole text for 2–3 minutes. Look at the list of headings: the words will be paraphrased, not copied.",
                "Read the first and the last sentence of the paragraph: the main idea is often there.",
                "Choose the heading that covers the whole paragraph, not one detail. Unknown words are rarely needed.",
                "Start with the easy ones. Leave the hard ones for last."
              ]
            },
            {
              "type": "list",
              "title": "🔎 Information: look for the idea",
              "items": [
                "Read one paragraph, then look through all the information points: does this paragraph contain any of them?",
                "Look for the idea, not for the same words. If you cannot find it quickly, move on and come back."
              ]
            },
            {
              "type": "list",
              "title": "⚠️ Traps",
              "items": [
                "The same word is not the same idea: a paragraph can mention a word from a heading without being about it.",
                "One detail is not the main idea. Ask: what is the whole paragraph about?"
              ]
            },
            {
              "type": "list",
              "title": "✅ The official example",
              "items": [
                "In the first task, Section E is the example: it is about poor countries, so its heading is vi “The effects of government policy in poor countries”."
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Passage 1",
          "minutes": 14,
          "split": true,
          "blocks": [
            {
              "type": "minitask",
              "label": "Questions 1–5 · Matching headings",
              "title": "Matching headings",
              "task": "i4-head1",
              "paras": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13
              ],
              "items": [
                1,
                2,
                3,
                4,
                5
              ],
              "source": "© UCLES 2009 · Cambridge English · IELTS Academic Reading Task Type 5 (Matching Headings), Sample Task · used without alteration for classroom use"
            },
            {"type": "vocab", "title": "📚 Useful words from Passage 6", "pack": "IELTS: Words from texts", "items": [{"e": "to go hand in hand", "m": "to be closely connected and happen together", "ex": "Economic growth and a clean environment can go hand in hand.", "tr": "идти рука об руку"}, {"e": "a vested interest", "m": "a strong personal reason to want something to stay the same, because you gain from it", "ex": "Many companies have a vested interest in keeping fuel cheap.", "tr": "корыстная заинтересованность"}, {"e": "to scrap a policy", "m": "to stop or cancel a plan or a system", "ex": "The city decided to scrap its plan for a new motorway.", "tr": "отказаться от политики, отменить"}, {"e": "to drive up prices", "m": "to make prices go higher", "ex": "Cheap loans can drive up the price of land.", "tr": "поднимать цены"}, {"e": "to diversify", "m": "to start doing several different things instead of only one", "ex": "Many farmers diversified and began to offer tourism as well.", "tr": "разнообразить деятельность"}, {"e": "sustainable in the long run", "m": "able to continue for a long time without causing harm", "ex": "Short-term profit is not sustainable in the long run.", "tr": "устойчивый в долгосрочной перспективе"}]}
          ]
        },
        {
          "stage": "practice",
          "title": "Passage 2",
          "minutes": 11,
          "split": true,
          "blocks": [
            {
              "type": "minitask",
              "label": "Questions 14–19 · Matching information",
              "title": "Matching information",
              "task": "i4-info",
              "paras": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7
              ],
              "items": [
                14,
                15,
                16,
                17,
                18,
                19
              ],
              "source": "© UCLES 2009 · Cambridge English · IELTS Academic Reading Task Type 4 (Matching Information), Sample Task · used without alteration for classroom use"
            },
            {"type": "vocab", "title": "📚 Useful words from Passage 7", "pack": "IELTS: Words from texts", "items": [{"e": "to give rise to", "m": "to cause something to happen or to exist", "ex": "Rapid growth in car use has given rise to serious pollution.", "tr": "порождать, вызывать"}, {"e": "excessive levels of", "m": "much more than is necessary or acceptable", "ex": "Some old buses produce excessive levels of smoke.", "tr": "чрезмерный уровень"}, {"e": "to be locked into", "m": "to be unable to change a way of doing something", "ex": "Many cities are locked into car-based planning.", "tr": "быть «привязанным» к чему-то"}, {"e": "in terms of", "m": "when you consider one particular aspect of something", "ex": "In terms of cost, trains are cheaper for society.", "tr": "с точки зрения; в плане"}, {"e": "to be blessed with", "m": "to be lucky to have something good", "ex": "Few cities are blessed with enough money to rebuild their centres.", "tr": "быть наделённым, повезло иметь"}, {"e": "to predominate", "m": "to be the most common or the strongest", "ex": "In small towns, private cars predominate.", "tr": "преобладать"}]}
          ]
        },
        {
          "stage": "practice",
          "title": "Grammar",
          "minutes": 12,
          "blocks": [
              {
                "type": "list",
                "title": "🧭 Four conditionals (no mixing today)",
                "items": [
                  "**Zero** — if + present, present: always true. “If traffic is heavy, every journey takes longer.”",
                  "**First** — if + present, will + verb: a real possibility. “If the city builds more cycle lanes, more people will cycle.”",
                  "**Second** — if + past simple, would + verb: unlikely or imaginary now. “If petrol were free, everyone would drive.” (After if: I / he / she / it **were**.)",
                  "**Third** — if + past perfect, would have + past participle: an imaginary past. “If the metro had opened earlier, fewer people would have bought cars.”"
                ]
              },
              {
                "type": "list",
                "title": "🔍 Which one? Ask yourself",
                "items": [
                  "Is it always true? → **zero**.",
                  "Is it real and possible? → **first**. (Also: unless / as long as / provided that + present.)",
                  "Is it unlikely or imaginary now? → **second**.",
                  "Is it about a past that cannot change? → **third**.",
                  "Mixed conditionals (second + third) are not for today."
                ]
              },
              {
                "type": "minitask",
                "label": "Conditionals",
                "title": "Conditionals",
                "task": "i4-gram",
                "items": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6,
                  7,
                  8,
                  9,
                  10
                ],
                "source": "Grammar"
              },
              {
                "type": "talk",
                "title": "Now say it. Use if.",
                "items": [
                  "If you were the mayor of your city, what would you change about transport?",
                  "What will happen to the air in big cities if everyone keeps driving?",
                  "Think of a journey that went wrong. What would you do differently?"
                ]
              },
              {
                "type": "list",
                "title": "⚠️ Typical mistakes",
                "items": [
                  "✗ If I will have time, I will help. → ✓ If I have time, I will help.",
                  "✗ If I would be you, I would go. → ✓ If I were you, I would go.",
                  "✗ If I had known, I would help. → ✓ If I had known, I would have helped."
                ]
              }
            ]
        },
        {
          "stage": "production",
          "title": "Discussion",
          "minutes": 5,
          "blocks": [
            {
              "type": "brief",
              "title": "Speaking Part 3 · Transport and the environment",
              "items": [
                "Answer each question: your opinion, a reason, an example."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s talk about transport and the environment.",
              "items": [
                "Why do so many people prefer to travel by car?",
                "What could cities do to reduce traffic? (Why would it work?)",
                "Do you think governments should make petrol and diesel more expensive? (Why / Why not?)",
                "How has transport changed in your country in the last fifty years?",
                "What do you think travelling will be like in the future?"
              ]
            },
            {
              "type": "list",
              "title": "🏁 Today you can",
              "items": [
                "match a heading with a paragraph: main idea, first and last sentence;",
                "find the paragraph that contains a given piece of information;",
                "use the four conditionals: zero, first, second and third (if + tense, will / would / would have);",
                "say it better: crucial role, major concern, on the other hand…",
                "use new words and phrases from the texts (save them in My words with ＋)."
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
            {
              "type": "minitask",
              "title": "Matching headings",
              "task": "i4-headhome",
              "paras": [
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13
              ],
              "help": HELP_ROB4,
              "items": [
                27,
                28,
                29,
                30,
                31,
                32
              ],
              "source": "© UCLES 2009 · Cambridge English · IELTS General Training Reading Task Type 5 (Matching Headings), Sample Task · used without alteration for classroom use"
            },
            {
              "type": "minitask",
              "title": "Words from the texts",
              "task": "i4-words",
              "help": HELP_WORDS4,
              "items": [
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8
              ],
              "source": "IELTS Reading · Vocabulary (words from Passages 1 and 2)"
            },
            {
              "type": "brief",
              "title": "Speaking Part 2 at home",
              "items": [
                "Make notes for 1 minute: 5–6 key words.",
                "Speak for 2 minutes. Record yourself below.",
                "Listen once and send the recording to your teacher."
              ]
            },
            {
              "type": "timer",
              "minutes": 1,
              "label": "Think: 1 minute"
            },
            {
              "type": "speak",
              "title": "Describe a time when your journey was delayed.",
              "seconds": 120,
              "plan": [
                "You should say: where you were going",
                "what caused the delay",
                "what you did while you waited",
                "and explain how you felt about it."
              ],
              "phrases": []
            },
            {
              "type": "record",
              "title": "Part 2 · Record your answer"
            }
          ]
        },
        {
          "stage": "vocab",
          "extra": true,
          "title": "Vocabulary pack",
          "minutes": 0,
          "blocks": [
            {
              "type": "vocab",
              "title": "🔗 Linking words: more ways to connect ideas",
              "pack": "IELTS: Linking words",
              "items": [
                {
                  "e": "for this reason",
                  "m": "to give the result of what you just said",
                  "was": "So many cities have traffic problems.",
                  "ex": "Car use keeps growing. For this reason, many cities struggle with traffic.",
                  "tr": "по этой причине"
                },
                {
                  "e": "as a consequence",
                  "m": "as a result (more formal)",
                  "was": "So their streets are too narrow for cars.",
                  "ex": "Old cities were built for horses. As a consequence, their streets are too narrow for cars.",
                  "tr": "вследствие этого"
                },
                {
                  "e": "even so",
                  "m": "but, although that is true",
                  "was": "But more people are buying them.",
                  "ex": "Electric cars are expensive. Even so, more people are buying them.",
                  "tr": "тем не менее"
                },
                {
                  "e": "provided that",
                  "m": "only if",
                  "was": "Public transport will attract passengers if it is cheap and frequent.",
                  "ex": "Public transport will attract passengers, provided that it is cheap and frequent.",
                  "tr": "при условии, что"
                },
                {
                  "e": "as long as",
                  "m": "only if; on condition that",
                  "was": "I am happy to cycle if the road is safe.",
                  "ex": "I am happy to cycle as long as the road is safe.",
                  "tr": "при условии, что; пока"
                },
                {
                  "e": "to ensure that",
                  "m": "to make sure that something happens",
                  "was": "Governments can tax fuel so drivers pay for the damage.",
                  "ex": "Governments can tax fuel to ensure that drivers pay for the damage they cause.",
                  "tr": "обеспечить, чтобы; убедиться, что"
                },
                {
                  "e": "in the same way",
                  "m": "to show that two things are alike",
                  "was": "And factories harm rivers and lakes too.",
                  "ex": "Cars pollute the air. In the same way, factories harm rivers and lakes.",
                  "tr": "точно так же"
                },
                {
                  "e": "on top of that",
                  "m": "to add one more, often negative, point (informal)",
                  "was": "And they are often late.",
                  "ex": "Buses are slow. On top of that, they are often late.",
                  "tr": "вдобавок ко всему"
                },
                {
                  "e": "in other words",
                  "m": "to explain something again, more simply",
                  "was": "I mean, people should walk or cycle more.",
                  "ex": "Cities need fewer cars. In other words, people should walk, cycle or use public transport more.",
                  "tr": "другими словами"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "🧾 Reporting what research shows",
              "pack": "IELTS: Useful synonyms",
              "items": [
                {
                  "e": "research suggests that",
                  "m": "studies give a hint, but not final proof",
                  "was": "Research says that cycling to work is good for mental health.",
                  "ex": "Research suggests that cycling to work improves mental health.",
                  "tr": "исследования позволяют предположить, что"
                },
                {
                  "e": "evidence suggests a link between",
                  "m": "results hint that two things are connected",
                  "was": "Traffic fumes and asthma are connected, I think.",
                  "ex": "Evidence suggests a link between traffic fumes and asthma.",
                  "tr": "данные указывают на связь между"
                },
                {
                  "e": "to be associated with",
                  "m": "to be connected with",
                  "was": "Heavy traffic is connected with more stress.",
                  "ex": "Heavy traffic is associated with higher levels of stress.",
                  "tr": "быть связанным с"
                },
                {
                  "e": "to contribute to",
                  "m": "to be one of the causes of",
                  "was": "Heavy traffic causes air pollution in big cities.",
                  "ex": "Heavy traffic contributes to air pollution in big cities.",
                  "tr": "способствовать"
                },
                {
                  "e": "to lead to",
                  "m": "to cause something to happen later",
                  "was": "Cheap fuel makes more cars appear on the road.",
                  "ex": "Cheap fuel can lead to more cars on the road.",
                  "tr": "приводить к"
                },
                {
                  "e": "to point out that",
                  "m": "to mention an important fact",
                  "was": "Experts say that cars are only one source of pollution.",
                  "ex": "Experts point out that cars are only one source of pollution.",
                  "tr": "указывать на то, что"
                },
                {
                  "e": "it is widely believed that",
                  "m": "most people think that",
                  "was": "Many people think that electric cars solve the pollution problem.",
                  "ex": "It is widely believed that electric cars solve the pollution problem, but this is only partly true.",
                  "tr": "широко распространено мнение, что"
                },
                {
                  "e": "according to",
                  "m": "as reported by; based on what someone says",
                  "was": "I read that car use is growing faster than technology can reduce emissions.",
                  "ex": "According to the report, car use is growing faster than technology can reduce emissions.",
                  "tr": "согласно"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "🚗 Transport and the environment",
              "pack": "IELTS: Topic phrases",
              "items": [
                {
                  "e": "to commute to work",
                  "m": "to travel regularly between home and work",
                  "ex": "Millions of people commute to work by train every day.",
                  "tr": "ездить на работу"
                },
                {
                  "e": "to be stuck in traffic",
                  "m": "to be unable to move because of heavy traffic",
                  "ex": "I was stuck in traffic for over an hour.",
                  "tr": "застрять в пробке"
                },
                {
                  "e": "to cut down on car use",
                  "m": "to use cars less",
                  "ex": "The city wants people to cut down on car use.",
                  "tr": "сократить использование автомобилей"
                },
                {
                  "e": "to reduce carbon emissions",
                  "m": "to produce less carbon dioxide",
                  "ex": "Electric buses help to reduce carbon emissions.",
                  "tr": "сократить выбросы углерода"
                },
                {
                  "e": "a reliable public transport network",
                  "m": "buses and trains that run on time and go everywhere",
                  "ex": "A reliable public transport network encourages people to leave their cars at home.",
                  "tr": "надёжная сеть общественного транспорта"
                },
                {
                  "e": "urban sprawl",
                  "m": "cities spreading out into the countryside",
                  "ex": "Urban sprawl forces many families to buy a second car.",
                  "tr": "неконтролируемое разрастание городов"
                },
                {
                  "e": "air quality",
                  "m": "how clean or polluted the air is",
                  "ex": "Air quality in the city centre has improved.",
                  "tr": "качество воздуха"
                },
                {
                  "e": "to rely on cars",
                  "m": "to need cars in order to live normally",
                  "ex": "In many suburbs, people have to rely on cars.",
                  "tr": "зависеть от автомобилей"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "💬 Idioms",
              "pack": "IELTS: Idioms",
              "items": [
                {
                  "e": "to hit the road",
                  "m": "to start a journey",
                  "ex": "We hit the road at six in the morning.",
                  "tr": "отправиться в путь"
                },
                {
                  "e": "to take the scenic route",
                  "m": "to choose a longer way because it is more beautiful",
                  "ex": "We took the scenic route along the coast.",
                  "tr": "поехать живописной дорогой"
                },
                {
                  "e": "to be in the fast lane",
                  "m": "to live or work at a fast, busy pace",
                  "ex": "She is in the fast lane: two jobs and a degree.",
                  "tr": "жить в быстром темпе"
                },
                {
                  "e": "a bumpy ride",
                  "m": "a difficult period, or a journey with problems",
                  "ex": "It has been a bumpy ride, but we got there in the end.",
                  "tr": "непростой путь"
                },
                {
                  "e": "to miss the boat",
                  "m": "to be too late to take an opportunity",
                  "ex": "If you don’t apply now, you will miss the boat.",
                  "tr": "упустить момент"
                },
                {
                  "e": "back to square one",
                  "m": "back at the beginning after a failure",
                  "ex": "The plan failed, so we were back to square one.",
                  "tr": "вернуться к началу"
                },
                {
                  "e": "the end of the road",
                  "m": "the point where something finishes",
                  "ex": "For that old car it was the end of the road.",
                  "tr": "конец пути"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "i5",
      "date": "2026-12-28",
      "title": "Christmas: games, stories and plans",
      "emoji": "🎄",
      "cover": "media/memes/u02-christmas-bows.jpg",
      "aims": [
        "🎯 Goal: have fun and talk a lot: play games, tell stories and look into your 2027."
      ],
      "steps": [
        {
          "stage": "warm-up",
          "title": "Warm-up",
          "minutes": 6,
          "image": "media/memes/u02-christmas-bows.jpg",
          "blocks": [
            {
              "type": "brief",
              "title": "☕ Let’s chat",
              "items": [
                "No right or wrong answers. Just chat and have fun."
              ]
            },
            {
              "type": "talk",
              "title": "Tell me…",
              "items": [
                "What is your favourite thing about the winter holidays?",
                "If you could eat only one food during the whole holiday, what would it be?",
                "What is the best present you have ever got?",
                "How are you going to spend the New Year?"
              ]
            }
          ]
        },
        {
          "stage": "feedback",
          "title": "Last week’s words",
          "minutes": 5,
          "blocks": [
            {
              "type": "brief",
              "title": "🎲 Spin and talk",
              "items": [
                "Spin a card and answer the question. Use the word in your answer! Then spin again, as many times as the time allows."
              ]
            },
            {
              "type": "roulette",
              "seconds": 30,
              "items": [
                "**subsidise** — Should governments subsidise public transport? Why / Why not?",
                "**exacerbate** — What can exacerbate stress before an exam?",
                "**contaminate** — How can big celebrations contaminate the environment? (rubbish, fireworks…)",
                "**diminish** — Is there something that has diminished in importance in your life?",
                "**congestion** — Where is there always congestion in your city before the holidays?",
                "**afflicted** — Which problem afflicts big cities the most?",
                "**depletion** — Which resources are used up during the holidays? Talk about the depletion of one of them.",
                "**surpass** — What has surpassed your expectations this year?"
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Two truths and a lie",
          "minutes": 10,
          "blocks": [
            {
              "type": "brief",
              "title": "🎭 How to play",
              "items": [
                "Say three sentences about yourself: two are true, one is a lie.",
                "The other player asks one question about each sentence, then guesses the lie.",
                "Then change roles. Make the lie sound as true as you can!"
              ]
            },
            {
              "type": "list",
              "title": "Starters",
              "items": [
                "I **once** … / I **have never** … / I **can** …",
                "**Last year** I … / **This year** I (visited / tried / learned) … for the first time.",
                "My **favourite** … is … / I am **afraid of** …"
              ]
            },
            {
              "type": "brief",
              "title": "🎲 No ideas? Spin for a topic",
              "items": [
                "Spin once for each of your three sentences. Use the topic for a true story or a clever lie."
              ]
            },
            {
              "type": "roulette",
              "seconds": 20,
              "items": [
                "Something you ate",
                "A place you visited",
                "An animal",
                "A skill you have",
                "Something you broke or lost",
                "A person you met",
                "A film, a song or a game",
                "Something scary",
                "Something you won",
                "Something you have never done",
                "Something from your childhood",
                "A strange thing in your bag or room"
              ]
            },
            {
              "type": "timer",
              "minutes": 2,
              "label": "Your turn: 2 minutes"
            },
            {
              "type": "list",
              "title": "🎮 More games of this kind",
              "items": [
                "**Never have I ever…** Say something you have never done. If the other player has done it, they say “I have!”",
                "**Fact or fib?** Tell a short story for 30 seconds. The other player says: true story or fib?",
                "**Lie detector.** Tell a story from your holidays with one invented detail. The other player asks three questions and finds it."
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Awards of 2026",
          "minutes": 7,
          "blocks": [
            {
              "type": "brief",
              "title": "🏆 And the winner is…",
              "items": [
                "Spin for an award, then talk for one minute: what happened, why it was special, how you felt."
              ]
            },
            {
              "type": "roulette",
              "seconds": 60,
              "items": [
                "**The best moment of 2026** — What happened?",
                "**The biggest surprise** — What did you not expect?",
                "**The best thing you ate or cooked** — Describe it. Would you eat it again?",
                "**The funniest moment** — What made you laugh?",
                "**The best song, video or show** — Why is it so good?",
                "**The best place you visited** — What was special about it?",
                "**The best gift you gave or got** — Tell the story.",
                "**The person you are grateful to** — Why?"
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Explain without saying",
          "minutes": 8,
          "blocks": [
            {
              "type": "brief",
              "title": "🙊 Don’t say the word!",
              "items": [
                "Spin a card. Only the person who explains looks at the card: the other player must not see it!",
                "Explain the word without saying it, and without the three forbidden words. Your partner guesses. Fastest guess wins a point!"
              ]
            },
            {
              "type": "roulette",
              "seconds": 45,
              "items": [
                "**a present** — don’t say: gift, wrap, box",
                "**fireworks** — don’t say: sky, bang, night",
                "**a snowman** — don’t say: cold, carrot, hat",
                "**a countdown** — don’t say: numbers, ten, midnight",
                "**hot chocolate** — don’t say: drink, cocoa, sweet",
                "**a Christmas jumper** — don’t say: sweater, wear, warm",
                "**a candle** — don’t say: fire, light, wax",
                "**a New Year’s resolution** — don’t say: promise, January, goal",
                "**a gingerbread man** — don’t say: biscuit, cookie, sweet",
                "**a sleigh** — don’t say: Santa, snow, horse"
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Emoji stories",
          "minutes": 6,
          "blocks": [
            {
              "type": "brief",
              "title": "😎 Tell the story",
              "items": [
                "Spin to get three emojis. Make up a short, funny story that uses all three, in the right order."
              ]
            },
            {
              "type": "roulette",
              "seconds": 45,
              "items": [
                "🎁 → 😱 → 🐶",
                "✈️ → 🏖️ → 🦀",
                "🍕 → 🌧️ → 🚲",
                "🎄 → 🐱 → 💥",
                "🕰️ → 🎆 → 🏃",
                "📱 → 🔍 → 😂",
                "🎂 → 🕯️ → 🌬️",
                "🐙 → 🎩 → ✨"
              ]
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Would you rather",
          "minutes": 9,
          "blocks": [
            {
              "type": "brief",
              "title": "🤔 Choose and explain why",
              "items": [
                "Look, choose, and say why. Make it funny if you can.",
                "“If I had to choose, I would … because …”"
              ]
            },
            {
              "type": "pics",
              "items": [
                {
                  "src": "media/memes/u03-tree-presents.jpg",
                  "ask": "Would you rather have a cosy evening at home like this on New Year’s Eve, or go to a big noisy party?"
                },
                {
                  "src": "media/memes/u04-festive-table.jpg",
                  "ask": "Would you rather cook a dinner like this for ten guests, or have someone else cook it and then wash up for ever?"
                },
                {
                  "src": "media/memes/u05-fireworks.jpg",
                  "ask": "Would you rather watch fireworks from a boat on the river, or from your warm window with hot chocolate?"
                }
              ]
            },
            {
              "type": "roulette",
              "seconds": 45,
              "items": [
                "Would you rather give a present you made yourself or a present you bought?",
                "Would you rather travel abroad for the holidays or stay at home?",
                "Would you rather know everything about 2027 or be surprised?",
                "Would you rather have a month of holiday every year or one very long holiday every five years?",
                "Would you rather get one wish for yourself or one wish for the world?",
                "Would you rather live in a very big city or a quiet village?",
                "Would you rather have lived a hundred years ago or live a hundred years from now?",
                "Would you rather have a pet dragon or a pet unicorn?"
              ]
            },
            {
              "type": "talk",
              "title": "Your turn to ask.",
              "items": [
                "Make your own “Would you rather…?” question for your teacher."
              ]
            }
          ]
        },
        {
          "stage": "production",
          "title": "Plans for 2027",
          "minutes": 9,
          "blocks": [
            {
              "type": "list",
              "title": "🔮 Let’s look into 2027",
              "items": [
                "I’m **planning to**… / I’m **hoping to**… / I’d **like to**…",
                "I’m **looking forward to** + -ing: I’m looking forward to travelling.",
                "**Fingers crossed!** (informal) means: I hope it will happen."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s talk about next year.",
              "items": [
                "Imagine it is 31 December 2027. What is the best thing that happened to you this year?",
                "Say three newspaper headlines about your year. (“Varya wins…”, “Varya finally finds…”)",
                "What is one small new habit you want to start?",
                "Where would you go if all the tickets in the world were free?",
                "What would you like to learn just for fun?"
              ]
            },
            {
              "type": "list",
              "title": "🏁 Today you",
              "items": [
                "told true stories and clever lies;",
                "explained words without saying them;",
                "made up stories from emojis;",
                "chose between crazy options and said why;",
                "looked into your 2027. Next: the pack, and the New Year wheel 🎡."
              ]
            }
          ]
        },
        {
          "stage": "vocab",
          "extra": true,
          "title": "Vocabulary pack",
          "minutes": 0,
          "blocks": [
            {
              "type": "vocab",
              "title": "🎄 Celebrations and plans",
              "pack": "IELTS: Topic phrases",
              "items": [
                {
                  "e": "to get together",
                  "m": "to meet socially, usually in a group",
                  "ex": "Our whole family gets together on New Year’s Eve.",
                  "tr": "собираться вместе"
                },
                {
                  "e": "to catch up with someone",
                  "m": "to talk to someone you have not seen for a long time and hear their news",
                  "ex": "I want to catch up with my cousins during the holidays.",
                  "tr": "наверстать общение, узнать новости"
                },
                {
                  "e": "to take part in",
                  "m": "to be involved in an activity or an event",
                  "ex": "Everyone in our street takes part in the New Year party.",
                  "tr": "участвовать в"
                },
                {
                  "e": "a family tradition",
                  "m": "something a family does in the same way every year",
                  "ex": "Watching the same film is our family tradition.",
                  "tr": "семейная традиция"
                },
                {
                  "e": "to exchange gifts",
                  "m": "to give a present and receive one in return",
                  "ex": "We exchange gifts on the first of January.",
                  "tr": "обмениваться подарками"
                },
                {
                  "e": "to make a resolution",
                  "m": "to promise yourself to do something better, often at New Year",
                  "ex": "I made a resolution to read more books.",
                  "tr": "дать новогоднее обещание"
                },
                {
                  "e": "to look forward to",
                  "m": "to feel happy about something that will happen",
                  "ex": "I’m looking forward to the holidays.",
                  "tr": "ждать с нетерпением"
                },
                {
                  "e": "fingers crossed",
                  "m": "an informal way to say that you hope for good luck",
                  "ex": "I have my exam tomorrow. Fingers crossed!",
                  "tr": "держать кулаки"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "💬 Stronger describing words",
              "pack": "IELTS: Useful synonyms",
              "items": [
                {
                  "e": "to be delighted with",
                  "m": "to be very pleased about something",
                  "was": "I was very happy with my present.",
                  "ex": "I was delighted with my present.",
                  "tr": "быть в восторге от"
                },
                {
                  "e": "to be worn out",
                  "m": "to feel extremely tired",
                  "was": "After the party I was very tired.",
                  "ex": "After the party I was worn out.",
                  "tr": "быть без сил, вымотанным"
                },
                {
                  "e": "a memorable occasion",
                  "m": "an event that you remember for a long time",
                  "was": "My birthday was a good day.",
                  "ex": "My birthday was a memorable occasion.",
                  "tr": "памятное событие"
                },
                {
                  "e": "to burst out laughing",
                  "m": "to suddenly start to laugh a lot",
                  "was": "We laughed a lot when the cat jumped on the table.",
                  "ex": "We burst out laughing when the cat jumped on the table.",
                  "tr": "расхохотаться"
                },
                {
                  "e": "a stunning view",
                  "m": "a view so beautiful that it surprises you",
                  "was": "From the hill there was a very beautiful view of the fireworks.",
                  "ex": "From the hill there was a stunning view of the fireworks.",
                  "tr": "потрясающий вид"
                },
                {
                  "e": "to be generous with",
                  "m": "to be happy to give a lot of something",
                  "was": "My grandfather gives me a lot of his time.",
                  "ex": "My grandfather is generous with his time.",
                  "tr": "щедро делиться чем-то"
                },
                {
                  "e": "an unforgettable experience",
                  "m": "something you will never forget",
                  "was": "The trip to the mountains was an experience I will never forget.",
                  "ex": "The trip to the mountains was an unforgettable experience.",
                  "tr": "незабываемый опыт"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "🧭 Telling a story: linking phrases",
              "pack": "IELTS: Linking words",
              "items": [
                {
                  "e": "to begin with",
                  "m": "at the start, first of all",
                  "was": "First, we decorated the tree.",
                  "ex": "To begin with, we decorated the tree.",
                  "tr": "для начала, сначала"
                },
                {
                  "e": "after a while",
                  "m": "when some time had passed",
                  "was": "Then, the music started.",
                  "ex": "After a while, the music started.",
                  "tr": "через некоторое время"
                },
                {
                  "e": "as soon as",
                  "m": "immediately when",
                  "was": "When I arrived, everybody said hello.",
                  "ex": "As soon as I arrived, everybody said hello.",
                  "tr": "как только"
                },
                {
                  "e": "in the end",
                  "m": "after everything, finally",
                  "was": "Finally, we went home at two in the morning.",
                  "ex": "In the end, we went home at two in the morning.",
                  "tr": "в конце концов"
                },
                {
                  "e": "what made it special was",
                  "m": "the main reason why it was special",
                  "was": "It was special because we were all together.",
                  "ex": "What made it special was that we were all together.",
                  "tr": "что сделало это особенным — то, что"
                },
                {
                  "e": "looking back",
                  "m": "when I think about the past",
                  "was": "Now I think it was a great evening.",
                  "ex": "Looking back, it was a great evening.",
                  "tr": "оглядываясь назад"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "🎭 Idioms: happy times and fresh starts",
              "pack": "IELTS: Idioms",
              "items": [
                {
                  "e": "to be over the moon",
                  "m": "to be extremely happy",
                  "ex": "She was over the moon when she heard the news.",
                  "tr": "быть на седьмом небе"
                },
                {
                  "e": "to have the time of your life",
                  "m": "to enjoy yourself very much",
                  "ex": "We had the time of our lives at the party.",
                  "tr": "потрясающе провести время"
                },
                {
                  "e": "a blessing in disguise",
                  "m": "something that seems bad but has a good result",
                  "ex": "Missing the bus was a blessing in disguise: I met my best friend.",
                  "tr": "нет худа без добра"
                },
                {
                  "e": "to turn over a new leaf",
                  "m": "to start behaving in a better way",
                  "ex": "In January I turned over a new leaf and started to exercise.",
                  "tr": "начать новую жизнь"
                },
                {
                  "e": "the more, the merrier",
                  "m": "a saying: more people make an event more fun",
                  "ex": "Come to the party — the more, the merrier!",
                  "tr": "чем больше, тем веселее"
                }
              ]
            }
          ]
        },
        {
          "stage": "new-year",
          "extra": true,
          "festive": true,
          "title": "New Year wheel",
          "blocks": [
            {
              "type": "text",
              "text": "2027 is the Year of the Goat 🐐. Spin the wheel three times and get your three predictions. After each one, say how you feel about it!"
            },
            {
              "type": "wheel",
              "limit": 3,
              "items": [
                "In 2027 you will do something so brave that you will tell the story for the rest of your life.",
                "A trip you have dreamed about for years will finally happen. Your suitcase is already waiting!",
                "May your English take you somewhere you never expected: a new friend, a big stage or a dream university.",
                "You will watch a whole film in English without subtitles, understand every joke and laugh at the right moment!",
                "An animal with four legs will steal your heart and half of your sofa. Start saving snacks!",
                "One ordinary Tuesday will turn into the best day of the year. Keep your phone charged for the photos!",
                "You will finish something big that you started in 2026, and everyone will say: “We knew you could!”",
                "May the Year of the Goat bring you luck, calm and great food. Climb high, like a goat on a mountain!",
                "The biggest worry of today will become a funny story that you tell at a party in 2027."
              ]
            }
          ]
        }
      ]
    }
  ];

  // Каникулярный урок i6 (учитель 29.12.2026): две недели дома, без учителя. Все Reading-задания уроков 7, 14 и 21 декабря подряд
  // с двумя попытками и объяснением, потом тесты по conditionals и слова из уроков. Reading берём из уже готовых заданий как есть
  // (тексты и вопросы не трогаем): блок клонируется из урока, добавлены только подсказки (help). Грамматика и слова — наши.
  var HELP_HOL = {
    "i2-tfng": {
      1: ["Look at the first paragraph, second sentence: what do researchers regard noise as?", "“researchers increasingly regard noise as a pollutant in its own right” — treat as pollution = regard as a pollutant."],
      2: ["Find the sentence about blood pressure. Does the text say the reason is known?", "“the precise mechanism remains unclear” — so it is not fully understood."],
      3: ["Find “stress hormones”. When, according to these scientists, are they released?", "“triggering the release of stress hormones even during sleep” — so not only while a person is awake."],
      4: ["Look at the survey of primary schools near an airport (second paragraph).", "“pupils in the noisiest classrooms were, on average, several months behind in reading” — the statement says the same."],
      5: ["Find “electric buses” in the last paragraph. What does the text say about them?", "Electric buses are only mentioned as one reason why noise “levels on some streets” went down. Nothing is said about what they cost to run."],
      6: ["Find “most complaints”. Who do they concern?", "“most complaints from residents concern neighbours rather than traffic” — the statement says the opposite."],
      7: ["Find the smartphone project. Is a reason given for why it stopped?", "The text says only that the council “later withdrew funding”. It does not say why, and it never says that residents stopped using the app. Money was taken away, but the reason is not given → NG, not F."],
      8: ["Read the last sentence. What do some architects do instead of removing noise?", "“instead of removing noise altogether” they use pleasant sounds that “mask the sound of traffic” — mask = cover."]
    },
    "i2-endings": {
      9: ["Go to the end of the first paragraph. How does the body interpret unwanted sound?", "“the body interprets unwanted sound as a threat” = it is treated as a possible danger."],
      10: ["Look for the critics’ point in the second paragraph.", "“the schools in the noisiest areas also tended to serve poorer communities, which makes it difficult to isolate the effect of noise”."],
      11: ["Find both words in the last paragraph. What have they done to the noise?", "“Quieter road surfaces and electric buses have lowered levels on some streets” — levels = noise levels."],
      12: ["Find “most complaints” in the last paragraph. Who do they concern?", "“most complaints from residents concern neighbours rather than traffic”."],
      13: ["Find the experiment in the northern city. What happened to the complaints, and then to the money?", "“a significant fall in complaints, yet the council later withdrew funding for the project”."],
      14: ["Read the last sentence. What do the architects’ parks and courtyards have?", "“pleasant natural sounds, such as running water, mask the sound of traffic” — mask = cover."]
    },
    "i3-notes": {
      1: ["First paragraph: where on the comb does the dancing usually happen? Look for “close to the …”.", "“usually close to the entrance” of the hive."],
      2: ["Second paragraph, round dance: what clings to the bee’s body and helps the followers recognise the flowers?", "“the scent of the flowers clinging to her body helps them to recognise it”."],
      3: ["Find the waggle dance in the second paragraph. Which part of her body does she shake while she runs in a straight line?", "“She runs in a straight line while shaking her abdomen”."],
      4: ["Second paragraph: the angle of the run matches the angle between the food and … what?", "“matches the angle between the food and the sun”."],
      5: ["Find “duration” in the second paragraph. What does it indicate?", "“The duration of the run indicates distance”: the longer the bee waggles, the farther her sisters must fly."],
      6: ["Third paragraph: it is dark, so how do the followers detect the dancer? Touch, air currents and … in the comb.", "“detect her movements through touch, vibrations in the comb and tiny currents of air”."],
      7: ["End of the third paragraph: when cloud hides the sun, what kind of light can the bees read?", "“reading patterns of polarised light in any patch of blue sky”. (Both spellings, polarised and polarized, are accepted.)"]
    },
    "i3-tfng1": {
      8: ["Look at the end of the first paragraph. What did von Frisch’s research earn him?", "“earned him a share of a Nobel Prize” — a share means he did not receive it alone."],
      9: ["Go to the start of the third paragraph. What are the conditions in the hive?", "“All of this takes place in darkness, so the audience cannot simply watch.”"],
      10: ["Read the first sentence of the fourth paragraph. What did some researchers suggest about new foragers?", "“new foragers simply followed the smell of flowers” — odour = smell."],
      11: ["Find the radar study. Does the text say what these scientists had thought before?", "Doubts: “some researchers doubted” the dance. Radar: “scientists used radar”. These are not the same people in the text: nothing connects them → NG."],
      12: ["Fourth paragraph: what happened when the bees reached the area?", "“they spent some time searching and few found the feeder itself” — so not always, and not immediately."],
      13: ["Read the last paragraph. What did the young bees never learn to signal?", "“they never learned to signal distance correctly” — practice improved the angle, but not the distance."]
    },
    "i3-sent": {
      14: ["First paragraph, last sentence: for biologists the city has become an unplanned … what?", "“the city has become an unplanned laboratory”."],
      15: ["Second paragraph, second sentence: what produces a low rumble? Write the source of the noise.", "“Traffic produces a low rumble that can drown out the deeper notes of birdsong.”"],
      16: ["Second paragraph: the males in noisy neighbourhoods sing at a higher … what?", "“sing at a higher pitch”."],
      17: ["Third paragraph: where do cliff swallows in Nebraska often build their nests?", "“build their nests under road bridges”."],
      18: ["Third paragraph: what had become shorter in the surviving birds?", "“the wings of the surviving population had become shorter”."],
      19: ["Fourth paragraph, second sentence: what do buildings and pavements store? ‘Retain’ is a synonym of ‘store’.", "“buildings and pavements store heat” — retain = store."]
    },
    "i3-tfng2": {
      20: ["Third paragraph: what happened to the number of birds killed by traffic?", "“the number killed by traffic fell sharply”."],
      21: ["Find the swallows. Does the text mention how many young they raise?", "The text speaks about deaths on the road and about wing length. It never says how many young the swallows raise."],
      22: ["Fourth paragraph: where can a whole acorn ant colony live?", "“whose whole colony can live inside a single acorn” — a whole colony in one acorn means very little space → T."],
      23: ["Fourth paragraph: what happened to the difference in young ants raised in the laboratory?", "“the difference remained in young raised in the laboratory” — so they still differed."],
      24: ["Fifth paragraph: how were the moths from lit and dark places compared — by size or by something else?", "The moths were compared by how strongly a lamp attracted them. Less attracted to a lamp does not tell us anything about size, and the text never mentions size → NG."],
      25: ["Read the last paragraph. How can a new habit spread?", "“Such behaviour can spread through a population by imitation without any change in its genes.”"],
      26: ["Last paragraph: is it easy to tell learned habits from inherited changes?", "“Telling the two apart is difficult”."]
    },
    "i4-head1": {
      1: ["Read the first sentence of Section A. Which two big ideas does it join?", "“The role of governments in environmental management is difficult but inescapable.” → v: Governments and management of the environment."],
      2: ["Section B begins with farming and then gives numbers. What has risen?", "“No activity affects more of the earth's surface than farming”, then “World food output per head has risen” → vii: Farming and food output."],
      3: ["Section C lists many damaging effects of farming. Is one of the headings too narrow for it?", "“All these activities may have damaging environmental impacts.” Soil erosion is only one example, so iii is too narrow → ii: The environmental impact of modern farming."],
      4: ["Which countries does Section D talk about in its second sentence?", "“In the rich countries, subsidies for growing crops and price supports for farm output drive up the price of land.” → iv: The effects of government policy in rich countries."],
      5: ["What international event does the first sentence of Section F mention?", "“A result of the Uruguay Round of world trade negotiations is likely to be a reduction” → i: The probable effects of the new international trade agreement (probable = likely)."]
    },
    "i4-info": {
      14: ["Look for a paragraph that talks about horses and then about motor vehicles.", "Paragraph C: “Until a hundred years ago, most journeys were in the 20km range, the distance conveniently accessible by horse.” Then the motor vehicle brought “personal mobility to the masses”. Paragraph A also gives numbers (1965 and 1995), but it compares distances people drive, not methods of transport."],
      15: ["Look for the paragraph about which cars people choose and how they drive them.", "Paragraph F: “Many people buy larger cars than they need for daily purposes or waste fuel by driving aggressively.” Paragraph D mentions “aggressive human behaviour”, but that is an effect of cars on people, not driving habits that cause pollution."],
      16: ["Look for the paragraph that compares cars with trains and buses.", "Paragraph E: “cars easily surpass trains or buses as a flexible and convenient mode of personal transport”, but car transport is “seven times as costly as rail travel”."],
      17: ["Look for words that show a prediction.", "Paragraph H: “A more likely scenario seems to be a combination of mass transit systems”."],
      18: ["Look for numbers: how many vehicles there are and how fast the number grows.", "Paragraph A: “over 700 million motor vehicles in the world - and the number is rising by more than 40 million each year”."],
      19: ["Look for the paragraph about how cities were changed for the car.", "Paragraph D: “Adaptation to the motor car has involved adding ring roads, one-way systems and parking lots.”"]
    }
  };

  function opt3(a, b, c) { return [{ k: "A", t: a }, { k: "B", t: b }, { k: "C", t: c }]; }
  var COND_OPTS = [{ k: "A", t: "zero conditional (always true)" }, { k: "B", t: "first conditional (real possibility)" }, { k: "C", t: "second conditional (imaginary now)" }, { k: "D", t: "third conditional (imaginary past)" }];
  window.PRACTICE["ielts-6"] = { all: [
    { id: "i6-gram1", type: "choice", title: "Which conditional?", intro: "Which conditional is it? Choose A–D.", opts: COND_OPTS, items: [
      { n: 1, q: "If you mix blue and yellow, you get green.", a: ["A"] },
      { n: 2, q: "If I won the lottery, I would travel round the world.", a: ["C"] },
      { n: 3, q: "If the weather is good tomorrow, we will have a picnic.", a: ["B"] },
      { n: 4, q: "If she had studied harder, she would have passed the exam.", a: ["D"] },
      { n: 5, q: "If people don’t drink enough water, they get headaches.", a: ["A"] },
      { n: 6, q: "If I were you, I would speak to the teacher.", a: ["C"] },
      { n: 7, q: "Unless you leave now, you will miss the bus.", a: ["B"] },
      { n: 8, q: "If the bridge had not collapsed, the journey would have been shorter.", a: ["D"] }
    ] },
    { id: "i6-gram2", type: "choice", title: "Choose the correct form", intro: "Choose the correct form, A–C. Mixed conditionals are not tested.", items: [
      { n: 1, q: "If it ______ tomorrow, we will stay at home.", opts: opt3("rained", "will rain", "rains"), a: ["C"] },
      { n: 2, q: "If I ______ a bigger flat, I would invite more friends.", opts: opt3("had", "have", "will have"), a: ["A"] },
      { n: 3, q: "If you ______ ice, it melts.", opts: opt3("heat", "will heat", "heated"), a: ["A"] },
      { n: 4, q: "If she had caught the train, she ______ on time.", opts: opt3("would arrive", "will arrive", "would have arrived"), a: ["C"] },
      { n: 5, q: "I would call him if I ______ his number.", opts: opt3("know", "knew", "had known"), a: ["B"] },
      { n: 6, q: "As long as you ______ the rules, you will be fine.", opts: opt3("follow", "followed", "will follow"), a: ["A"] },
      { n: 7, q: "If the museum ______ free, more tourists would visit it.", opts: opt3("is", "were", "will be"), a: ["B"] },
      { n: 8, q: "If he had left earlier, he ______ the meeting.", opts: opt3("wouldn’t miss", "won’t miss", "wouldn’t have missed"), a: ["C"] },
      { n: 9, q: "If I ______ you, I wouldn’t buy that coat.", opts: opt3("would be", "am", "were"), a: ["C"] },
      { n: 10, q: "Unless it ______ raining soon, the match will be cancelled.", opts: opt3("doesn’t stop", "stops", "won’t stop"), a: ["B"] }
    ] },
    { id: "i6-gram3", type: "text", title: "Put the verb in the correct form", intro: "Write the correct form of the verb in brackets. Write only the missing words.", items: [
      { n: 1, q: "If I ______ (see) him tomorrow, I will tell him.", accept: ["see"] },
      { n: 2, q: "If we ______ (have) more time, we would visit the old town.", accept: ["had"] },
      { n: 3, q: "If the road ______ (be) quieter last night, the journey would have been faster.", accept: ["had been"] },
      { n: 4, q: "She ______ (be) happy if you came to her party.", accept: ["would be", "'d be", "might be", "could be"] },
      { n: 5, q: "If you ______ (cool) water to 0 °C, it freezes.", accept: ["cool"] },
      { n: 6, q: "If I ______ (be) you, I would take the job.", accept: ["were", "was"] },
      { n: 7, q: "We ______ (miss) the plane if we had left later.", accept: ["would have missed", "would've missed", "'d have missed", "might have missed", "could have missed"] },
      { n: 8, q: "If I have time this evening, I ______ (call) you.", accept: ["will call", "'ll call", "am going to call", "can call", "may call"] }
    ] },
    { id: "i6-words1", type: "choice", title: "Words from Passages 6 and 7", intro: "Choose the word or phrase for each gap, A–J. There are two extra words.", opts: [
      { k: "A", t: "diversify" }, { k: "B", t: "drive up" }, { k: "C", t: "excessive" }, { k: "D", t: "give rise to" }, { k: "E", t: "go hand in hand" },
      { k: "F", t: "in terms of" }, { k: "G", t: "scrap" }, { k: "H", t: "sustainable" }, { k: "I", t: "vested interest" }, { k: "J", t: "be locked into" }], items: [
      { n: 1, q: "Fast growth in car use can ______ serious health problems in cities.", a: ["D"] },
      { n: 2, q: "Many farmers decided to ______ and began to offer holidays on their farms as well.", a: ["A"] },
      { n: 3, q: "The company has a ______ in keeping oil cheap, because it earns money from it.", a: ["I"] },
      { n: 4, q: "The city decided to ______ its plan for a new motorway because of the cost.", a: ["G"] },
      { n: 5, q: "Cheap loans can ______ the price of land and houses.", a: ["B"] },
      { n: 6, q: "Growth and a clean environment can ______ if governments make the right choices.", a: ["E"] },
      { n: 7, q: "Many old cities seem to ______ car-based planning, so change is slow.", a: ["J"] },
      { n: 8, q: "Some old buses produce ______ levels of smoke.", a: ["C"] }
    ] },
    { id: "i6-words2", type: "choice", title: "Linking words", intro: "Choose the best linking word or phrase for each gap, A–C.", items: [
      { n: 1, q: "Cities are exciting. ______, they are very noisy.", opts: opt3("On the other hand", "As a result", "For instance"), a: ["A"] },
      { n: 2, q: "Prices went up. ______, fewer people can afford a pet.", opts: opt3("In contrast", "For instance", "As a result"), a: ["C"] },
      { n: 3, q: "Walking is fun. ______, it is good for your health.", opts: opt3("Having said that", "What is more", "Owing to"), a: ["B"] },
      { n: 4, q: "______ habitat loss, many species are in danger.", opts: opt3("Even so", "On top of that", "Owing to"), a: ["C"] },
      { n: 5, q: "Electric cars are expensive. ______, more people are buying them.", opts: opt3("Even so", "For this reason", "In the same way"), a: ["A"] },
      { n: 6, q: "Public transport will attract passengers, ______ it is cheap and frequent.", opts: opt3("in other words", "provided that", "as a consequence"), a: ["B"] },
      { n: 7, q: "Many cities are greener now. ______, they have green roofs.", opts: opt3("For instance", "In contrast", "To sum up"), a: ["A"] },
      { n: 8, q: "Cities need fewer cars. ______, people should walk, cycle or use public transport more.", opts: opt3("In contrast", "Despite this", "In other words"), a: ["C"] }
    ] },
    { id: "i6-words3", type: "text", title: "Idioms", intro: "Type the missing word to complete the idiom.", items: [
      { n: 1, q: "I was lost for weeks, and then it suddenly ______.", accept: ["clicked"] },
      { n: 2, q: "It takes a while to learn the ______ in a new job.", accept: ["ropes"] },
      { n: 3, q: "I was terrible at first, but practice makes ______.", accept: ["perfect"] },
      { n: 4, q: "A flat in the city centre costs an arm and a ______.", accept: ["leg"] },
      { n: 5, q: "I go shopping once in a blue ______.", accept: ["moon"] },
      { n: 6, q: "Nobody mentioned money, although it was the elephant in the ______.", accept: ["room"] },
      { n: 7, q: "The plan failed, so we were back to square ______.", accept: ["one", "1"] },
      { n: 8, q: "He always goes the extra ______ to help us.", accept: ["mile"] }
    ] }
  ] };

  var HELP_NEW = {
    "i6-gram1": {
      1: ["Is this always true, like a rule of science?", "A fact that is always true → zero conditional: if + present, present."],
      2: ["Look at the verbs: won, would. Is it likely or imaginary?", "if + past simple, would + verb → second conditional: an imaginary situation now."],
      3: ["Is it a real possibility in the future?", "if + present, will + verb → first conditional: a real possibility."],
      4: ["Look at “had studied” and “would have passed”: is it about now or about the past?", "if + past perfect, would have + past participle → third conditional: an imaginary past that cannot change."],
      5: ["Is it a general truth about people, not a plan for the future?", "A general truth → zero conditional: if + present, present."],
      6: ["“Were” after if, and “would”: advice in an imaginary situation.", "if + were, would + verb → second conditional. We use it to give advice: imagine being the other person."],
      7: ["“Unless” means “if … not”. Look at “will miss”.", "unless + present, will + verb → first conditional: a real possibility in the future."],
      8: ["Look at “had not collapsed”: it is about the past.", "if + past perfect, would have + past participle → third conditional."]
    },
    "i6-gram2": {
      1: ["“We will stay” is a first conditional. What tense goes after if?", "First conditional: if + present simple (rains), will + verb. We never use will after if."],
      2: ["“I would invite”: an imaginary situation now. Which form goes after if?", "Second conditional: if + past simple (had), would + verb."],
      3: ["Is it always true? Then both parts are in the present.", "Zero conditional: if + present, present. “Heat”, not “will heat”."],
      4: ["“Had caught” is the past perfect. What do we need in the other part?", "Third conditional: if + past perfect, would have + past participle (would have arrived)."],
      5: ["“Would call”: look at the first part. Which tense goes after if?", "Second conditional: would + verb, if + past simple (knew). He doesn’t know the number now."],
      6: ["“As long as” works like if. “You will be fine” is a real future.", "As long as + present simple, will + verb (first conditional). No will after as long as."],
      7: ["“Would visit”: unlikely or imaginary. Which form of be is used with every person after if?", "Second conditional: if + were (even for it / he / she), would + verb."],
      8: ["“Had left”: a past that cannot change. What do we need in the other part?", "Third conditional: if + past perfect, would have + past participle (wouldn’t have missed)."],
      9: ["Advice: “I wouldn’t buy”. Which form of be is the standard one in writing?", "“If I were you…” is the standard form for advice. (“If I was you” is only heard in speech.)"],
      10: ["“Unless” already means “if … not”. Do not add another negative.", "Unless + present simple (stops) means “if it does not stop”. “Unless it doesn’t stop” is a mistake."]
    },
    "i6-gram3": {
      1: ["“I will tell” is the first conditional. Which form goes after if?", "First conditional: if + present simple (see)."],
      2: ["“Would visit”: second conditional. Use the past simple.", "Second conditional: if + past simple (had), would + verb."],
      3: ["“Would have been” is the third conditional. Use the past perfect.", "Third conditional: if + past perfect (had been), would have + past participle."],
      4: ["“You came” is the past simple. Which form of the main verb fits the second conditional?", "Second conditional: would + base verb (would be)."],
      5: ["A scientific fact: the present tense in both parts.", "Zero conditional: if + present simple (cool), present simple (freezes)."],
      6: ["Advice with “I would”: which form of be is used after if?", "if + were: “If I were you…” (was is also heard in speech, but were is the form for writing)."],
      7: ["“Had left” is the past perfect. What does the third conditional need in the other part?", "Third conditional: would have + past participle (would have missed)."],
      8: ["“If I have”: first conditional. Which future form comes in the other part?", "First conditional: if + present, will + verb (will call)."]
    },
    "i6-words1": {
      1: ["Which phrase means “cause”?", "To give rise to something = to cause it to happen or to exist."],
      2: ["Which word means “start doing several different things instead of only one”?", "To diversify = to do several different things instead of only one."],
      3: ["It means a strong personal reason to want things to stay the same, because you gain from it.", "A vested interest: “Many companies have a vested interest in keeping fuel cheap.”"],
      4: ["Which word means “cancel a plan”?", "To scrap a plan or a policy = to stop or cancel it."],
      5: ["Which phrase means “make prices higher”?", "To drive up prices = to make prices go higher."],
      6: ["Which phrase means “to be closely connected and happen together”?", "To go hand in hand: “Economic growth and a clean environment can go hand in hand.”"],
      7: ["Which phrase means “unable to change a way of doing something”?", "To be locked into something = unable to change a way of doing it."],
      8: ["Which word means “much more than is acceptable”?", "Excessive levels of smoke = much more than is necessary or acceptable."]
    },
    "i6-words2": {
      1: ["The second sentence shows a different side.", "On the other hand = to show a different side."],
      2: ["The second sentence is the result of the first.", "As a result = to show the result."],
      3: ["The second sentence adds a stronger point.", "What is more = to add a stronger point."],
      4: ["Which phrase means “because of” and goes before a noun?", "Owing to = because of (formal)."],
      5: ["The second sentence goes against what you expect.", "Even so = but, although that is true."],
      6: ["Which phrase means “only if”?", "Provided that = only if. It is followed by a full clause."],
      7: ["The second sentence gives an example of the first.", "For instance = to give an example."],
      8: ["The second sentence explains what the first one means in practice.", "In other words = to explain something again, more simply."]
    },
    "i6-words3": {
      1: ["It means: I suddenly understood. The missing word is a short sound, like a lock or a button.", "“It suddenly clicked” = I suddenly understood."],
      2: ["It means: to learn how a job or an activity works.", "To learn the ropes = to learn how a job or an activity works."],
      3: ["It means: you get better by doing something often.", "Practice makes perfect."],
      4: ["It means: to be very expensive. Two parts of the body.", "To cost an arm and a leg = to be very expensive."],
      5: ["It means: very rarely. Something in the sky.", "Once in a blue moon = very rarely."],
      6: ["It means: an obvious problem that nobody wants to mention. A part of a house.", "The elephant in the room = an obvious problem nobody wants to mention."],
      7: ["It means: back at the beginning after a failure.", "Back to square one = back at the beginning after a failure."],
      8: ["It means: to make more effort than necessary. A unit of distance.", "To go the extra mile = to make more effort than necessary."]
    }
  };

  function holBlock(id) {
    var found = null;
    window.IELTS.forEach(function (l) { if (/^i[234]$/.test(l.id)) l.steps.forEach(function (s) { s.blocks.forEach(function (b) { if (b.type === "minitask" && b.task === id) found = b; }); }); });
    var c = JSON.parse(JSON.stringify(found));
    if (!c.help) c.help = HELP_HOL[id];
    return c;
  }
  function holNew(id, label, title, source) {
    var t = window.PRACTICE["ielts-6"].all.filter(function (x) { return x.id === id; })[0];
    return { type: "minitask", label: label, title: title, task: id, help: HELP_NEW[id], items: t.items.map(function (x) { return x.n; }), source: source };
  }
  var GRAM4 = window.IELTS.filter(function (l) { return l.id === "i4"; })[0].steps.filter(function (s) { return s.title === "Grammar"; })[0].blocks;
  var REM_TFNG = { type: "list", title: "📌 Remember", items: ["**True** — the text says the same thing.", "**False** — the text says the opposite.", "**Not Given** — the text says nothing about it. Do not guess from what you know: only the text counts."] };

  window.IELTS.push({
    "id": "i6",
    "date": "2026-12-29",
    "span": "2 weeks at home",
    "title": "Holiday practice: Reading, grammar, words",
    "emoji": "📚",
    "cover": "media/memes/u06-book-and-tea.jpg",
    "aims": ["🎯 Goal: repeat our Reading tasks, the conditionals and the new words — alone, at your own pace, in two weeks."],
    "steps": [
      { "stage": "presentation", "title": "Your two weeks", "minutes": 5, "home": true, "blocks": [
        { "type": "list", "title": "🗓 Your plan", "items": [
          "This lesson is for you, at home, with no teacher. Do one section a day: about 20–30 minutes.",
          "**Week 1 · Reading** — Sections 2–6: five texts from our lessons of 7 and 14 December.",
          "**Week 2 · Reading, grammar, words** — Sections 7–11: matching tasks, conditionals and words from our lessons.",
          "A day off between sections is fine. Do not do everything in one evening."] },
        TRIES,
        { "type": "list", "title": "✍️ While you work", "items": ["Read every 💡 hint, then look at the text again.", "Read every “why” after the second try: this is where you learn.", "Write down new words and say them aloud."] }
      ] },
      { "stage": "practice", "title": "The sound of the city", "minutes": 25, "home": true, "tries": 2, "blocks": [
        REM_TFNG, holBlock("i2-tfng"), holBlock("i2-endings")
      ] },
      { "stage": "practice", "title": "Pen or keyboard?", "minutes": 12, "home": true, "tries": 2, "blocks": [holBlock("i2-tfng2")] },
      { "stage": "practice", "title": "The language of the honeybee", "minutes": 26, "home": true, "tries": 2, "blocks": [
        { "type": "list", "title": "📌 Remember", "items": ["Note completion: write ONE WORD ONLY, copied exactly from the passage.", "Check the spelling: the answer must be a word from the text."] },
        holBlock("i3-notes"), holBlock("i3-tfng1")
      ] },
      { "stage": "practice", "title": "Wild in the city", "minutes": 25, "home": true, "tries": 2, "blocks": [holBlock("i3-sent"), holBlock("i3-tfng2")] },
      { "stage": "practice", "title": "The octopus", "minutes": 10, "home": true, "tries": 2, "blocks": [holBlock("i3-home")] },
      { "stage": "practice", "title": "Matching headings 1", "minutes": 22, "home": true, "tries": 2, "blocks": [
        { "type": "list", "title": "📌 Remember", "items": ["Read the first sentence of each section: it often holds the main idea.", "Cross out each heading you use. There are more headings than sections.", "If a heading is true for only one example in the section, it is too narrow."] },
        holBlock("i4-head1")
      ] },
      { "stage": "practice", "title": "Matching headings 2", "minutes": 18, "home": true, "tries": 2, "blocks": [holBlock("i4-headhome")] },
      { "stage": "practice", "title": "Matching information", "minutes": 17, "home": true, "tries": 2, "blocks": [
        { "type": "list", "title": "📌 Remember", "items": ["First read the statements, then scan the paragraphs for the same idea in other words.", "A letter can be used more than once."] },
        holBlock("i4-info")
      ] },
      { "stage": "practice", "title": "Grammar: conditionals", "minutes": 28, "home": true, "tries": 2, "blocks": [
        JSON.parse(JSON.stringify(GRAM4[0])), JSON.parse(JSON.stringify(GRAM4[1])),
        holNew("i6-gram1", "Test 1 · Which conditional?", "Which conditional?", "Grammar"),
        holNew("i6-gram2", "Test 2 · Choose the correct form", "Choose the correct form", "Grammar"),
        holNew("i6-gram3", "Test 3 · Put the verb in the correct form", "Put the verb in the correct form", "Grammar"),
        JSON.parse(JSON.stringify(GRAM4[4]))
      ] },
      { "stage": "practice", "title": "Words", "minutes": 27, "home": true, "tries": 2, "blocks": [
        { "type": "list", "title": "📌 Remember", "items": ["These words and phrases come from our lessons.", "After you check a sentence, read it aloud once: it stays in your head better."] },
        holNew("i6-words1", "Test 1 · Words from Passages 6 and 7", "Words from Passages 6 and 7", "IELTS Reading · Vocabulary (words from our lessons)"),
        holNew("i6-words2", "Test 2 · Linking words", "Linking words", "IELTS Writing and Speaking · Linking words (from our lessons)"),
        holNew("i6-words3", "Test 3 · Idioms", "Idioms", "IELTS Speaking · Idioms (from our lessons)")
      ] }
    ]
  });
})();
