import type { Lang } from "@/lib/copy";

export const LONGTERM_DATE = "2026-12-23";

export const longTermPaths: Record<Lang, string> = {
  en: "/en/blog/long-term-car-rental-costa-blanca",
  ru: "/ru/blog/dolgosrochnaya-arenda-avto-kosta-blanka",
  ua: "/ua/blog/dovgostrokova-orenda-avto-kosta-blanka",
  pl: "/pl/blog/wynajem-auta-na-dlugi-termin-costa-blanca",
};

type Section = { h2: string; paragraphs: string[] };

export type LongTermArticle = {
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

export const longTermCopy: Record<Lang, LongTermArticle> = {
  en: {
    h1: "Long-Term Car Rental on the Costa Blanca: A Month or Longer",
    title: "Long-Term Car Rental Costa Blanca | Viktoriia Rental Car",
    description:
      "Long-term car rental on the Costa Blanca, for a month or longer. Prices from €25 a day. Deposit €250 for first-time clients only.",
    dateLabel: "23 December 2026",
    kicker: "Costa Blanca · a month or longer",
    intro: [
      "A week with a hire car is a holiday. A month is a different arrangement. People stay on the Costa Blanca through the winter, take a long break between jobs, wait for a car they have bought to be registered, or simply work here for a season. The bus covers the airport. It does not cover the supermarket in La Mata, a shift in Torrevieja and a Sunday in Orihuela Costa.",
      "We rent for a month, two months or longer from the same fleet as a short booking. The office is in Torrevieja, at Calle de Pedro Lorca 114. Write the dates and how long you need the car. We will price that exact stretch ourselves. This page does not print a monthly total, because the figure depends on the car and the dates, and we would rather say it to you than invent it.",
    ],
    sections: [
      {
        h2: "Who keeps a car for a month",
        paragraphs: [
          "Winter stays are the usual case. An apartment in Torrevieja or Orihuela Costa, no second home car, and a life that still needs a shop, a doctor and the occasional lunch further along the coast. A long holiday is the next one: people who are not counting the days until a Sunday flight. Some are between their own cars. The one they sold has gone, the one they bought is not ready, and the gap is six weeks, not six days.",
          "Work is the fourth reason. A contract on the coast, a site visit that turned into a season, a family member who is here for treatment and needs to be driven. None of these is a weekend. All of them are happier with one car that stays, rather than a new desk at the airport every fortnight.",
        ],
      },
      {
        h2: "A longer rental brings the day down",
        paragraphs: [
          "The price per day depends on the number of rental days and on the car. A longer booking brings the daily rate down. That is the whole rule. We do not publish a fixed price for a month, because a month of a Fiat 500 and a month of a seven-seat Citroën are not the same number, and the dates change what is free. Write to us with the dates and the car you have in mind. We count it for that request and reply with the figure.",
          "Do not treat the daily range as a monthly quote multiplied by thirty. The lower number in each range is already the longer rental, and the exact month is worked out after we see the diary. If the car you asked for is out for part of the stretch, we will say so and offer another from the same list. We will not promise a specific car before that check.",
        ],
      },
      {
        h2: "The daily rates, the same as on the homepage",
        paragraphs: [
          "These are the ranges we actually use. Nothing here is added for the article: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 with 7 seats 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "The Citroën C4 starts from €25 a day. The Yaris is the small everyday car. The Yaris Cross is the one people choose when they want a little more height for a long stay. The Proace City is the van-shaped car with the large boot, useful if the month includes a move or a lot of shopping. The seven-seat Citroën is for a family that is here together, not for one person. The Lexus is the quieter hybrid. Tell us which of these you want and for how many days. The month is priced from that, not from a number we made up.",
        ],
      },
      {
        h2: "How you pay, and the deposit",
        paragraphs: [
          "We do not block the card. A credit card is not required. Pay by debit card, credit card or cash, whichever is easier for a long stay. There is no hold sitting on the account for the weeks you are here. The child seat is free for the whole rental. Tell us the child's age and we fit a seat or a booster before the car is handed over.",
          "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. We do not use any other deposit figure. When the car comes back in the same condition, the deposit comes back with it. A month is long enough that people worry about a blocked card more than about the rental itself. We would rather not give them that worry.",
        ],
      },
      {
        h2: "Where the car is handed over",
        paragraphs: [
          "We deliver along the Costa Blanca, to a hotel, an apartment or a villa, and we meet flights at Alicante Airport. Airport delivery is free when the rental is 7 days or more, which a month always is. The seat, if you need one, is already in the car. You can also collect it at the office in Torrevieja, Calle de Pedro Lorca 114.",
          "A long rental still starts with a message, not with a form that guesses. Write your dates and how long you need the car. We will calculate the price for those days and check what is free. The pages below cover Torrevieja, Orihuela Costa, and how we take payment without blocking a card.",
        ],
      },
    ],
    placesTitle: "Read next",
    placesLead: "Torrevieja, Orihuela Costa, and payment without a card block:",
    cta: "Write your dates and how long you need the car — we will calculate the price and check availability.",
    availability: "A specific car is confirmed only after that check. We do not quote a fixed monthly total on this page.",
    whatsapp: "WhatsApp",
    faqTitle: "Questions about a long rental",
    faqs: [
      {
        q: "Can I rent for a month or longer?",
        a: "Yes. A month, two months or longer is fine when the car is free for those dates.",
      },
      {
        q: "What does a month cost?",
        a: "We calculate it for your dates and the car. The daily rate falls as the rental gets longer. We do not print a fixed monthly total.",
      },
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. We do not block the card.",
      },
      {
        q: "How do I book?",
        a: "Message +34 603 984 653 with your dates and how long you need the car. We calculate the price and check availability. A specific car is confirmed only after that check.",
      },
    ],
    back: "All articles",
  },
  ru: {
    h1: "Долгосрочная аренда авто на Коста-Бланке: на месяц и дольше",
    title: "Долгосрочная аренда авто Коста-Бланка | Viktoriia Rental Car",
    description:
      "Долгосрочная аренда авто на Коста-Бланке, на месяц и дольше. Цены от 25 € в сутки. Залог 250 € только для новых клиентов.",
    dateLabel: "23 декабря 2026",
    kicker: "Коста-Бланка · месяц и дольше",
    intro: [
      "Неделя с машиной — это отпуск. Месяц — уже другой договор. Кто-то зимует на Коста-Бланке, кто-то взял длинный перерыв между работами, кто-то ждёт, пока оформят купленный автомобиль, кто-то просто работает здесь сезон. Автобус закроет аэропорт. Магазин в Ла-Мате, смену в Торревьехе и воскресенье в Ориуэла-Коста он не закроет.",
      "Мы сдаём на месяц, на два и дольше из того же парка, что и короткую аренду. Офис в Торревьехе, Calle de Pedro Lorca 114. Напишите даты и на какой срок нужна машина. Цену этого отрезка посчитаем сами. На этой странице нет суммы «за месяц»: она зависит от машины и дат, и мы лучше скажем её вам, чем выдумаем.",
    ],
    sections: [
      {
        h2: "Кому нужна машина на месяц",
        paragraphs: [
          "Зимовка — самый частый случай. Квартира в Торревьехе или в Ориуэла-Коста, своей машины нет, а жизнь всё равно состоит из магазина, врача и редкого обеда дальше по побережью. Дальше — длинный отпуск: люди, которые не считают дни до воскресного рейса. Третьи стоят между своими автомобилями. Проданный уже уехал, купленный ещё не готов, и дыра — шесть недель, не шесть дней.",
          "Работа — четвёртая причина. Контракт на побережье, командировка, которая стала сезоном, родственник, которого нужно возить. Это не выходные. Всем им спокойнее одна машина, которая остаётся, чем новая стойка в аэропорту каждые две недели.",
        ],
      },
      {
        h2: "Чем дольше срок, тем ниже сутки",
        paragraphs: [
          "Цена за сутки зависит от количества дней и от машины. Чем длиннее аренда, тем ниже сутки. Это всё правило. Фиксированную цену за месяц мы не публикуем: месяц на Fiat 500 и месяц на семиместном Citroën — разные числа, а даты решают, что свободно. Напишите даты и какую машину смотрите. Посчитаем именно этот запрос и ответим цифрой.",
          "Не умножайте дневной диапазон на тридцать и не считайте это ценой месяца. Нижняя цифра в диапазоне уже для более долгой аренды, а точный месяц считается после календаря. Если выбранная машина занята на часть срока, так и скажем и предложим другую из того же списка. Конкретную машину до проверки не обещаем.",
        ],
      },
      {
        h2: "Цены за сутки — те же, что на главной",
        paragraphs: [
          "Диапазоны рабочие, для статьи ничего не добавлено: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 мест 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "На Citroën C4 стоимость начинается от 25 € в сутки. Yaris — маленькая машина на каждый день. Yaris Cross берут, когда на долгий срок хочется чуть выше посадить. Proace City — с большим багажником, если месяц включает переезд или много покупок. Семиместный Citroën — для семьи, которая здесь вместе, не для одного человека. Lexus — тихий гибрид. Напишите, какая из этих машин нужна и на сколько дней. Месяц считаем от этого, а не от круглой цифры.",
        ],
      },
      {
        h2: "Оплата и залог",
        paragraphs: [
          "Карту не блокируем. Кредитная карта не нужна. Можно заплатить дебетовой, кредитной или наличными — как удобнее на длинный срок. Никакая сумма не зависает на счёте все недели, пока вы здесь. Детское кресло бесплатно на весь срок. Напишите возраст ребёнка — поставим кресло или бустер до передачи машины.",
          "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Другой суммы залога нет. Когда автомобиль возвращается в том же состоянии, залог возвращается вместе с ним. Месяц достаточно длинный, чтобы людей больше беспокоила заблокированная карта, чем сама аренда. Мы эту тревогу не добавляем.",
        ],
      },
      {
        h2: "Где забираете машину",
        paragraphs: [
          "Доставляем по Коста-Бланке — к отелю, апартаментам или вилле — и встречаем в аэропорту Аликанте. При аренде от 7 дней доставка в аэропорт бесплатная, а месяц всегда длиннее. Кресло, если нужно, уже стоит в машине. Можно забрать и в офисе в Торревьехе, Calle de Pedro Lorca 114.",
          "Долгая аренда всё равно начинается с сообщения, а не с формы, которая угадывает. Напишите даты и на какой срок нужна машина. Посчитаем цену на эти дни и проверим, что свободно. Ниже — Торревьеха, Ориуэла-Коста и как у нас устроена оплата без блокировки карты.",
        ],
      },
    ],
    placesTitle: "Дальше по теме",
    placesLead: "Торревьеха, Ориуэла-Коста и оплата без блокировки карты:",
    cta: "Напишите ваши даты и на какой срок нужна машина — посчитаем цену и проверим наличие.",
    availability: "Конкретную машину не обещаем, пока не проверим занятость. Фиксированную цену за месяц на этой странице не ставим.",
    whatsapp: "WhatsApp",
    faqTitle: "Вопросы про долгую аренду",
    faqs: [
      {
        q: "Можно взять машину на месяц и дольше?",
        a: "Да. Месяц, два и дольше — без проблем, если машина свободна на эти даты.",
      },
      {
        q: "Сколько стоит месяц?",
        a: "Считаем под ваши даты и машину. Чем длиннее срок, тем ниже сутки. Фиксированную цену за месяц не публикуем.",
      },
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Карту не блокируем.",
      },
      {
        q: "Как забронировать?",
        a: "Напишите на +34 603 984 653 даты и на какой срок нужна машина. Посчитаем цену и проверим наличие. Конкретную машину подтверждаем только после проверки.",
      },
    ],
    back: "Все статьи",
  },
  ua: {
    h1: "Довгострокова оренда авто на Коста-Бланці: на місяць і довше",
    title: "Довгострокова оренда авто Коста-Бланка | Viktoriia Rental Car",
    description:
      "Довгострокова оренда авто на Коста-Бланці, на місяць і довше. Ціни від 25 € за добу. Застава 250 € лише для нових клієнтів.",
    dateLabel: "23 грудня 2026",
    kicker: "Коста-Бланка · місяць і довше",
    intro: [
      "Тиждень з авто — це відпустка. Місяць — уже інша домовленість. Хтось зимує на Коста-Бланці, хтось узяв довгу паузу між роботами, хтось чекає, поки оформлять куплене авто, хтось просто працює тут сезон. Автобус закриє аеропорт. Магазин у Ла-Маті, зміну в Торрев'єсі і неділю в Оріуела-Коста він не закриє.",
      "Ми здаємо на місяць, на два і довше з того самого парку, що й коротку оренду. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Напишіть дати і на який строк потрібне авто. Ціну цього відрізка порахуємо самі. На цій сторінці немає суми «за місяць»: вона залежить від авто і дат, і ми краще скажемо її вам, ніж вигадаємо.",
    ],
    sections: [
      {
        h2: "Кому потрібне авто на місяць",
        paragraphs: [
          "Зимовка — найчастіший випадок. Квартира в Торрев'єсі або в Оріуела-Коста, свого авто немає, а життя все одно складається з магазину, лікаря і рідкого обіду далі узбережжям. Далі — довга відпустка: люди, які не рахують дні до недільного рейсу. Треті стоять між своїми автомобілями. Проданий уже поїхав, куплений ще не готовий, і дірка — шість тижнів, не шість днів.",
          "Робота — четверта причина. Контракт на узбережжі, відрядження, яке стало сезоном, родич, якого треба возити. Це не вихідні. Усім їм спокійніше одне авто, яке лишається, ніж нова стійка в аеропорту кожні два тижні.",
        ],
      },
      {
        h2: "Що довший строк, то нижча доба",
        paragraphs: [
          "Ціна за добу залежить від кількості днів і від авто. Що довша оренда, то нижча доба. Це все правило. Фіксовану ціну за місяць ми не публікуємо: місяць на Fiat 500 і місяць на семимісному Citroën — різні числа, а дати вирішують, що вільне. Напишіть дати і яке авто дивитесь. Порахуємо саме цей запит і відповімо цифрою.",
          "Не множте денний діапазон на тридцять і не вважайте це ціною місяця. Нижня цифра в діапазоні вже для довшої оренди, а точний місяць рахується після календаря. Якщо обране авто зайняте на частину строку, так і скажемо і запропонуємо інше з того самого списку. Конкретне авто до перевірки не обіцяємо.",
        ],
      },
      {
        h2: "Ціни за добу — ті самі, що на головній",
        paragraphs: [
          "Діапазони робочі, для статті нічого не додано: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 місць 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "На Citroën C4 вартість починається від 25 € за добу. Yaris — маленьке авто на кожен день. Yaris Cross беруть, коли на довгий строк хочеться трохи вище сісти. Proace City — з великим багажником, якщо місяць включає переїзд або багато покупок. Семимісний Citroën — для родини, яка тут разом, не для однієї людини. Lexus — тихий гібрид. Напишіть, яке з цих авто потрібне і на скільки днів. Місяць рахуємо від цього, а не від круглої цифри.",
        ],
      },
      {
        h2: "Оплата і застава",
        paragraphs: [
          "Картку не блокуємо. Кредитна картка не потрібна. Можна заплатити дебетовою, кредитною або готівкою — як зручніше на довгий строк. Жодна сума не зависає на рахунку всі тижні, поки ви тут. Дитяче крісло безкоштовне на весь строк. Напишіть вік дитини — поставимо крісло або бустер до передачі авто.",
          "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Іншої суми застави немає. Коли авто повертається в тому самому стані, застава повертається разом із ним. Місяць достатньо довгий, щоб людей більше турбувала заблокована картка, ніж сама оренда. Ми цієї тривоги не додаємо.",
        ],
      },
      {
        h2: "Де забираєте авто",
        paragraphs: [
          "Доставляємо Коста-Бланкою — до готелю, апартаментів або вілли — і зустрічаємо в аеропорту Аліканте. Від 7 днів доставка в аеропорт безкоштовна, а місяць завжди довший. Крісло, якщо потрібне, вже стоїть в авто. Можна забрати і в офісі в Торрев'єсі, Calle de Pedro Lorca 114.",
          "Довга оренда все одно починається з повідомлення, а не з форми, яка вгадує. Напишіть дати і на який строк потрібне авто. Порахуємо ціну на ці дні і перевіримо, що вільне. Нижче — Торрев'єса, Оріуела-Коста і як у нас влаштована оплата без блокування картки.",
        ],
      },
    ],
    placesTitle: "Далі за темою",
    placesLead: "Торрев'єса, Оріуела-Коста і оплата без блокування картки:",
    cta: "Напишіть ваші дати і на який строк потрібне авто — порахуємо ціну і перевіримо наявність.",
    availability: "Конкретне авто не обіцяємо, доки не перевіримо зайнятість. Фіксовану ціну за місяць на цій сторінці не ставимо.",
    whatsapp: "WhatsApp",
    faqTitle: "Питання про довгу оренду",
    faqs: [
      {
        q: "Можна взяти авто на місяць і довше?",
        a: "Так. Місяць, два і довше — без проблем, якщо авто вільне на ці дати.",
      },
      {
        q: "Скільки коштує місяць?",
        a: "Рахуємо під ваші дати й авто. Що довший строк, то нижча доба. Фіксовану ціну за місяць не публікуємо.",
      },
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Картку не блокуємо.",
      },
      {
        q: "Як забронювати?",
        a: "Напишіть на +34 603 984 653 дати і на який строк потрібне авто. Порахуємо ціну і перевіримо наявність. Конкретне авто підтверджуємо лише після перевірки.",
      },
    ],
    back: "Усі статті",
  },
  pl: {
    h1: "Wynajem auta na długi termin na Costa Blanca: miesiąc i dłużej",
    title: "Wynajem auta na długi termin Costa Blanca | Viktoriia Rental Car",
    description:
      "Wynajem auta na długi termin na Costa Blanca, na miesiąc i dłużej. Ceny od 25 € za dzień. Kaucja 250 € tylko dla nowych klientów.",
    dateLabel: "23 grudnia 2026",
    kicker: "Costa Blanca · miesiąc i dłużej",
    intro: [
      "Tydzień z autem to urlop. Miesiąc to już inne ustalenie. Ktoś zimuje na Costa Blanca, ktoś wziął długą przerwę między pracami, ktoś czeka, aż zarejestrują kupione auto, ktoś po prostu pracuje tu sezon. Autobus załatwi lotnisko. Sklepu w La Mata, zmiany w Torreviei i niedzieli w Orihuela Costa nie załatwi.",
      "Wynajmujemy na miesiąc, na dwa i dłużej z tej samej floty co krótki wynajem. Biuro jest w Torreviei, przy Calle de Pedro Lorca 114. Napisz daty i na jak długo potrzebujesz auto. Cenę tego odcinka policzymy sami. Na tej stronie nie ma kwoty „za miesiąc”: zależy od auta i dat, i wolimy powiedzieć ją tobie, niż ją wymyślić.",
    ],
    sections: [
      {
        h2: "Komu potrzebne auto na miesiąc",
        paragraphs: [
          "Zimowanie to najczęstszy przypadek. Mieszkanie w Torreviei albo w Orihuela Costa, własnego auta nie ma, a życie i tak składa się ze sklepu, lekarza i rzadkiego obiadu dalej wzdłuż wybrzeża. Dalej długi urlop: ludzie, którzy nie liczą dni do niedzielnego lotu. Trzeci stoją między własnymi samochodami. Sprzedany już odjechał, kupiony jeszcze nie jest gotowy, a luka to sześć tygodni, nie sześć dni.",
          "Praca to czwarty powód. Kontrakt na wybrzeżu, delegacja, która stała się sezonem, krewny, którego trzeba wozić. To nie weekend. Wszystkim spokojniej z jednym autem, które zostaje, niż z nową ladą na lotnisku co dwa tygodnie.",
        ],
      },
      {
        h2: "Im dłuższy termin, tym niższa doba",
        paragraphs: [
          "Cena za dobę zależy od liczby dni i od auta. Im dłuższy wynajem, tym niższa doba. To cała zasada. Stałej ceny za miesiąc nie publikujemy: miesiąc Fiatem 500 i miesiąc siedmioosobowym Citroënem to różne liczby, a daty decydują, co jest wolne. Napisz daty i które auto oglądasz. Policzmy właśnie to zapytanie i odpowiemy kwotą.",
          "Nie mnóż dziennego zakresu przez trzydzieści i nie bierz tego za cenę miesiąca. Niższa liczba w zakresie jest już przy dłuższym wynajmie, a dokładny miesiąc liczy się po kalendarzu. Jeśli wybrane auto jest zajęte na część terminu, tak napiszemy i zaproponujemy inne z tej samej listy. Konkretnego auta przed sprawdzeniem nie obiecujemy.",
        ],
      },
      {
        h2: "Ceny za dobę — te same co na stronie głównej",
        paragraphs: [
          "Zakresy są robocze, do artykułu nic nie dopisaliśmy: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 z 7 miejscami 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Przy Citroënie C4 cena zaczyna się od 25 € za dzień. Yaris to małe auto na co dzień. Yaris Cross biorą, gdy na długi termin chcą usiąść trochę wyżej. Proace City ma duży bagażnik, jeśli miesiąc obejmuje przeprowadzkę albo dużo zakupów. Siedmioosobowy Citroën jest dla rodziny, która jest tu razem, nie dla jednej osoby. Lexus to cicha hybryda. Napisz, które z tych aut jest potrzebne i na ile dni. Miesiąc liczymy od tego, a nie od okrągłej kwoty.",
        ],
      },
      {
        h2: "Płatność i kaucja",
        paragraphs: [
          "Karty nie blokujemy. Karta kredytowa nie jest potrzebna. Można zapłacić kartą debetową, kredytową albo gotówką — jak wygodniej na długi termin. Żadna kwota nie wisi na koncie przez tygodnie, kiedy tu jesteś. Fotelik jest gratis na cały wynajem. Napisz wiek dziecka — wstawimy fotelik albo podstawkę przed wydaniem auta.",
          "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Innej kwoty kaucji nie ma. Gdy auto wraca w tym samym stanie, kaucja wraca razem z nim. Miesiąc jest na tyle długi, że ludzi bardziej martwi zablokowana karta niż sam wynajem. Tej troski nie dokładamy.",
        ],
      },
      {
        h2: "Gdzie odbierasz auto",
        paragraphs: [
          "Dowozimy po Costa Blanca — do hotelu, apartamentu albo willi — i spotykamy na lotnisku w Alicante. Od 7 dni dostawa na lotnisko jest bezpłatna, a miesiąc zawsze jest dłuższy. Fotelik, jeśli potrzebny, już stoi w aucie. Można też odebrać w biurze w Torreviei, przy Calle de Pedro Lorca 114.",
          "Długi wynajem i tak zaczyna się od wiadomości, a nie od formularza, który zgaduje. Napisz daty i na jak długo potrzebujesz auto. Policzmy cenę na te dni i sprawdzimy, co jest wolne. Niżej są Torrevieja, Orihuela Costa i jak u nas wygląda płatność bez blokady karty.",
        ],
      },
    ],
    placesTitle: "Dalej w temacie",
    placesLead: "Torrevieja, Orihuela Costa i płatność bez blokady karty:",
    cta: "Napisz swoje daty i na jak długo potrzebujesz auto — policzymy cenę i sprawdzimy dostępność.",
    availability: "Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy kalendarza. Stałej ceny za miesiąc na tej stronie nie podajemy.",
    whatsapp: "WhatsApp",
    faqTitle: "Pytania o długi wynajem",
    faqs: [
      {
        q: "Czy można wziąć auto na miesiąc i dłużej?",
        a: "Tak. Miesiąc, dwa i dłużej — bez problemu, jeśli auto jest wolne w tych datach.",
      },
      {
        q: "Ile kosztuje miesiąc?",
        a: "Liczymy pod twoje daty i auto. Im dłuższy termin, tym niższa doba. Stałej ceny za miesiąc nie publikujemy.",
      },
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Karty nie blokujemy.",
      },
      {
        q: "Jak zarezerwować?",
        a: "Napisz na +34 603 984 653 daty i na jak długo potrzebujesz auto. Policzmy cenę i sprawdzimy dostępność. Konkretne auto potwierdzamy dopiero po sprawdzeniu.",
      },
    ],
    back: "Wszystkie artykuły",
  },
};
