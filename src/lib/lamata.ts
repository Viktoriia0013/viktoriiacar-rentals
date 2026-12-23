import type { Lang } from "@/lib/copy";

export const lamataPaths: Record<Lang, string> = {
  en: "/en/car-rental-la-mata",
  ru: "/ru/arenda-avto-la-mata",
  ua: "/ua/orenda-avto-la-mata",
  pl: "/pl/wynajem-samochodow-la-mata",
};

type LamataCopy = {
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

export const lamataCopy: Record<Lang, LamataCopy> = {
  en: {
    h1: "Car Rental in La Mata",
    title: "Car Rental La Mata from €25/day | Viktoriia Rental Car",
    description:
      "Car rental in La Mata from €25 a day. We deliver the car to your hotel or apartment. Deposit €250 for first-time clients only.",
    eyebrow: "La Mata · Torrevieja · Los Balcones",
    lead: "We deliver the car across La Mata and nearby — Torrevieja, Guardamar, Los Balcones and Aguas Nuevas — to a hotel, apartment or villa. Our office is in Torrevieja, at Calle de Pedro Lorca 114, close to La Mata. We also deliver along the Costa Blanca and to Alicante Airport, free when the rental is 7 days or more. The child seat is free, and we do not block your card.",
    whereTitle: "Delivery in La Mata",
    where: "La Mata, Torrevieja, Guardamar, Los Balcones and Aguas Nuevas. We bring the car to the hotel, apartment or villa.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates — we will check availability.",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars for La Mata",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "La Mata questions",
    faqs: [
      {
        q: "Where in La Mata do you deliver the car?",
        a: "Across La Mata and nearby: Torrevieja, Guardamar, Los Balcones and Aguas Nuevas, to a hotel, apartment or villa.",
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
    footer: "Viktoriia Rental Car Spain · La Mata",
  },
  ru: {
    h1: "Аренда авто в Ла-Мате",
    title: "Аренда авто в Ла-Мате от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в Ла-Мате (La Mata) от 25 € в сутки. Привезём машину к отелю или апартаментам. Залог 250 € только для новых клиентов.",
    eyebrow: "Ла-Мата · Торревьеха · Los Balcones",
    lead: "Доставляем автомобиль по Ла-Мате и рядом — Torrevieja, Guardamar, Los Balcones и Aguas Nuevas — к отелю, апартаментам или вилле. Офис в Торревьехе, Calle de Pedro Lorca 114, это рядом с Ла-Матой. Также привозим машину по Коста-Бланке и в аэропорт Аликанте: от 7 дней доставка в аэропорт бесплатная. Детское кресло бесплатно, карту не блокируем.",
    whereTitle: "Доставка по Ла-Мате",
    where: "La Mata, Torrevieja, Guardamar, Los Balcones и Aguas Nuevas. Привозим автомобиль к отелю, апартаментам или вилле.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты — проверим наличие.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили для Ла-Маты",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про Ла-Мату",
    faqs: [
      {
        q: "Куда в Ла-Мате доставляете машину?",
        a: "По Ла-Мате и рядом: Torrevieja, Guardamar, Los Balcones и Aguas Nuevas, к отелю, апартаментам или вилле.",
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
    footer: "Viktoriia Rental Car Spain · Ла-Мата",
  },
  ua: {
    h1: "Оренда авто в Ла-Маті",
    title: "Оренда авто в Ла-Маті від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в Ла-Маті (La Mata) від 25 € за добу. Привеземо авто до готелю або апартаментів. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Ла-Мата · Торрев'єха · Los Balcones",
    lead: "Доставляємо авто Ла-Матою і поруч — Torrevieja, Guardamar, Los Balcones і Aguas Nuevas — до готелю, апартаментів або вілли. Офіс у Торрев'єсі, Calle de Pedro Lorca 114, це поруч із Ла-Матою. Також привозимо авто Коста-Бланкою і в аеропорт Аліканте: від 7 днів доставка в аеропорт безкоштовна. Дитяче крісло безкоштовно, картку не блокуємо.",
    whereTitle: "Доставка Ла-Матою",
    where: "La Mata, Torrevieja, Guardamar, Los Balcones і Aguas Nuevas. Привозимо авто до готелю, апартаментів або вілли.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати — перевіримо наявність.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі для Ла-Мати",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про Ла-Мату",
    faqs: [
      {
        q: "Куди в Ла-Маті доставляєте авто?",
        a: "Ла-Матою і поруч: Torrevieja, Guardamar, Los Balcones і Aguas Nuevas, до готелю, апартаментів або вілли.",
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
    footer: "Viktoriia Rental Car Spain · Ла-Мата",
  },
  pl: {
    h1: "Wynajem samochodów w La Mata",
    title: "Wynajem samochodów La Mata od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów w La Mata od 25 € za dzień. Dowozimy auto do hotelu lub apartamentu. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "La Mata · Torrevieja · Los Balcones",
    lead: "Dowozimy auto po La Mata i w okolicy — Torrevieja, Guardamar, Los Balcones i Aguas Nuevas — do hotelu, apartamentu albo willi. Biuro jest w Torrevieja, przy Calle de Pedro Lorca 114, blisko La Mata. Dowozimy też po Costa Blanca i na lotnisko w Alicante: od 7 dni dostawa na lotnisko jest bezpłatna. Fotelik jest gratis, karty nie blokujemy.",
    whereTitle: "Dostawa w La Mata",
    where: "La Mata, Torrevieja, Guardamar, Los Balcones i Aguas Nuevas. Przywozimy auto do hotelu, apartamentu albo willi.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty — sprawdzimy dostępność.",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody do La Mata",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o La Mata",
    faqs: [
      {
        q: "Gdzie w La Mata dowozicie auto?",
        a: "Po La Mata i w okolicy: Torrevieja, Guardamar, Los Balcones i Aguas Nuevas, do hotelu, apartamentu albo willi.",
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
    footer: "Viktoriia Rental Car Spain · La Mata",
  },
};

export const lamataLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
