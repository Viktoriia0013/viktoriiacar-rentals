import type { Lang } from "@/lib/copy";

export const BLOG_DATE = "2026-12-23";

export const blogIndexPaths: Record<Lang, string> = {
  en: "/en/blog",
  ru: "/ru/blog",
  ua: "/ua/blog",
  pl: "/pl/blog",
};

export const articlePaths: Record<Lang, string> = {
  en: "/en/blog/car-rental-costa-blanca-no-credit-card",
  ru: "/ru/blog/arenda-avto-kosta-blanka-bez-blokirovki-karty",
  ua: "/ua/blog/orenda-avto-kosta-blanka-bez-blokuvannya-kartky",
  pl: "/pl/blog/wynajem-auta-costa-blanca-bez-karty-kredytowej",
};

export const blogLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];

export const blogNav: Record<Lang, string> = {
  en: "Blog",
  ru: "Блог",
  ua: "Блог",
  pl: "Blog",
};

type Section = { h2: string; paragraphs: string[] };

type Article = {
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

type IndexCopy = {
  h1: string;
  title: string;
  description: string;
  lead: string;
  read: string;
  home: string;
};

export const blogIndexCopy: Record<Lang, IndexCopy> = {
  en: {
    h1: "Blog",
    title: "Blog | Viktoriia Rental Car",
    description: "Notes on renting a car on the Costa Blanca: payment, the €250 deposit for new clients, and delivery from Torrevieja.",
    lead: "Practical notes from our desk in Torrevieja. Prices start from €25 a day.",
    read: "Read the article",
    home: "Home",
  },
  ru: {
    h1: "Блог",
    title: "Блог | Viktoriia Rental Car",
    description: "Заметки об аренде авто на Коста-Бланке: оплата, залог 250 € для новых клиентов и доставка из Торревьехи.",
    lead: "Короткие заметки с нашего стола в Торревьехе. Цены от 25 € в сутки.",
    read: "Читать статью",
    home: "Главная",
  },
  ua: {
    h1: "Блог",
    title: "Блог | Viktoriia Rental Car",
    description: "Нотатки про оренду авто на Коста-Бланці: оплата, застава 250 € для нових клієнтів і доставка з Торрев'єхи.",
    lead: "Короткі нотатки з нашого столу в Торрев'єсі. Ціни від 25 € за добу.",
    read: "Читати статтю",
    home: "Головна",
  },
  pl: {
    h1: "Blog",
    title: "Blog | Viktoriia Rental Car",
    description: "Notatki o wynajmie auta na Costa Blanca: płatność, kaucja 250 € dla nowych klientów i dowóz z Torreviei.",
    lead: "Krótkie notatki z naszego biura w Torreviei. Ceny od 25 € za dzień.",
    read: "Czytaj artykuł",
    home: "Strona główna",
  },
};

export const articleCopy: Record<Lang, Article> = {
  en: {
    h1: "Car Rental on the Costa Blanca Without a Credit Card or Card Block",
    title: "Car Rental Costa Blanca Without Credit Card | Viktoriia Rental Car",
    description:
      "Rent a car on the Costa Blanca with no credit card and no card block. Prices from €25 a day. Deposit €250 for first-time clients only.",
    dateLabel: "23 December 2026",
    kicker: "Costa Blanca · payment",
    intro: [
      "A lot of people land at Alicante with a debit card and a plan for the week, then meet a rental desk that will not hand over the keys unless a credit card is frozen. The hold is not a payment. It is money you cannot touch. On a holiday that already includes a flight, an apartment and food, that freeze is the part nobody budgeted for.",
      "Viktoriia Rental Car works from Torrevieja, and we do not do it that way. We do not block the card. A credit card is not required. You can pay by debit card, credit card or cash. The figure we agree on WhatsApp is the figure for the car.",
    ],
    sections: [
      {
        h2: "Why large rental desks block the card",
        paragraphs: [
          "The big airport brands rarely just charge the rental and let you go. They ask for a credit card in the main driver's name and then place a hold. The terminal reserves the money. It can be several hundred euros on top of the rental, and it can sit there after you have returned the car, until the bank releases it. A debit card is often refused. If the limit is already used by the hotel, the car stays on the lot.",
          "That is a poor fit for the Costa Blanca. People arrive in the evening, want the car at the apartment, and need the same card for fuel and the supermarket. A hold also makes the real cost hard to read: you have paid, and you still cannot use the rest of the balance.",
        ],
      },
      {
        h2: "How we do it: no block, no credit card",
        paragraphs: [
          "We do not place a hold, and we do not ask you to own a credit card. Pay by card or in cash, whichever is easier. There is no blocked amount waiting to come back next week. If you want to pay when you see the car, say so. If you want to pay before we drive it over, that is fine as well.",
          "The deposit is not the same thing as the rental payment. Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. We do not use any other deposit figure. When the car comes back in the same condition, the deposit comes back with it. It is not kept as a quiet extra on the invoice.",
        ],
      },
      {
        h2: "What you need, and the minimum rental",
        paragraphs: [
          "For the contract we need a photo of your driving licence and a photo of your passport or ID card, plus your email and the address where you are staying. Send them before the start date so the papers are ready when the car arrives. We look at the licence. We do not start the rental without it.",
          "The minimum rental is 3 days. We do not hire a car for a single day. A month, two months or longer is no problem when the car is free for those dates.",
        ],
      },
      {
        h2: "What the price per day depends on",
        paragraphs: [
          "The price per day depends on the number of rental days and on the car. A longer booking brings the daily rate down. These are the ranges we actually use: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 with 7 seats 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "The lower number is for the longer rental, the higher number for a shorter one, from three days up. The list starts from €25 a day on the Citroën C4. We do not promise a specific car until we have checked the diary. If the one you asked for is out, we will say so and offer another car from this list.",
        ],
      },
      {
        h2: "Delivery, the child seat, and where we are",
        paragraphs: [
          "The office is in Torrevieja, at Calle de Pedro Lorca 114. We deliver along the Costa Blanca, to a hotel, an apartment or a villa. A child seat is free. Tell us the child's age and we will put the right seat in the car. We do not block the card to cover the seat or the delivery.",
          "If you land at Alicante Airport we can meet you there. Airport delivery is free when the rental is 7 days or more. Orihuela Costa is a normal delivery area for us as well: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima and Villamartín. The local pages below have the details for each place.",
        ],
      },
    ],
    placesTitle: "Where we deliver",
    placesLead: "The same cars, with the local notes for each place:",
    cta: "Write your dates — we will check availability.",
    availability: "A specific car is confirmed only after that check.",
    whatsapp: "WhatsApp",
    faqTitle: "Questions about paying",
    faqs: [
      {
        q: "Do I need a credit card?",
        a: "No. A credit card is not required. You can pay by debit card, credit card or cash.",
      },
      {
        q: "Do you block money on the card?",
        a: "No. We do not block the card. There is no hold sitting on the account after you pay.",
      },
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
      },
      {
        q: "How do I book?",
        a: "Message +34 603 984 653 with your dates. We check availability and reply. We do not promise a specific car before that check.",
      },
    ],
    back: "All articles",
  },
  ru: {
    h1: "Аренда авто на Коста-Бланке без кредитной карты и блокировки карты",
    title: "Аренда авто Коста-Бланка без блокировки карты | Viktoriia Rental Car",
    description:
      "Аренда авто на Коста-Бланке без кредитной карты и без блокировки. Цены от 25 € в сутки. Залог 250 € только для новых клиентов.",
    dateLabel: "23 декабря 2026",
    kicker: "Коста-Бланка · оплата",
    intro: [
      "Частая картина в Аликанте: человек прилетает с дебетовой картой, а стойка проката не отдаёт ключи, пока на кредитке не зависнет крупная сумма. Это не оплата. Деньги остаются на счёте, но потратить их нельзя. Билеты и квартира уже оплачены, а карта, которой собирались платить за ужин и бензин, внезапно пустая.",
      "Мы, Viktoriia Rental Car, работаем из Торревьехи и так не делаем. Карту не блокируем. Кредитная карта не нужна. Можно заплатить дебетовой, кредитной или наличными — как удобнее. Сумма, о которой договорились в WhatsApp, и есть цена за машину.",
    ],
    sections: [
      {
        h2: "Почему крупные прокатчики замораживают деньги",
        paragraphs: [
          "Большие стойки в аэропорту редко просто списывают аренду. Они просят кредитную карту на имя водителя и ставят блокировку. Терминал не забирает деньги как платёж, а резервирует их. Сверх самой аренды там часто несколько сотен евро, и сумма может висеть уже после возврата машины, пока банк не решит её отпустить. Дебетовую карту нередко не берут. Карту супруга тоже. Если лимит уже занят депозитом отеля, машину просто не дают.",
          "На Коста-Бланке это особенно неудобно. Люди приезжают вечером, хотят забрать авто у апартаментов и в тот же вечер расплатиться той же картой в магазине. Блокировка ещё и прячет настоящую цену: вы вроде заплатили, а остатком пользоваться нельзя. Хуже всего, когда об этой заморозке говорят уже у стойки, с чемоданами в руках.",
        ],
      },
      {
        h2: "Как у нас: без блокировки и без кредитной карты",
        paragraphs: [
          "Мы не ставим холд и не требуем, чтобы у вас была кредитная карта. Оплата картой или наличными. Никакая сумма не зависает «до следующей недели». Хотите заплатить, когда увидите машину, — напишите. Хотите перевести деньги заранее, до подачи, — тоже нормально. Сумму называем до перевода, а не после.",
          "Залог — это не плата за аренду. Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Другой суммы залога у нас нет. Когда автомобиль возвращается в том же состоянии, залог возвращается вместе с ним, а не остаётся тихой строкой в счёте.",
        ],
      },
      {
        h2: "Какие документы нужны и какой срок",
        paragraphs: [
          "Для договора нужны фото водительского удостоверения и фото паспорта или ID-карты, плюс почта и адрес, где вы живёте. Пришлите это до начала аренды, чтобы бумаги были готовы к подаче машины. Права мы смотрим. Без них аренду не начинаем.",
          "Минимальный срок — 3 дня. На один день машину не сдаём. Месяц, два или дольше — без проблем, если автомобиль свободен на эти даты. В первом сообщении напишите настоящие даты: когда нужна машина и когда вернёте.",
        ],
      },
      {
        h2: "От чего зависит цена за сутки",
        paragraphs: [
          "Цена за сутки зависит от количества дней и от машины. Чем длиннее аренда, тем ниже сутки. Вот рабочие диапазоны: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 мест 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Нижняя цифра — для более долгой аренды, верхняя — для короткой, от трёх дней. На Citroën C4 стоимость начинается от 25 € в сутки. Конкретную машину не обещаем, пока не проверим занятость. Если нужной нет, так и напишем и предложим другую из этого списка.",
        ],
      },
      {
        h2: "Доставка, детское кресло и где мы",
        paragraphs: [
          "Офис в Торревьехе, Calle de Pedro Lorca 114. Возим машину по Коста-Бланке: к отелю, в апартаменты или на виллу. Детское кресло бесплатно. Напишите возраст ребёнка — поставим подходящее. За кресло и за доставку карту не блокируем.",
          "В аэропорту Аликанте встречаем. При аренде от 7 дней доставка в аэропорт бесплатная. Ориуэла-Коста для нас обычный район: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima и Villamartín. Ниже ссылки на страницы этих мест, там подробности.",
        ],
      },
    ],
    placesTitle: "Куда привозим",
    placesLead: "Те же машины, отдельные заметки по каждому месту:",
    cta: "Напишите ваши даты — проверим наличие.",
    availability: "Конкретную машину подтверждаем только после этой проверки.",
    whatsapp: "WhatsApp",
    faqTitle: "Вопросы про оплату",
    faqs: [
      {
        q: "Нужна ли кредитная карта?",
        a: "Нет. Кредитная карта не нужна. Можно заплатить дебетовой, кредитной или наличными.",
      },
      {
        q: "Блокируете ли вы деньги на карте?",
        a: "Нет. Карту не блокируем. После оплаты на счёте не остаётся зависшей суммы.",
      },
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
      },
      {
        q: "Как забронировать?",
        a: "Напишите даты на +34 603 984 653. Мы проверим наличие и ответим. Конкретную машину до этой проверки не обещаем.",
      },
    ],
    back: "Все статьи",
  },
  ua: {
    h1: "Оренда авто на Коста-Бланці без кредитної картки та блокування картки",
    title: "Оренда авто Коста-Бланка без блокування картки | Viktoriia Rental Car",
    description:
      "Оренда авто на Коста-Бланці без кредитної картки і без блокування. Ціни від 25 € за добу. Застава 250 € лише для нових клієнтів.",
    dateLabel: "23 грудня 2026",
    kicker: "Коста-Бланка · оплата",
    intro: [
      "Знайома сцена в Аліканте: людина прилітає з дебетовою карткою, а стійка прокату не віддає ключі, доки на кредитній картці не зависне велика сума. Це не платіж. Гроші лишаються на рахунку, але скористатися ними не можна. Квитки й квартира вже оплачені, а картка, якою збиралися платити за вечерю й пальне, раптом порожня.",
      "Ми, Viktoriia Rental Car, працюємо з Торрев'єхи і так не робимо. Картку не блокуємо. Кредитна картка не потрібна. Можна заплатити дебетовою, кредитною або готівкою — як зручніше. Сума, про яку домовилися в WhatsApp, і є ціною за авто.",
    ],
    sections: [
      {
        h2: "Чому великі прокати заморожують гроші",
        paragraphs: [
          "Великі стійки в аеропорту рідко просто списують оренду. Вони просять кредитну картку на ім'я водія і ставлять блокування. Термінал не забирає гроші як платіж, а резервує їх. Понад саму оренду там часто кілька сотень євро, і сума може висіти вже після повернення авто, доки банк не вирішить її відпустити. Дебетову картку нерідко не беруть. Картку партнера теж. Якщо ліміт уже зайнятий завдатком готелю, авто просто не дають.",
          "На Коста-Бланці це особливо незручно. Люди приїжджають увечері, хочуть забрати машину біля апартаментів і того ж вечора розрахуватися тією самою карткою в магазині. Блокування ще й ховає справжню ціну: наче заплатили, а рештою користуватися не можна. Найгірше, коли про цю заморозку кажуть уже біля стійки, з валізами в руках.",
        ],
      },
      {
        h2: "Як у нас: без блокування і без кредитної картки",
        paragraphs: [
          "Ми не ставимо холд і не вимагаємо, щоб у вас була кредитна картка. Оплата карткою або готівкою. Жодна сума не зависає «до наступного тижня». Хочете заплатити, коли побачите авто, — напишіть. Хочете переказати гроші наперед, до подачі, — теж добре. Суму називаємо до переказу, а не після.",
          "Застава — це не плата за оренду. Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Іншої суми застави в нас немає. Коли авто повертається в тому самому стані, застава повертається разом із ним, а не лишається тихим рядком у рахунку.",
        ],
      },
      {
        h2: "Які документи потрібні і який строк",
        paragraphs: [
          "Для договору потрібні фото посвідчення водія і фото паспорта або ID-картки, а також пошта й адреса, де ви живете. Надішліть це до початку оренди, щоб папери були готові до подачі авто. Права ми дивимося. Без них оренду не починаємо.",
          "Мінімальний строк — 3 дні. На один день авто не здаємо. Місяць, два або довше — без проблем, якщо машина вільна на ці дати. У першому повідомленні напишіть справжні дати: коли потрібне авто і коли повернете.",
        ],
      },
      {
        h2: "Від чого залежить ціна за добу",
        paragraphs: [
          "Ціна за добу залежить від кількості днів і від авто. Що довша оренда, то нижча доба. Ось робочі діапазони: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 місць 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Нижня цифра — для довшої оренди, верхня — для коротшої, від трьох днів. На Citroën C4 вартість починається від 25 € за добу. Конкретне авто не обіцяємо, доки не перевіримо зайнятість. Якщо потрібного немає, так і напишемо і запропонуємо інше з цього списку.",
        ],
      },
      {
        h2: "Доставка, дитяче крісло і де ми",
        paragraphs: [
          "Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Возимо авто Коста-Бланкою: до готелю, в апартаменти або на віллу. Дитяче крісло безкоштовно. Напишіть вік дитини — поставимо відповідне. За крісло і за доставку картку не блокуємо.",
          "В аеропорту Аліканте зустрічаємо. Від 7 днів доставка в аеропорт безкоштовна. Оріуела-Коста для нас звичайний район: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima і Villamartín. Нижче посилання на сторінки цих місць, там подробиці.",
        ],
      },
    ],
    placesTitle: "Куди привозимо",
    placesLead: "Ті самі авто, окремі нотатки про кожне місце:",
    cta: "Напишіть ваші дати — перевіримо наявність.",
    availability: "Конкретне авто підтверджуємо лише після цієї перевірки.",
    whatsapp: "WhatsApp",
    faqTitle: "Питання про оплату",
    faqs: [
      {
        q: "Чи потрібна кредитна картка?",
        a: "Ні. Кредитна картка не потрібна. Можна заплатити дебетовою, кредитною або готівкою.",
      },
      {
        q: "Чи блокуєте ви гроші на картці?",
        a: "Ні. Картку не блокуємо. Після оплати на рахунку не лишається завислої суми.",
      },
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
      },
      {
        q: "Як забронювати?",
        a: "Напишіть дати на +34 603 984 653. Ми перевіримо наявність і відповімо. Конкретне авто до цієї перевірки не обіцяємо.",
      },
    ],
    back: "Усі статті",
  },
  pl: {
    h1: "Wynajem auta na Costa Blanca bez karty kredytowej i blokady karty",
    title: "Wynajem auta Costa Blanca bez karty kredytowej | Viktoriia Rental Car",
    description:
      "Wynajem auta na Costa Blanca bez karty kredytowej i bez blokady. Ceny od 25 € za dzień. Kaucja 250 € tylko dla nowych klientów.",
    dateLabel: "23 grudnia 2026",
    kicker: "Costa Blanca · płatność",
    intro: [
      "Częsty obraz na lotnisku w Alicante: ktoś przylatuje z kartą debetową, a lada wynajmu nie oddaje kluczyków, dopóki na karcie kredytowej nie zawiśnie duża kwota. To nie jest płatność. Pieniądze zostają na koncie, ale nie da się ich wydać. Bilety i mieszkanie są już opłacone, a karta, którą miało się płacić za kolację i paliwo, nagle jest pusta.",
      "My, Viktoriia Rental Car, pracujemy z Torreviei i tak nie robimy. Karty nie blokujemy. Karta kredytowa nie jest potrzebna. Można zapłacić kartą debetową, kredytową albo gotówką — jak wygodniej. Kwota ustalona na WhatsAppie jest ceną za auto.",
    ],
    sections: [
      {
        h2: "Dlaczego duże wypożyczalnie zamrażają pieniądze",
        paragraphs: [
          "Duże lady na lotnisku rzadko po prostu pobierają opłatę za wynajem. Proszą o kartę kredytową na nazwisko kierowcy i stawiają blokadę. Terminal nie zabiera pieniędzy jako płatności, tylko je rezerwuje. Ponad sam wynajem często jest to kilkaset euro, a kwota potrafi wisieć już po zwrocie auta, aż bank zdecyduje się ją zwolnić. Karty debetowej często nie biorą. Karty partnera też nie. Jeśli limit zjadł już depozyt hotelu, auto zostaje na placu.",
          "Na Costa Blanca jest to szczególnie niewygodne. Ludzie przylatują wieczorem, chcą odebrać auto pod apartamentem i jeszcze tego samego wieczoru zapłacić tą samą kartą w sklepie. Blokada ukrywa też prawdziwy koszt: niby zapłacone, a resztą salda nie da się ruszyć. Najgorzej, gdy o tym zamrożeniu mówią dopiero przy ladzie, z walizkami w ręku.",
        ],
      },
      {
        h2: "Jak u nas: bez blokady i bez karty kredytowej",
        paragraphs: [
          "Nie stawiamy blokady i nie wymagamy karty kredytowej. Płatność kartą albo gotówką. Żadna kwota nie wisi „do następnego tygodnia”. Chcesz zapłacić, gdy zobaczysz auto — napisz. Chcesz przelać pieniądze wcześniej, przed dowozem — też dobrze. Kwotę podajemy przed przelewem, nie po.",
          "Kaucja to nie opłata za wynajem. Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Innej kwoty kaucji u nas nie ma. Gdy auto wraca w tym samym stanie, kaucja wraca razem z nim, a nie zostaje cichą linią na rachunku.",
        ],
      },
      {
        h2: "Jakie dokumenty i jaki jest minimalny okres",
        paragraphs: [
          "Do umowy potrzebne jest zdjęcie prawa jazdy i zdjęcie paszportu albo dowodu, a także e-mail i adres, pod którym mieszkasz. Wyślij to przed startem wynajmu, żeby papiery były gotowe na dowóz. Prawo jazdy sprawdzamy. Bez niego wynajmu nie zaczynamy.",
          "Minimalny okres to 3 dni. Na jeden dzień auta nie wydajemy. Miesiąc, dwa albo dłużej — bez problemu, jeśli auto jest wolne w tych datach. W pierwszej wiadomości podaj prawdziwe daty: kiedy auto ma być i kiedy je oddasz.",
        ],
      },
      {
        h2: "Od czego zależy cena za dobę",
        paragraphs: [
          "Cena za dobę zależy od liczby dni i od auta. Im dłuższy wynajem, tym niższa doba. Oto zakresy, którymi jeździmy: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 z 7 miejscami 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Niższa liczba jest przy dłuższym wynajmie, wyższa przy krótszym, od trzech dni. Przy Citroënie C4 cena zaczyna się od 25 € za dzień. Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy kalendarza. Jeśli wybranego nie ma, napiszemy wprost i zaproponujemy inne z tej listy.",
        ],
      },
      {
        h2: "Dowóz, fotelik i gdzie jesteśmy",
        paragraphs: [
          "Biuro jest w Torreviei, przy Calle de Pedro Lorca 114. Dowozimy auto po Costa Blanca: do hotelu, apartamentu albo willi. Fotelik jest gratis. Napisz, ile lat ma dziecko — włożymy właściwy. Za fotelik i za dowóz karty nie blokujemy.",
          "Na lotnisku w Alicante też się spotykamy. Od 7 dni dowóz na lotnisko jest bezpłatny. Orihuela Costa to dla nas zwykły rejon: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima i Villamartín. Niżej są linki do stron tych miejsc, tam są szczegóły.",
        ],
      },
    ],
    placesTitle: "Dokąd dowozimy",
    placesLead: "Te same auta, osobne uwagi o każdym miejscu:",
    cta: "Napisz swoje daty — sprawdzimy dostępność.",
    availability: "Konkretne auto potwierdzamy dopiero po tym sprawdzeniu.",
    whatsapp: "WhatsApp",
    faqTitle: "Pytania o płatność",
    faqs: [
      {
        q: "Czy potrzebuję karty kredytowej?",
        a: "Nie. Karta kredytowa nie jest potrzebna. Można zapłacić kartą debetową, kredytową albo gotówką.",
      },
      {
        q: "Czy blokujecie pieniądze na karcie?",
        a: "Nie. Karty nie blokujemy. Po płatności na koncie nie zostaje zawieszona kwota.",
      },
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
      },
      {
        q: "Jak zarezerwować?",
        a: "Napisz daty na +34 603 984 653. Sprawdzimy dostępność i odpowiemy. Konkretnego auta przed tym sprawdzeniem nie obiecujemy.",
      },
    ],
    back: "Wszystkie artykuły",
  },
};
