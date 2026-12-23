import type { Lang } from "@/lib/copy";

export const CHILDSEAT_DATE = "2026-12-23";

export const childSeatPaths: Record<Lang, string> = {
  en: "/en/blog/car-rental-costa-blanca-free-child-seat",
  ru: "/ru/blog/arenda-avto-s-detskim-kreslom-kosta-blanka",
  ua: "/ua/blog/orenda-avto-z-dytyachym-krislom-kosta-blanka",
  pl: "/pl/blog/wynajem-auta-z-fotelikiem-dzieciecym-costa-blanca",
};

type Section = { h2: string; paragraphs: string[] };

export type ChildSeatArticle = {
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

export const childSeatCopy: Record<Lang, ChildSeatArticle> = {
  en: {
    h1: "Car Rental with a Free Child Seat on the Costa Blanca",
    title: "Car Rental Costa Blanca Free Child Seat | Viktoriia Rental Car",
    description:
      "A child seat is free with a Costa Blanca car rental. Prices from €25 a day. Deposit €250 for first-time clients only.",
    dateLabel: "23 December 2026",
    kicker: "Costa Blanca · child seat",
    intro: [
      "In Spain a child in a car has to travel in a seat that matches their size. The rule is height, not a guess at the airport: under 135 cm the child needs an approved child restraint. Driving without one is a fine, currently €200, and it is the driver who is stopped, not the rental company. A holiday week of supermarkets, the beach and the odd evening in town is a lot of short trips. The seat is not optional kit.",
      "Large rental desks usually treat the seat as an extra you pay for every day. By the end of a fortnight that line on the invoice is easy to resent, and the seat itself is often handed over in a bag for you to fit in the car park. We do it the other way. The child seat is free for the whole rental. Tell us the child's age when you book and we put in a proper seat or a booster before you see the car.",
    ],
    sections: [
      {
        h2: "Why the seat is a daily charge elsewhere",
        paragraphs: [
          "Airport brands price the seat like a small second car. One day looks cheap. Ten days do not. Families also get the wrong size if they tick a box online and nobody asks how tall the child is now, after a year of growing. A baby and a seven-year-old are not the same piece of plastic. A booster under a toddler is useless. A full seat for a child who is already near 135 cm takes space the parents needed for bags.",
          "The other annoyance is the fitting. You land, the car is in a numbered bay, and the seat is a loose object. The belt path is not obvious if you have not used that model before. Doing it with a crying child and two cases is how people drive the first kilometre with the seat clipped in badly. We would rather do that part in Torrevieja, in daylight, before the car leaves.",
        ],
      },
      {
        h2: "The seat is free for the whole rental",
        paragraphs: [
          "There is no daily fee and no last-day surprise. The seat stays in the car from the first morning to the return. Write the age when you message us. A small child gets a proper seat. An older child who has outgrown it gets a booster. If two children are travelling, say so: we need both ages, not an average. We do not invent a seat we do not have. If the size you need is already out on another car, we will tell you before you fly.",
          "We do not block the card to cover the seat, and a credit card is not required. Pay by card or in cash. Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. That is the only deposit figure we use. The minimum rental is 3 days, which is also long enough for the seat to be worth fitting properly rather than for a single airport hop.",
        ],
      },
      {
        h2: "Which of our cars suits a family",
        paragraphs: [
          "For a larger family the Citroën C4 with 7 seats is 50–55 € a day. It is the one that takes more than two children without a negotiation about who sits where. The Toyota Yaris Cross, 40–45 €, is the easier everyday car: higher than a small hatchback, enough boot for a pushchair if you travel light, and simple to park in Torrevieja. The Toyota Proace City, 55–70 €, is the one with the big boot, when the holiday includes a folded buggy, beach bags and a week's food.",
          "The rest of the fleet is on the same price list as the homepage. The price per day depends on the number of rental days: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 with 7 seats 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. The Citroën C4 starts from €25 a day. A Fiat 500 is a town car, not a family hauler. We will say so if you ask for it with two child seats.",
        ],
      },
      {
        h2: "The seat is already in the car",
        paragraphs: [
          "We deliver along the Costa Blanca, to a hotel, an apartment or a villa, and we meet flights at Alicante Airport. Airport delivery is free when the rental is 7 days or more. The seat is fitted before handover, including at the airport, so you are not assembling it beside the terminal. The office is in Torrevieja, at Calle de Pedro Lorca 114. Orihuela Costa, La Mata and Guardamar are ordinary delivery for us, not a special request.",
          "We do not promise a specific car until we have checked the dates. Tell us the dates and the child's age, and we will see what is free and which seat matches. If the seven-seat Citroën is out, we will not pretend it is waiting. Another car from the list above, with the right seat in it, is the honest answer.",
        ],
      },
    ],
    placesTitle: "Where we deliver",
    placesLead: "The same cars, with the local notes:",
    cta: "Write your dates and the child's age — we will check availability.",
    availability: "A specific car is confirmed only after that check.",
    whatsapp: "WhatsApp",
    faqTitle: "Questions about the child seat",
    faqs: [
      {
        q: "Is the child seat really free?",
        a: "Yes. The seat is free for the whole rental, not a daily extra. Tell us the child's age and we fit a seat or a booster.",
      },
      {
        q: "What does the law ask for?",
        a: "In Spain a child under 135 cm needs an approved child restraint. Driving without one is a fine, currently €200.",
      },
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit. We do not block the card.",
      },
      {
        q: "Can the seat be in the car at the airport?",
        a: "Yes. Write your dates and the child's age. Airport delivery is free from 7 days, and the seat is already fitted. A specific car is confirmed only after we check.",
      },
    ],
    back: "All articles",
  },
  ru: {
    h1: "Аренда авто с бесплатным детским креслом на Коста-Бланке",
    title: "Аренда авто Коста-Бланка, детское кресло бесплатно | Viktoriia Rental Car",
    description:
      "Детское кресло бесплатно при аренде авто на Коста-Бланке. Цены от 25 € в сутки. Залог 250 € только для новых клиентов.",
    dateLabel: "23 декабря 2026",
    kicker: "Коста-Бланка · детское кресло",
    intro: [
      "В Испании ребёнок в машине едет в кресле по росту, а не «как получится». Ниже 135 см нужно сертифицированное детское удерживающее устройство. Штраф за поездку без него сейчас 200 €, и останавливают водителя, а не прокат. Неделя на Коста-Бланке — это магазин, пляж и вечер в городе, то есть много коротких поездок. Кресло здесь не аксессуар.",
      "Крупные прокатчики обычно берут за кресло отдельную плату за каждый день. К концу двух недель эта строка уже раздражает, а само кресло часто отдают в сумке: ставьте сами на парковке. У нас иначе. Детское кресло бесплатно на весь срок аренды. Напишите возраст ребёнка при бронировании — поставим подходящее кресло или бустер ещё до того, как вы увидите машину.",
    ],
    sections: [
      {
        h2: "Почему у других кресло считают посуточно",
        paragraphs: [
          "У аэропортовых стоек кресло стоит как маленькая вторая услуга. Один день выглядит недорого. Десять дней — уже нет. Ещё и размер часто не тот: в форме поставили галочку, а сколько ребёнку сантиметров сейчас, после года роста, никто не спросил. Младенец и семилетка — это не один и тот же пластик. Бустер под малыша бесполезен. Полное кресло для ребёнка, который уже почти 135 см, занимает место, нужное под сумки.",
          "Вторая неприятность — установка. Вы прилетели, машина стоит в нумерованном боксе, кресло лежит отдельно. Как проходит ремень в этой модели, с ходу не видно. Делать это с уставшим ребёнком и двумя чемоданами — верный способ проехать первый километр с плохо закреплённым креслом. Мы лучше сделаем это в Торревьехе, днём, до того как машина уедет.",
        ],
      },
      {
        h2: "Кресло бесплатно на весь срок",
        paragraphs: [
          "Отдельной платы за день нет и сюрприза в конце тоже нет. Кресло стоит в машине с первого утра до возврата. Возраст напишите сразу в сообщении. Маленькому ребёнку — обычное кресло. Тому, кто из него вырос, — бустер. Если едут двое, нужны оба возраста, не среднее. Кресло, которого у нас нет, мы не выдумаем. Если нужный размер уже стоит в другой машине, скажем об этом до вылета.",
          "Карту за кресло не блокируем, кредитная карта не нужна. Оплата картой или наличными. Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Другой суммы залога нет. Минимум — 3 дня: за это время кресло имеет смысл поставить нормально, а не на одну поездку из аэропорта.",
        ],
      },
      {
        h2: "Какие машины удобнее семье",
        paragraphs: [
          "Большой семье подходит Citroën C4 на 7 мест, 50–55 € в сутки: больше двух детей без спора, кто где сидит. Toyota Yaris Cross, 40–45 €, — спокойная машина на каждый день: выше маленького хэтчбека, багажник берёт коляску, если едете налегке, и в Торревьехе её проще парковать. Toyota Proace City, 55–70 €, — это большой багажник, когда в отпуск едут сложенная коляска, пляжные сумки и еда на неделю.",
          "Остальной список тот же, что на главной. Цена за сутки зависит от количества дней: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 мест 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. На Citroën C4 стоимость начинается от 25 € в сутки. Fiat 500 — городская машина, не семейный перевозчик. Если попросите её с двумя креслами, так и скажем.",
        ],
      },
      {
        h2: "Кресло уже стоит в машине",
        paragraphs: [
          "Доставляем по Коста-Бланке — к отелю, апартаментам или вилле — и встречаем в аэропорту Аликанте. При аренде от 7 дней доставка в аэропорт бесплатная. Кресло установлено до передачи, в том числе в аэропорту: собирать его у терминала не придётся. Офис в Торревьехе, Calle de Pedro Lorca 114. Ориуэла-Коста, Ла-Мата и Гуардамар для нас обычная подача, не отдельная услуга.",
          "Конкретную машину не обещаем, пока не проверим даты. Напишите даты и возраст ребёнка — посмотрим, что свободно и какое кресло подходит. Если семиместный Citroën занят, не будем делать вид, что он ждёт. Другая машина из списка выше, уже с нужным креслом, — честный ответ.",
        ],
      },
    ],
    placesTitle: "Куда привозим",
    placesLead: "Те же машины, с местными подробностями:",
    cta: "Напишите ваши даты и возраст ребёнка — проверим наличие.",
    availability: "Конкретную машину не обещаем, пока не проверим занятость.",
    whatsapp: "WhatsApp",
    faqTitle: "Вопросы про детское кресло",
    faqs: [
      {
        q: "Детское кресло правда бесплатно?",
        a: "Да. Кресло бесплатно на весь срок аренды, не посуточная доплата. Напишите возраст ребёнка — поставим кресло или бустер.",
      },
      {
        q: "Что требует закон?",
        a: "В Испании ребёнку ниже 135 см нужно сертифицированное кресло. Штраф за поездку без него сейчас 200 €.",
      },
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога. Карту не блокируем.",
      },
      {
        q: "Кресло будет уже в машине в аэропорту?",
        a: "Да. Напишите ваши даты и возраст ребёнка. При аренде от 7 дней доставка в аэропорт бесплатная, кресло уже установлено. Конкретную машину подтверждаем только после проверки.",
      },
    ],
    back: "Все статьи",
  },
  ua: {
    h1: "Оренда авто з безкоштовним дитячим кріслом на Коста-Бланці",
    title: "Оренда авто Коста-Бланка, дитяче крісло безкоштовно | Viktoriia Rental Car",
    description:
      "Дитяче крісло безкоштовне при оренді авто на Коста-Бланці. Ціни від 25 € за добу. Застава 250 € лише для нових клієнтів.",
    dateLabel: "23 грудня 2026",
    kicker: "Коста-Бланка · дитяче крісло",
    intro: [
      "В Іспанії дитина в авто їде в кріслі за зростом, а не «як вийде». Нижче 135 см потрібен сертифікований дитячий утримувач. Штраф за поїздку без нього зараз 200 €, і зупиняють водія, а не прокат. Тиждень на Коста-Бланці — це магазин, пляж і вечір у місті, тобто багато коротких поїздок. Крісло тут не аксесуар.",
      "Великі прокатники зазвичай беруть за крісло окрему плату за кожен день. Наприкінці двох тижнів цей рядок уже дратує, а саме крісло часто віддають у сумці: ставте самі на парковці. У нас інакше. Дитяче крісло безкоштовне на весь строк оренди. Напишіть вік дитини під час бронювання — поставимо відповідне крісло або бустер ще до того, як ви побачите авто.",
    ],
    sections: [
      {
        h2: "Чому в інших крісло рахують подобово",
        paragraphs: [
          "На аеропортових стійках крісло коштує як маленька друга послуга. Один день виглядає недорого. Десять днів — уже ні. Ще й розмір часто не той: у формі поставили галочку, а скільки дитині сантиметрів зараз, після року росту, ніхто не спитав. Немовля і семилітка — це не один і той самий пластик. Бустер під малюка не потрібен. Повне крісло для дитини, яка вже майже 135 см, займає місце під сумки.",
          "Друга неприємність — встановлення. Ви прилетіли, авто стоїть у номерному боксі, крісло лежить окремо. Як іде ремінь у цій моделі, одразу не видно. Робити це з втомленою дитиною і двома валізами — певний спосіб проїхати перший кілометр із погано закріпленим кріслом. Ми краще зробимо це в Торрев'єсі, вдень, до того як авто поїде.",
        ],
      },
      {
        h2: "Крісло безкоштовне на весь строк",
        paragraphs: [
          "Окремої плати за день немає і сюрпризу наприкінці теж немає. Крісло стоїть в авто з першого ранку до повернення. Вік напишіть одразу в повідомленні. Маленькій дитині — звичайне крісло. Тій, хто з нього виріс, — бустер. Якщо їдуть двоє, потрібні обидва віки, не середнє. Крісло, якого в нас немає, ми не вигадаємо. Якщо потрібний розмір уже стоїть в іншому авто, скажемо про це до вильоту.",
          "Картку за крісло не блокуємо, кредитна картка не потрібна. Оплата карткою або готівкою. Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Іншої суми застави немає. Мінімум — 3 дні: за цей час крісло має сенс поставити нормально, а не на одну поїздку з аеропорту.",
        ],
      },
      {
        h2: "Які авто зручніші родині",
        paragraphs: [
          "Великій родині підходить Citroën C4 на 7 місць, 50–55 € за добу: більше двох дітей без суперечки, хто де сидить. Toyota Yaris Cross, 40–45 €, — спокійне авто на кожен день: вище за маленький хетчбек, багажник бере візок, якщо їдете без вантажу, і в Торрев'єсі його простіше паркувати. Toyota Proace City, 55–70 €, — це великий багажник, коли у відпустку їдуть складений візок, пляжні сумки і їжа на тиждень.",
          "Решта списку та сама, що на головній. Ціна за добу залежить від кількості днів: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 на 7 місць 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. На Citroën C4 вартість починається від 25 € за добу. Fiat 500 — міське авто, не сімейний перевізник. Якщо попросите його з двома кріслами, так і скажемо.",
        ],
      },
      {
        h2: "Крісло вже стоїть в авто",
        paragraphs: [
          "Доставляємо Коста-Бланкою — до готелю, апартаментів або вілли — і зустрічаємо в аеропорту Аліканте. Від 7 днів доставка в аеропорт безкоштовна. Крісло встановлене до передачі, зокрема в аеропорту: збирати його біля терміналу не доведеться. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Оріуела-Коста, Ла-Мата і Ґвардамар для нас звичайна подача, не окрема послуга.",
          "Конкретне авто не обіцяємо, доки не перевіримо дати. Напишіть дати і вік дитини — подивимось, що вільне і яке крісло підходить. Якщо семимісний Citroën зайнятий, не будемо робити вигляд, що він чекає. Інше авто зі списку вище, вже з потрібним кріслом, — чесна відповідь.",
        ],
      },
    ],
    placesTitle: "Куди привозимо",
    placesLead: "Ті самі авто, з місцевими подробицями:",
    cta: "Напишіть ваші дати і вік дитини — перевіримо наявність.",
    availability: "Конкретне авто не обіцяємо, доки не перевіримо зайнятість.",
    whatsapp: "WhatsApp",
    faqTitle: "Питання про дитяче крісло",
    faqs: [
      {
        q: "Дитяче крісло справді безкоштовне?",
        a: "Так. Крісло безкоштовне на весь строк оренди, не подобова доплата. Напишіть вік дитини — поставимо крісло або бустер.",
      },
      {
        q: "Що вимагає закон?",
        a: "В Іспанії дитині нижче 135 см потрібне сертифіковане крісло. Штраф за поїздку без нього зараз 200 €.",
      },
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави. Картку не блокуємо.",
      },
      {
        q: "Крісло вже буде в авто в аеропорту?",
        a: "Так. Напишіть ваші дати і вік дитини. Від 7 днів доставка в аеропорт безкоштовна, крісло вже встановлене. Конкретне авто підтверджуємо лише після перевірки.",
      },
    ],
    back: "Усі статті",
  },
  pl: {
    h1: "Wynajem auta z darmowym fotelikiem dziecięcym na Costa Blanca",
    title: "Wynajem auta Costa Blanca, fotelik dziecięcy gratis | Viktoriia Rental Car",
    description:
      "Fotelik dziecięcy jest gratis przy wynajmie auta na Costa Blanca. Ceny od 25 € za dzień. Kaucja 250 € tylko dla nowych klientów.",
    dateLabel: "23 grudnia 2026",
    kicker: "Costa Blanca · fotelik",
    intro: [
      "W Hiszpanii dziecko w aucie jedzie w foteliku dobranym do wzrostu, a nie „jakoś”. Poniżej 135 cm potrzebny jest certyfikowany fotelik. Mandat za jazdę bez niego to teraz 200 € i zatrzymują kierowcę, nie wypożyczalnię. Tydzień na Costa Blanca to sklep, plaża i wieczór w mieście, czyli dużo krótkich kursów. Fotelik nie jest dodatkiem.",
      "Duże wypożyczalnie zwykle liczą fotelik osobno za każdy dzień. Pod koniec dwóch tygodni ta pozycja już drażni, a sam fotelik często dają w torbie: montuj na parkingu. U nas jest inaczej. Fotelik jest gratis na cały wynajem. Napisz wiek dziecka przy rezerwacji — wstawimy właściwy fotelik albo podstawkę, zanim zobaczysz auto.",
    ],
    sections: [
      {
        h2: "Dlaczego gdzie indziej fotelik jest na dobę",
        paragraphs: [
          "Przy lotniskowych ladach fotelik kosztuje jak mała druga usługa. Jeden dzień wygląda tanio. Dziesięć już nie. Rozmiar też często jest nietrafiony: w formularzu jest ptaszek, a ile dziecko ma centymetrów po roku wzrostu, nikt nie spytał. Niemowlę i siedmiolatek to nie ten sam plastik. Podstawka pod malucha nic nie daje. Pełny fotelik dla dziecka, które ma już prawie 135 cm, zabiera miejsce na torby.",
          "Druga niedogodność to montaż. Lądujesz, auto stoi w numerowanym boksie, fotelik leży osobno. Jak idzie pas w tym modelu, od razu nie widać. Robić to ze zmęczonym dzieckiem i dwiema walizkami to pewny sposób na pierwszy kilometr ze źle spiętym fotelikiem. Wolimy zrobić to w Torreviei, w dzień, zanim auto wyjedzie.",
        ],
      },
      {
        h2: "Fotelik gratis na cały okres",
        paragraphs: [
          "Nie ma opłaty za dzień i nie ma niespodzianki na końcu. Fotelik zostaje w aucie od pierwszego ranka do zwrotu. Wiek napisz od razu w wiadomości. Małemu dziecku — zwykły fotelik. Temu, które z niego wyrosło — podstawkę. Jeśli jadą dwoje, potrzebne są oba wieki, nie średnia. Fotelika, którego nie mamy, nie wymyślimy. Jeśli potrzebny rozmiar jest już w innym aucie, powiemy o tym przed wylotem.",
          "Karty za fotelik nie blokujemy, karta kredytowa nie jest potrzebna. Płatność kartą albo gotówką. Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Innej kwoty kaucji nie ma. Minimum to 3 dni: na tyle fotelik warto zamontować porządnie, a nie na jeden kurs z lotniska.",
        ],
      },
      {
        h2: "Które auta pasują rodzinie",
        paragraphs: [
          "Większej rodzinie pasuje Citroën C4 z 7 miejscami, 50–55 € za dobę: więcej niż dwoje dzieci bez sporu, kto gdzie siedzi. Toyota Yaris Cross, 40–45 €, to spokojne auto na co dzień: wyższe niż mały hatchback, bagażnik bierze wózek, jeśli jedziecie lekko, i w Torreviei łatwiej je zaparkować. Toyota Proace City, 55–70 €, to duży bagażnik, gdy na urlop jadą złożony wózek, torby plażowe i jedzenie na tydzień.",
          "Reszta listy jest taka sama jak na stronie głównej. Cena za dobę zależy od liczby dni: Toyota Yaris Cross 40–45 €, Toyota Yaris 30–35 €, Lexus CT 200h 35–40 €, Toyota Proace City 55–70 €, Citroën C4 z 7 miejscami 50–55 €, Citroën C4 25–30 €, Fiat 500 30–35 €, Chevrolet Cruze 35–40 €. Przy Citroënie C4 cena zaczyna się od 25 € za dzień. Fiat 500 to miejskie auto, nie rodzinny transport. Jeśli poprosisz o nie z dwoma fotelikami, tak właśnie powiemy.",
        ],
      },
      {
        h2: "Fotelik jest już w aucie",
        paragraphs: [
          "Dowozimy po Costa Blanca — do hotelu, apartamentu albo willi — i spotykamy na lotnisku w Alicante. Od 7 dni dostawa na lotnisko jest bezpłatna. Fotelik jest zamontowany przed wydaniem, także na lotnisku: nie trzeba składać go przy terminalu. Biuro jest w Torreviei, przy Calle de Pedro Lorca 114. Orihuela Costa, La Mata i Guardamar to u nas zwykły dowóz, nie osobna usługa.",
          "Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy dat. Napisz daty i wiek dziecka — zobaczymy, co jest wolne i jaki fotelik pasuje. Jeśli siedmioosobowy Citroën jest zajęty, nie będziemy udawać, że czeka. Inne auto z listy powyżej, już z właściwym fotelikiem, to uczciwa odpowiedź.",
        ],
      },
    ],
    placesTitle: "Dokąd dowozimy",
    placesLead: "Te same auta, z lokalnymi szczegółami:",
    cta: "Napisz swoje daty i wiek dziecka — sprawdzimy dostępność.",
    availability: "Konkretnego auta nie obiecujemy, dopóki nie sprawdzimy kalendarza.",
    whatsapp: "WhatsApp",
    faqTitle: "Pytania o fotelik",
    faqs: [
      {
        q: "Czy fotelik naprawdę jest gratis?",
        a: "Tak. Fotelik jest gratis na cały wynajem, nie jako dopłata za dzień. Napisz wiek dziecka — wstawimy fotelik albo podstawkę.",
      },
      {
        q: "Czego wymaga prawo?",
        a: "W Hiszpanii dziecko poniżej 135 cm potrzebuje certyfikowanego fotelika. Mandat za jazdę bez niego to teraz 200 €.",
      },
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji. Karty nie blokujemy.",
      },
      {
        q: "Czy fotelik będzie już w aucie na lotnisku?",
        a: "Tak. Napisz swoje daty i wiek dziecka. Od 7 dni dostawa na lotnisko jest bezpłatna, fotelik jest już zamontowany. Konkretne auto potwierdzamy dopiero po sprawdzeniu.",
      },
    ],
    back: "Wszystkie artykuły",
  },
};
