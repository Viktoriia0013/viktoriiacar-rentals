import type { Lang } from "@/lib/copy";

export const alicantePaths: Record<Lang, string> = {
  en: "/en/car-rental-alicante",
  ru: "/ru/arenda-avto-alikante",
  ua: "/ua/orenda-avto-alikante",
  pl: "/pl/wynajem-samochodow-alicante",
};

type AlicanteCopy = {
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
  airportLink: string;
};

export const alicanteCopy: Record<Lang, AlicanteCopy> = {
  en: {
    h1: "Car Rental in Alicante",
    title: "Car Rental Alicante from €25/day | Viktoriia Rental Car",
    description:
      "Car rental in Alicante from €25 a day. We deliver the car across Alicante. Deposit €250 for first-time clients only.",
    eyebrow: "Alicante · Playa de San Juan · El Campello",
    lead: "We deliver the car across Alicante and nearby — Playa de San Juan, Cabo de las Huertas, Albufereta and El Campello — to a hotel, apartment or house. Our office is in Torrevieja, at Calle de Pedro Lorca 114. We also meet you at Alicante Airport, and airport delivery is free when the rental is 7 days or more. We deliver along the Costa Blanca. The child seat is free, and we do not block your card.",
    whereTitle: "Delivery in Alicante",
    where: "Alicante, Playa de San Juan, Cabo de las Huertas, Albufereta and El Campello. We bring the car to the hotel, apartment or house.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates — we will check availability.",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars for Alicante",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "Alicante questions",
    faqs: [
      {
        q: "Where in Alicante do you deliver the car?",
        a: "Across Alicante and nearby: Playa de San Juan, Cabo de las Huertas, Albufereta and El Campello, to a hotel, apartment or house.",
      },
      {
        q: "What is the deposit?",
        a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
      },
      {
        q: "What does the daily price depend on?",
        a: "The price per day depends on the number of rental days and the car. It starts from €25 a day.",
      },
      {
        q: "How do I book on WhatsApp?",
        a: "Message +34 603 984 653 with your dates. We check availability and reply. A specific car is confirmed only after that check.",
      },
    ],
    home: "Home",
    footer: "Viktoriia Rental Car Spain · Alicante",
    airportLink: "Car rental at Alicante Airport",
  },
  ru: {
    h1: "Аренда авто в Аликанте",
    title: "Аренда авто в Аликанте от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в Аликанте (Alicante) от 25 € в сутки. Доставляем машину по Аликанте. Залог 250 € только для новых клиентов.",
    eyebrow: "Аликанте · Playa de San Juan · El Campello",
    lead: "Доставляем автомобиль по Аликанте и рядом — Playa de San Juan, Cabo de las Huertas, Albufereta и El Campello — к отелю, апартаментам или дому. Офис в Торревьехе, Calle de Pedro Lorca 114. Встречаем также в аэропорту Аликанте: при аренде от 7 дней доставка в аэропорт бесплатная. Доставляем по Коста-Бланке. Детское кресло бесплатно, карту не блокируем.",
    whereTitle: "Доставка по Аликанте",
    where: "Alicante, Playa de San Juan, Cabo de las Huertas, Albufereta и El Campello. Привозим автомобиль к отелю, апартаментам или дому.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты — проверим наличие.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили для Аликанте",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про Аликанте",
    faqs: [
      {
        q: "Куда в Аликанте доставляете машину?",
        a: "По Аликанте и рядом: Playa de San Juan, Cabo de las Huertas, Albufereta и El Campello, к отелю, апартаментам или дому.",
      },
      {
        q: "Какой залог?",
        a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
      },
      {
        q: "От чего зависит цена за сутки?",
        a: "Цена за сутки зависит от количества дней аренды и выбранного автомобиля. Стоимость начинается от 25 € в сутки.",
      },
      {
        q: "Как забронировать через WhatsApp?",
        a: "Напишите ваши даты на +34 603 984 653. Мы проверим наличие и ответим. Конкретную машину не обещаем, пока не подтвердим её.",
      },
    ],
    home: "Главная",
    footer: "Viktoriia Rental Car Spain · Аликанте",
    airportLink: "Аренда авто в аэропорту Аликанте",
  },
  ua: {
    h1: "Оренда авто в Аліканте",
    title: "Оренда авто в Аліканте від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в Аліканте (Alicante) від 25 € за добу. Доставляємо авто по Аліканте. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Аліканте · Playa de San Juan · El Campello",
    lead: "Доставляємо авто Аліканте і поруч — Playa de San Juan, Cabo de las Huertas, Albufereta і El Campello — до готелю, апартаментів або будинку. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Зустрічаємо також в аеропорту Аліканте: від 7 днів доставка в аеропорт безкоштовна. Доставляємо Коста-Бланкою. Дитяче крісло безкоштовно, картку не блокуємо.",
    whereTitle: "Доставка Аліканте",
    where: "Alicante, Playa de San Juan, Cabo de las Huertas, Albufereta і El Campello. Привозимо авто до готелю, апартаментів або будинку.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати — перевіримо наявність.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі для Аліканте",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про Аліканте",
    faqs: [
      {
        q: "Куди в Аліканте доставляєте авто?",
        a: "Аліканте і поруч: Playa de San Juan, Cabo de las Huertas, Albufereta і El Campello, до готелю, апартаментів або будинку.",
      },
      {
        q: "Яка застава?",
        a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
      },
      {
        q: "Від чого залежить ціна за добу?",
        a: "Ціна за добу залежить від кількості днів оренди та обраного авто. Вартість починається від 25 € за добу.",
      },
      {
        q: "Як забронювати через WhatsApp?",
        a: "Напишіть ваші дати на +34 603 984 653. Ми перевіримо наявність і відповімо. Конкретне авто не обіцяємо, доки не підтвердимо його.",
      },
    ],
    home: "Головна",
    footer: "Viktoriia Rental Car Spain · Аліканте",
    airportLink: "Оренда авто в аеропорту Аліканте",
  },
  pl: {
    h1: "Wynajem samochodów w Alicante",
    title: "Wynajem samochodów Alicante od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów w Alicante od 25 € za dzień. Dowozimy auto po Alicante. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "Alicante · Playa de San Juan · El Campello",
    lead: "Dowozimy auto po Alicante i w okolicy — Playa de San Juan, Cabo de las Huertas, Albufereta i El Campello — do hotelu, apartamentu albo domu. Biuro jest w Torrevieja, przy Calle de Pedro Lorca 114. Spotykamy też na lotnisku w Alicante: od 7 dni dostawa na lotnisko jest bezpłatna. Dowozimy po Costa Blanca. Fotelik jest gratis, karty nie blokujemy.",
    whereTitle: "Dostawa w Alicante",
    where: "Alicante, Playa de San Juan, Cabo de las Huertas, Albufereta i El Campello. Przywozimy auto do hotelu, apartamentu albo domu.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty — sprawdzimy dostępność.",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody do Alicante",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o Alicante",
    faqs: [
      {
        q: "Gdzie w Alicante dowozicie auto?",
        a: "Po Alicante i w okolicy: Playa de San Juan, Cabo de las Huertas, Albufereta i El Campello, do hotelu, apartamentu albo domu.",
      },
      {
        q: "Jaka jest kaucja?",
        a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
      },
      {
        q: "Od czego zależy cena za dobę?",
        a: "Cena za dobę zależy od liczby dni wynajmu i wybranego auta. Ceny zaczynają się od 25 € za dzień.",
      },
      {
        q: "Jak zarezerwować przez WhatsApp?",
        a: "Napisz swoje daty na +34 603 984 653. Sprawdzimy dostępność i odpowiemy. Konkretnego auta nie obiecujemy, dopóki go nie potwierdzimy.",
      },
    ],
    home: "Strona główna",
    footer: "Viktoriia Rental Car Spain · Alicante",
    airportLink: "Wynajem samochodów na lotnisku Alicante",
  },
};

export const alicanteLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
