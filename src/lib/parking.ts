import type { Lang } from "@/lib/copy";

export const PARKING_DATE = "2026-12-23";

export const parkingPaths: Record<Lang, string> = {
  en: "/en/blog/parking-in-torrevieja",
  ru: "/ru/blog/parkovka-v-torreviehe",
  ua: "/ua/blog/parkuvannya-v-torreviesi",
  pl: "/pl/blog/parkowanie-w-torrevieja",
};

type Section = { h2: string; paragraphs: string[] };

export type ParkingArticle = {
  h1: string;
  title: string;
  description: string;
  dateLabel: string;
  kicker: string;
  intro: string[];
  sections: Section[];
  placesTitle: string;
  placesLead: string;
  cta: string;
  availability: string;
  whatsapp: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  back: string;
};

export const parkingCopy: Record<Lang, ParkingArticle> = {
  en: {
    h1: "Parking in Torrevieja: Where to Leave Your Rental Car",
    title: "Parking in Torrevieja Guide | Viktoriia Rental Car",
    description:
      "Parking in Torrevieja, including the blue zone. Rent a car from €25 a day and check the sign at the bay.",
    dateLabel: "23 December 2026",
    kicker: "Torrevieja · parking",
    intro: [
      "Torrevieja is easy to drive and awkward to park. The centre and the seafront fill up when the weather is good, and a bay that looked free from the end of the street is often a blue line, a yellow line, or a space that belongs to the building. The rental car does not get a special rule. The paint on the kerb is the rule.",
      "This is a practical note, not a tariff list. We do not print prices or hours for the blue zone, because the plate at the bay is what counts and it changes from one street to the next. Read that plate. If it is not in a language you trust, a photo of it is enough for someone to translate.",
    ],
    sections: [
      {
        h2: "White, blue and yellow",
        paragraphs: [
          "A white bay is free. That is the marking people hunt for, one street back from the promenade and further out towards the salt lakes. Free does not mean abandoned. A white line can still sit under a sign that limits the stay, or in front of a garage, or on a corner where the kerb is painted for a reason you only see after you get out. Look up as well as down.",
          "A blue bay is the zona azul. You pay by the hour, at a parking meter or in the app named on the plate. The ticket or the app confirmation has to match the bay you are in. A blue bay in the evening and at the weekend is often free, but that is a habit of the town, not a promise. Check the sign at the space. We are not going to invent the hours or the rate.",
          "A yellow line means you do not stop. Not to drop someone, not for two minutes, not with the hazard lights on. Yellow is the marking that produces the fine and, if you are unlucky, the tow truck. The same applies to a pedestrian crossing and to a disabled bay if you do not have the permit. A rental car towed from the centre is a worse afternoon than a paid underground space.",
        ],
      },
      {
        h2: "The port, the centre, and a proper car park",
        paragraphs: [
          "When the street is full, use a car park. There are underground and paid car parks by the port and in the centre. You pay at the exit, the car is off the paint, and you are not walking back every hour to feed a meter. For a lunch or a shop this is the calmer choice. For a whole day at the beach it is often cheaper in nerves than circling the seafront.",
          "La Mata, a short drive north, is the same town's quieter beach and the same paint. Streets there fill later than the promenade in Torrevieja, and they empty the same way. Do not assume a blue bay by the beach follows the hours you saw in the centre. The plate at that bay is a different plate. Check it.",
        ],
      },
      {
        h2: "A smaller car is easier to leave",
        paragraphs: [
          "The bay you find is often the length of a small car and no more. For driving around town the Toyota Yaris, 30–35 € a day, and the Fiat 500, 30–35 €, are the ones that fit the gap. A family that still wants a compact car rather than a seven-seater usually takes the Toyota Yaris Cross, 40–45 €. The price per day depends on the number of rental days. The lower figure is the longer rental.",
          "The rest of the fleet is unchanged, and this article does not add a model: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 with 7 seats 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. The ordinary Citroën C4 starts from €25 a day. The Proace City and the seven-seat Citroën need a proper space. Do not force them into a short white bay on a corner.",
        ],
      },
      {
        h2: "The car, the deposit, and where we are",
        paragraphs: [
          "We do not block the card. A credit card is not required. Pay by card or in cash. Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. That is the only deposit figure we use. A child seat is free for the whole rental. Tell us the child's age and it will be in the car.",
          "The office is in Torrevieja, at Calle de Pedro Lorca 114. We deliver along the Costa Blanca and we meet flights at Alicante Airport. Airport delivery is free when the rental is 7 days or more. A month or longer is a separate conversation: the daily rate falls as the rental gets longer, and we price that stretch for the dates rather than on this page. Write your dates. We will check what is free. A specific car is confirmed only after that check.",
        ],
      },
    ],
    placesTitle: "Read next",
    placesLead: "Torrevieja, La Mata, and a longer rental:",
    cta: "Write your dates — we will check availability.",
    availability: "A specific car is confirmed only after that check.",
    whatsapp: "WhatsApp",
    faqTitle: "Questions about parking",
    faqs: [
      {
        q: "Is street parking free?",
        a: "A white bay is free. Always read the sign as well: a limit, a garage or a corner can still apply.",
      },
      {
        q: "What is the blue zone?",
        a: "Zona azul is paid by the hour, at a meter or in the app on the plate. Evenings and weekends are often free. Check the sign at the space. We do not publish the rate or the hours.",
      },
      {
        q: "What gets a fine or a tow?",
        a: "A yellow line, a pedestrian crossing, and a disabled bay without the permit. Do not stop on yellow, even for a minute.",
      },
      {
        q: "Which car is easier to park?",
        a: "The Toyota Yaris and the Fiat 500, both 30–35 € a day. A small family car is the Yaris Cross at 40–45 €. Write your dates and we will check what is free.",
      },
    ],
    back: "All articles",
  },
  ru: {
    h1: "Парковка в Торревьехе: где оставить арендованный автомобиль",
    title: "Парковка в Торревьехе: гид | Viktoriia Rental Car",
    description:
      "Парковка в Торревьехе и синяя зона. Аренда авто от 25 € в сутки, тариф у места смотрите на табличке.",
    dateLabel: "23 декабря 2026",
    kicker: "Торревьеха · парковка",
    intro: [
      "По Торревьехе ездить просто, парковаться — нет. Центр и набережная заполняются, когда погода хорошая, и место, которое с конца улицы казалось свободным, часто оказывается синей линией, жёлтой или карманом, который принадлежит дому. Арендованная машина не получает отдельного правила. Правило — краска на бордюре.",
      "Это практическая заметка, не тарифная сетка. Цены и часы синей зоны мы не печатаем: решает табличка у места, и она меняется от улицы к улице. Прочитайте её. Если язык не ваш, фотографии таблички достаточно, чтобы кто-то перевёл.",
    ],
    sections: [
      {
        h2: "Белая, синяя и жёлтая",
        paragraphs: [
          "Белая разметка — бесплатно. Это та линия, которую ищут: улица за променадом и дальше, к соляным озёрам. Бесплатно не значит брошено. Белая линия может стоять под знаком, который ограничивает стоянку, перед гаражом или на углу, где бордюр покрашен по причине, заметной только когда вы уже вышли. Смотрите и вверх, и вниз. В жаркий день у моря белых мест почти не остаётся уже к полудню, и кружить дольше десяти минут обычно бессмысленно: проще сразу свернуть к порту.",
          "Синяя линия — zona azul. Платите по часам, в паркомате или в приложении, которое названо на табличке. Талон или подтверждение в приложении должны относиться к тому месту, где стоит машина. Вечером и в выходные синяя зона часто бесплатная, но это привычка города, не обещание. Проверяйте табличку у места. Часы и тариф мы выдумывать не будем.",
          "Жёлтая линия — остановка запрещена. Не высадить человека, не на две минуты, не с аварийкой. Жёлтая — та разметка, с которой приходит штраф и, если не повезло, эвакуатор. То же на пешеходном переходе и на месте для инвалидов без разрешения. Эвакуированная из центра арендованная машина — худший день, чем оплаченная подземная стоянка.",
        ],
      },
      {
        h2: "Порт, центр и нормальная стоянка",
        paragraphs: [
          "Когда улица занята, езжайте на парковку. У порта и в центре есть подземные и платные стоянки. Платите на выезде, машина не стоит на краске, и не нужно возвращаться каждый час к паркомату. На обед или в магазин это спокойнее. На целый день у моря часто дешевле по нервам, чем кружить по набережной.",
          "Ла-Мата, короткая поездка на север, — более тихий пляж того же города и та же краска. Улицы там заполняются позже, чем променад в Торревьехе, и пустеют так же. Не думайте, что синяя линия у пляжа живёт по часам, которые вы видели в центре. Табличка у этого места — другая табличка. Проверьте её.",
        ],
      },
      {
        h2: "Маленькую машину проще оставить",
        paragraphs: [
          "Найденное место часто длиной ровно в маленькую машину и не больше. По городу удобны Toyota Yaris, 30–35 € в сутки, и Fiat 500, 30–35 €. Семье, которой всё ещё нужна компактная машина, а не семиместная, обычно подходит Toyota Yaris Cross, 40–45 €. Цена за сутки зависит от количества дней. Нижняя цифра — для более долгой аренды.",
          "Остальной парк тот же, для статьи ничего не добавлено: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 мест 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. Обычный Citroën C4 начинается от 25 € в сутки. Proace City и семиместному Citroën нужно нормальное место. Не втискивайте их в короткий белый карман на углу.",
        ],
      },
      {
        h2: "Машина, залог и где мы",
        paragraphs: [
          "Карту не блокируем. Кредитная карта не нужна. Оплата картой или наличными. Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Другой суммы залога нет. Детское кресло бесплатно на весь срок. Напишите возраст ребёнка — оно будет в машине.",
          "Офис в Торревьехе, Calle de Pedro Lorca 114. Доставляем по Коста-Бланке и встречаем в аэропорту Аликанте. При аренде от 7 дней доставка в аэропорт бесплатная. Месяц и дольше — отдельный разговор: сутки снижаются, чем длиннее срок, и этот отрезок мы считаем по датам, а не на этой странице. Напишите ваши даты. Проверим, что свободно. Конкретную машину подтверждаем только после проверки.",
        ],
      },
    ],
    placesTitle: "Дальше по теме",
    placesLead: "Торревьеха, Ла-Мата и долгая аренда:",
    cta: "Напишите ваши даты — проверим наличие.",
    availability: "Конкретную машину не обещаем, пока не проверим занятость.",
    whatsapp: "WhatsApp",
    faqTitle: "Вопросы про парковку",
    faqs: [
      {
        q: "Уличная парковка бесплатная?",
        a: "Белая разметка — да. Знак всё равно прочитайте: ограничение, гараж или угол могут действовать и на белой линии.",
      },
      {
        q: "Что такое синяя зона?",
        a: "Zona azul — платно по часам, в паркомате или в приложении с таблички. Вечером и в выходные часто бесплатно. Проверяйте табличку у места. Тариф и часы мы не публикуем.",
      },
      {
        q: "За что штраф и эвакуатор?",
        a: "Жёлтая линия, пешеходный переход и место для инвалидов без разрешения. На жёлтой не останавливайтесь даже на минуту.",
      },
      {
        q: "Какую машину проще парковать?",
        a: "Toyota Yaris и Fiat 500, обе 30–35 € в сутки. Небольшой семье — Yaris Cross, 40–45 €. Напишите даты, проверим, что свободно.",
      },
    ],
    back: "Все статьи",
  },
  ua: {
    h1: "Паркування в Торрев'єсі: де залишити орендований автомобіль",
    title: "Паркування в Торрев'єсі: гід | Viktoriia Rental Car",
    description:
      "Паркування в Торрев'єсі і синя зона. Оренда авто від 25 € за добу, тариф біля місця дивіться на табличці.",
    dateLabel: "23 грудня 2026",
    kicker: "Торрев'єса · паркування",
    intro: [
      "Торрев'єсою їздити просто, паркуватися — ні. Центр і набережна заповнюються, коли погода гарна, і місце, яке з кінця вулиці здавалося вільним, часто виявляється синьою лінією, жовтою або кишенею, яка належить будинку. Орендоване авто не отримує окремого правила. Правило — фарба на бордюрі.",
      "Це практична замітка, не тарифна сітка. Ціни і години синьої зони ми не друкуємо: вирішує табличка біля місця, і вона змінюється від вулиці до вулиці. Прочитайте її. Якщо мова не ваша, фотографії таблички досить, щоб хтось переклав.",
    ],
    sections: [
      {
        h2: "Біла, синя і жовта",
        paragraphs: [
          "Біла розмітка — безкоштовно. Це та лінія, яку шукають: вулиця за променадом і далі, до соляних озер. Безкоштовно не означає покинуто. Біла лінія може стояти під знаком, який обмежує стоянку, перед гаражем або на розі, де бордюр пофарбований з причини, помітної лише коли ви вже вийшли. Дивіться і вгору, і вниз. У спекотний день біля моря білих місць майже не лишається вже до полудня, і кружляти довше десяти хвилин зазвичай немає сенсу: простіше одразу звернути до порту.",
          "Синя лінія — zona azul. Платите по годинах, у паркоматі або в застосунку, який названий на табличці. Талон або підтвердження в застосунку мають стосуватися того місця, де стоїть авто. Увечері і у вихідні синя зона часто безкоштовна, але це звичка міста, не обіцянка. Перевіряйте табличку біля місця. Години і тариф ми вигадувати не будемо.",
          "Жовта лінія — зупинка заборонена. Не висадити людину, не на дві хвилини, не з аварійкою. Жовта — та розмітка, з якої приходить штраф і, якщо не пощастило, евакуатор. Те саме на пішохідному переході і на місці для людей з інвалідністю без дозволу. Евакуйоване з центру орендоване авто — гірший день, ніж оплачена підземна стоянка.",
        ],
      },
      {
        h2: "Порт, центр і нормальна стоянка",
        paragraphs: [
          "Коли вулиця зайнята, їдьте на парковку. Біля порту і в центрі є підземні і платні стоянки. Платите на виїзді, авто не стоїть на фарбі, і не треба повертатися щогодини до паркомата. На обід або в магазин це спокійніше. На цілий день біля моря часто дешевше нервами, ніж кружляти набережною.",
          "Ла-Мата, коротка поїздка на північ, — тихіший пляж того самого міста і та сама фарба. Вулиці там заповнюються пізніше, ніж променад у Торрев'єсі, і порожніють так само. Не думайте, що синя лінія біля пляжу живе за годинами, які ви бачили в центрі. Табличка біля цього місця — інша табличка. Перевірте її.",
        ],
      },
      {
        h2: "Маленьке авто простіше залишити",
        paragraphs: [
          "Знайдене місце часто завдовжки рівно в маленьке авто і не більше. Містом зручні Toyota Yaris, 30–35 € за добу, і Fiat 500, 30–35 €. Родині, якій все ще потрібне компактне авто, а не семимісне, зазвичай підходить Toyota Yaris Cross, 40–45 €. Ціна за добу залежить від кількості днів. Нижня цифра — для довшої оренди.",
          "Решта парку та сама, для статті нічого не додано: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 місць 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. Звичайний Citroën C4 починається від 25 € за добу. Proace City і семимісному Citroën потрібне нормальне місце. Не втискайте їх у коротку білу кишеню на розі.",
        ],
      },
      {
        h2: "Авто, застава і де ми",
        paragraphs: [
          "Картку не блокуємо. Кредитна картка не потрібна. Оплата карткою або готівкою. Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Іншої суми застави немає. Дитяче крісло безкоштовне на весь строк. Напишіть вік дитини — воно буде в авто.",
          "Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Доставляємо Коста-Бланкою і зустрічаємо в аеропорту Аліканте. Від 7 днів доставка в аеропорт безкоштовна. Місяць і довше — окрема розмова: доба знижується, що довший строк, і цей відрізок ми рахуємо за датами, а не на цій сторінці. Напишіть ваші дати. Перевіримо, що вільне. Конкретне авто підтверджуємо лише після перевірки.",
        ],
      },
    ],
    placesTitle: "Далі за темою",
    placesLead: "Торрев'єса, Ла-Мата і довга оренда:",
    cta: "Напишіть ваші дати — перевіримо наявність.",
    availability: "Конкретне авто не обіцяємо, доки не перевіримо зайнятість.",
    whatsapp: "WhatsApp",
    faqTitle: "Питання про паркування",
    faqs: [
      {
        q: "Вуличне паркування безкоштовне?",
        a: "Біла розмітка — так. Знак все одно прочитайте: обмеження, гараж або ріг можуть діяти і на білій лінії.",
      },
      {
        q: "Що таке синя зона?",
        a: "Zona azul — платно по годинах, у паркоматі або в застосунку з таблички. Увечері і у вихідні часто безкоштовно. Перевіряйте табличку біля місця. Тариф і години ми не публікуємо.",
      },
      {
        q: "За що штраф і евакуатор?",
        a: "Жовта лінія, пішохідний перехід і місце для людей з інвалідністю без дозволу. На жовтій не зупиняйтеся навіть на хвилину.",
      },
      {
        q: "Яке авто простіше паркувати?",
        a: "Toyota Yaris і Fiat 500, обидва 30–35 € за добу. Невеликій родині — Yaris Cross, 40–45 €. Напишіть дати, перевіримо, що вільне.",
      },
    ],
    back: "Усі статті",
  },
  pl: {
    h1: "Parkowanie w Torrevieja: gdzie zostawić wynajęte auto",
    title: "Parkowanie w Torrevieja: przewodnik | Viktoriia Rental Car",
    description:
      "Parkowanie w Torrevieja i strefa niebieska. Wynajem auta od 25 € za dzień, stawkę przy miejscu sprawdź na tabliczce.",
    dateLabel: "23 grudnia 2026",
    kicker: "Torrevieja · parkowanie",
    intro: [
      "Po Torreviei jeździ się prosto, parkuje nie. Centrum i promenada zapełniają się, gdy pogoda jest dobra, a miejsce, które z końca ulicy wyglądało na wolne, często okazuje się niebieską linią, żółtą albo kieszenią należącą do budynku. Wynajęte auto nie dostaje osobnej zasady. Zasada to farba na krawężniku.",
      "To praktyczna notatka, nie cennik. Cen i godzin strefy niebieskiej nie drukujemy: decyduje tabliczka przy miejscu i zmienia się od ulicy do ulicy. Przeczytaj ją. Jeśli język nie twój, zdjęcie tabliczki wystarczy, żeby ktoś przetłumaczył.",
    ],
    sections: [
      {
        h2: "Biała, niebieska i żółta",
        paragraphs: [
          "Biała linia jest bezpłatna. To ta, której szukają: ulica za promenadą i dalej, w stronę salin. Bezpłatna nie znaczy porzucona. Biała linia może stać pod znakiem, który ogranicza postój, przed garażem albo na rogu, gdzie krawężnik jest pomalowany z powodu widocznego dopiero po wyjściu z auta. Patrz i w górę, i w dół.",
          "Niebieska linia to zona azul. Płacisz za godzinę, w parkomacie albo w aplikacji podanej na tabliczce. Bilet albo potwierdzenie w aplikacji muszą dotyczyć miejsca, na którym stoi auto. Wieczorem i w weekend strefa niebieska często jest bezpłatna, ale to zwyczaj miasta, nie obietnica. Sprawdź tabliczkę przy miejscu. Godzin i stawki nie będziemy wymyślać.",
          "Żółta linia oznacza zakaz zatrzymania. Nie żeby wysadzić kogoś, nie na dwie minuty, nie na awaryjnych. Żółta to ta linia, od której jest mandat i, jeśli nie poszczęści się, laweta. To samo na przejściu dla pieszych i na miejscu dla osób z niepełnosprawnością bez uprawnienia. Odholowane z centrum wynajęte auto to gorsze popołudnie niż płatny parking podziemny.",
        ],
      },
      {
        h2: "Port, centrum i zwykły parking",
        paragraphs: [
          "Gdy ulica jest pełna, jedź na parking. Przy porcie i w centrum są parkingi podziemne i płatne. Płacisz przy wyjeździe, auto nie stoi na farbie i nie trzeba wracać co godzinę do parkomatu. Na obiad albo do sklepu tak jest spokojniej. Na cały dzień przy morzu często taniej nerwami niż krążyć po promenadzie.",
          "La Mata, krótki kurs na północ, to cichsza plaża tego samego miasta i ta sama farba. Ulice zapełniają się tam później niż promenada w Torreviei i pustoszeją tak samo. Nie zakładaj, że niebieska linia przy plaży żyje godzinami, które widziałeś w centrum. Tabliczka przy tym miejscu to inna tabliczka. Sprawdź ją.",
        ],
      },
      {
        h2: "Mniejsze auto łatwiej zostawić",
        paragraphs: [
          "Znalezione miejsce często ma długość małego auta i nic więcej. Po mieście wygodne są Toyota Yaris, 30–35 € za dzień, i Fiat 500, 30–35 €. Rodzinie, której nadal potrzebne jest kompaktowe auto, a nie siedmioosobowe, zwykle pasuje Toyota Yaris Cross, 40–45 €. Cena za dobę zależy od liczby dni. Niższa liczba jest przy dłuższym wynajmie.",
          "Reszta floty jest ta sama, do artykułu nic nie dopisaliśmy: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 z 7 miejscami 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. Zwykły Citroën C4 zaczyna się od 25 € za dzień. Proace City i siedmioosobowy Citroën potrzebują normalnego miejsca. Nie wciskaj ich w krótką białą kieszeń na rogu.",
        ],
      },
      {
        h2: "Auto, kaucja i gdzie jesteśmy",
        paragraphs: [
          "Karty nie blokujemy. Karta kredytowa nie jest potrzebna. Płatność kartą albo gotówką. Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Innej kwoty kaucji nie ma. Fotelik jest gratis na cały wynajem. Napisz wiek dziecka — będzie w aucie.",
          "Biuro jest w Torreviei, przy Calle de Pedro Lorca 114. Dowozimy po Costa Blanca i spotykamy na lotnisku w Alicante. Od 7 dni dostawa na lotnisko jest bezpłatna. Miesiąc i dłużej to osobna rozmowa: doba spada, im dłuższy termin, a ten odcinek liczymy według dat, nie na tej stronie. Napisz swoje daty. Sprawdzimy, co jest wolne. Konkretne auto potwierdzamy dopiero po sprawdzeniu.",
        ],
      },
    ],
    placesTitle: "Dalej w temacie",
    placesLead: "Torrevieja, La Mata i długi wynajem:",
    cta: "Napisz swoje daty — sprawdzimy dostępność.",
    availability: "Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy kalendarza.",
    whatsapp: "WhatsApp",
    faqTitle: "Pytania o parkowanie",
    faqs: [
      {
        q: "Czy parkowanie na ulicy jest bezpłatne?",
        a: "Biała linia — tak. Znak i tak przeczytaj: ograniczenie, garaż albo róg mogą obowiązywać także przy białej linii.",
      },
      {
        q: "Czym jest strefa niebieska?",
        a: "Zona azul jest płatna za godzinę, w parkomacie albo w aplikacji z tabliczki. Wieczorem i w weekend często bezpłatna. Sprawdź tabliczkę przy miejscu. Stawki i godzin nie publikujemy.",
      },
      {
        q: "Za co jest mandat i laweta?",
        a: "Żółta linia, przejście dla pieszych i miejsce dla osób z niepełnosprawnością bez uprawnienia. Na żółtej nie zatrzymuj się nawet na minutę.",
      },
      {
        q: "Które auto łatwiej zaparkować?",
        a: "Toyota Yaris i Fiat 500, oba 30–35 € za dzień. Małej rodzinie — Yaris Cross, 40–45 €. Napisz daty, sprawdzimy, co jest wolne.",
      },
    ],
    back: "Wszystkie artykuły",
  },
};
