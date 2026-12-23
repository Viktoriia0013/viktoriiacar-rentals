import type { Lang } from "@/lib/copy";

export const cityPaths: Record<Lang, string> = {
  en: "/en/car-rental-torrevieja",
  ru: "/ru/arenda-avto-torrevieha",
  ua: "/ua/orenda-avto-torrevieha",
  pl: "/pl/wynajem-samochodow-torrevieja",
};

export const homePaths: Record<Lang, string> = {
  en: "/",
  ru: "/ru",
  ua: "/ua",
  pl: "/pl",
};

type CityCopy = {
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
  phoneLabel: string;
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

export const cityCopy: Record<Lang, CityCopy> = {
  en: {
    h1: "Car Rental in Torrevieja",
    title: "Car Rental in Torrevieja from €25/day | Viktoriia Rental Car",
    description:
      "Car rental in Torrevieja from €25 a day. Office at Pedro Lorca 114, delivery across Torrevieja and the Costa Blanca. Deposit €250 for first-time clients only.",
    eyebrow: "Torrevieja · Pedro Lorca 114",
    lead: "We are based in Torrevieja and hand cars over from our office at Calle de Pedro Lorca 114. Delivery covers Torrevieja and the Costa Blanca: Orihuela Costa, Guardamar, La Mata, Elche and Alicante.",
    whereTitle: "Where we meet you",
    where: "Pickup at the office in Torrevieja, or delivery in Torrevieja and along the Costa Blanca — Orihuela Costa, Guardamar, La Mata, Elche and Alicante.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates — we will check availability.",
    phoneLabel: "Phone",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars in Torrevieja",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "Torrevieja rental questions",
    faqs: [
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
      },
      {
        q: "What does the daily price depend on?",
        a: "The price per day depends on the number of rental days and the car. It starts from €25 a day.",
      },
      {
        q: "Where do you deliver the car?",
        a: "In Torrevieja and across the Costa Blanca: Orihuela Costa, Guardamar, La Mata, Elche and Alicante. The office is at Pedro Lorca 114.",
      },
      {
        q: "How do I book on WhatsApp?",
        a: "Message +34 603 984 653 with your dates. We check availability and reply. We do not promise a specific car until we confirm it.",
      },
    ],
    home: "Home",
    footer: "Viktoriia Rental Car Spain · Torrevieja",
  },
  ru: {
    h1: "Аренда авто в Торревьехе",
    title: "Аренда авто в Торревьехе от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в Торревьехе от 25 € в сутки. Офис на Pedro Lorca 114, доставка по Торревьехе и Коста-Бланке. Залог 250 € только для новых клиентов.",
    eyebrow: "Торревьеха · Pedro Lorca 114",
    lead: "Мы находимся в Торревьехе. Офис — Calle de Pedro Lorca 114. Доставляем автомобили по Торревьехе и Коста-Бланке: Orihuela Costa, Guardamar, La Mata, Elche и Alicante.",
    whereTitle: "Где отдаём автомобиль",
    where: "Можно забрать машину в офисе в Торревьехе или заказать доставку по Торревьехе и Коста-Бланке — Orihuela Costa, Guardamar, La Mata, Elche и Alicante.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты — проверим наличие.",
    phoneLabel: "Телефон",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили в Торревьехе",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про аренду в Торревьехе",
    faqs: [
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
      },
      {
        q: "От чего зависит цена за сутки?",
        a: "Цена за сутки зависит от количества дней аренды и выбранного автомобиля. Стоимость начинается от 25 € в сутки.",
      },
      {
        q: "Куда доставляете машину?",
        a: "По Торревьехе и Коста-Бланке: Orihuela Costa, Guardamar, La Mata, Elche и Alicante. Офис — Pedro Lorca 114.",
      },
      {
        q: "Как забронировать через WhatsApp?",
        a: "Напишите ваши даты на номер +34 603 984 653. Мы проверим наличие и ответим. Конкретную машину не обещаем, пока не подтвердим её.",
      },
    ],
    home: "Главная",
    footer: "Viktoriia Rental Car Spain · Торревьеха",
  },
  ua: {
    h1: "Оренда авто в Торрев'єсі",
    title: "Оренда авто в Торрев'єсі від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в Торрев'єсі від 25 € за добу. Офіс на Pedro Lorca 114, доставка Торрев'єхою та Коста-Бланкою. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Торрев'єха · Pedro Lorca 114",
    lead: "Ми в Торрев'єсі. Офіс — Calle de Pedro Lorca 114. Привозимо авто Торрев'єхою та Коста-Бланкою: Orihuela Costa, Guardamar, La Mata, Elche і Alicante.",
    whereTitle: "Де віддаємо авто",
    where: "Авто можна забрати в офісі в Торрев'єсі або замовити доставку Торрев'єхою та Коста-Бланкою — Orihuela Costa, Guardamar, La Mata, Elche і Alicante.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати — перевіримо наявність.",
    phoneLabel: "Телефон",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі в Торрев'єсі",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про оренду в Торрев'єсі",
    faqs: [
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
      },
      {
        q: "Від чого залежить ціна за добу?",
        a: "Ціна за добу залежить від кількості днів оренди та обраного авто. Вартість починається від 25 € за добу.",
      },
      {
        q: "Куди доставляєте авто?",
        a: "Торрев'єхою та Коста-Бланкою: Orihuela Costa, Guardamar, La Mata, Elche і Alicante. Офіс — Pedro Lorca 114.",
      },
      {
        q: "Як забронювати через WhatsApp?",
        a: "Напишіть ваші дати на номер +34 603 984 653. Ми перевіримо наявність і відповімо. Конкретне авто не обіцяємо, доки не підтвердимо його.",
      },
    ],
    home: "Головна",
    footer: "Viktoriia Rental Car Spain · Торрев'єха",
  },
  pl: {
    h1: "Wynajem samochodów w Torrevieja",
    title: "Wynajem samochodów Torrevieja od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów w Torrevieja od 25 € za dzień. Biuro przy Pedro Lorca 114, dostawa po Torrevieja i Costa Blanca. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "Torrevieja · Pedro Lorca 114",
    lead: "Jesteśmy w Torrevieja. Biuro mieści się przy Calle de Pedro Lorca 114. Dowozimy auta po Torrevieja i Costa Blanca: Orihuela Costa, Guardamar, La Mata, Elche i Alicante.",
    whereTitle: "Gdzie odbierzesz auto",
    where: "Odbiór w biurze w Torrevieja albo dostawa po Torrevieja i Costa Blanca — Orihuela Costa, Guardamar, La Mata, Elche i Alicante.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty — sprawdzimy dostępność.",
    phoneLabel: "Telefon",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody w Torrevieja",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o wynajem w Torrevieja",
    faqs: [
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
      },
      {
        q: "Od czego zależy cena za dobę?",
        a: "Cena za dobę zależy od liczby dni wynajmu i wybranego auta. Ceny zaczynają się od 25 € za dzień.",
      },
      {
        q: "Gdzie dowozicie auto?",
        a: "Po Torrevieja i Costa Blanca: Orihuela Costa, Guardamar, La Mata, Elche i Alicante. Biuro: Pedro Lorca 114.",
      },
      {
        q: "Jak zarezerwować przez WhatsApp?",
        a: "Napisz swoje daty na numer +34 603 984 653. Sprawdzimy dostępność i odpowiemy. Konkretnego auta nie obiecujemy, dopóki go nie potwierdzimy.",
      },
    ],
    home: "Strona główna",
    footer: "Viktoriia Rental Car Spain · Torrevieja",
  },
};

export const cityLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
