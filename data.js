/* ====== ЗДЕСЬ МЕНЯЕШЬ ВСЁ СОДЕРЖИМОЕ САЙТА ======
   Поменял файл на GitHub → обновил страницу → всё изменилось.
   Каждый урок: id (уникальный, не меняй после начала), title, date (ГГГГ-ММ-ДД),
   слова (en + tr, лучше 20 штук) и текст, где эти слова используются.
   Необязательно у слова: note (пояснение, которое видно после ошибки), fill (задания с пропуском ___),
   why (почему слово подходит в предложении: ключ — предложение целиком, значение — объяснение),
   p (часть речи: v глагол, a прилагательное, d наречие, n существительное — чтобы варианты ответа не путались).
   dialog (мини-диалог, 3–4 реплики): [{ scene?, them, themTr, opts: [правильный, неправильный, неправильный], tr, why }].
   Первый вариант в opts — всегда правильный (на экране варианты перемешиваются). Без dialog режим просто не показывается.
   Новый урок проще всего сделать на странице admin.html — она сама напишет блок кода.
   Слова в тексте пиши в той же форме (допустимы окончания -s, -ed, -ing). */
window.APP = {
  title: "English Step by Step",
  subtitle: "Учим слова и сразу читаем их в тексте",
  theme: { accent: "#15233b", paper: "#eef3f8", mark: "#ffe14d", good: "#1f9d6b", bad: "#d64550" },
  lessons: [
    {
      id: "day1",
      title: "Урок 1",
      date: "2026-11-24",
      words: [
        { en: "important", tr: "важный", note: "Важный. «It is important.» — «Это важно». Часто: «It is important to + глагол»." },
        { en: "travel", tr: "путешествовать", note: "Путешествовать. «I like to travel.» — «Люблю путешествовать». Это и глагол, и существительное (поездки)." },
        { en: "agree", tr: "соглашаться", note: "Соглашаться. «I agree.» — «Я согласен». Противоположное: «I don't agree»." },
        { en: "offer", tr: "предложение", note: "Предложение или предлагать помощь/вещь. «Can I offer you tea?» — «Могу предложить вам чаю?»" },
        { en: "difficult", tr: "трудный", note: "Трудный. «English is difficult.» Противоположное слово — easy." },
        { en: "different", tr: "разный, другой", note: "Разный, другой. «It is different.» — «Это по-другому». «Different from» — «отличается от»." },
        { en: "easy", tr: "лёгкий", note: "Лёгкий, простой. «It is easy.» — «Это легко». Противоположное — difficult." },
        { en: "friend", tr: "друг", note: "Друг. «He is my friend.» Подруга — тоже friend. Множественное число: friends." },
        { en: "learn", tr: "учить, узнавать", note: "Учить, узнавать новое. «I learn English.» Учиться в школе — study, а learn — получать знания." },
        { en: "language", tr: "язык", note: "Язык (речь). «English is a language.» Не путай с tongue — язык во рту." },
        { en: "study", tr: "учиться", note: "Учиться, изучать. «I study every day.» — «Я учусь каждый день»." },
        { en: "happy", tr: "счастливый", note: "Счастливый, радостный. «I am happy.» — «Я счастлив». Противоположное — sad." },
        { en: "together", tr: "вместе", note: "Вместе. «Let's go together.» — «Пойдём вместе». Стоит в конце фразы." },
        { en: "because", tr: "потому что", note: "Потому что. «I study because I want to travel.» Отвечает на вопрос why." },
        { en: "teacher", tr: "учитель", note: "Учитель. «My teacher is nice.» Для мужчины и женщины одно слово." },
        { en: "country", tr: "страна", note: "Страна. «My country is Uzbekistan.» Не путай с city — город." },
        { en: "speak", tr: "говорить", note: "Говорить на языке. «I speak English.» — «Я говорю по-английски». Для разговора: talk." },
        { en: "practice", tr: "практиковаться", note: "Практиковаться, тренироваться. «I practice every day.» — «Я тренируюсь каждый день»." },
        { en: "mistake", tr: "ошибка", note: "Ошибка. «I made a mistake.» — «Я сделал ошибку». Говорят make a mistake, а не do." },
        { en: "every", tr: "каждый", note: "Каждый. «Every day» — «каждый день». После every слово стоит в единственном числе." }
      ],
      text: "Anna wants to travel to London. It is a new country for her. She knows that English is important, because people there speak English every day. Anna has a good friend, Tom. Tom is a teacher. He has an offer for her: \"Let's study together. I will help you.\" Anna says, \"I agree!\" At first, English is difficult. It is very different from her language. Anna makes a mistake, but Tom says, \"It is OK. Every person makes a mistake.\" Anna wants to learn more words, so they practice every evening. After one month, some words are easy. Anna is happy. Now she wants to travel and speak English with new friends.",
      textTr: "Анна хочет поехать в Лондон. Для неё это новая страна. Она знает, что английский важен, потому что там люди говорят по-английски каждый день. У Анны есть хороший друг Том. Том — учитель. У него есть предложение для неё: «Давай учиться вместе. Я помогу тебе». Анна говорит: «Я согласна!» Сначала английский трудный. Он сильно отличается от её языка. Анна делает ошибку, но Том говорит: «Всё в порядке. Каждый человек делает ошибки». Анна хочет выучить больше слов, поэтому они практикуются каждый вечер. Через месяц некоторые слова становятся лёгкими. Анна счастлива. Теперь она хочет путешествовать и говорить по-английски с новыми друзьями.",
      why: {
        "Anna wants to travel to London.": "Анна хочет поехать в Лондон. После «wants to» нужен глагол, то есть действие. Travel значит «путешествовать, ехать куда-то», а Лондон — место, куда она едет.",
        "It is a new country for her.": "Лондон находится в другой стране, и для Анны она новая. Речь о целой стране, а не об одном городе. Country = страна.",
        "She knows that English is important, because people there speak English every day.": "Эта часть объясняет причину: люди там говорят по-английски каждый день, значит, английский нужен. Нужное и нужное каждый день — это important (важный).",
        "Anna has a good friend, Tom.": "Том назван по имени, и он тот, кого Анна хорошо знает и кому доверяет. Так называют человека, с которым дружат. Friend = друг.",
        "Tom is a teacher.": "Дальше Том помогает Анне учиться, значит, у него такая профессия или роль. «Tom is a ___» — Том учитель. Teacher = учитель.",
        "He has an offer for her: \"Let's study together.": "Том говорит: «Давай учиться вместе». Это то, что он предлагает Анне. «He has an ___» значит «У него есть предложение». Offer = предложение.",
        "Anna says, \"I agree!\"": "Анна отвечает на предложение Тома. Когда с кем-то соглашаешься, говорят «I agree» («я согласна»).",
        "At first, English is difficult.": "Помогает слово «At first» — «сначала». Сначала новый язык кажется трудным, а потом становится проще. Difficult = трудный.",
        "It is very different from her language.": "Английский не похож на её родной язык. «Different from» значит «отличается от». Different = другой, отличающийся.",
        "Anna makes a mistake, but Tom says, \"It is OK.": "Анна ошиблась, а Том её успокаивает: «Ничего страшного». Ошибка по-английски — mistake, а говорят «make a mistake».",
        "Every person makes a mistake.\"": "Том говорит, что ошибаются все люди без исключения. Для «все, каждый» подходит every. Every = каждый.",
        "Anna wants to learn more words, so they practice every evening.": "Анна хочет узнать больше слов, то есть выучить их. После «wants to» нужен глагол. Learn = учить, узнавать новое.",
        "After one month, some words are easy.": "«After one month» значит, что прошёл месяц практики, и слова уже не пугают. Значит, они лёгкие. Easy = лёгкий.",
        "Anna is happy.": "У Анны всё хорошо: занятия идут, слова становятся легче. Поэтому она радуется. Happy = счастливый.",
        "Now she wants to travel and speak English with new friends.": "Теперь, когда Анна говорит лучше, она хочет поехать за границу и общаться с новыми друзьями. «Wants to travel» — хочет путешествовать."
      },
      dialog: [
        { scene: "Кафе. Ты встречаешь друга Тома.", them: "Hi! Why do you study English?", themTr: "Привет! Почему ты учишь английский?",
          opts: ["Because I want to travel to London.", "Because I am a teacher.", "Yes, it is easy."],
          tr: "Потому что я хочу поехать в Лондон.", why: "Том спрашивает Why — «почему». На «почему» отвечаем словом because — «потому что». Учитель здесь Том, а не ты." },
        { them: "English is important. Let's practice together every day.", themTr: "Английский важен. Давай тренироваться вместе каждый день.",
          opts: ["I agree! It is a good offer.", "I agree a mistake.", "Together is my country."],
          tr: "Я согласна! Это хорошее предложение.", why: "Том что-то предлагает. Если ты согласна, скажи «I agree» — «согласна». Offer — предложение." },
        { them: "Is English difficult for you?", themTr: "Английский трудный для тебя?",
          opts: ["Yes, it is very different from my language.", "Yes, I am different.", "No, I speak difficult."],
          tr: "Да, он сильно отличается от моего языка.", why: "Вопрос «Is it difficult?» — «Это трудно?». Отвечаем «Yes, it is…» и объясняем: different from my language — не похож на мой язык." },
        { them: "Don't worry. Every person makes a mistake.", themTr: "Не волнуйся. Каждый человек ошибается.",
          opts: ["Thank you! I am happy you are my friend.", "Thank you! I am a mistake.", "Every friend is easy."],
          tr: "Спасибо! Я рада, что ты мой друг.", why: "Том тебя поддерживает. Вежливо поблагодари: Thank you! Happy — рада, friend — друг." }
      ]
    },
    {
      id: "day2",
      title: "Урок 2",
      date: "2026-11-25",
      words: [
        { en: "city", tr: "город", note: "Город. «I live in a big city.» Страна — country, город — city." },
        { en: "family", tr: "семья", note: "Семья. «My family is big.» — «Моя семья большая». Для семьи часто используют is." },
        { en: "begin", tr: "начинать", note: "Начинать. «Let's begin.» — «Давай начнём». Синоним — start." },
        { en: "answer", tr: "отвечать; ответ", note: "Отвечать или ответ. «Answer the question.» — «Ответь на вопрос». Противоположное — ask." },
        { en: "question", tr: "вопрос", note: "Вопрос. «I have a question.» — «У меня есть вопрос». Задать вопрос: ask a question." },
        { en: "remember", tr: "помнить", note: "Помнить. «I remember you.» — «Я помню тебя». Противоположное — forget." },
        { en: "morning", tr: "утро", note: "Утро. «Good morning!» — «Доброе утро!» «In the morning» — «утром»." },
        { en: "breakfast", tr: "завтрак", note: "Завтрак. «I have breakfast at eight.» Говорят have breakfast — «завтракать»." },
        { en: "school", tr: "школа", note: "Школа. «I go to school.» — «Я хожу в школу». Артикль перед school не нужен." },
        { en: "sister", tr: "сестра", note: "Сестра. «My sister is nine.» Старшая или младшая — одно слово: sister." },
        { en: "brother", tr: "брат", note: "Брат. «My brother is tall.» Произносят «БРАДЕР»." },
        { en: "birthday", tr: "день рождения", note: "День рождения. «Happy birthday!» — «С днём рождения!»" },
        { en: "weather", tr: "погода", note: "Погода. «The weather is nice.» — «Погода хорошая». Частый вопрос: «How is the weather?»" },
        { en: "usually", tr: "обычно", note: "Обычно. «I usually drink tea.» Стоит перед глаголом." },
        { en: "ask", tr: "спрашивать", note: "Спрашивать, просить. «I ask a question.» Противоположное — answer." },
        { en: "forget", tr: "забывать", note: "Забывать. «Don't forget!» — «Не забудь!» Противоположное — remember." },
        { en: "bring", tr: "приносить", note: "Приносить. «Bring a pen.» — «Принеси ручку». Прошедшее время: brought." },
        { en: "gift", tr: "подарок", note: "Подарок. «This is a gift for you.» Синоним — present." },
        { en: "party", tr: "вечеринка, праздник", note: "Вечеринка, праздник. «Come to my party!» — «Приходи на мой праздник!»" },
        { en: "again", tr: "снова", note: "Снова, ещё раз. «Say it again.» — «Скажи ещё раз». Стоит в конце фразы." }
      ],
      text: "My family lives in a big city. Every morning I begin my day with breakfast. Usually we eat bread and drink tea. Then I go to school with my sister and brother. The weather is nice today. My little sister has a question. She asks, \"Do you remember my birthday?\" I answer, \"Of course, I never forget it!\" Her birthday is on Saturday. We want to make a party at home. My brother will bring a gift. I will bring a cake. My sister is happy again.",
      textTr: "Моя семья живёт в большом городе. Каждое утро я начинаю день с завтрака. Обычно мы едим хлеб и пьём чай. Потом я иду в школу с сестрой и братом. Сегодня хорошая погода. У моей младшей сестры есть вопрос. Она спрашивает: «Ты помнишь мой день рождения?» Я отвечаю: «Конечно, я никогда его не забуду!» Её день рождения в субботу. Мы хотим устроить дома праздник. Брат принесёт подарок. Я принесу торт. Сестра снова счастлива.",
      why: {
        "My family lives in a big city.": "«___ lives in a big city» — подлежащее, то есть те, кто живёт вместе в одном доме. Это семья. Family = семья.",
        "Every morning I begin my day with breakfast.": "«Every ___ I begin my day» — речь о начале дня, а день начинается утром. Morning = утро.",
        "Usually we eat bread and drink tea.": "Дальше рассказывается о привычке, о том, что происходит каждый день, а не один раз. Для «обычно» подходит usually.",
        "Then I go to school with my sister and brother.": "Дети идут куда-то вместе с сестрой и братом, чтобы учиться. Место, куда ходят учиться, — школа. School = школа.",
        "The weather is nice today.": "Рядом стоит nice («хорошая») и today («сегодня»). Хорошей бывает погода: солнце, тепло, нет дождя. Weather = погода.",
        "My little sister has a question.": "«My little ___» — младшая девочка в семье, которая задаёт вопрос. Sister = сестра.",
        "She asks, \"Do you remember my birthday?\"": "Сестра задаёт вопрос: «Ты помнишь мой день рождения?» Когда задают вопрос, говорят «she asks» («она спрашивает»).",
        "I answer, \"Of course, I never forget it!\"": "Сестра задала вопрос, и рассказчик на него отвечает. «I answer» — «я отвечаю».",
        "Her birthday is on Saturday.": "Сестра спрашивала про этот праздник, и у него есть дата — суббота. День, когда человек родился, — birthday.",
        "We want to make a party at home.": "Для дня рождения дома хотят устроить праздник. «Make a party» — «устроить вечеринку». Party = вечеринка, праздник.",
        "My brother will bring a gift.": "Сестра, у которой день рождения, уже упоминалась, и рядом с ней назван ещё один родной человек — брат. Он принесёт подарок. Brother = брат.",
        "I will bring a cake.": "На праздник приносят подарки и угощения. «I will bring a cake» — «я принесу торт». Bring = приносить.",
        "My sister is happy again.": "Речь о той самой сестре, для которой устраивают праздник. Ей приятно, поэтому она снова радуется. Sister = сестра."
      },
      dialog: [
        { scene: "Магазин подарков. Ты выбираешь подарок.", them: "Good morning! Can I help you?", themTr: "Доброе утро! Чем могу помочь?",
          opts: ["Good morning! I need a gift for my sister.", "Good breakfast! I am a gift.", "Morning is my brother."],
          tr: "Доброе утро! Мне нужен подарок для сестры.", why: "На приветствие отвечаем так же: Good morning! Потом говорим, что нужно: I need a gift — мне нужен подарок." },
        { them: "Is it for a birthday?", themTr: "Это на день рождения?",
          opts: ["Yes, her birthday is on Saturday.", "Yes, the weather is on Saturday.", "Yes, I forget Saturday."],
          tr: "Да, её день рождения в субботу.", why: "Продавец спрашивает про день рождения. Отвечаем тем же словом: her birthday is on Saturday — её день рождения в субботу." },
        { them: "What does she usually like?", themTr: "Что она обычно любит?",
          opts: ["She usually likes books and music.", "She usually is a school.", "Usually she asks the weather."],
          tr: "Она обычно любит книги и музыку.", why: "В вопросе есть usually — «обычно». Отвечаем по той же схеме: She usually likes… — Она обычно любит…" },
        { them: "Here you are. Don't forget the card!", themTr: "Вот, пожалуйста. Не забудьте открытку!",
          opts: ["Thank you! I will bring it to the party.", "Thank you! I will forget the party.", "Answer the city, please."],
          tr: "Спасибо! Я принесу это на праздник.", why: "Тебе дали подарок. Скажи спасибо и что принесёшь его на праздник: bring — приносить, party — праздник." }
      ]
    },
    {
      "id": "day3",
      "title": "Урок 3",
      "date": "2026-12-03",
      "words": [
        {
          "en": "explain",
          "tr": "объяснить",
          "p": "v",
          "note": "Объяснить. Очень нужно в разговоре: «Can you explain this?» — «Можешь объяснить это?». Прошедшее время: explained.",
          "fill": [
            {
              "s": "Please ___ this word to me, I do not understand it.",
              "a": "explain"
            },
            {
              "s": "The teacher will ___ the rule one more time.",
              "a": "explain"
            }
          ]
        },
        {
          "en": "decide",
          "tr": "решить, принять решение",
          "p": "v",
          "note": "Решить. «I can't decide.» — «Не могу решить». Прошедшее время: decided.",
          "fill": [
            {
              "s": "I cannot ___ what to eat, the menu is too long.",
              "a": "decide"
            },
            {
              "s": "You need to ___ today: tea or coffee?",
              "a": "decide"
            }
          ]
        },
        {
          "en": "prefer",
          "tr": "предпочитать",
          "p": "v",
          "note": "Предпочитать. «I prefer tea.» — «Я предпочитаю чай». Сравнение: «I prefer tea to coffee».",
          "fill": [
            {
              "s": "Do you like tea or coffee? I ___ tea.",
              "a": "prefer"
            },
            {
              "s": "I ___ to stay at home on Sunday.",
              "a": "prefer"
            }
          ]
        },
        {
          "en": "recommend",
          "tr": "советовать, рекомендовать",
          "p": "v",
          "note": "Советовать место, вещь, книгу. «Can you recommend a cafe?» — «Можешь посоветовать кафе?» Незаменимо в кафе и магазине.",
          "fill": [
            {
              "s": "Can you ___ a good cafe near here?",
              "a": "recommend"
            },
            {
              "s": "I will ___ this book to my friend.",
              "a": "recommend"
            }
          ]
        },
        {
          "en": "suggest",
          "tr": "предлагать (идею)",
          "p": "v",
          "note": "Предложить идею. «I suggest we go.» — «Предлагаю пойти». Не путай с offer: offer — предложить помощь или вещь.",
          "fill": [
            {
              "s": "I ___ that we meet at six o'clock.",
              "a": "suggest"
            },
            {
              "s": "What do you ___ for dinner?",
              "a": "suggest"
            }
          ]
        },
        {
          "en": "improve",
          "tr": "улучшать",
          "p": "v",
          "note": "Улучшать. «I want to improve my English.» — «Хочу улучшить свой английский». Это твоя цель!",
          "fill": [
            {
              "s": "I study every day to ___ my English.",
              "a": "improve"
            },
            {
              "s": "Practice will ___ your speaking.",
              "a": "improve"
            }
          ]
        },
        {
          "en": "prepare",
          "tr": "готовить(ся)",
          "p": "v",
          "note": "Готовиться или готовить. «I prepare for a test.» — «Я готовлюсь к тесту». «Prepare dinner» — приготовить ужин.",
          "fill": [
            {
              "s": "I need to ___ for the test tomorrow.",
              "a": "prepare"
            },
            {
              "s": "Mom will ___ dinner tonight.",
              "a": "prepare"
            }
          ]
        },
        {
          "en": "manage",
          "tr": "справляться, суметь",
          "p": "v",
          "note": "Суметь, справиться. «I managed to do it.» — «Мне удалось это сделать». Используй: manage to + глагол.",
          "fill": [
            {
              "s": "I can ___ this alone, thank you.",
              "a": "manage"
            },
            {
              "s": "Did you ___ to finish the work?",
              "a": "manage"
            }
          ]
        },
        {
          "en": "enjoy",
          "tr": "наслаждаться, любить делать",
          "p": "v",
          "note": "Получать удовольствие. После enjoy глагол ставим с -ing: «I enjoy reading». Просто «I enjoy it» — «Мне нравится».",
          "fill": [
            {
              "s": "I ___ walking in the park.",
              "a": "enjoy"
            },
            {
              "s": "Do you ___ learning English?",
              "a": "enjoy"
            }
          ]
        },
        {
          "en": "borrow",
          "tr": "брать взаймы",
          "p": "v",
          "note": "Взять на время. «Can I borrow your pen?» — «Можно взять твою ручку?» Не путай: borrow — взять, lend — одолжить.",
          "fill": [
            {
              "s": "Can I ___ your pen, please?",
              "a": "borrow"
            },
            {
              "s": "I want to ___ a book from the library.",
              "a": "borrow"
            }
          ]
        },
        {
          "en": "expensive",
          "tr": "дорогой",
          "p": "a",
          "note": "Дорогой по цене. «It is too expensive.» — «Это слишком дорого». Противоположное слово — cheap (дешёвый).",
          "fill": [
            {
              "s": "This phone is too ___, I cannot buy it.",
              "a": "expensive"
            },
            {
              "s": "The hotel is very ___.",
              "a": "expensive"
            }
          ]
        },
        {
          "en": "comfortable",
          "tr": "удобный",
          "p": "a",
          "note": "Удобный для кровати, одежды, обуви. «The bed is comfortable.» Произносят «КАМфтбл».",
          "fill": [
            {
              "s": "This sofa is very ___.",
              "a": "comfortable"
            },
            {
              "s": "Are your shoes ___ for walking?",
              "a": "comfortable"
            }
          ]
        },
        {
          "en": "available",
          "tr": "доступный, свободный",
          "p": "a",
          "note": "Свободный, имеющийся. «Is this table available?» — «Этот столик свободен?» Слово для кафе, магазина, отеля.",
          "fill": [
            {
              "s": "Is this table ___?",
              "a": "available"
            },
            {
              "s": "The doctor is not ___ today.",
              "a": "available"
            }
          ]
        },
        {
          "en": "necessary",
          "tr": "необходимый",
          "p": "a",
          "note": "Необходимый. «It is necessary to...» — «Необходимо...». Пример: «It is necessary to practice».",
          "fill": [
            {
              "s": "It is ___ to drink water every day.",
              "a": "necessary"
            },
            {
              "s": "Is it ___ to bring a passport?",
              "a": "necessary"
            }
          ]
        },
        {
          "en": "popular",
          "tr": "популярный",
          "p": "a",
          "note": "Популярный, известный многим. «This song is popular.» — «Эта песня популярна».",
          "fill": [
            {
              "s": "Football is very ___ in my country.",
              "a": "popular"
            },
            {
              "s": "This song is ___ with young people.",
              "a": "popular"
            }
          ]
        },
        {
          "en": "ready",
          "tr": "готовый",
          "p": "a",
          "note": "Готовый, можно начинать. «I am ready.» — «Я готов». Не путай: prepare — готовиться (действие), ready — уже готов.",
          "fill": [
            {
              "s": "Are you ___? We need to go.",
              "a": "ready"
            },
            {
              "s": "Dinner is ___!",
              "a": "ready"
            }
          ]
        },
        {
          "en": "especially",
          "tr": "особенно",
          "p": "d",
          "note": "Особенно. «I like fruit, especially apples.» — «Люблю фрукты, особенно яблоки».",
          "fill": [
            {
              "s": "I like fruit, ___ apples.",
              "a": "especially"
            },
            {
              "s": "It is cold here, ___ in winter.",
              "a": "especially"
            }
          ]
        },
        {
          "en": "probably",
          "tr": "наверное, вероятно",
          "p": "d",
          "note": "Наверное. «Probably yes.» — «Наверное, да». Ставится в начале или перед глаголом.",
          "fill": [
            {
              "s": "I am not sure, but ___ he is at home.",
              "a": "probably"
            },
            {
              "s": "___ it will rain tomorrow.",
              "a": "probably"
            }
          ]
        },
        {
          "en": "actually",
          "tr": "на самом деле",
          "p": "d",
          "note": "На самом деле. «Actually, I don't like coffee.» Осторожно: это НЕ «актуально»!",
          "fill": [
            {
              "s": "I thought it was easy, but ___ it is hard.",
              "a": "actually"
            },
            {
              "s": "___, I do not like coffee.",
              "a": "actually"
            }
          ]
        },
        {
          "en": "opportunity",
          "tr": "возможность, шанс",
          "p": "n",
          "note": "Возможность, шанс. «A great opportunity.» — «Отличная возможность». «Take the opportunity» — «воспользоваться шансом».",
          "fill": [
            {
              "s": "This is a great ___ to practice English.",
              "a": "opportunity"
            },
            {
              "s": "I want to take this ___.",
              "a": "opportunity"
            }
          ]
        }
      ],
      "text": "Anna arrived in London. She was ready to speak English, but she was a little nervous. In a small cafe, she wanted to order lunch. The menu was long, and she could not decide. She asked the waiter, \"Can you recommend something?\" The waiter smiled and explained, \"The soup is very popular, especially in winter. I suggest the soup and a sandwich.\" Anna said, \"I prefer tea. Is it available?\" \"Of course,\" he said. \"But it is a little expensive today.\" \"It is OK,\" said Anna. \"I enjoy trying new things.\" The chairs were comfortable, so she stayed and prepared her notes. She forgot her pen, so she borrowed one from the waiter. Probably it was the best lunch of her trip. She managed to order alone! Actually, it was not necessary to be perfect. This was a great opportunity to improve her English.",
      "textTr": "Анна приехала в Лондон. Она была готова говорить по-английски, но немного волновалась. В маленьком кафе она хотела заказать обед. Меню было длинное, и она не могла решить. Она спросила официанта: «Можете что-нибудь посоветовать?» Официант улыбнулся и объяснил: «Суп очень популярен, особенно зимой. Предлагаю суп и сэндвич». Анна сказала: «Я предпочитаю чай. Он есть?» «Конечно», — сказал он. «Но сегодня он немного дорогой». «Ничего страшного», — сказала Анна. «Мне нравится пробовать новое». Стулья были удобные, поэтому она осталась и подготовила свои заметки. Она забыла ручку, поэтому взяла одну у официанта. Наверное, это был лучший обед в её поездке. Ей удалось заказать самой! На самом деле, не обязательно быть идеальной. Это была отличная возможность улучшить свой английский.",
      why: {
        "She was ready to speak English, but she was a little nervous.": "Анна приехала в Лондон и хочет говорить, но волнуется. «Was ___ to speak» значит «была готова говорить». Ready = готовый.",
        "The menu was long, and she could not decide.": "Меню длинное, и выбрать трудно. «Could not decide» — «не могла решить». Decide = решить, выбрать.",
        "She asked the waiter, \"Can you recommend something?\"": "Анна не знает, что заказать, и просит официанта посоветовать блюдо. Для просьбы о совете подходит recommend.",
        "The waiter smiled and explained, \"The soup is very popular, especially in winter.": "Официант рассказывает про суп и объясняет, чем он хорош. «Explained» — «объяснил». Explain = объяснить.",
        "I suggest the soup and a sandwich.\"": "Официант предлагает свою идею: взять суп и сэндвич. «I suggest» — «Предлагаю». Suggest = предлагать идею.",
        "Anna said, \"I prefer tea.": "Анна выбирает чай из того, что есть. «I ___ tea» значит «Я больше люблю чай». Prefer = предпочитать.",
        "Is it available?\"": "Анна спрашивает, есть ли чай, можно ли его заказать. «Is it ___?» — «Он есть в наличии?» Available = доступный, в наличии.",
        "\"But it is a little expensive today.\"": "Официант предупреждает про цену. Если цена высокая, говорят expensive. Expensive = дорогой.",
        "\"I enjoy trying new things.\"": "Анна не боится высокой цены, ей нравится пробовать новое. После enjoy глагол ставится с -ing: «enjoy trying».",
        "The chairs were comfortable, so she stayed and prepared her notes.": "Анна осталась, потому что на стульях было приятно сидеть. Так говорят про удобные вещи. Comfortable = удобный.",
        "She forgot her pen, so she borrowed one from the waiter.": "Анна забыла ручку и взяла её у официанта на время. «Borrowed» — «взяла взаймы». Borrow = брать на время.",
        "Probably it was the best lunch of her trip.": "Анна сама не совсем уверена, но думает, что это был лучший обед. Для «наверное» подходит probably.",
        "She managed to order alone!": "Анне было трудно, но у неё получилось заказать самой. «Managed to order» — «сумела заказать». Manage = суметь.",
        "Actually, it was not necessary to be perfect.": "Анна только что поняла, что быть идеальной не нужно. Для «на самом деле» подходит actually.",
        "This was a great opportunity to improve her English.": "Для Анны это шанс практиковать язык, и она им воспользовалась. «A great ___» — «отличная возможность». Opportunity = возможность."
      },
      dialog: [
        { scene: "Кафе в Лондоне. Ты заказываешь обед.", them: "Hello! Are you ready to order?", themTr: "Здравствуйте! Вы готовы сделать заказ?",
          opts: ["Not yet. Can you recommend something?", "Yes, I am expensive.", "Not yet. I borrow the menu."],
          tr: "Ещё нет. Можете что-нибудь посоветовать?", why: "Ты ещё не решила, что взять. Попроси совет: Can you recommend something? — Можете что-нибудь посоветовать?" },
        { them: "The soup is very popular, especially in winter.", themTr: "Суп очень популярен, особенно зимой.",
          opts: ["Sounds good! Is it available today?", "Sounds good! It is comfortable.", "I prefer a chair."],
          tr: "Звучит хорошо! Он есть сегодня?", why: "Хочешь узнать, можно ли заказать суп сегодня. Спроси: Is it available? — Он есть в наличии?" },
        { them: "Yes, it is. Tea or coffee?", themTr: "Да, есть. Чай или кофе?",
          opts: ["I prefer tea, please.", "I decide tea expensive.", "Probably coffee is a chair."],
          tr: "Я предпочитаю чай, пожалуйста.", why: "Нужно выбрать одно из двух. Prefer — предпочитать: I prefer tea, please — Мне чай, пожалуйста." },
        { them: "Great. Your lunch will be ready in five minutes.", themTr: "Отлично. Ваш обед будет готов через пять минут.",
          opts: ["Thank you! I enjoy this cafe.", "Thank you! I am necessary.", "Thank you! I borrow lunch."],
          tr: "Спасибо! Мне нравится это кафе.", why: "Вежливо поблагодари и скажи, что тебе здесь нравится: I enjoy this cafe — мне нравится это кафе." }
      ]
    }
  ]
};
