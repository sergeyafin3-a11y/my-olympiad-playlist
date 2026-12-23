// Банк слов IELTS: показывается во вкладке Words; слова добавляются в «My words» кнопкой ＋ или целым списком.
// Формат строки: [выражение, значение по-английски, пример, перевод, слабое слово/фраза (необязательно)].
// Уровень: B1–B2 с выходом на C1 для Band 6–7. Слова из пака «Vocabulary pack» каждого урока добавляются в банк сами (js/wordbank.js).
(function () {
  window.IELTS_BANK = window.IELTS_BANK || [];
  var P = "IELTS: Useful synonyms";
  window.IELTS_BANK.push(
    { id: "syn-important", pack: P, icon: "⭐", title: "Instead of “important”", items: [
      ["significant", "important enough to have a clear effect", "There has been a significant change in the way people shop.", "значительный, заметный", "important"],
      ["essential", "absolutely necessary", "It is essential to sleep well before an exam.", "необходимый, крайне важный", "important"],
      ["crucial", "extremely important, because everything depends on it", "Good communication is crucial in any team.", "решающий, критически важный", "important"],
      ["vital", "necessary for life or for success", "Vitamins are vital for a child’s growth.", "жизненно важный", "important"],
      ["a key factor", "one of the most important things that decide a result", "Price is a key factor when people choose a phone.", "ключевой фактор", "an important thing"],
      ["fundamental", "forming the basic, most important part of something", "Respect is fundamental to any friendship.", "основополагающий, фундаментальный", "important"]
    ] },
    { id: "syn-good", pack: P, icon: "👍", title: "Instead of “good”", items: [
      ["beneficial", "helpful and giving a good result", "Regular exercise is beneficial for your health.", "полезный, благотворный", "good"],
      ["positive", "good and hopeful, giving a good result", "The new rule had a positive effect on the school.", "положительный", "good"],
      ["favourable", "showing approval, or helping something to succeed", "The weather was favourable for sailing.", "благоприятный", "good"],
      ["valuable", "very useful or important", "Working abroad gave me valuable experience.", "ценный", "good"],
      ["advantageous", "giving you a better position than other people", "Speaking two languages is advantageous in many jobs.", "выгодный, благоприятный", "good"],
      ["outstanding", "extremely good, much better than normal", "She gave an outstanding performance.", "выдающийся", "very good"],
      ["rewarding", "giving you a feeling of satisfaction", "Teaching can be a very rewarding job.", "приносящий удовлетворение", "good"]
    ] },
    { id: "syn-bad", pack: P, icon: "👎", title: "Instead of “bad”", items: [
      ["harmful", "causing damage or injury", "Too much sugar is harmful to teeth.", "вредный", "bad"],
      ["negative", "bad or unwelcome", "Noise has a negative effect on concentration.", "отрицательный, негативный", "bad"],
      ["detrimental", "causing harm or damage (formal)", "Stress is detrimental to your health.", "пагубный, вредный", "bad"],
      ["damaging", "causing harm to something’s reputation or health", "The scandal was damaging to the company.", "наносящий вред", "bad"],
      ["disastrous", "very bad, causing great damage", "The decision had disastrous results.", "катастрофический", "very bad"],
      ["unacceptable", "so bad that you cannot allow it", "Such rude behaviour is unacceptable.", "недопустимый", "very bad"],
      ["poor", "of low quality", "Poor air quality affects millions of people.", "плохой, низкого качества", "bad"]
    ] },
    { id: "syn-big", pack: P, icon: "📏", title: "Instead of “big”", items: [
      ["considerable", "large in amount or size", "The company spent a considerable amount of money on advertising.", "значительный", "big"],
      ["substantial", "large and important", "There was a substantial increase in prices.", "существенный, весомый", "big"],
      ["enormous", "extremely large", "The city has an enormous park in the centre.", "огромный, громадный", "very big"],
      ["vast", "extremely large in area or amount", "A vast number of people use social media every day.", "обширный, необъятный", "very big"],
      ["major", "bigger or more important than others", "Traffic is a major problem in big cities.", "крупный, основной", "big"],
      ["massive", "very big and heavy, or very large in effect", "The film was a massive success.", "массивный, огромный", "very big"]
    ] },
    { id: "syn-small", pack: P, icon: "🔹", title: "Instead of “small”", items: [
      ["minor", "small and not very important", "I had a minor problem with my phone.", "незначительный, второстепенный", "small"],
      ["slight", "small in degree", "There was a slight rise in temperature.", "небольшой, лёгкий", "small"],
      ["modest", "not very large", "She earns a modest salary.", "скромный, умеренный", "small"],
      ["limited", "not large; restricted", "Students have limited time for hobbies.", "ограниченный", "small"],
      ["negligible", "so small that it does not matter", "The difference in price is negligible.", "ничтожный, незначительный", "very small"],
      ["marginal", "very small and of little importance", "There was only a marginal improvement.", "незначительный, минимальный", "very small"]
    ] },
    { id: "syn-increase", pack: P, icon: "📈", title: "Instead of “increase”", items: [
      ["to rise", "to go up (the verb has no object)", "Prices rose by ten per cent last year.", "подниматься, повышаться", "to go up"],
      ["to grow", "to become bigger or more over time", "The number of cyclists has grown steadily.", "расти, увеличиваться", "to get bigger"],
      ["to climb", "to go up gradually", "Sales climbed during the summer.", "подниматься", "to go up"],
      ["to soar", "to rise very quickly and a lot", "House prices soared in the city centre.", "резко взлетать", "to go up a lot"],
      ["to surge", "to increase suddenly and strongly", "Online shopping surged during the holidays.", "резко возрастать", "to go up quickly"],
      ["to shoot up", "to increase very quickly and suddenly (informal)", "Prices shot up last winter.", "резко подскочить", "to go up quickly"]
    ] },
    { id: "syn-decrease", pack: P, icon: "📉", title: "Instead of “decrease”", items: [
      ["to fall", "to go down", "The number of visitors fell in winter.", "снижаться, уменьшаться", "to go down"],
      ["to drop", "to fall suddenly or by a large amount", "Temperatures dropped below zero.", "резко падать", "to go down"],
      ["to decline", "to become less in number or quality, usually slowly", "Interest in the club has declined.", "идти на спад, ухудшаться", "to go down"],
      ["to plummet", "to fall very fast and a long way", "Prices plummeted after the news.", "резко падать, обваливаться", "to go down a lot"],
      ["to dip", "to go down a little, usually for a short time", "Sales dipped slightly in March.", "слегка снижаться", "to go down a bit"],
      ["to diminish", "to become smaller or less important", "Her fear diminished with time.", "уменьшаться, ослабевать", "to go down"]
    ] },
    { id: "syn-show", pack: P, icon: "🔍", title: "Instead of “show”", items: [
      ["to demonstrate", "to show clearly that something is true", "The study demonstrates that sleep improves memory.", "демонстрировать, доказывать", "to show"],
      ["to indicate", "to be a sign of something", "The results indicate a clear trend.", "указывать на", "to show"],
      ["to reveal", "to make something known that was secret", "The survey revealed a surprising answer.", "раскрывать, показывать", "to show"],
      ["to illustrate", "to explain or show by using an example", "This graph illustrates the changes since 2010.", "иллюстрировать, пояснять", "to show"],
      ["to highlight", "to make people notice something important", "The report highlights the need for better schools.", "подчёркивать, выделять", "to show"],
      ["to confirm", "to say or show that something is true", "The test confirmed our suspicion.", "подтверждать", "to show"]
    ] },
    { id: "syn-think", pack: P, icon: "💭", title: "Instead of “think”", items: [
      ["to believe", "to feel sure that something is true", "I believe that everyone should learn a second language.", "полагать, верить", "to think"],
      ["to consider", "to think carefully about something", "Many people consider travel an important part of education.", "считать, рассматривать", "to think"],
      ["to argue", "to give reasons to support an opinion", "Some experts argue that homework should be banned.", "доказывать, приводить доводы", "to say"],
      ["to claim", "to say that something is true, often without proof", "Some people claim that money brings happiness.", "заявлять", "to say"],
      ["to maintain", "to keep saying that something is true", "She maintained that she was right.", "настаивать на своём", "to say"],
      ["to assume", "to think that something is true without checking", "Many people assume that older people dislike technology.", "предполагать", "to think"]
    ] },
    { id: "syn-help", pack: P, icon: "🤝", title: "Instead of “help”", items: [
      ["to assist", "to help someone do something (formal)", "Volunteers assist the elderly with shopping.", "помогать, содействовать", "to help"],
      ["to support", "to help or encourage someone or something", "Parents should support their children’s choices.", "поддерживать", "to help"],
      ["to benefit", "to be useful to someone", "Cheaper bus tickets would benefit students.", "приносить пользу", "to help"],
      ["to contribute to", "to help to make something happen", "Cars contribute to air pollution.", "способствовать, вносить вклад", "to cause"],
      ["to promote", "to help something to develop or become popular", "Sport promotes teamwork.", "способствовать, продвигать", "to help"],
      ["to facilitate", "to make something easier (formal)", "Technology facilitates learning.", "облегчать, способствовать", "to make easier"]
    ] },
    { id: "syn-problem", pack: P, icon: "🧩", title: "Instead of “problem”", items: [
      ["an issue", "a topic or problem that people discuss", "Climate change is a serious issue.", "вопрос, проблема", "a problem"],
      ["a challenge", "something difficult that tests your ability", "Learning a language is a challenge.", "вызов, сложная задача", "a problem"],
      ["a difficulty", "a problem that makes something hard to do", "The biggest difficulty for new students is finding friends.", "трудность", "a problem"],
      ["a drawback", "a disadvantage of something that is otherwise good", "The main drawback of the flat is the noise.", "недостаток", "a problem"],
      ["an obstacle", "something that stops you from doing something", "Lack of money is a major obstacle to studying abroad.", "препятствие", "a problem"],
      ["a concern", "something that worries many people", "Safety is a growing concern.", "забота, беспокойство", "a problem"]
    ] },
    { id: "syn-people", pack: P, icon: "👥", title: "Instead of “people”", items: [
      ["individuals", "single people, thought of separately", "Individuals can reduce waste by recycling.", "отдельные люди, личности", "people"],
      ["citizens", "people who live in a city or country", "Citizens have the right to vote.", "граждане", "people"],
      ["residents", "people who live in a place", "Local residents complained about the noise.", "жители", "people"],
      ["the public", "ordinary people in general", "The public should be told the truth.", "общественность, население", "people"],
      ["the population", "all the people who live in a place", "The population of the city has doubled.", "население", "people"],
      ["society", "all the people who live together in a country", "Society needs more teachers.", "общество", "people"]
    ] },
    { id: "syn-use-get", pack: P, icon: "🧰", title: "Instead of “use”, “get”, “need”", items: [
      ["to utilise", "to use something in a practical way (formal)", "Schools should utilise modern technology.", "использовать, применять", "to use"],
      ["to employ", "to use a method or skill; to give someone a job", "Teachers employ different methods.", "использовать; нанимать", "to use"],
      ["to obtain", "to get something, often with effort", "You must obtain a visa before you travel.", "получать, добывать", "to get"],
      ["to acquire", "to get a skill or an object", "Children acquire language very quickly.", "приобретать, усваивать", "to get"],
      ["to gain", "to get something useful, such as experience", "Students gain experience from part-time work.", "получать, приобретать", "to get"],
      ["to require", "to need something (formal)", "This job requires good communication skills.", "требовать, нуждаться", "to need"],
      ["to be essential for", "to be absolutely needed for something", "Practice is essential for progress.", "быть необходимым для", "to need"]
    ] },
    { id: "syn-change", pack: P, icon: "🔄", title: "Instead of “change”, “different”, “many”", items: [
      ["to alter", "to make something different, often a little", "They altered the plan at the last minute.", "изменять, менять", "to change"],
      ["to transform", "to change something completely", "The internet has transformed the way we study.", "преображать, полностью менять", "to change"],
      ["to shift", "to move or change from one position to another", "Public opinion has shifted in recent years.", "смещаться, меняться", "to change"],
      ["diverse", "including many different kinds", "London is a culturally diverse city.", "разнообразный", "different"],
      ["distinct", "clearly different", "The two cultures are quite distinct.", "отчётливый, явно отличающийся", "different"],
      ["various", "several different", "Students choose from various courses.", "различные, разные", "different"],
      ["numerous", "very many", "Numerous studies have shown the same result.", "многочисленные", "many"]
    ] },
    { id: "syn-feelings", pack: P, icon: "😊", title: "Instead of “happy”, “sad”, “tired”…", items: [
      ["delighted", "very pleased and happy", "I was delighted with my exam results.", "очень рад, доволен", "very happy"],
      ["thrilled", "extremely excited and pleased about something", "She was thrilled to get the job.", "в полном восторге, взволнован", "very happy"],
      ["content", "quietly happy and satisfied", "He is content with a simple life.", "довольный, удовлетворённый", "happy"],
      ["miserable", "very unhappy", "I felt miserable after the argument.", "несчастный, подавленный", "sad"],
      ["furious", "extremely angry", "My dad was furious when he saw the mess.", "в ярости", "very angry"],
      ["irritated", "annoyed, often by something small that keeps happening", "I was irritated by the noise next door.", "раздражённый", "angry"],
      ["exhausted", "extremely tired", "After the trip we were exhausted.", "измотанный", "very tired"],
      ["anxious", "worried and nervous", "Many students feel anxious before exams.", "тревожный, обеспокоенный", "worried"],
      ["astonished", "very surprised", "I was astonished by how cheap it was.", "поражённый", "very surprised"]
    ] },
    { id: "syn-say", pack: P, icon: "🗣️", title: "Instead of “say”", items: [
      ["to state", "to say something clearly and formally", "The report states that crime has fallen.", "заявлять, констатировать", "to say"],
      ["to mention", "to say something briefly", "She mentioned that she was moving.", "упоминать", "to say"],
      ["to remark", "to say something as a comment", "She remarked that the soup was cold.", "замечать, отмечать", "to say"],
      ["to suggest", "to give an idea or a plan", "I suggest taking a taxi.", "предлагать, советовать", "to say"],
      ["to admit", "to say that something unpleasant is true", "I admit that I made a mistake.", "признавать", "to say"],
      ["to emphasise", "to say that something is especially important", "The teacher emphasised the importance of practice.", "подчёркивать", "to say"]
    ] }
  );
})();
(function () {
  window.IELTS_BANK = window.IELTS_BANK || [];
  var T = "IELTS: Topic phrases", C = "IELTS: Collocations", W1 = "IELTS: Writing Task 1", PV = "IELTS: Phrasal verbs", LK = "IELTS: Linking words", ID = "IELTS: Idioms", OP = "IELTS: Opinion phrases";
  window.IELTS_BANK.push(
    // ---------- темы ----------
    { id: "top-education", pack: T, icon: "🎓", title: "Education", items: [
      ["to resit an exam", "to take an exam again after failing it", "She had to resit the maths exam in August.", "пересдавать экзамен"],
      ["to drop out of school", "to leave school before finishing", "He dropped out of school at sixteen.", "бросить школу"],
      ["distance learning", "studying from home using the internet", "Distance learning suits people who work full-time.", "дистанционное обучение"],
      ["a gap year", "a year between school and university, often used for travel", "She spent her gap year volunteering in Peru.", "«год перерыва» перед университетом"],
      ["extracurricular activities", "clubs and sports outside normal lessons", "Extracurricular activities help students make friends.", "внеклассные занятия"],
      ["compulsory subjects", "subjects that all students must study", "Maths and English are compulsory subjects.", "обязательные предметы"],
      ["to meet a deadline", "to finish something on time", "I always meet my deadlines.", "уложиться в срок"],
      ["higher education", "education at a university or college", "More people go into higher education than before.", "высшее образование"],
      ["to revise for an exam", "to read your notes again before a test", "I revised for two weeks before the test.", "повторять материал к экзамену"]
    ] },
    { id: "top-technology", pack: T, icon: "💻", title: "Technology", items: [
      ["artificial intelligence", "computer systems that can do tasks that need human thinking", "Artificial intelligence is changing many jobs.", "искусственный интеллект"],
      ["to keep up with technology", "to learn about the newest devices and systems", "It is hard for older people to keep up with technology.", "идти в ногу с технологиями"],
      ["social media platforms", "websites and apps where people share content", "Teenagers spend hours on social media platforms.", "платформы соцсетей"],
      ["to go viral", "to spread very fast on the internet", "Her video went viral overnight.", "стать вирусным"],
      ["a digital detox", "a time when you do not use phones or computers", "I did a digital detox at the weekend.", "цифровой детокс"],
      ["online privacy", "keeping your personal information safe on the internet", "Online privacy is a growing worry.", "конфиденциальность в сети"],
      ["to be glued to a screen", "to look at a screen all the time (informal)", "My brother is glued to his phone.", "не отрываться от экрана"],
      ["a technological breakthrough", "an important new discovery in technology", "The invention of the smartphone was a technological breakthrough.", "технологический прорыв"],
      ["to spread misinformation", "to share false information", "Social media can spread misinformation quickly.", "распространять ложную информацию"]
    ] },
    { id: "top-environment", pack: T, icon: "🌍", title: "Environment", items: [
      ["global warming", "the rise in the Earth’s temperature", "Global warming is melting the ice caps.", "глобальное потепление"],
      ["greenhouse gas emissions", "gases from cars and factories that warm the planet", "We must cut greenhouse gas emissions.", "выбросы парниковых газов"],
      ["renewable energy", "energy from the sun, wind or water", "Many countries invest in renewable energy.", "возобновляемая энергия"],
      ["fossil fuels", "coal, oil and gas", "Fossil fuels will not last for ever.", "ископаемое топливо"],
      ["deforestation", "cutting down large areas of forest", "Deforestation destroys the homes of animals.", "вырубка лесов"],
      ["a carbon footprint", "the amount of carbon dioxide a person or company produces", "Flying increases your carbon footprint.", "углеродный след"],
      ["plastic pollution", "rubbish made of plastic that damages nature", "Plastic pollution harms sea animals.", "пластиковое загрязнение"],
      ["to protect wildlife", "to keep wild animals and plants safe", "National parks help to protect wildlife.", "охранять дикую природу"],
      ["sustainable development", "growth that does not damage the future", "Sustainable development is a goal for many cities.", "устойчивое развитие"]
    ] },
    { id: "top-health", pack: T, icon: "🩺", title: "Health", items: [
      ["a balanced diet", "a diet with the right amounts of different foods", "A balanced diet includes fruit and vegetables.", "сбалансированное питание"],
      ["a sedentary lifestyle", "a way of living with very little movement", "A sedentary lifestyle can cause health problems.", "малоподвижный образ жизни"],
      ["to suffer from stress", "to feel stress in a way that harms you", "Many office workers suffer from stress.", "страдать от стресса"],
      ["to boost your immune system", "to make your body better at fighting illness", "Vitamin C may boost your immune system.", "укреплять иммунитет"],
      ["mental health", "the health of your mind and emotions", "Sleep is important for mental health.", "психическое здоровье"],
      ["to get enough sleep", "to sleep for as long as your body needs", "Teenagers need to get enough sleep.", "высыпаться"],
      ["junk food", "food that is quick but not healthy", "Junk food is cheap and tasty, but unhealthy.", "вредная еда, фастфуд"],
      ["to recover from an illness", "to become well again", "It took her a month to recover from the flu.", "оправиться от болезни"],
      ["to take regular exercise", "to do sport or physical activity often", "Doctors advise us to take regular exercise.", "регулярно заниматься спортом"]
    ] },
    { id: "top-work", pack: T, icon: "💼", title: "Work and money", items: [
      ["to earn a living", "to get money by working", "He earns a living as a translator.", "зарабатывать на жизнь"],
      ["a well-paid job", "a job that gives a lot of money", "She found a well-paid job in a bank.", "хорошо оплачиваемая работа"],
      ["work-life balance", "the right amount of time for work and for free time", "A good work-life balance makes people happier.", "баланс работы и личной жизни"],
      ["to work from home", "to do your job at home, not in an office", "Many people now work from home.", "работать из дома"],
      ["job satisfaction", "the feeling of enjoying your work", "Salary is not the only part of job satisfaction.", "удовлетворённость работой"],
      ["to be promoted", "to get a better position at work", "He was promoted after two years.", "получить повышение"],
      ["to be made redundant", "to lose your job because the company does not need you", "Hundreds of workers were made redundant.", "попасть под сокращение"],
      ["a career path", "the series of jobs a person has during their life", "She is thinking about her career path.", "карьерный путь"],
      ["to save up for something", "to keep money to buy something later", "I am saving up for a laptop.", "копить на что-то"]
    ] },
    { id: "top-society", pack: T, icon: "⚖️", title: "Society and crime", items: [
      ["to commit a crime", "to do something illegal", "Young people who commit crimes need help.", "совершить преступление"],
      ["a heavy fine", "a large payment as a punishment", "Drivers who park here face a heavy fine.", "крупный штраф"],
      ["a deterrent", "something that stops people from doing something bad", "Strict punishment is a deterrent.", "сдерживающий фактор"],
      ["law-abiding citizens", "people who obey the law", "Most people are law-abiding citizens.", "законопослушные граждане"],
      ["community service", "unpaid work for the public as a punishment", "He did fifty hours of community service.", "общественные работы"],
      ["to enforce the law", "to make sure people obey the law", "The police enforce the law.", "обеспечивать соблюдение закона"],
      ["the generation gap", "the difference in ideas between old and young", "The generation gap can cause arguments.", "разрыв между поколениями"],
      ["the gap between rich and poor", "the difference in wealth between groups", "The gap between rich and poor is growing.", "разрыв между богатыми и бедными"],
      ["youth unemployment", "lack of jobs for young people", "Youth unemployment is high in some regions.", "безработица среди молодёжи"]
    ] },
    { id: "top-travel", pack: T, icon: "✈️", title: "Travel and tourism", items: [
      ["to book in advance", "to reserve a place early", "Book in advance to get cheaper tickets.", "бронировать заранее"],
      ["a package holiday", "a holiday where travel and hotel are sold together", "A package holiday is easy to organise.", "готовый (пакетный) тур"],
      ["a tourist attraction", "a place that tourists want to visit", "The castle is a famous tourist attraction.", "туристическая достопримечательность"],
      ["culture shock", "the feeling of confusion in a very different country", "I had culture shock in my first week abroad.", "культурный шок"],
      ["to travel on a budget", "to travel without spending much money", "They travelled on a budget by staying in hostels.", "путешествовать экономно"],
      ["a popular destination", "a place that many travellers choose", "Spain is a popular destination for families.", "популярное направление"],
      ["jet lag", "tiredness after a long flight across time zones", "I still have jet lag from the flight.", "джетлаг"],
      ["a hidden gem", "a lovely place that few people know about", "The little café is a real hidden gem.", "скрытая жемчужина, малоизвестное чудесное место"],
      ["a sightseeing tour", "a trip to see the famous places of a city", "We took a sightseeing tour of Rome.", "экскурсия по достопримечательностям"]
    ] },
    { id: "top-media", pack: T, icon: "📰", title: "Media and advertising", items: [
      ["breaking news", "very new and important news", "The TV channel interrupted the film with breaking news.", "срочные новости"],
      ["a reliable source", "a place where you can trust the information", "Always check that the website is a reliable source.", "надёжный источник"],
      ["a target audience", "the group of people an advert is made for", "The target audience for this game is teenagers.", "целевая аудитория"],
      ["to catch someone’s attention", "to make someone notice something", "Bright colours catch your attention.", "привлечь внимание"],
      ["celebrity endorsement", "when a famous person says a product is good", "Celebrity endorsement can increase sales.", "реклама со знаменитостью"],
      ["to be influenced by", "to be changed by someone or something", "Young people are easily influenced by adverts.", "поддаваться влиянию"],
      ["a news outlet", "a newspaper, TV or website that reports news", "Every news outlet covered the story.", "СМИ, новостное издание"],
      ["a persuasive advert", "an advert that makes you want to buy", "The most persuasive adverts tell a story.", "убедительная реклама"]
    ] },
    { id: "top-city", pack: T, icon: "🏙️", title: "Cities and housing", items: [
      ["affordable housing", "homes that people with ordinary salaries can pay for", "The city needs more affordable housing.", "доступное жильё"],
      ["rush hour", "the busy time when many people travel to or from work", "I avoid the metro at rush hour.", "час пик"],
      ["a built-up area", "a place full of buildings", "It was hard to find a quiet place in the built-up area.", "застроенная территория"],
      ["green spaces", "parks and gardens in a city", "Green spaces improve the quality of life.", "зелёные зоны"],
      ["overcrowded", "with too many people", "The beaches are overcrowded in summer.", "переполненный"],
      ["public amenities", "services such as parks, libraries and sports centres", "The town has excellent public amenities.", "общественные удобства и услуги"],
      ["urban regeneration", "making an old part of a city new again", "Urban regeneration has transformed the old port.", "обновление городской среды"],
      ["a high-rise building", "a very tall building", "Many families live in high-rise buildings.", "высотное здание"]
    ] },
    { id: "top-free-time", pack: T, icon: "🎨", title: "Free time and relationships", items: [
      ["to unwind", "to relax after work or study", "I unwind by listening to music.", "расслабляться"],
      ["to be keen on", "to like something very much", "She is keen on photography.", "увлекаться"],
      ["to take up a hobby", "to start a new activity for pleasure", "He took up a hobby after he retired.", "увлечься хобби"],
      ["to spend quality time", "to spend time together in a good, meaningful way", "We try to spend quality time as a family.", "проводить время с близкими с пользой"],
      ["to get on well with someone", "to have a good relationship with someone", "I get on well with my classmates.", "хорошо ладить с кем-то"],
      ["to grow apart", "to become less close over time", "Friends sometimes grow apart.", "отдалиться друг от друга"],
      ["to keep in touch", "to stay in contact", "We keep in touch by video calls.", "поддерживать связь"],
      ["to have a lot in common", "to share many interests", "We have a lot in common.", "иметь много общего"]
    ] },

    // ---------- сочетания слов ----------
    { id: "col-verbs", pack: C, icon: "🧱", title: "Collocations: make, do, take, have, give", items: [
      ["to make progress", "to improve or move forward", "I am making progress with my English.", "делать успехи"],
      ["to make an effort", "to try hard", "He made an effort to arrive early.", "прилагать усилия"],
      ["to make a difference", "to have an important effect", "One person can make a difference.", "иметь значение, менять что-то"],
      ["to make sense", "to be easy to understand or reasonable", "The new rule does not make sense.", "иметь смысл"],
      ["to do research", "to study a subject carefully", "Scientists do research on sleep.", "проводить исследование"],
      ["to do damage", "to harm something", "The storm did serious damage.", "наносить ущерб"],
      ["to do someone a favour", "to help someone as a kindness", "Could you do me a favour?", "оказать услугу"],
      ["to take responsibility for", "to accept that something is your duty or fault", "Parents should take responsibility for their children.", "брать на себя ответственность"],
      ["to take advantage of", "to use an opportunity", "Take advantage of the free classes.", "воспользоваться"],
      ["to take into account", "to remember something when you decide", "You must take the cost into account.", "учитывать"],
      ["to take place", "to happen", "The festival takes place in July.", "проходить, происходить"],
      ["to have an impact on", "to have a strong effect on", "Technology has an impact on everyday life.", "влиять на"],
      ["to have access to", "to be able to use or get something", "Everyone should have access to clean water.", "иметь доступ к"],
      ["to give priority to", "to treat something as more important than other things", "Hospitals give priority to emergencies.", "отдавать приоритет"]
    ] },
    { id: "col-more", pack: C, icon: "🔗", title: "More collocations for Writing and Speaking", items: [
      ["to pay attention to", "to listen or look carefully", "Pay attention to the instructions.", "обращать внимание на"],
      ["to play a role in", "to be part of something and affect it", "Parents play a role in their children’s education.", "играть роль в"],
      ["to reach a conclusion", "to decide after thinking", "The researchers reached a conclusion.", "прийти к выводу"],
      ["to run the risk of", "to do something that could have a bad result", "You run the risk of losing your work if you do not save it.", "рисковать (чем-то)"],
      ["to draw attention to", "to make people notice", "The campaign draws attention to the problem.", "привлекать внимание к"],
      ["to set an example", "to behave in a way others can follow", "Teachers should set a good example.", "подавать пример"],
      ["to put pressure on", "to make someone feel they must do something", "Exams put pressure on students.", "оказывать давление на"],
      ["to face a challenge", "to have to deal with something difficult", "Small businesses face many challenges.", "сталкиваться с трудностью"],
      ["to meet the needs of", "to give people what they need", "The school meets the needs of all students.", "удовлетворять потребности"],
      ["a heavy workload", "a lot of work to do", "Students with a heavy workload need support.", "большая нагрузка"],
      ["a wide variety of", "many different kinds of", "The market sells a wide variety of food.", "большое разнообразие"],
      ["a long-term solution", "a way to solve a problem for a long time", "We need a long-term solution to traffic.", "долгосрочное решение"],
      ["common sense", "the ability to make good, practical decisions", "It is common sense to wear a helmet.", "здравый смысл"],
      ["peer pressure", "the feeling that you must do what your friends do", "Teenagers often feel peer pressure.", "давление сверстников"]
    ] },

    // ---------- Writing Task 1 ----------
    { id: "w1-trends", pack: W1, icon: "📊", title: "Describing trends (Writing Task 1)", items: [
      ["to increase steadily", "to go up slowly and regularly", "The number of users increased steadily over ten years.", "неуклонно расти"],
      ["to rise sharply", "to go up quickly by a large amount", "Sales rose sharply in December.", "резко вырасти"],
      ["to fall dramatically", "to go down very much and very fast", "Prices fell dramatically after 2008.", "резко упасть"],
      ["to remain stable", "to stay about the same", "The figure remained stable at 20 per cent.", "оставаться стабильным"],
      ["to level off", "to stop rising or falling and become flat", "The curve levelled off in 2015.", "выходить на плато, выравниваться"],
      ["to fluctuate", "to go up and down", "The temperature fluctuated between 5 and 12 degrees.", "колебаться"],
      ["to reach a peak of", "to get to the highest point", "Sales reached a peak of 90 thousand in July.", "достичь пика"],
      ["to hit a low of", "to get to the lowest point", "The figure hit a low of 10 per cent in 2012.", "опуститься до минимума"],
      ["a slight decline", "a small fall", "There was a slight decline in the second half.", "небольшое снижение"],
      ["a gradual increase", "a slow rise", "The chart shows a gradual increase in car ownership.", "постепенный рост"],
      ["a sudden spike", "a sudden, short rise to a high level", "There was a sudden spike in January.", "резкий скачок"]
    ] },
    { id: "w1-compare", pack: W1, icon: "⚖️", title: "Comparing and giving numbers", items: [
      ["to account for", "to be a certain part of a total", "Rent accounts for 40 per cent of the budget.", "составлять (долю)"],
      ["to make up", "to form the parts of a whole", "Women make up 60 per cent of students.", "образовывать, составлять часть"],
      ["the proportion of", "the part of a total", "The proportion of older people is growing.", "доля"],
      ["the figure for", "the number for something", "The figure for 2020 was higher.", "показатель для"],
      ["twice as many as", "two times the number of", "Twice as many people use buses as trains.", "вдвое больше, чем"],
      ["just over", "a little more than", "Just over half of the students walk to school.", "чуть больше чем"],
      ["just under", "a little less than", "Just under ten per cent of people agreed.", "чуть меньше чем"],
      ["approximately", "about; not exactly", "Approximately 30 per cent of people agreed.", "приблизительно"],
      ["a quarter", "25 per cent of the total", "A quarter of the students walk to school.", "четверть"],
      ["a third", "about 33 per cent of the total", "A third of the respondents were teenagers.", "треть"],
      ["a fifth", "20 per cent of the total", "A fifth of the people disagreed.", "одна пятая"],
      ["by contrast", "used to compare two different things", "By contrast, the figure for men fell.", "напротив, в отличие от этого"],
      ["over the period shown", "during the years on the graph", "Over the period shown, prices doubled.", "за показанный период"],
      ["a marked difference", "a clear difference that is easy to notice", "There was a marked difference between boys and girls.", "заметная разница"]
    ] },

    // ---------- фразовые глаголы ----------
    { id: "pv-speaking", pack: PV, icon: "🧗", title: "Phrasal verbs for Speaking", items: [
      ["to figure out", "to understand or find the answer", "I couldn’t figure out how the app works.", "разобраться, понять"],
      ["to end up", "to finally be in a place or situation", "We ended up in a tiny café.", "оказаться, в итоге попасть"],
      ["to work out", "to find an answer; to do exercise", "I worked out the price. / I work out three times a week.", "вычислить; тренироваться"],
      ["to carry out", "to do a plan or a piece of work", "Scientists carried out the experiment.", "проводить, выполнять"],
      ["to bring about", "to make something happen", "The internet brought about huge changes.", "вызвать, привести к"],
      ["to point out", "to tell someone something they did not notice", "My teacher pointed out a mistake.", "указать на"],
      ["to turn out", "to prove to be, after all", "The day turned out to be great.", "оказаться"],
      ["to set off", "to start a journey", "We set off at six o’clock.", "отправиться в путь"],
      ["to fall behind", "to do worse than others", "He fell behind in maths.", "отставать"],
      ["to catch up on", "to do something you did not have time to do earlier", "I need to catch up on my homework.", "наверстать (упущенное)"],
      ["to make up your mind", "to decide", "I can’t make up my mind between the two.", "принять решение"],
      ["to cheer someone up", "to make a sad person happier", "A funny film cheered me up.", "поднять настроение"],
      ["to bear in mind", "to remember something important when you decide", "Bear in mind that prices are high in summer.", "иметь в виду, помнить"],
      ["to count on", "to trust someone to help you", "You can count on me.", "рассчитывать на"],
      ["to deal with", "to handle a problem", "How do you deal with stress?", "иметь дело с, заниматься, иметь дело с"],
      ["to cope with", "to manage a difficult situation", "She copes well with pressure.", "справляться с"]
    ] }
  );
})();
(function () {
  window.IELTS_BANK = window.IELTS_BANK || [];
  var LK = "IELTS: Linking words", ID = "IELTS: Idioms", OP = "IELTS: Opinion phrases";
  window.IELTS_BANK.push(
    { id: "link-more", pack: LK, icon: "🔗", title: "Linking ideas in Writing and Speaking", items: [
      ["furthermore", "also; used to add a stronger point at the start of a sentence (formal)", "Furthermore, public transport is cheaper.", "более того", "and"],
      ["besides", "also; used to add a point in speech (informal)", "Besides, it is too expensive.", "кроме того (в разговоре)", "and"],
      ["moreover", "also; used to add a related point (formal)", "The course is cheap. Moreover, it is online.", "к тому же, помимо этого", "and"],
      ["nevertheless", "in spite of what was just said", "It was raining. Nevertheless, we went out.", "тем не менее", "but"],
      ["whereas", "used to compare two different things", "Some people prefer cities, whereas others like villages.", "тогда как", "but"],
      ["in spite of", "despite; used before a noun or -ing", "In spite of the cost, many people buy new phones.", "несмотря на", "despite"],
      ["as a result of", "because of something", "As a result of the rain, the match was cancelled.", "в результате", "because of"],
      ["thanks to", "because of something good", "Thanks to the internet, we can study anywhere.", "благодаря", "because of"],
      ["hence", "for this reason (formal)", "Costs are rising; hence the higher prices.", "следовательно, отсюда", "so"],
      ["in conclusion", "used to start the last part of an essay", "In conclusion, the benefits outweigh the risks.", "в заключение", "finally"],
      ["on the whole", "in general, thinking about everything", "On the whole, I enjoyed the trip.", "в целом", "mostly"],
      ["to a large extent", "mostly; to a big degree", "To a large extent, success depends on practice.", "в значительной степени", "very much"],
      ["all things considered", "after thinking about all the points", "All things considered, I would choose the train.", "учитывая всё", "in the end"],
      ["otherwise", "if not; if that does not happen", "Leave now. Otherwise, you will miss the bus.", "иначе", "or"],
      ["to start with", "as the first point; at the beginning", "To start with, it is too expensive.", "для начала", "first"]
    ] },
    { id: "id-speaking", pack: ID, icon: "🎭", title: "Idioms that sound natural (Speaking)", items: [
      ["a piece of cake", "something very easy", "The exam was a piece of cake.", "проще простого"],
      ["under the weather", "a little ill", "I’m feeling a bit under the weather today.", "нездоровится"],
      ["the last straw", "the final problem that makes you lose patience", "The delay was the last straw.", "последняя капля"],
      ["to get cold feet", "to become nervous before doing something", "He got cold feet before the speech.", "струсить в последний момент"],
      ["to be on the same page", "to agree and understand the same thing", "Let’s make sure we are on the same page.", "быть на одной волне, понимать одинаково"],
      ["to break the ice", "to start a friendly conversation", "A joke helped to break the ice.", "растопить лёд"],
      ["a hot topic", "something that many people talk about", "Climate change is a hot topic.", "актуальная тема"],
      ["to bite off more than you can chew", "to try to do too much", "I bit off more than I could chew with three jobs.", "взять на себя слишком много"],
      ["to call it a day", "to stop working", "It’s late, so let’s call it a day.", "закончить на сегодня"],
      ["in the same boat", "in the same difficult situation", "We are all in the same boat before exams.", "в одной лодке"],
      ["out of the blue", "suddenly and unexpectedly", "She called me out of the blue.", "как гром среди ясного неба"],
      ["easier said than done", "difficult to do, although it sounds easy", "Quitting sugar is easier said than done.", "легко сказать, трудно сделать"],
      ["to beat about the bush", "to avoid saying what you really mean (US: beat around)", "Stop beating about the bush and tell me.", "ходить вокруг да около"],
      ["to be a night owl", "to prefer to stay awake late", "I’m a night owl, so I study in the evening.", "«сова»"],
      ["to have a sweet tooth", "to love sweet food", "I have a sweet tooth, especially for chocolate.", "сладкоежка"]
    ] },
    { id: "op-views", pack: OP, icon: "💬", title: "Giving your opinion", items: [
      ["in my view", "I think (a bit more formal)", "In my view, homework should be shorter.", "на мой взгляд"],
      ["if you ask me", "I think (informal)", "If you ask me, cities are too noisy.", "по-моему; если хотите знать моё мнение"],
      ["the way I see it", "my opinion is", "The way I see it, both sides are right.", "как я это вижу"],
      ["I strongly believe that", "I am very sure that", "I strongly believe that everyone needs sport.", "я твёрдо убеждён, что"],
      ["there is no doubt that", "it is completely certain that", "There is no doubt that exercise helps.", "нет сомнений, что"],
      ["it could be argued that", "some people may say that", "It could be argued that cars are more convenient.", "можно утверждать, что"],
      ["to some extent", "partly", "To some extent, I agree with the idea.", "до некоторой степени"],
      ["on balance", "after thinking about the good and bad sides", "On balance, I prefer living in a small town.", "в целом, взвесив всё"],
      ["I’m in two minds about", "I can’t decide", "I’m in two minds about moving abroad.", "я в раздумьях, колеблюсь"],
      ["I couldn’t agree more", "I completely agree", "I couldn’t agree more with that.", "полностью согласен"],
      ["I see your point, but", "I understand, but I think differently", "I see your point, but I disagree.", "понимаю вашу мысль, но"],
      ["to be frank", "to say honestly, even if it is unpleasant", "To be frank, I did not enjoy the film.", "откровенно говоря"],
      ["to be honest", "to say what you really think", "To be honest, I’ve never tried it.", "честно говоря"],
      ["it depends on", "the answer changes with the situation", "It depends on the weather.", "зависит от"]
    ] },
    { id: "op-time", pack: OP, icon: "⏳", title: "Buying time when you speak", items: [
      ["that’s an interesting question", "a phrase to give yourself time to think", "That’s an interesting question. Let me think.", "интересный вопрос"],
      ["let me think for a moment", "a phrase to give yourself time", "Let me think for a moment.", "дайте мне подумать"],
      ["how can I put it", "a phrase when you look for the right words", "It was, how can I put it, unforgettable.", "как бы это сказать"],
      ["what I mean is", "a phrase to explain your idea again", "What I mean is that people need more time.", "я имею в виду"],
      ["to put it simply", "to say it in an easy way", "To put it simply, the plan is too expensive.", "проще говоря"],
      ["as far as I know", "from what I know, but I may be wrong", "As far as I know, the shop is closed.", "насколько я знаю"],
      ["let me see", "a phrase you say while you think", "Let me see… I’d say about six.", "дайте посмотреть; так…"],
      ["well, it’s hard to say", "a phrase that shows the question is difficult", "Well, it’s hard to say, because it depends on the situation.", "ну, трудно сказать"]
    ] }
  );
})();
