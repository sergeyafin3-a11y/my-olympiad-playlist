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
        { n: 17, q: "Cliff swallows in Nebraska frequently nest underneath road ______.", accept: ["bridges"] },
        { n: 18, q: "Over about three decades, the swallows’ ______ became shorter.", accept: ["wings"] },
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

  // Урок 21.12.2026: Reading — Matching headings; тема дня — сон. Тексты наши, в стиле IELTS Academic (не официальные); ключи — в шпаргалке teacher/21-….
  var SLEEP = [
    "A  For most of human history, sleep was treated as a kind of switching-off: the body rests, the mind disappears and the day begins again. Scientists now know that this picture is badly wrong. A sleeping brain is far from idle. Electrical recordings made through the night show that its activity rises and falls in a regular pattern, and that some of its busiest work takes place when we are least aware of it.",
    "B  The pattern is known as the sleep cycle. After we drift off, we pass through a stage of light sleep and then into deep sleep, during which the heart slows, the muscles relax and it is very difficult to wake us. Towards the end of each cycle, the brain moves into a very different state, called REM sleep, named after the rapid eye movements that accompany it. Dreams are most vivid at this point, although the body is almost paralysed. A full cycle lasts roughly ninety minutes, and a typical night contains four to six of them, with deep sleep dominating the early cycles and REM sleep the later ones.",
    "C  Why the brain goes to the trouble of cycling in this way remains partly a mystery, but one of the most convincing ideas concerns memory. During the day the brain collects far more information than it can keep. Experiments suggest that deep sleep helps to replay the day’s events and move the important ones into long-term storage, while REM sleep appears to connect new information with older knowledge. In one well-known type of test, volunteers who slept after learning a list of words recalled significantly more of them than volunteers who stayed awake for the same length of time.",
    "D  Sleep may also act as a cleaning service. In 2013, a team of researchers working with mice reported that the space between brain cells widens during sleep, allowing fluid to wash away waste products that build up while the animal is awake. Among them was a protein linked to Alzheimer’s disease. Whether the same process occurs on the same scale in people is still being investigated, and several scientists have urged caution, but the finding has encouraged new research into the possible link between poor sleep and illnesses of the brain in later life.",
    "E  The amount of sleep we need changes through life. Newborn babies sleep for up to seventeen hours a day, spread around the clock, while most adults function best on seven to nine. Teenagers are a special case. During adolescence the body clock shifts, so that they feel sleepy later in the evening and find it hard to wake early, even though they still need eight to ten hours. Older people tend to sleep more lightly and to wake more often, which is sometimes mistaken for a sleeping problem, although it is a normal part of ageing.",
    "F  Missing sleep has consequences that most people notice quickly. After a single poor night, attention drops, reactions slow and small tasks feel harder than usual. Over a longer period, shortage of sleep has been associated with a greater risk of weight gain, heart disease and depression, although it is difficult to prove that it is the direct cause, since people who sleep badly often differ from others in many other ways. Tired drivers are a particular concern: some studies have found that being awake for a very long stretch can impair driving as seriously as drinking alcohol.",
    "G  Given all this, many experts argue that sleep deserves the same attention as diet and exercise. Practical advice is simple but often ignored: keep regular hours, avoid bright screens and heavy meals late in the evening, and make the bedroom dark, quiet and cool. Those who still lie awake for long periods are advised not to stare at the clock but to get up, do something calm and return to bed when sleepy. For persistent problems, a doctor can offer treatment that does not rely on tablets."
  ];
  var SCHOOL = [
    "A  Every weekday morning, in millions of homes, the same scene is repeated: a teenager is dragged from bed, eats little or nothing, and arrives at school half asleep. For decades, this was regarded as a matter of discipline. Increasingly, however, scientists and some head teachers are asking whether the problem lies not with the teenagers but with the timetable. Their suggestion is simple, and controversial: school should start later.",
    "B  The argument begins with biology. At about the age of puberty, the internal clock that governs sleep moves later by an hour or two. The hormone melatonin, which tells the body that night has come, is released later in the evening in adolescents than in children or adults. A fifteen-year-old who lies awake at ten o’clock is therefore not being awkward; her brain is simply not ready for sleep. Because she must still get up early, she builds up a sleep debt that she tries to repay at weekends.",
    "C  Several schools have tested the idea. In the United States, a number of districts moved the first bell from about half past seven to after half past eight. Researchers who followed the students reported that they slept for longer on school nights, in some cases by half an hour or more, were late less often and fell asleep in lessons less frequently. In some districts the number of road accidents involving young drivers also fell, although the researchers admitted that other factors might have played a part.",
    "D  Better grades are the result most parents hope for, but the evidence is mixed. A few studies have found a modest improvement in test scores, particularly in subjects that demand concentration, such as mathematics. Others have found no change at all. Researchers point out that exam results depend on many things, including teaching, motivation and family circumstances, and that it takes time for students to adjust their habits. Some students simply use the extra morning hour to stay up even later at night.",
    "E  Not everyone is convinced. Later start times mean later finishes, and that creates difficulties. Sports teams lose daylight for afternoon training, part-time jobs become harder to fit in, and families must rearrange childcare. Bus companies, which often use the same vehicles for several schools, warn that changing one timetable may force changes in all of them, at a cost that local authorities say they cannot afford. Some teachers also dislike teaching late into the afternoon, when pupils are tired for another reason.",
    "F  Supporters of later starts do not claim that the clock is the only answer. Many suggest that schools should teach pupils about sleep, that homework should be limited in the evening, and that mobile phones should be kept out of bedrooms, since the light from screens and the temptation to keep scrolling can delay sleep even further. Sleep researchers add that even a modest change, such as starting thirty minutes later, can help, and that it may be easier to introduce gradually than to rewrite the whole timetable at once.",
    "G  The debate is likely to continue for some time. The research so far is encouraging but not conclusive, and each school must weigh the benefits against the costs. What most experts agree on is that teenagers need more sleep than they usually get, and that any school considering a change should measure the results carefully, so that the decision rests on evidence rather than on opinion."
  ];
  var NAP = [
    "A  In many countries, napping in the middle of the day is a normal part of life. In others, it is seen as a sign of laziness. Research in recent decades suggests that the first group may have the better of the argument.",
    "B  The benefits begin quickly. A nap of ten to twenty minutes has been shown to improve alertness and mood for several hours, without leaving the sleeper feeling heavy and confused. Pilots on long flights, for example, have been given controlled rest periods and have performed better afterwards.",
    "C  Longer naps work differently. If a person sleeps for more than half an hour, the brain may enter deep sleep, and waking from it often brings a period of grogginess that can last for as long as half an hour. For this reason, most sleep researchers recommend setting an alarm, and some people drink a cup of coffee just before lying down, since the caffeine begins to work as they wake.",
    "D  Timing is also important. The body’s natural dip in energy comes in the early afternoon, which is why a nap at that time is easier and more refreshing. A nap taken late in the day, by contrast, can make it harder to fall asleep at night, particularly for people who already sleep badly.",
    "E  Napping is not for everyone. Some people find it impossible to fall asleep in the daytime, and for a few, frequent unplanned sleep during the day may be a sign of a medical problem that should be discussed with a doctor. Workplaces have been slow to respond: although a few companies provide quiet rooms, many employees would be afraid to be seen asleep at their desks.",
    "F  Yet attitudes may be changing. As the evidence grows, a number of schools and offices have begun to experiment with rest spaces, and some employers report that staff who rest briefly return to work more focused. The idea that sleep is a waste of time is gradually giving way to a different view: that it is part of working well."
  ];
  var HELP_HEAD4 = {
    "1": [
        "Read the first and the last sentence of paragraph B. Is it about quick results or about something else?",
        "Paragraph B: a nap of ten to twenty minutes improves alertness and mood, and pilots performed better. The main idea is quick results from a short rest."
    ],
    "2": [
        "Look for the word “longer” in paragraph C. What does the whole paragraph explain?",
        "Paragraph C explains why the length of a nap matters: a longer nap can bring deep sleep and grogginess."
    ],
    "3": [
        "Which words in paragraph D show time: “early afternoon”, “late in the day”?",
        "The whole paragraph is about the best time of day to nap."
    ],
    "4": [
        "Read the first sentence of paragraph E: “Napping is not for everyone.” What follows?",
        "Problems and warnings: some people cannot nap, some should see a doctor, workplaces are not ready. Reasons for caution."
    ],
    "5": [
        "Read the first sentence of paragraph F: “Yet attitudes may be changing.”",
        "The paragraph describes how schools and offices slowly change their view of rest."
    ]
  };
  var HELP_WORDS4 = {
    "1": [
        "Deep sleep comes first, then REM sleep later. Which meaning is about being the biggest part of something?",
        "dominate = to be the largest or most important part."
    ],
    "2": [
        "Think of an idea that you are ready to believe because the reasons are good.",
        "convincing = able to make you believe something is true."
    ],
    "3": [
        "Tired drivers: what happens to their driving?",
        "impair = to damage something so that it works less well."
    ],
    "4": [
        "Scientists say: “Be careful!” What do they do with the word caution?",
        "urge = to advise strongly."
    ],
    "5": [
        "The idea is simple. Why do some people argue about it?",
        "controversial = causing a lot of argument."
    ],
    "6": [
        "Some studies found an improvement, but it was not a big one.",
        "modest = fairly small."
    ],
    "7": [
        "Students change their habits step by step. Which meaning fits?",
        "adjust = to change a little to suit a new situation."
    ],
    "8": [
        "The research is encouraging, but it does not prove everything. Which meaning fits?",
        "conclusive = proving something completely."
    ]
  };
  window.PRACTICE["ielts-4"] = { all: [
    {"id": "i4-head1", "type": "choice", "title": "Matching headings", "textTitle": "What happens when we sleep?", "text": SLEEP, "intro": "The passage has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G from the list of headings. There are three extra headings. Write the number, i–ix. Example: Paragraph A — “A brain that never stops”.", "opts": [{"k": "i", "t": "Why animals sleep less than humans"}, {"k": "ii", "t": "Different needs at different ages"}, {"k": "iii", "t": "A possible way of removing waste"}, {"k": "iv", "t": "The stages we pass through each night"}, {"k": "v", "t": "Why dreams cannot be explained"}, {"k": "vi", "t": "The price of too little sleep"}, {"k": "vii", "t": "How sleep helps us remember"}, {"k": "viii", "t": "Simple ways to sleep better"}, {"k": "ix", "t": "Sleep and success at work"}], "items": [{"n": 1, "q": "Paragraph B", "a": ["iv"]}, {"n": 2, "q": "Paragraph C", "a": ["vii"]}, {"n": 3, "q": "Paragraph D", "a": ["iii"]}, {"n": 4, "q": "Paragraph E", "a": ["ii"]}, {"n": 5, "q": "Paragraph F", "a": ["vi"]}, {"n": 6, "q": "Paragraph G", "a": ["viii"]}]},
    {"id": "i4-tfng1", "type": "choice", "title": "True / False / Not Given", "textTitle": "What happens when we sleep?", "text": SLEEP, "intro": TFNG_INTRO, "opts": TFNG_OPTS, "items": [{"n": 7, "q": "During deep sleep it is easy to wake a person.", "a": ["F"]}, {"n": 8, "q": "Dreams are most vivid during REM sleep.", "a": ["T"]}, {"n": 9, "q": "Volunteers who slept learned the word list faster than those who stayed awake.", "a": ["NG"]}, {"n": 10, "q": "The 2013 research on waste removal was carried out on human volunteers.", "a": ["F"]}, {"n": 11, "q": "Lighter sleep in old age is regarded as a normal part of ageing.", "a": ["T"]}, {"n": 12, "q": "Heart disease is the most serious risk linked to a lack of sleep.", "a": ["NG"]}, {"n": 13, "q": "A doctor can help people with long-term sleep problems.", "a": ["T"]}]},
    {"id": "i4-head2", "type": "choice", "title": "Matching headings", "textTitle": "Should school start later?", "text": SCHOOL, "intro": "The passage has seven paragraphs, A–G. Choose the correct heading for paragraphs B–G from the list of headings. There are three extra headings. Write the number, i–ix. Example: Paragraph A — “A question about the timetable”.", "opts": [{"k": "i", "t": "The dangers of staying up late"}, {"k": "ii", "t": "Practical obstacles for families and schools"}, {"k": "iii", "t": "Why teenagers cannot simply go to bed earlier"}, {"k": "iv", "t": "How other countries organise the school day"}, {"k": "v", "t": "Mixed results in the classroom"}, {"k": "vi", "t": "Other ways to improve students’ sleep"}, {"k": "vii", "t": "A decision that needs more evidence"}, {"k": "viii", "t": "What happened to sleep and lateness after the change"}, {"k": "ix", "t": "The cost of building new schools"}], "items": [{"n": 14, "q": "Paragraph B", "a": ["iii"]}, {"n": 15, "q": "Paragraph C", "a": ["viii"]}, {"n": 16, "q": "Paragraph D", "a": ["v"]}, {"n": 17, "q": "Paragraph E", "a": ["ii"]}, {"n": 18, "q": "Paragraph F", "a": ["vi"]}, {"n": 19, "q": "Paragraph G", "a": ["vii"]}]},
    {"id": "i4-sent", "type": "text", "title": "Sentence completion", "textTitle": "Should school start later?", "text": SCHOOL, "intro": "Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.", "items": [{"n": 20, "q": "In teenagers, the hormone ______ is released later in the evening.", "accept": ["melatonin"]}, {"n": 21, "q": "A tired teenager tries to repay the sleep debt at ______.", "accept": ["weekends"]}, {"n": 22, "q": "In some districts the number of road ______ involving young drivers fell after the change.", "accept": ["accidents"]}, {"n": 23, "q": "A few studies found better test scores, especially in ______.", "accept": ["mathematics"]}, {"n": 24, "q": "Bus companies often use the same ______ for several different schools.", "accept": ["vehicles"]}, {"n": 25, "q": "Some supporters say that mobile phones should be kept out of ______.", "accept": ["bedrooms"]}, {"n": 26, "q": "Each school must weigh the benefits against the ______.", "accept": ["costs", "cost"]}]},
    {"id": "i4-headhome", "type": "choice", "title": "Matching headings", "textTitle": "The power of a short nap", "text": NAP, "intro": "The passage has six paragraphs, A–F. Choose the correct heading for paragraphs B–F from the list of headings. There are three extra headings. Write the number, i–viii. Example: Paragraph A — “Two attitudes to napping”.", "opts": [{"k": "i", "t": "Why length matters"}, {"k": "ii", "t": "How to build a sleeping room at home"}, {"k": "iii", "t": "A slow change of attitude"}, {"k": "iv", "t": "A short rest with quick results"}, {"k": "v", "t": "Reasons for caution"}, {"k": "vi", "t": "Why children nap more than adults"}, {"k": "vii", "t": "The best time of day"}, {"k": "viii", "t": "A discovery made by accident"}], "items": [{"n": 1, "q": "Paragraph B", "a": ["iv"]}, {"n": 2, "q": "Paragraph C", "a": ["i"]}, {"n": 3, "q": "Paragraph D", "a": ["vii"]}, {"n": 4, "q": "Paragraph E", "a": ["v"]}, {"n": 5, "q": "Paragraph F", "a": ["iii"]}]},
    {"id": "i4-words", "type": "choice", "title": "Words from the texts", "intro": "Choose the meaning, A–J, for each word or phrase. Two meanings are extra.", "opts": [{"k": "A", "t": "to damage something so that it works less well"}, {"k": "B", "t": "to change a little to suit a new situation"}, {"k": "C", "t": "causing a lot of argument between people"}, {"k": "D", "t": "fairly small"}, {"k": "E", "t": "being the largest or most important part"}, {"k": "F", "t": "able to make you believe that something is true"}, {"k": "G", "t": "to advise someone strongly to do something"}, {"k": "H", "t": "proving something completely"}, {"k": "I", "t": "to remember something"}, {"k": "J", "t": "getting worse over time"}], "items": [{"n": 1, "q": "The word “dominating” in: “…with deep sleep dominating the early cycles and REM sleep the later ones.”", "a": ["E"]}, {"n": 2, "q": "The word “convincing” in: “…one of the most convincing ideas concerns memory.”", "a": ["F"]}, {"n": 3, "q": "The word “impair” in: “…can impair driving as seriously as drinking alcohol.”", "a": ["A"]}, {"n": 4, "q": "The word “urged” in: “…several scientists have urged caution…”", "a": ["G"]}, {"n": 5, "q": "The word “controversial” in: “Their suggestion is simple, and controversial: school should start later.”", "a": ["C"]}, {"n": 6, "q": "The word “modest” in: “A few studies have found a modest improvement in test scores…”", "a": ["D"]}, {"n": 7, "q": "The word “adjust” in: “…it takes time for students to adjust their habits.”", "a": ["B"]}, {"n": 8, "q": "The word “conclusive” in: “The research so far is encouraging but not conclusive…”", "a": ["H"]}]}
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
      "emoji": "😴",
      "cover": img("m07-morning"),
      "aims": [
        "🎯 Goal: find the main idea of a paragraph and match it with the right heading — not just a word you see."
      ],
      "steps": [
        {
          "stage": "warm-up",
          "title": "Warm-up",
          "minutes": 12,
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
              "title": "Let’s talk about sleep.",
              "items": [
                "Do you usually get enough sleep? (Why / Why not?)",
                "Are you more of an early bird or a night owl?",
                "What do you do when you can’t fall asleep?",
                "Do you ever take naps during the day? (Why / Why not?)"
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
              "title": "Describe a time when you woke up very early.",
              "seconds": 120,
              "plan": [
                "You should say: when it was",
                "why you woke up so early",
                "what you did that morning",
                "and explain how you felt during the day."
              ],
              "phrases": []
            },
            {
              "type": "list",
              "title": "Rounding off",
              "items": [
                "Would you do it again?",
                "Does anyone in your family get up early every day?"
              ]
            }
          ]
        },
        {
          "stage": "feedback",
          "title": "Last week, differently",
          "minutes": 10,
          "blocks": [
            {
              "type": "brief",
              "title": "No checking today",
              "items": [
                "Last week’s homework is done: we don’t open it again.",
                "Instead, we use what you learned — in speaking, with new sentences."
              ]
            },
            {
              "type": "list",
              "title": "🐙 The octopus in 60 seconds",
              "items": [
                "Tell the story of the octopus to a friend, in your own words. No looking back at the text.",
                "Use at least three of these: **hearts · blue blood · arms · disguise · jars · short life · eggs**.",
                "Then say: which fact surprised you most? Why?"
              ]
            },
            {
              "type": "timer",
              "minutes": 1,
              "label": "Talk: 1 minute"
            },
            {
              "type": "brief",
              "title": "🔁 Say it better",
              "items": [
                "Say each sentence again, stronger. Use the phrases from last week’s Vocabulary pack (Section 7).",
                "Try first — then open the ideas."
              ]
            },
            {
              "type": "talk",
              "title": "Make these sentences stronger.",
              "items": [
                "“I think sleep is very important.”",
                "“In my opinion, teenagers go to bed too late.”",
                "“It’s a big problem when students don’t sleep enough.”",
                "“Staying up late is fun, but I feel terrible the next day.”",
                "“A lot of people use their phones before bed.”",
                "“Too little sleep is bad for your memory.”"
              ]
            },
            {
              "type": "reveal",
              "label": "Some ideas",
              "text": "1. Sleep plays a crucial role in our health. / 2. From my point of view, teenagers go to bed too late. / 3. A lack of sleep is a major concern for many students. / 4. Staying up late is fun. On the other hand, I feel terrible the next day. / 5. A considerable number of people use their phones before bed. / 6. Too little sleep is harmful to your memory."
            },
            {
              "type": "brief",
              "title": "🎲 Last week’s words",
              "items": [
                "Spin, say one true sentence with the word, then spin again."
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
          "title": "Matching headings",
          "minutes": 5,
          "image": img("m09-focus"),
          "blocks": [
            {
              "type": "list",
              "title": "🧭 What it is",
              "items": [
                "Every paragraph has **one main idea**. You choose the heading that fits the **whole** paragraph.",
                "There are more headings than paragraphs: some are extra. Paragraph A is usually an example.",
                "Each heading is used only once."
              ]
            },
            {
              "type": "list",
              "title": "🔍 Four steps",
              "items": [
                "Skim the list of headings first.",
                "Read the first and the last sentence of the paragraph: they often give the main idea.",
                "Choose the heading that covers the whole paragraph, not one detail.",
                "Cross out used headings. Leave the hard ones for last."
              ]
            },
            {
              "type": "list",
              "title": "⚠️ Traps",
              "items": [
                "The same word is not the same idea: a paragraph may mention dreams without being about dreams.",
                "One detail is not the main idea. Ask: what is the whole paragraph about?"
              ]
            },
            {
              "type": "list",
              "title": "✅ Example",
              "items": [
                "Paragraph A of Passage 1 says that a sleeping brain is far from idle. Heading: “A brain that never stops”."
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
              "label": "Questions 1–6 · Matching headings",
              "title": "Matching headings",
              "task": "i4-head1",
              "paras": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "items": [
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "source": "IELTS Reading · Passage 1"
            },
            {
              "type": "minitask",
              "label": "Questions 7–13 · True / False / Not Given",
              "title": "True / False / Not Given",
              "task": "i4-tfng1",
              "items": [
                7,
                8,
                9,
                10,
                11,
                12,
                13
              ],
              "source": "IELTS Reading · Passage 1"
            }
          ]
        },
        {
          "stage": "practice",
          "title": "Passage 2",
          "minutes": 14,
          "split": true,
          "blocks": [
            {
              "type": "minitask",
              "label": "Questions 14–19 · Matching headings",
              "title": "Matching headings",
              "task": "i4-head2",
              "paras": [
                0,
                1,
                2,
                3,
                4,
                5,
                6
              ],
              "items": [
                14,
                15,
                16,
                17,
                18,
                19
              ],
              "source": "IELTS Reading · Passage 2"
            },
            {
              "type": "minitask",
              "label": "Questions 20–26 · Sentence completion",
              "title": "Sentence completion",
              "task": "i4-sent",
              "items": [
                20,
                21,
                22,
                23,
                24,
                25,
                26
              ],
              "source": "IELTS Reading · Passage 2"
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
              "title": "Speaking Part 3 · Sleep",
              "items": [
                "Answer each question: your opinion, a reason, an example."
              ]
            },
            {
              "type": "talk",
              "title": "Let’s talk about sleep and modern life.",
              "items": [
                "Why do many people today sleep less than their grandparents did?",
                "Do you think schools should start later in the morning? (Why / Why not?)",
                "How does technology affect the way people sleep?",
                "Should employers let workers take short naps at work? (Why / Why not?)",
                "How might people’s sleeping habits change in the future?"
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
                5
              ],
              "help": HELP_HEAD4,
              "items": [
                1,
                2,
                3,
                4,
                5
              ],
              "source": "IELTS Reading · Matching headings"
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
              "source": "IELTS Reading · Vocabulary"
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
              "title": "Describe a time when you were very tired.",
              "seconds": 120,
              "plan": [
                "You should say: when it was",
                "why you were so tired",
                "what you did about it",
                "and explain how you felt afterwards."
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
                  "was": "So early lessons are hard for them.",
                  "ex": "Teenagers’ body clocks run late. For this reason, early lessons are hard for them.",
                  "tr": "по этой причине"
                },
                {
                  "e": "as a consequence",
                  "m": "as a result (more formal)",
                  "was": "So they are tired in the morning.",
                  "ex": "Teenagers go to bed late. As a consequence, they are tired in the morning.",
                  "tr": "вследствие этого"
                },
                {
                  "e": "even so",
                  "m": "but, although that is true",
                  "was": "But many schools are thinking about it.",
                  "ex": "The change is expensive. Even so, many schools are thinking about it.",
                  "tr": "тем не менее"
                },
                {
                  "e": "provided that",
                  "m": "only if",
                  "was": "Results improve if students sleep more.",
                  "ex": "Results improve, provided that students really use the extra time to sleep.",
                  "tr": "при условии, что"
                },
                {
                  "e": "as long as",
                  "m": "only if; on condition that",
                  "was": "A nap is good if it is short.",
                  "ex": "A nap is helpful as long as it is short.",
                  "tr": "при условии, что; пока"
                },
                {
                  "e": "to ensure that",
                  "m": "to make sure that something happens",
                  "was": "Some schools start later so students sleep more.",
                  "ex": "Some schools start later to ensure that students get enough sleep.",
                  "tr": "чтобы обеспечить"
                },
                {
                  "e": "in the same way",
                  "m": "to show that two things are alike",
                  "was": "And adults need sleep too.",
                  "ex": "Teenagers need plenty of sleep. In the same way, adults need enough sleep to stay alert.",
                  "tr": "точно так же"
                },
                {
                  "e": "on top of that",
                  "m": "to add one more, often negative, point (informal)",
                  "was": "And they often skip breakfast.",
                  "ex": "Many students are late for class. On top of that, they often skip breakfast.",
                  "tr": "вдобавок ко всему"
                },
                {
                  "e": "in other words",
                  "m": "to explain something again, more simply",
                  "was": "I mean, they feel sleepy later at night.",
                  "ex": "Teenagers’ body clocks run late. In other words, they feel sleepy later at night.",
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
                  "was": "Research says that short naps are good.",
                  "ex": "Research suggests that short naps improve alertness.",
                  "tr": "исследования позволяют предположить, что"
                },
                {
                  "e": "evidence suggests a link between",
                  "m": "results hint that two things are connected",
                  "was": "Sleep and grades are connected, I think.",
                  "ex": "Evidence suggests a link between poor sleep and low grades.",
                  "tr": "данные указывают на связь между"
                },
                {
                  "e": "to be associated with",
                  "m": "to be connected with",
                  "was": "Too little sleep is connected with weight gain.",
                  "ex": "Too little sleep is associated with weight gain.",
                  "tr": "быть связанным с"
                },
                {
                  "e": "to contribute to",
                  "m": "to be one of the causes of",
                  "was": "Late nights cause mistakes at school.",
                  "ex": "Late nights contribute to mistakes at school.",
                  "tr": "способствовать"
                },
                {
                  "e": "to lead to",
                  "m": "to cause something to happen later",
                  "was": "Poor sleep makes serious accidents happen.",
                  "ex": "Poor sleep can lead to serious accidents.",
                  "tr": "приводить к"
                },
                {
                  "e": "to point out that",
                  "m": "to mention an important fact",
                  "was": "Experts say that exam results depend on many things.",
                  "ex": "Experts point out that exam results depend on many things.",
                  "tr": "указывать на то, что"
                },
                {
                  "e": "it is widely believed that",
                  "m": "most people think that",
                  "was": "Many people think that sleep is a waste of time.",
                  "ex": "It is widely believed that sleep is a waste of time, but this view is changing.",
                  "tr": "широко распространено мнение, что"
                },
                {
                  "e": "according to",
                  "m": "as reported by; based on what someone says",
                  "was": "I read that teenagers need eight to ten hours.",
                  "ex": "According to sleep researchers, teenagers need eight to ten hours.",
                  "tr": "согласно"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "😴 Sleep and tiredness",
              "pack": "IELTS: Topic phrases",
              "items": [
                {
                  "e": "to drift off",
                  "m": "to fall asleep slowly",
                  "ex": "I usually drift off while I am reading.",
                  "tr": "постепенно засыпать"
                },
                {
                  "e": "to toss and turn",
                  "m": "to move around in bed and not be able to sleep",
                  "ex": "I tossed and turned for hours before the exam.",
                  "tr": "ворочаться без сна"
                },
                {
                  "e": "to build up a sleep debt",
                  "m": "to sleep less than you need, again and again",
                  "ex": "During the week I build up a sleep debt and repay it at weekends.",
                  "tr": "накапливать недосып"
                },
                {
                  "e": "to struggle to concentrate",
                  "m": "to find it very hard to focus",
                  "ex": "When I am tired, I struggle to concentrate in class.",
                  "tr": "с трудом сосредотачиваться"
                },
                {
                  "e": "to stick to a routine",
                  "m": "to keep doing things at the same times",
                  "ex": "It helps to stick to a routine, even at weekends.",
                  "tr": "придерживаться режима"
                },
                {
                  "e": "to wind down before bed",
                  "m": "to relax before going to sleep",
                  "ex": "I read for twenty minutes to wind down before bed.",
                  "tr": "расслабиться перед сном"
                },
                {
                  "e": "to take a toll on",
                  "m": "to damage something slowly",
                  "ex": "Long school days take a toll on students’ health.",
                  "tr": "негативно сказываться на"
                },
                {
                  "e": "a heavy workload",
                  "m": "a lot of work to do",
                  "ex": "A heavy workload leaves little time for rest.",
                  "tr": "большая нагрузка"
                }
              ]
            },
            {
              "type": "vocab",
              "title": "💬 Idioms",
              "pack": "IELTS: Idioms",
              "items": [
                {
                  "e": "to sleep like a log",
                  "m": "to sleep very deeply",
                  "ex": "After the long hike, I slept like a log.",
                  "tr": "спать как убитый"
                },
                {
                  "e": "to burn the midnight oil",
                  "m": "to work or study late at night",
                  "ex": "I had to burn the midnight oil to finish my project.",
                  "tr": "засиживаться за работой допоздна"
                },
                {
                  "e": "to hit the sack",
                  "m": "to go to bed (informal)",
                  "ex": "I’m exhausted, so I’m going to hit the sack.",
                  "tr": "завалиться спать"
                },
                {
                  "e": "to sleep on it",
                  "m": "to wait until tomorrow before you decide",
                  "ex": "It’s a big decision, so I’ll sleep on it.",
                  "tr": "отложить решение до утра, переспать с этим"
                },
                {
                  "e": "a night owl",
                  "m": "a person who likes staying up late",
                  "ex": "I’m a night owl, so I work best in the evening.",
                  "tr": "сова (о человеке)"
                },
                {
                  "e": "an early bird",
                  "m": "a person who likes getting up early",
                  "ex": "My dad is an early bird who wakes up at five.",
                  "tr": "жаворонок (о человеке)"
                },
                {
                  "e": "to be wide awake",
                  "m": "to be completely awake",
                  "ex": "At midnight I was still wide awake.",
                  "tr": "бодрствовать, ни в одном глазу"
                }
              ]
            }
          ]
        }
      ]
    }
  ];
})();
