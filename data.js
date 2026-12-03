/* ====== ЗДЕСЬ МЕНЯЕШЬ ВСЁ СОДЕРЖИМОЕ САЙТА ======
   Поменял файл на GitHub → обновил страницу → всё изменилось.
   Каждый урок: id (уникальный, не меняй после начала), title, date (ГГГГ-ММ-ДД),
   слова (en + tr, лучше 20 штук) и текст, где эти слова используются.
   Необязательно у слова: note (пояснение, которое видно после ошибки), fill (задания с пропуском ___),
   p (часть речи: v глагол, a прилагательное, d наречие, n существительное — чтобы варианты ответа не путались).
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
        { en: "important", tr: "важный" },
        { en: "travel", tr: "путешествовать" },
        { en: "agree", tr: "соглашаться" },
        { en: "offer", tr: "предложение" },
        { en: "difficult", tr: "трудный" },
        { en: "different", tr: "разный, другой" },
        { en: "easy", tr: "лёгкий" },
        { en: "friend", tr: "друг" },
        { en: "learn", tr: "учить, узнавать" },
        { en: "language", tr: "язык" },
        { en: "study", tr: "учиться" },
        { en: "happy", tr: "счастливый" },
        { en: "together", tr: "вместе" },
        { en: "because", tr: "потому что" },
        { en: "teacher", tr: "учитель" },
        { en: "country", tr: "страна" },
        { en: "speak", tr: "говорить" },
        { en: "practice", tr: "практиковаться" },
        { en: "mistake", tr: "ошибка" },
        { en: "every", tr: "каждый" }
      ],
      text: "Anna wants to travel to London. It is a new country for her. She knows that English is important, because people there speak English every day. Anna has a good friend, Tom. Tom is a teacher. He has an offer for her: \"Let's study together. I will help you.\" Anna says, \"I agree!\" At first, English is difficult. It is very different from her language. Anna makes a mistake, but Tom says, \"It is OK. Every person makes a mistake.\" Anna wants to learn more words, so they practice every evening. After one month, some words are easy. Anna is happy. Now she wants to travel and speak English with new friends.",
      textTr: "Анна хочет поехать в Лондон. Для неё это новая страна. Она знает, что английский важен, потому что там люди говорят по-английски каждый день. У Анны есть хороший друг Том. Том — учитель. У него есть предложение для неё: «Давай учиться вместе. Я помогу тебе». Анна говорит: «Я согласна!» Сначала английский трудный. Он сильно отличается от её языка. Анна делает ошибку, но Том говорит: «Всё в порядке. Каждый человек делает ошибки». Анна хочет выучить больше слов, поэтому они практикуются каждый вечер. Через месяц некоторые слова становятся лёгкими. Анна счастлива. Теперь она хочет путешествовать и говорить по-английски с новыми друзьями."
    },
    {
      id: "day2",
      title: "Урок 2",
      date: "2026-11-25",
      words: [
        { en: "city", tr: "город" },
        { en: "family", tr: "семья" },
        { en: "begin", tr: "начинать" },
        { en: "answer", tr: "отвечать; ответ" },
        { en: "question", tr: "вопрос" },
        { en: "remember", tr: "помнить" },
        { en: "morning", tr: "утро" },
        { en: "breakfast", tr: "завтрак" },
        { en: "school", tr: "школа" },
        { en: "sister", tr: "сестра" },
        { en: "brother", tr: "брат" },
        { en: "birthday", tr: "день рождения" },
        { en: "weather", tr: "погода" },
        { en: "usually", tr: "обычно" },
        { en: "ask", tr: "спрашивать" },
        { en: "forget", tr: "забывать" },
        { en: "bring", tr: "приносить" },
        { en: "gift", tr: "подарок" },
        { en: "party", tr: "вечеринка, праздник" },
        { en: "again", tr: "снова" }
      ],
      text: "My family lives in a big city. Every morning I begin my day with breakfast. Usually we eat bread and drink tea. Then I go to school with my sister and brother. The weather is nice today. My little sister has a question. She asks, \"Do you remember my birthday?\" I answer, \"Of course, I never forget it!\" Her birthday is on Saturday. We want to make a party at home. My brother will bring a gift. I will bring a cake. My sister is happy again.",
      textTr: "Моя семья живёт в большом городе. Каждое утро я начинаю день с завтрака. Обычно мы едим хлеб и пьём чай. Потом я иду в школу с сестрой и братом. Сегодня хорошая погода. У моей младшей сестры есть вопрос. Она спрашивает: «Ты помнишь мой день рождения?» Я отвечаю: «Конечно, я никогда его не забуду!» Её день рождения в субботу. Мы хотим устроить дома праздник. Брат принесёт подарок. Я принесу торт. Сестра снова счастлива."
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
      "textTr": "Анна приехала в Лондон. Она была готова говорить по-английски, но немного волновалась. В маленьком кафе она хотела заказать обед. Меню было длинное, и она не могла решить. Она спросила официанта: «Можете что-нибудь посоветовать?» Официант улыбнулся и объяснил: «Суп очень популярен, особенно зимой. Предлагаю суп и сэндвич». Анна сказала: «Я предпочитаю чай. Он есть?» «Конечно», — сказал он. «Но сегодня он немного дорогой». «Ничего страшного», — сказала Анна. «Мне нравится пробовать новое». Стулья были удобные, поэтому она осталась и подготовила свои заметки. Она забыла ручку, поэтому взяла одну у официанта. Наверное, это был лучший обед в её поездке. Ей удалось заказать самой! На самом деле, не обязательно быть идеальной. Это была отличная возможность улучшить свой английский."
    }
  ]
};
