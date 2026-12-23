import type { Lang } from "@/lib/copy";

export const airportPaths: Record<Lang, string> = {
  en: "/en/car-rental-alicante-airport",
  ru: "/ru/arenda-avto-aeroport-alikante",
  ua: "/ua/orenda-avto-aeroport-alikante",
  pl: "/pl/wynajem-samochodow-lotnisko-alicante",
};

type AirportCopy = {
  h1: string;
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  whereTitle: string;
  where: string;
  priceNote: string;
  deposit: string;
  availability: string;
  whatsapp: string;
  fleetTitle: string;
  fleetLead: string;
  from: string;
  day: string;
  onRequest: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  home: string;
  footer: string;
};

export const airportCopy: Record<Lang, AirportCopy> = {
  en: {
    h1: "Car Rental at Alicante Airport",
    title: "Car Rental Alicante Airport from €25/day | Viktoriia Rental Car",
    description:
      "Car rental at Alicante Airport from €25 a day. Airport delivery is free from 7 days. Deposit €250 for first-time clients only.",
    eyebrow: "Alicante Airport · ALC",
    lead: "We meet you at Alicante Airport and hand over the car there. Airport delivery is free when the rental is 7 days or more. The office is in Torrevieja, at Calle de Pedro Lorca 114. We also deliver along the Costa Blanca: Torrevieja, Orihuela Costa, Guardamar, La Mata, Elche and Alicante. The child seat is free, and we do not block your card.",
    whereTitle: "Airport handover",
    where: "Tell us your landing time. We bring the car to Alicante Airport, or you can collect it at Pedro Lorca 114 in Torrevieja.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates and flight number — we will check availability.",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars for Alicante Airport",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "Alicante Airport questions",
    faqs: [
      {
        q: "How do I collect the car at Alicante Airport?",
        a: "We meet you at Alicante Airport and hand over the car there. Send your dates and flight number. We do not promise a specific car until we check it.",
      },
      {
        q: "When is airport delivery free?",
        a: "Airport delivery is free when the rental is 7 days or more.",
      },
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
      },
      {
        q: "How do I book on WhatsApp?",
        a: "Message +34 603 984 653 with your dates and flight number. We check availability and reply. A specific car is confirmed only after that check.",
      },
    ],
    home: "Home",
    footer: "Viktoriia Rental Car Spain · Alicante Airport",
  },
  ru: {
    h1: "Аренда авто в аэропорту Аликанте",
    title: "Аренда авто в аэропорту Аликанте от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в аэропорту Аликанте от 25 € в сутки. Доставка в аэропорт бесплатная при аренде от 7 дней. Залог 250 € только для новых клиентов.",
    eyebrow: "Аэропорт Аликанте · ALC",
    lead: "Встречаем и отдаём автомобиль в аэропорту Аликанте. При аренде от 7 дней доставка в аэропорт бесплатная. Офис в Торревьехе, Calle de Pedro Lorca 114. Также привозим машину по Коста-Бланке: Torrevieja, Orihuela Costa, Guardamar, La Mata, Elche и Alicante. Детское кресло бесплатно, карту не блокируем.",
    whereTitle: "Встреча в аэропорту",
    where: "Напишите время прилёта. Привезём автомобиль в аэропорт Аликанте или отдадим его в офисе на Pedro Lorca 114 в Торревьехе.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты и номер рейса — проверим наличие.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили для аэропорта Аликанте",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про аэропорт Аликанте",
    faqs: [
      {
        q: "Как получить машину в аэропорту Аликанте?",
        a: "Встречаем вас в аэропорту Аликанте и отдаём автомобиль там. Напишите даты и номер рейса. Конкретную машину подтверждаем только после проверки.",
      },
      {
        q: "Когда доставка в аэропорт бесплатная?",
        a: "При аренде от 7 дней доставка в аэропорт бесплатная.",
      },
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
      },
      {
        q: "Как забронировать через WhatsApp?",
        a: "Напишите ваши даты и номер рейса на +34 603 984 653. Мы проверим наличие и ответим. Конкретную машину не обещаем, пока не подтвердим её.",
      },
    ],
    home: "Главная",
    footer: "Viktoriia Rental Car Spain · Аэропорт Аликанте",
  },
  ua: {
    h1: "Оренда авто в аеропорту Аліканте",
    title: "Оренда авто в аеропорту Аліканте від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в аеропорту Аліканте від 25 € за добу. Доставка в аеропорт безкоштовна від 7 днів. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Аеропорт Аліканте · ALC",
    lead: "Зустрічаємо і віддаємо авто в аеропорту Аліканте. Від 7 днів доставка в аеропорт безкоштовна. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Також привозимо авто Коста-Бланкою: Torrevieja, Orihuela Costa, Guardamar, La Mata, Elche і Alicante. Дитяче крісло безкоштовно, картку не блокуємо.",
    whereTitle: "Зустріч в аеропорту",
    where: "Напишіть час прильоту. Привеземо авто в аеропорт Аліканте або віддамо його в офісі на Pedro Lorca 114 у Торрев'єсі.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати і номер рейсу — перевіримо наявність.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі для аеропорту Аліканте",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про аеропорт Аліканте",
    faqs: [
      {
        q: "Як отримати авто в аеропорту Аліканте?",
        a: "Зустрічаємо в аеропорту Аліканте і віддаємо авто там. Напишіть дати і номер рейсу. Конкретне авто підтверджуємо лише після перевірки.",
      },
      {
        q: "Коли доставка в аеропорт безкоштовна?",
        a: "Від 7 днів доставка в аеропорт безкоштовна.",
      },
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
      },
      {
        q: "Як забронювати через WhatsApp?",
        a: "Напишіть ваші дати і номер рейсу на +34 603 984 653. Ми перевіримо наявність і відповімо. Конкретне авто не обіцяємо, доки не підтвердимо його.",
      },
    ],
    home: "Головна",
    footer: "Viktoriia Rental Car Spain · Аеропорт Аліканте",
  },
  pl: {
    h1: "Wynajem samochodów na lotnisku w Alicante",
    title: "Wynajem samochodów lotnisko Alicante od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów na lotnisku Alicante od 25 € za dzień. Dostawa na lotnisko jest bezpłatna od 7 dni. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "Lotnisko Alicante · ALC",
    lead: "Spotykamy się na lotnisku w Alicante i tam oddajemy auto. Od 7 dni dostawa na lotnisko jest bezpłatna. Biuro jest w Torrevieja, przy Calle de Pedro Lorca 114. Dowozimy też po Costa Blanca: Torrevieja, Orihuela Costa, Guardamar, La Mata, Elche i Alicante. Fotelik jest gratis, karty nie blokujemy.",
    whereTitle: "Odbiór na lotnisku",
    where: "Podaj godzinę lądowania. Przywieziemy auto na lotnisko w Alicante albo wydamy je w biurze przy Pedro Lorca 114 w Torrevieja.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty i numer lotu — sprawdzimy dostępność.",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody na lotnisko Alicante",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o lotnisko Alicante",
    faqs: [
      {
        q: "Jak odebrać auto na lotnisku w Alicante?",
        a: "Spotykamy się na lotnisku w Alicante i tam oddajemy samochód. Podaj daty i numer lotu. Konkretnego auta nie obiecujemy przed sprawdzeniem.",
      },
      {
        q: "Kiedy dostawa na lotnisko jest bezpłatna?",
        a: "Od 7 dni dostawa na lotnisko jest bezpłatna.",
      },
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
      },
      {
        q: "Jak zarezerwować przez WhatsApp?",
        a: "Napisz swoje daty i numer lotu na +34 603 984 653. Sprawdzimy dostępność i odpowiemy. Konkretnego auta nie obiecujemy, dopóki go nie potwierdzimy.",
      },
    ],
    home: "Strona główna",
    footer: "Viktoriia Rental Car Spain · Lotnisko Alicante",
  },
};

export const airportLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
