import type { Lang } from "@/lib/copy";

export const TRANSFER_DATE = "2026-12-23";

export const transferPaths: Record<Lang, string> = {
  en: "/en/blog/alicante-airport-to-torrevieja",
  ru: "/ru/blog/iz-aeroporta-alikante-v-torreviehu",
  ua: "/ua/blog/z-aeroportu-alikante-v-torreviesu",
  pl: "/pl/blog/z-lotniska-alicante-do-torrevieja",
};

type Section = { h2: string; paragraphs: string[] };

export type TransferArticle = {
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

export const transferCopy: Record<Lang, TransferArticle> = {
  en: {
    h1: "How to Get from Alicante Airport to Torrevieja",
    title: "Alicante Airport to Torrevieja: Bus, Taxi or Rental Car | Viktoriia Rental Car",
    description:
      "Alicante Airport to Torrevieja is about 60 km. Rent a car from €25 a day, or compare the bus, a taxi and a private transfer.",
    dateLabel: "23 December 2026",
    kicker: "Alicante Airport · Torrevieja",
    intro: [
      "Alicante Airport is about 60 km from Torrevieja. In a car the road takes roughly 45 to 60 minutes. Most of it is the AP-7, the motorway that runs south past Elche. The N-332 is the slower coastal road, through Santa Pola and Guardamar, if you would rather see the towns than the toll signs. Either way you come into Torrevieja past the salt lakes and a short run of roundabouts.",
      "The distance is not the hard part. The hard part is the first hour after landing: bags, a child who has been sitting since the morning, and a decision you usually make while the belt is still moving. A bus, a taxi, a booked transfer or a car of your own all cover the same 60 km. They do not cost the same once the week starts.",
    ],
    sections: [
      {
        h2: "The direct bus",
        paragraphs: [
          "A direct bus does run from Alicante Airport to Torrevieja. It is the cheapest ticket, and it is perfectly workable if you travel with one suitcase and your landing time matches a departure. It does not leave every hour. Miss it and you stand in the arrivals hall with nowhere to put the luggage. With children, a pushchair and two cases, that wait is the part nobody puts in the comparison.",
          "The bus also stops where the route stops, not at your apartment. In Torrevieja you still need a taxi or a walk, often uphill, in the dark if the flight was late. Add that second ride and the cheap ticket is no longer the whole price. It is a fair choice for one person with a backpack. It is a poor one for a family that still has to buy food the same evening.",
        ],
      },
      {
        h2: "Taxi or a private transfer",
        paragraphs: [
          "A taxi from the rank is simple. You get in, you pay, you are at the door. For this distance the fare is usually about 70–90 € for the trip, and it can sit higher if the flight lands late or you need a larger car for the bags. A pre-booked transfer is the same journey with a name on a board. You pay once, you arrive once, and the next morning the car is gone.",
          "That is the real limit. Torrevieja is spread out: the beach, the salt lakes, the supermarkets, and the towns next door are not a single walk. After a 70–90 € ride you still need a way to move for the rest of the stay. A second taxi to Guardamar or to the shops is another fare. The transfer solved the airport. It did not solve the week.",
        ],
      },
      {
        h2: "A rental car, collected at the airport",
        paragraphs: [
          "We meet arriving flights at Alicante Airport. When the rental is 7 days or more, the airport delivery is free. We do not block the card, and a credit card is not required. Pay by card or in cash. A child seat is free: tell us the age and it will already be in the car, so you are not fitting one in the car park with the cases open.",
          "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. We do not use any other deposit figure. The minimum rental is 3 days. The office itself is in Torrevieja, at Calle de Pedro Lorca 114, and we also deliver along the Costa Blanca if the apartment is in La Mata, Guardamar or Orihuela Costa rather than in the town centre.",
        ],
      },
      {
        h2: "What the price per day depends on",
        paragraphs: [
          "The price per day depends on the number of rental days and on the car. A longer booking brings the daily rate down. These are the ranges from our fleet, the same ones as on the homepage: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 with 7 seats 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "The lower number is for the longer rental, the higher number for a shorter one, starting from three days. On the Citroën C4 the rate starts from €25 a day. We do not promise a specific car until we have checked the dates. If the one you asked for is already out, we will say so and offer another car from this list. Nothing on the list is invented for the article.",
        ],
      },
      {
        h2: "Which road to take",
        paragraphs: [
          "From the airport, follow the signs for the AP-7 south. Stay on it past Elche and the Guardamar exit, then come off for Torrevieja. At night this is the easier road: fewer towns, clearer signs, and you are not threading through Santa Pola after a long flight. The N-332 is the alternative if you want the coast. It is slower, it passes the beaches, and it is fine in daylight when nobody in the car is hungry.",
          "Neither road is difficult. There is no mountain and no ferry. Fuel stations sit on both. If you would rather take the bus for the first ride and collect the car in town the next morning, that is also possible: we are at Pedro Lorca 114, and we deliver across the Costa Blanca. Say which you want when you write, together with the dates and the flight number, and we will check what is free.",
        ],
      },
    ],
    placesTitle: "Read next",
    placesLead: "The airport page, Torrevieja, and how we take payment:",
    cta: "Write your dates and the flight number — we will check availability.",
    availability: "A specific car is confirmed only after that check.",
    whatsapp: "WhatsApp",
    faqTitle: "Questions about the journey",
    faqs: [
      {
        q: "How far is Alicante Airport from Torrevieja?",
        a: "About 60 km. In a car it usually takes 45 to 60 minutes, on the AP-7 or the N-332.",
      },
      {
        q: "Is there a direct bus?",
        a: "Yes, but it does not leave every hour. With luggage and children the wait and the final stop are awkward.",
      },
      {
        q: "How much is a taxi?",
        a: "About 70–90 € for the trip. You pay for that ride only. The car is not there the next day.",
      },
      {
        q: "Can you meet the flight?",
        a: "Yes. Write your dates and the flight number. Airport delivery is free when the rental is 7 days or more. Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
      },
    ],
    back: "All articles",
  },
  ru: {
    h1: "Как добраться из аэропорта Аликанте в Торревьеху",
    title: "Аэропорт Аликанте — Торревьеха: автобус, такси или аренда авто | Viktoriia Rental Car",
    description:
      "Из аэропорта Аликанте в Торревьеху около 60 км. Аренда авто от 25 € в сутки — или автобус, такси и трансфер.",
    dateLabel: "23 декабря 2026",
    kicker: "Аэропорт Аликанте · Торревьеха",
    intro: [
      "От аэропорта Аликанте до Торревьехи около 60 км. На машине это примерно 45–60 минут. Основная дорога — AP-7 на юг, мимо Эльче. N-332 идёт ближе к морю, через Санта-Полу и Гуардамар: медленнее, зато видны города, а не только развязки. В Торревьеху обе дороги входят со стороны соляных озёр, дальше несколько круговых.",
      "Километры здесь не главное. Главное — первый час после посадки: чемоданы, ребёнок, который уже устал сидеть, и выбор, который обычно делают у багажной ленты. Автобус, такси, заказанный трансфер и своя машина проходят одни и те же 60 км. По цене недели они совсем не равны.",
    ],
    sections: [
      {
        h2: "Прямой автобус из аэропорта",
        paragraphs: [
          "Прямой автобус из аэропорта Аликанте в Торревьеху есть. Билет дешёвый, и для одного человека с небольшим чемоданом это нормальный способ, если время прилёта совпало с рейсом. Ходит он не каждый час. Пропустили — стоите в зале прилёта, багаж девать некуда. С детьми, коляской и двумя сумками это ожидание уже не мелочь, хотя в сравнении цен его обычно не пишут.",
          "Автобус останавливается там, где кончается маршрут, а не у двери апартаментов. В Торревьехе всё равно нужно такси или идти пешком, часто вечером и в горку. Вторая поездка съедает часть экономии. Для человека с рюкзаком это честный вариант. Для семьи, которой в тот же вечер ещё покупать еду, — слабый.",
        ],
      },
      {
        h2: "Такси и трансфер",
        paragraphs: [
          "Такси со стоянки — самый простой вход: сели и поехали. На эту дистанцию поездка обычно стоит примерно 70–90 €, дороже, если рейс поздний или нужна машина побольше под багаж. Заказанный трансфер — та же дорога, только встречают с табличкой. Один раз заплатили, один раз доехали. Утром машины уже нет.",
          "В этом и предел. Торревьеха разъехалась: пляж, озёра, магазины и соседние городки пешком не обойти. После 70–90 € за аэропорт следующий магазин или поездка в Гуардамар снова стоят денег. Трансфер закрыл прилёт. Неделю он не закрыл.",
        ],
      },
      {
        h2: "Аренда: встречаем в аэропорту",
        paragraphs: [
          "Мы встречаем в аэропорту Аликанте. При аренде от 7 дней доставка в аэропорт бесплатная. Карту не блокируем, кредитная карта не нужна. Можно заплатить картой или наличными. Детское кресло бесплатно: напишите возраст, и оно уже будет в машине, а не в коробке на парковке.",
          "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Другой суммы залога нет. Минимальный срок — 3 дня. Офис в Торревьехе, Calle de Pedro Lorca 114. Если квартира не в центре, а в Ла-Мате, Гуардамаре или Ориуэла-Коста, привезём и туда: доставка по Коста-Бланке у нас обычная.",
        ],
      },
      {
        h2: "От чего зависит цена за сутки",
        paragraphs: [
          "Цена за сутки зависит от количества дней и от машины. Чем длиннее аренда, тем ниже сутки. Диапазоны те же, что на главной, других моделей мы не добавляем: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 мест 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Нижняя цифра — для более долгой аренды, верхняя — для короткой, от трёх дней. На Citroën C4 стоимость начинается от 25 € в сутки. Конкретную машину не обещаем, пока не проверим даты. Если нужной нет, так и напишем и предложим другую из этого списка.",
        ],
      },
      {
        h2: "Какую дорогу выбрать",
        paragraphs: [
          "Из аэропорта держитесь знаков AP-7 на юг. Едете мимо Эльче и съезда на Гуардамар, затем съезжаете на Торревьеху. Ночью это спокойнее: меньше городов и понятнее указатели, не нужно пробираться через Санта-Полу после долгого перелёта. N-332 — вариант, если хотите побережье. Днём она приятная, вечером с голодными детьми — нет.",
          "Обе дороги обычные. Гор и паромов нет, заправки есть на обеих. Можно и наоборот: автобусом доехать в город, а машину забрать утром у нас, на Pedro Lorca 114. Напишите, как удобнее, вместе с датами и номером рейса. Мы проверим, что свободно, и ответим.",
        ],
      },
    ],
    placesTitle: "Дальше по теме",
    placesLead: "Страница аэропорта, Торревьеха и как у нас устроена оплата:",
    cta: "Напишите ваши даты и номер рейса — проверим наличие.",
    availability: "Конкретную машину не обещаем, пока не проверим занятость.",
    whatsapp: "WhatsApp",
    faqTitle: "Вопросы про дорогу",
    faqs: [
      {
        q: "Сколько ехать из аэропорта Аликанте в Торревьеху?",
        a: "Около 60 км. На машине обычно 45–60 минут, по AP-7 или N-332.",
      },
      {
        q: "Есть прямой автобус?",
        a: "Есть, но ходит не каждый час. С багажом и детьми ждать и потом ещё добираться до дома неудобно.",
      },
      {
        q: "Сколько стоит такси?",
        a: "Примерно 70–90 € за поездку. Это плата только за дорогу из аэропорта. На следующий день машины уже нет.",
      },
      {
        q: "Можете встретить рейс?",
        a: "Да. Напишите ваши даты и номер рейса. При аренде от 7 дней доставка в аэропорт бесплатная. Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
      },
    ],
    back: "Все статьи",
  },
  ua: {
    h1: "Як дістатися з аеропорту Аліканте в Торрев'єсу",
    title: "Аеропорт Аліканте — Торрев'єса: автобус, таксі чи оренда авто | Viktoriia Rental Car",
    description:
      "З аеропорту Аліканте в Торрев'єсу близько 60 км. Оренда авто від 25 € за добу — або автобус, таксі чи трансфер.",
    dateLabel: "23 грудня 2026",
    kicker: "Аеропорт Аліканте · Торрев'єса",
    intro: [
      "Від аеропорту Аліканте до Торрев'єси близько 60 км. На авто це приблизно 45–60 хвилин. Основна дорога — AP-7 на південь, повз Ельче. N-332 йде ближче до моря, через Санта-Полу й Ґвардамар: повільніше, зате видно міста, а не лише розв'язки. В Торрев'єсу обидві дороги заходять з боку соляних озер, далі кілька кіл.",
      "Кілометри тут не головне. Головне — перша година після посадки: валізи, дитина, яка вже втомилася сидіти, і вибір, який зазвичай роблять біля стрічки. Автобус, таксі, замовлений трансфер і власне авто проходять ті самі 60 км. За ціною тижня вони зовсім різні.",
    ],
    sections: [
      {
        h2: "Прямий автобус з аеропорту",
        paragraphs: [
          "Прямий автобус з аеропорту Аліканте в Торрев'єсу є. Квиток дешевий, і для однієї людини з невеликою валізою це нормальний спосіб, якщо час прильоту збігся з рейсом. Ходить він не щогодини. Пропустили — стоїте в залі, багаж діти нікуди. З дітьми, візком і двома сумками це очікування вже не дрібниця, хоча в порівнянні цін його зазвичай не пишуть.",
          "Автобус зупиняється там, де закінчується маршрут, а не біля дверей апартаментів. У Торрев'єсі все одно потрібне таксі або йти пішки, часто ввечері і вгору. Друга поїздка з'їдає частину економії. Для людини з рюкзаком це чесний варіант. Для родини, якій того ж вечора ще купувати їжу, — слабкий.",
        ],
      },
      {
        h2: "Таксі і трансфер",
        paragraphs: [
          "Таксі зі стоянки — найпростіший вхід: сіли і поїхали. На цю відстань поїздка зазвичай коштує приблизно 70–90 €, дорожче, якщо рейс пізній або потрібне більше авто під багаж. Замовлений трансфер — та сама дорога, тільки зустрічають з табличкою. Один раз заплатили, один раз доїхали. Зранку авто вже немає.",
          "У цьому і межа. Торрев'єса роз'їхалася: пляж, озера, магазини і сусідні містечка пішки не обійти. Після 70–90 € за аеропорт наступний магазин або поїздка в Ґвардамар знову коштують грошей. Трансфер закрив приліт. Тиждень він не закрив.",
        ],
      },
      {
        h2: "Оренда: зустрічаємо в аеропорту",
        paragraphs: [
          "Ми зустрічаємо в аеропорту Аліканте. Від 7 днів доставка в аеропорт безкоштовна. Картку не блокуємо, кредитна картка не потрібна. Можна заплатити карткою або готівкою. Дитяче крісло безкоштовно: напишіть вік, і воно вже буде в авто, а не в коробці на парковці.",
          "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Іншої суми застави немає. Мінімальний строк — 3 дні. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Якщо квартира не в центрі, а в Ла-Маті, Ґвардамарі чи Оріуела-Коста, привеземо і туди: доставка Коста-Бланкою у нас звичайна.",
        ],
      },
      {
        h2: "Від чого залежить ціна за добу",
        paragraphs: [
          "Ціна за добу залежить від кількості днів і від авто. Що довша оренда, то нижча доба. Діапазони ті самі, що на головній, інших моделей ми не додаємо: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 місць 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Нижня цифра — для довшої оренди, верхня — для коротшої, від трьох днів. На Citroën C4 вартість починається від 25 € за добу. Конкретне авто не обіцяємо, доки не перевіримо дати. Якщо потрібного немає, так і напишемо і запропонуємо інше з цього списку.",
        ],
      },
      {
        h2: "Яку дорогу обрати",
        paragraphs: [
          "З аеропорту тримайтеся знаків AP-7 на південь. Їдете повз Ельче і з'їзд на Ґвардамар, потім звертаєте на Торрев'єсу. Вночі так спокійніше: менше міст і зрозуміліші вказівники, не треба пробиратися через Санта-Полу після довгого перельоту. N-332 — варіант, якщо хочете узбережжя. Вдень вона приємна, увечері з голодними дітьми — ні.",
          "Обидві дороги звичайні. Гір і поромів немає, заправки є на обох. На Коста-Бланці після прильоту авто потрібне не на одну поїздку, а на магазини, пляж і сусідні містечка. Можна і навпаки: автобусом доїхати в місто, а авто забрати зранку в нас, на Pedro Lorca 114. Напишіть, як зручніше, разом із датами і номером рейсу. Ми перевіримо, що вільне, і відповімо.",
        ],
      },
    ],
    placesTitle: "Далі за темою",
    placesLead: "Сторінка аеропорту, Торрев'єса і як у нас влаштована оплата:",
    cta: "Напишіть ваші дати і номер рейсу — перевіримо наявність.",
    availability: "Конкретне авто не обіцяємо, доки не перевіримо зайнятість.",
    whatsapp: "WhatsApp",
    faqTitle: "Питання про дорогу",
    faqs: [
      {
        q: "Скільки їхати з аеропорту Аліканте в Торрев'єсу?",
        a: "Близько 60 км. На авто зазвичай 45–60 хвилин, AP-7 або N-332.",
      },
      {
        q: "Є прямий автобус?",
        a: "Є, але ходить не щогодини. З багажем і дітьми чекати, а потім ще добиратися додому незручно.",
      },
      {
        q: "Скільки коштує таксі?",
        a: "Приблизно 70–90 € за поїздку. Це плата лише за дорогу з аеропорту. Наступного дня авто вже немає.",
      },
      {
        q: "Чи можете зустріти рейс?",
        a: "Так. Напишіть ваші дати і номер рейсу. Від 7 днів доставка в аеропорт безкоштовна. Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
      },
    ],
    back: "Усі статті",
  },
  pl: {
    h1: "Jak dojechać z lotniska w Alicante do Torrevieja",
    title: "Lotnisko Alicante – Torrevieja: autobus, taksówka czy wynajem auta | Viktoriia Rental Car",
    description:
      "Z lotniska w Alicante do Torrevieja jest około 60 km. Wynajem auta od 25 € za dzień albo autobus, taksówka lub transfer.",
    dateLabel: "23 grudnia 2026",
    kicker: "Lotnisko Alicante · Torrevieja",
    intro: [
      "Z lotniska w Alicante do Torrevieja jest około 60 km. Samochodem to zwykle 45–60 minut. Główna droga to AP-7 na południe, obok Elche. N-332 idzie bliżej morza, przez Santa Polę i Guardamar: wolniej, za to widać miasta, a nie same węzły. Do Torrevieja obie drogi wchodzą od strony salin, potem jest kilka rond.",
      "Kilometry nie są tu trudne. Trudna jest pierwsza godzina po lądowaniu: walizki, dziecko, które już nie chce siedzieć, i decyzja podejmowana przy taśmie. Autobus, taksówka, zamówiony transfer i własne auto pokonują te same 60 km. W cenie tygodnia wcale nie są równe.",
    ],
    sections: [
      {
        h2: "Bezpośredni autobus z lotniska",
        paragraphs: [
          "Bezpośredni autobus z lotniska w Alicante do Torrevieja jest. Bilet jest tani i dla jednej osoby z niedużą walizką to sensowny sposób, jeśli lądowanie trafia w odjazd. Nie jeździ co godzinę. Spóźnisz się i stoisz w hali, a bagaż nie ma gdzie stać. Z dziećmi, wózkiem i dwiema torbami to czekanie nie jest drobiazgiem, choć w porównaniu cen zwykle go nie ma.",
          "Autobus staje tam, gdzie kończy się linia, a nie pod drzwiami apartamentu. W Torreviei i tak potrzebna jest taksówka albo kawałek pieszo, często wieczorem i pod górę. Drugi kurs zjada część oszczędności. Dla osoby z plecakiem to uczciwy wybór. Dla rodziny, która tego samego wieczoru musi jeszcze kupić jedzenie, słaby.",
        ],
      },
      {
        h2: "Taksówka i transfer",
        paragraphs: [
          "Taksówka z postoju jest najprostsza: wsiadasz i jedziesz. Na ten dystans kurs kosztuje zwykle około 70–90 €, więcej, gdy lot jest późny albo potrzebne większe auto na bagaż. Zamówiony transfer to ta sama droga, tylko z tabliczką. Płacisz raz, dojeżdżasz raz. Rano auta już nie ma.",
          "I to jest granica. Torrevieja jest rozrzucona: plaża, saliny, sklepy i sąsiednie miejscowości nie są jednym spacerem. Po 70–90 € za lotnisko kolejny sklep albo Guardamar znów kosztuje. Transfer załatwił przylot. Tygodnia nie załatwił.",
        ],
      },
      {
        h2: "Wynajem: spotykamy na lotnisku",
        paragraphs: [
          "Spotykamy na lotnisku w Alicante. Od 7 dni dostawa na lotnisko jest bezpłatna. Karty nie blokujemy, karta kredytowa nie jest potrzebna. Można zapłacić kartą albo gotówką. Fotelik jest gratis: napisz wiek dziecka, a będzie już w aucie, nie w pudełku na parkingu.",
          "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Innej kwoty kaucji nie ma. Minimum to 3 dni. Biuro jest w Torreviei, przy Calle de Pedro Lorca 114. Jeśli apartament nie jest w centrum, tylko w La Mata, Guardamar albo Orihuela Costa, przywieziemy i tam: dowóz po Costa Blanca jest u nas zwykłą rzeczą.",
        ],
      },
      {
        h2: "Od czego zależy cena za dobę",
        paragraphs: [
          "Cena za dobę zależy od liczby dni i od auta. Im dłuższy wynajem, tym niższa doba. Zakresy są te same co na stronie głównej, innych modeli nie dopisujemy: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 z 7 miejscami 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €.",
          "Niższa liczba jest przy dłuższym wynajmie, wyższa przy krótszym, od trzech dni. Przy Citroënie C4 cena zaczyna się od 25 € za dzień. Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy dat. Jeśli wybranego nie ma, napiszemy i zaproponujemy inne z tej listy.",
        ],
      },
      {
        h2: "Którą drogą jechać",
        paragraphs: [
          "Z lotniska trzymaj się znaków AP-7 na południe. Jedziesz obok Elche i zjazdu na Guardamar, potem zjeżdżasz na Torrevieję. W nocy tak jest spokojniej: mniej miast i czytelniejsze tablice, nie trzeba przebijać się przez Santa Polę po długim locie. N-332 jest opcją, jeśli chcesz wybrzeże. W dzień jest przyjemna, wieczorem z głodnymi dziećmi już nie.",
          "Obie drogi są zwyczajne. Nie ma gór ani promu, stacje paliw są na obu. Można też odwrotnie: autobusem do miasta, a auto odebrać rano u nas, przy Pedro Lorca 114. Napisz, jak wygodniej, razem z datami i numerem lotu. Sprawdzimy, co jest wolne, i odpowiemy.",
        ],
      },
    ],
    placesTitle: "Dalej w temacie",
    placesLead: "Strona lotniska, Torrevieja i jak u nas wygląda płatność:",
    cta: "Napisz swoje daty i numer lotu — sprawdzimy dostępność.",
    availability: "Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy kalendarza.",
    whatsapp: "WhatsApp",
    faqTitle: "Pytania o drogę",
    faqs: [
      {
        q: "Ile jedzie się z lotniska w Alicante do Torrevieja?",
        a: "Około 60 km. Samochodem zwykle 45–60 minut, AP-7 albo N-332.",
      },
      {
        q: "Czy jest bezpośredni autobus?",
        a: "Jest, ale nie odjeżdża co godzinę. Z bagażem i dziećmi czekanie, a potem jeszcze dojazd do domu, jest niewygodne.",
      },
      {
        q: "Ile kosztuje taksówka?",
        a: "Około 70–90 € za kurs. To opłata tylko za drogę z lotniska. Następnego dnia auta już nie ma.",
      },
      {
        q: "Czy odbieracie lot?",
        a: "Tak. Napisz swoje daty i numer lotu. Od 7 dni dostawa na lotnisko jest bezpłatna. Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
      },
    ],
    back: "Wszystkie artykuły",
  },
};
