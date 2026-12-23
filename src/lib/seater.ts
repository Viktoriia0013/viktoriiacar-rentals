import type { Lang } from "@/lib/copy";

export const SEATER_DATE = "2026-12-23";

export const seaterPaths: Record<Lang, string> = {
  en: "/en/blog/7-seater-car-rental-costa-blanca",
  ru: "/ru/blog/arenda-7-mestnogo-avto-kosta-blanka",
  ua: "/ua/blog/orenda-7-misnogo-avto-kosta-blanka",
  pl: "/pl/blog/wynajem-auta-7-osobowego-costa-blanca",
};

type Section = { h2: string; paragraphs: string[] };

export type SeaterArticle = {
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

export const seaterCopy: Record<Lang, SeaterArticle> = {
  en: {
    h1: "7-Seater Car Rental on the Costa Blanca",
    title: "7-Seater Car Rental Costa Blanca from €50/day | Viktoriia Rental Car",
    description:
      "A 7-seater car rental on the Costa Blanca is 50–55 € a day. Child seats are free for the whole rental.",
    dateLabel: "23 December 2026",
    kicker: "Costa Blanca · 7 seats",
    intro: [
      "Two cars for one family is how a Costa Blanca week usually starts. Parents in one, grandparents or friends in another, two deposits, two returns, and someone always waiting in the car park of the supermarket. A 7-seater is the other way: one car from the airport, one set of keys, and the children in the back rather than in a second queue.",
      "Our seven-seat car is a Citroën C4. It is 50–55 € a day, and the figure depends on how many days you take it. Child seats are free. Tell us the ages and we fit them before you see the car. We do not promise that this exact car is free until we have checked the dates.",
    ],
    sections: [
      {
        h2: "Who actually needs seven seats",
        paragraphs: [
          "A large family is the obvious case. Two adults and three or four children do not fit in a Yaris without an argument about the middle seat, and the pushchair then has nowhere to go. Friends travelling together are the next one: four adults is comfortable in plenty of cars, six is not, and splitting the group means two navigation apps and a lost hour at every roundabout in Torrevieja.",
          "The third case is guests. You are already in an apartment and someone is landing at Alicante. Two taxis from the airport are easy to book and expensive to repeat. One seven-seat car meets the flight and still has room for the cases. That is the point of the extra row: not a minibus for a tour, just enough seats that the group stays in one vehicle.",
        ],
      },
      {
        h2: "The Citroën C4 with 7 seats",
        paragraphs: [
          "The seven-seat Citroën C4 is 50–55 € a day. The lower number is the longer rental, the higher number the shorter one, from three days. It is a different car from the ordinary Citroën C4 on the same fleet, which is a smaller car at 25–30 € and is not a seven-seater. If you write only “C4”, say that you need the seven seats, or we may answer about the wrong one.",
          "The child seats are free for the whole rental, not a daily extra. Write the age of each child. A small child gets a proper seat. An older child gets a booster. Two ages are two seats, not an average. In Spain a child under 135 cm needs an approved restraint, so the fitting is not a courtesy, it is what the drive actually requires. We put the seats in before handover, including when we meet you at the airport.",
        ],
      },
      {
        h2: "Fewer people, more luggage",
        paragraphs: [
          "Seven seats are wasted if you are two adults and a month of bags. The third row takes boot space when it is up, which is the trade you accept for the passengers. If the passengers are fewer and the luggage is the problem, the Toyota Proace City is the better car. It is 55–70 € a day and the boot is the reason people ask for it: a folded pushchair, beach bags, a week's shopping.",
          "Say how many of you there are when you write. Six people need the seven-seat Citroën. Two people with a large load need the Proace City. We will not put a family of six into the van-shaped car and call it the same thing, and we will not pretend the seven-seater has a huge boot with every seat in use.",
        ],
      },
      {
        h2: "The rest of the fleet, unchanged",
        paragraphs: [
          "The price per day on every car depends on the number of rental days. These are the ranges from the homepage, and this article does not add any model: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 with 7 seats 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "The ordinary Citroën C4 starts from €25 a day. The Yaris and the Fiat 500 are town cars. They are the wrong answer for six people, and we will say so. The Yaris Cross is the everyday car for a couple or a small family. None of these replaces the seven-seat Citroën when the group does not fit. If that car is already out for your dates, we will tell you and offer another from this list. We will not promise the seven-seater before the check.",
        ],
      },
      {
        h2: "Payment, the deposit, and where we meet",
        paragraphs: [
          "We do not block the card. A credit card is not required. Pay by card or in cash. Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. That is the only deposit figure we use. The minimum rental is 3 days.",
          "We deliver along the Costa Blanca and we meet flights at Alicante Airport. Airport delivery is free when the rental is 7 days or more. The office is in Torrevieja, at Calle de Pedro Lorca 114. Write your dates and how many of you there are. We will check what is free and which car actually fits the group.",
        ],
      },
    ],
    placesTitle: "Read next",
    placesLead: "Torrevieja, the airport, and the free child seat:",
    cta: "Write your dates and how many of you there are — we will check availability.",
    availability: "A specific car is confirmed only after that check.",
    whatsapp: "WhatsApp",
    faqTitle: "Questions about the 7-seater",
    faqs: [
      {
        q: "How much is the 7-seater?",
        a: "The Citroën C4 with 7 seats is 50–55 € a day. The price depends on the number of rental days.",
      },
      {
        q: "Are the child seats free?",
        a: "Yes, for the whole rental. Tell us each child's age and we fit a seat or a booster.",
      },
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. We do not block the card.",
      },
      {
        q: "Can you meet us at the airport?",
        a: "Yes. Write your dates and how many of you there are. Airport delivery is free from 7 days. A specific car is confirmed only after we check.",
      },
    ],
    back: "All articles",
  },
  ru: {
    h1: "Аренда 7-местного авто на Коста-Бланке",
    title: "Аренда 7-местного авто Коста-Бланка от 50 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда 7-местного авто на Коста-Бланке — 50–55 € в сутки. Детские кресла бесплатно на весь срок.",
    dateLabel: "23 декабря 2026",
    kicker: "Коста-Бланка · 7 мест",
    intro: [
      "Две машины на одну семью — так обычно начинается неделя на Коста-Бланке. Родители в одной, бабушка или друзья в другой, два залога, два возврата, и кто-то всегда ждёт на парковке у магазина. Семиместная машина — другой способ: один автомобиль из аэропорта, один комплект ключей, дети сзади, а не во второй очереди.",
      "Наш семиместный автомобиль — Citroën C4. Это 50–55 € в сутки, цифра зависит от количества дней. Детские кресла бесплатно. Напишите возраст — поставим их до того, как вы увидите машину. Что именно эта машина свободна, не обещаем, пока не проверим даты.",
    ],
    sections: [
      {
        h2: "Кому нужны семь мест",
        paragraphs: [
          "Большая семья — самый прямой случай. Двое взрослых и трое или четверо детей в Yaris не садятся без спора за среднее место, а коляске потом некуда деться. Дальше — компания друзей: четверо взрослых помещаются во многие машины, шестеро уже нет, а если разделиться, будут два навигатора и потерянный час на каждом круге в Торревьехе.",
          "Третий случай — гости. Вы уже в апартаментах, а кто-то садится в Аликанте. Два такси из аэропорта легко заказать и дорого повторять. Одна семиместная машина встречает рейс и ещё берёт чемоданы. В этом смысл третьего ряда: не автобус для экскурсии, а столько мест, чтобы группа ехала одним автомобилем.",
        ],
      },
      {
        h2: "Citroën C4 на 7 мест",
        paragraphs: [
          "Семиместный Citroën C4 — 50–55 € в сутки. Нижняя цифра для более долгой аренды, верхняя для короткой, от трёх дней. Это другая машина, не обычный Citroën C4 из того же парка: тот меньше и стоит 25–30 €, семиместным он не является. Если напишете просто «C4», добавьте, что нужны семь мест, иначе мы можем ответить про другую.",
          "Детские кресла бесплатно на весь срок, не посуточная доплата. Напишите возраст каждого ребёнка. Маленькому — обычное кресло, тому, кто вырос, — бустер. Два возраста — это два кресла, не среднее. В Испании ребёнку ниже 135 см нужно сертифицированное кресло, так что установка не любезность, а то, без чего ехать нельзя. Ставим кресла до передачи, в том числе если встречаем в аэропорту.",
        ],
      },
      {
        h2: "Меньше людей, больше багажа",
        paragraphs: [
          "Семь мест лишние, если вас двое, а багажа на месяц. Третий ряд в поднятом виде забирает багажник — это плата за пассажиров. Если людей меньше, а проблема в вещах, лучше Toyota Proace City. Она 55–70 € в сутки, и багажник — причина, по которой её просят: сложенная коляска, пляжные сумки, продукты на неделю.",
          "Напишите, сколько вас человек. Шестеро — это семиместный Citroën. Двое с большим грузом — Proace City. Семью из шести в машину с большим багажником мы не посадим и не назовём это тем же самым. И не будем делать вид, что у семиместной огромный багажник, когда заняты все ряды.",
        ],
      },
      {
        h2: "Остальной парк — тот же",
        paragraphs: [
          "Цена за сутки у каждой машины зависит от количества дней. Диапазоны с главной, для статьи ничего не добавлено: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 мест 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Обычный Citroën C4 начинается от 25 € в сутки. Yaris и Fiat 500 — городские машины. Для шестерых это неверный ответ, и мы так и скажем. Yaris Cross — машина на каждый день для пары или небольшой семьи. Ни одна из них не заменяет семиместный Citroën, когда группа не помещается. Если на ваши даты он занят, напишем и предложим другую из этого списка. До проверки семиместную не обещаем.",
        ],
      },
      {
        h2: "Оплата, залог и где встречаемся",
        paragraphs: [
          "Карту не блокируем. Кредитная карта не нужна. Оплата картой или наличными. Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Другой суммы залога нет. Минимум — 3 дня.",
          "Доставляем по Коста-Бланке и встречаем в аэропорту Аликанте. При аренде от 7 дней доставка в аэропорт бесплатная. Офис в Торревьехе, Calle de Pedro Lorca 114. Напишите даты и сколько вас человек. Проверим, что свободно и какая машина группе действительно подходит.",
        ],
      },
    ],
    placesTitle: "Дальше по теме",
    placesLead: "Торревьеха, аэропорт и бесплатное детское кресло:",
    cta: "Напишите ваши даты и сколько вас человек — проверим наличие.",
    availability: "Конкретную машину не обещаем, пока не проверим занятость.",
    whatsapp: "WhatsApp",
    faqTitle: "Вопросы про 7 мест",
    faqs: [
      {
        q: "Сколько стоит 7-местная?",
        a: "Citroën C4 на 7 мест — 50–55 € в сутки. Цена зависит от количества дней аренды.",
      },
      {
        q: "Детские кресла бесплатно?",
        a: "Да, на весь срок. Напишите возраст каждого ребёнка — поставим кресло или бустер.",
      },
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Карту не блокируем.",
      },
      {
        q: "Можете встретить в аэропорту?",
        a: "Да. Напишите ваши даты и сколько вас человек. При аренде от 7 дней доставка в аэропорт бесплатная. Конкретную машину подтверждаем только после проверки.",
      },
    ],
    back: "Все статьи",
  },
  ua: {
    h1: "Оренда 7-місного авто на Коста-Бланці",
    title: "Оренда 7-місного авто Коста-Бланка від 50 €/добу | Viktoriia Rental Car",
    description:
      "Оренда 7-місного авто на Коста-Бланці — 50–55 € за добу. Дитячі крісла безкоштовні на весь строк.",
    dateLabel: "23 грудня 2026",
    kicker: "Коста-Бланка · 7 місць",
    intro: [
      "Два авто на одну родину — так зазвичай починається тиждень на Коста-Бланці. Батьки в одному, бабуся або друзі в іншому, дві застави, два повернення, і хтось завжди чекає на парковці біля магазину. Семимісне авто — інший спосіб: один автомобіль з аеропорту, один комплект ключів, діти ззаду, а не в другій черзі.",
      "Наше семимісне авто — Citroën C4. Це 50–55 € за добу, цифра залежить від кількості днів. Дитячі крісла безкоштовно. Напишіть вік — поставимо їх до того, як ви побачите авто. Що саме це авто вільне, не обіцяємо, доки не перевіримо дати.",
    ],
    sections: [
      {
        h2: "Кому потрібні сім місць",
        paragraphs: [
          "Велика родина — найпряміший випадок. Двоє дорослих і троє чи четверо дітей у Yaris не сідають без суперечки за середнє місце, а візку потім нікуди дітися. Далі — компанія друзів: четверо дорослих вміщаються в багато авто, шестеро вже ні, а якщо розділитися, будуть два навігатори і втрачена година на кожному колі в Торрев'єсі.",
          "Третій випадок — гості. Ви вже в апартаментах, а хтось сідає в Аліканте. Два таксі з аеропорту легко замовити і дорого повторювати. Одне семимісне авто зустрічає рейс і ще бере валізи. У цьому сенс третього ряду: не автобус для екскурсії, а стільки місць, щоб група їхала одним автомобілем.",
        ],
      },
      {
        h2: "Citroën C4 на 7 місць",
        paragraphs: [
          "Семимісний Citroën C4 — 50–55 € за добу. Нижня цифра для довшої оренди, верхня для коротшої, від трьох днів. Це інше авто, не звичайний Citroën C4 з того самого парку: той менший і коштує 25–30 €, семимісним він не є. Якщо напишете просто «C4», додайте, що потрібні сім місць, інакше ми можемо відповісти про інше.",
          "Дитячі крісла безкоштовні на весь строк, не подобова доплата. Напишіть вік кожної дитини. Маленькій — звичайне крісло, тій, хто виріс, — бустер. Два віки — це два крісла, не середнє. В Іспанії дитині нижче 135 см потрібне сертифіковане крісло, тож встановлення не люб'язність, а те, без чого їхати не можна. Ставимо крісла до передачі, зокрема якщо зустрічаємо в аеропорту.",
        ],
      },
      {
        h2: "Менше людей, більше багажу",
        paragraphs: [
          "Сім місць зайві, якщо вас двоє, а багажу на місяць. Третій ряд у піднятому вигляді забирає багажник — це плата за пасажирів. Якщо людей менше, а проблема в речах, краще Toyota Proace City. Вона 55–70 € за добу, і багажник — причина, з якої її просять: складений візок, пляжні сумки, продукти на тиждень.",
          "Напишіть, скільки вас осіб. Шестеро — це семимісний Citroën. Двоє з великим вантажем — Proace City. Родину з шести в авто з великим багажником ми не посадимо і не назвемо це тим самим. І не будемо робити вигляд, що в семимісного величезний багажник, коли зайняті всі ряди.",
        ],
      },
      {
        h2: "Решта парку — та сама",
        paragraphs: [
          "Ціна за добу в кожного авто залежить від кількості днів. Діапазони з головної, для статті нічого не додано: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 місць 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Звичайний Citroën C4 починається від 25 € за добу. Yaris і Fiat 500 — міські авто. Для шістьох це неправильна відповідь, і ми так і скажемо. Yaris Cross — авто на кожен день для пари або невеликої родини. Жодне з них не замінює семимісний Citroën, коли група не вміщається. Якщо на ваші дати він зайнятий, напишемо і запропонуємо інше з цього списку. До перевірки семимісне не обіцяємо.",
        ],
      },
      {
        h2: "Оплата, застава і де зустрічаємось",
        paragraphs: [
          "Картку не блокуємо. Кредитна картка не потрібна. Оплата карткою або готівкою. Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Іншої суми застави немає. Мінімум — 3 дні.",
          "Доставляємо Коста-Бланкою і зустрічаємо в аеропорту Аліканте. Від 7 днів доставка в аеропорт безкоштовна. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Напишіть дати і скільки вас осіб. Перевіримо, що вільне і яке авто групі справді підходить.",
        ],
      },
    ],
    placesTitle: "Далі за темою",
    placesLead: "Торрев'єса, аеропорт і безкоштовне дитяче крісло:",
    cta: "Напишіть ваші дати і скільки вас осіб — перевіримо наявність.",
    availability: "Конкретне авто не обіцяємо, доки не перевіримо зайнятість.",
    whatsapp: "WhatsApp",
    faqTitle: "Питання про 7 місць",
    faqs: [
      {
        q: "Скільки коштує 7-місне?",
        a: "Citroën C4 на 7 місць — 50–55 € за добу. Ціна залежить від кількості днів оренди.",
      },
      {
        q: "Дитячі крісла безкоштовні?",
        a: "Так, на весь строк. Напишіть вік кожної дитини — поставимо крісло або бустер.",
      },
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Картку не блокуємо.",
      },
      {
        q: "Чи можете зустріти в аеропорту?",
        a: "Так. Напишіть ваші дати і скільки вас осіб. Від 7 днів доставка в аеропорт безкоштовна. Конкретне авто підтверджуємо лише після перевірки.",
      },
    ],
    back: "Усі статті",
  },
  pl: {
    h1: "Wynajem auta 7-osobowego na Costa Blanca",
    title: "Wynajem auta 7-osobowego Costa Blanca od 50 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem auta 7-osobowego na Costa Blanca to 50–55 € za dzień. Foteliki dziecięce są gratis na cały wynajem.",
    dateLabel: "23 grudnia 2026",
    kicker: "Costa Blanca · 7 miejsc",
    intro: [
      "Dwa auta na jedną rodzinę — tak zwykle zaczyna się tydzień na Costa Blanca. Rodzice w jednym, dziadkowie albo znajomi w drugim, dwie kaucje, dwa zwroty i ktoś zawsze czeka na parkingu przy sklepie. Auto siedmioosobowe to drugi sposób: jeden samochód z lotniska, jeden komplet kluczy, dzieci z tyłu, a nie w drugiej kolejce.",
      "Nasze auto na siedem miejsc to Citroën C4. To 50–55 € za dzień, a kwota zależy od liczby dni. Foteliki są gratis. Napisz wiek — wstawimy je, zanim zobaczysz auto. Że właśnie to auto jest wolne, nie obiecujemy, dopóki nie sprawdzimy dat.",
    ],
    sections: [
      {
        h2: "Komu potrzeba siedmiu miejsc",
        paragraphs: [
          "Duża rodzina to najprostszy przypadek. Dwoje dorosłych i troje albo czworo dzieci w Yarisie nie siada bez sporu o środkowe miejsce, a wózek nie ma potem gdzie stanąć. Dalej znajomi: czworo dorosłych mieści się w wielu autach, sześcioro już nie, a rozdzielenie grupy to dwie nawigacje i zgubiona godzina na każdym rondzie w Torreviei.",
          "Trzeci przypadek to goście. Jesteście już w apartamencie, a ktoś ląduje w Alicante. Dwie taksówki z lotniska łatwo zamówić i drogo powtarzać. Jedno siedmioosobowe auto odbiera lot i jeszcze bierze walizki. O to chodzi w trzecim rzędzie: nie autobus na wycieczkę, tylko tyle miejsc, żeby grupa jechała jednym samochodem.",
        ],
      },
      {
        h2: "Citroën C4 z 7 miejscami",
        paragraphs: [
          "Siedmioosobowy Citroën C4 kosztuje 50–55 € za dzień. Niższa liczba jest przy dłuższym wynajmie, wyższa przy krótszym, od trzech dni. To inne auto niż zwykły Citroën C4 z tej samej floty: tamten jest mniejszy, kosztuje 25–30 € i nie jest siedmioosobowy. Jeśli napiszesz samo „C4”, dodaj, że potrzebujesz siedmiu miejsc, inaczej możemy odpowiedzieć o drugim.",
          "Foteliki są gratis na cały wynajem, nie jako dopłata za dzień. Napisz wiek każdego dziecka. Małemu — zwykły fotelik, temu, które wyrosło — podstawkę. Dwa wieki to dwa foteliki, nie średnia. W Hiszpanii dziecko poniżej 135 cm potrzebuje certyfikowanego fotelika, więc montaż nie jest uprzejmością, tylko tym, bez czego nie wolno jechać. Wstawiamy foteliki przed wydaniem, także gdy spotykamy na lotnisku.",
        ],
      },
      {
        h2: "Mniej osób, więcej bagażu",
        paragraphs: [
          "Siedem miejsc jest zbędne, gdy jest was dwoje, a bagażu na miesiąc. Trzeci rząd w górze zabiera bagażnik — to cena za pasażerów. Gdy osób jest mniej, a problemem są rzeczy, lepsza jest Toyota Proace City. Kosztuje 55–70 € za dzień, a bagażnik jest powodem, dla którego o nią proszą: złożony wózek, torby plażowe, zakupy na tydzień.",
          "Napisz, ile was jest. Sześć osób to siedmioosobowy Citroën. Dwie osoby z dużym ładunkiem to Proace City. Rodziny sześcioosobowej nie wsadzimy do auta z dużym bagażnikiem i nie nazwiemy tego tym samym. I nie będziemy udawać, że siedmioosobowe ma ogromny bagażnik, gdy wszystkie rzędy są zajęte.",
        ],
      },
      {
        h2: "Reszta floty bez zmian",
        paragraphs: [
          "Cena za dobę każdego auta zależy od liczby dni. Zakresy są ze strony głównej, do artykułu nic nie dopisaliśmy: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 z 7 miejscami 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Zwykły Citroën C4 zaczyna się od 25 € za dzień. Yaris i Fiat 500 to miejskie auta. Dla sześciu osób to zła odpowiedź i tak właśnie powiemy. Yaris Cross to auto na co dzień dla pary albo małej rodziny. Żadne z nich nie zastępuje siedmioosobowego Citroëna, gdy grupa się nie mieści. Jeśli w twoich datach jest zajęty, napiszemy i zaproponujemy inne z tej listy. Przed sprawdzeniem siedmioosobowego nie obiecujemy.",
        ],
      },
      {
        h2: "Płatność, kaucja i gdzie się spotykamy",
        paragraphs: [
          "Karty nie blokujemy. Karta kredytowa nie jest potrzebna. Płatność kartą albo gotówką. Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Innej kwoty kaucji nie ma. Minimum to 3 dni.",
          "Dowozimy po Costa Blanca i spotykamy na lotnisku w Alicante. Od 7 dni dostawa na lotnisko jest bezpłatna. Biuro jest w Torreviei, przy Calle de Pedro Lorca 114. Napisz daty i ile was jest. Sprawdzimy, co jest wolne i które auto naprawdę pasuje grupie.",
        ],
      },
    ],
    placesTitle: "Dalej w temacie",
    placesLead: "Torrevieja, lotnisko i darmowy fotelik:",
    cta: "Napisz swoje daty i ile was jest — sprawdzimy dostępność.",
    availability: "Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy kalendarza.",
    whatsapp: "WhatsApp",
    faqTitle: "Pytania o 7 miejsc",
    faqs: [
      {
        q: "Ile kosztuje auto 7-osobowe?",
        a: "Citroën C4 z 7 miejscami to 50–55 € za dzień. Cena zależy od liczby dni wynajmu.",
      },
      {
        q: "Czy foteliki są gratis?",
        a: "Tak, na cały wynajem. Napisz wiek każdego dziecka — wstawimy fotelik albo podstawkę.",
      },
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Karty nie blokujemy.",
      },
      {
        q: "Czy odbieracie na lotnisku?",
        a: "Tak. Napisz swoje daty i ile was jest. Od 7 dni dostawa na lotnisko jest bezpłatna. Konkretne auto potwierdzamy dopiero po sprawdzeniu.",
      },
    ],
    back: "Wszystkie artykuły",
  },
};
