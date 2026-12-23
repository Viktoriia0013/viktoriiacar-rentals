import type { Lang } from "@/lib/copy";

export const orihuelaPaths: Record<Lang, string> = {
  en: "/en/car-rental-orihuela-costa",
  ru: "/ru/arenda-avto-orihuela-kosta",
  ua: "/ua/orenda-avto-orihuela-kosta",
  pl: "/pl/wynajem-samochodow-orihuela-costa",
};

type OrihuelaCopy = {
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

export const orihuelaCopy: Record<Lang, OrihuelaCopy> = {
  en: {
    h1: "Car Rental in Orihuela Costa",
    title: "Car Rental Orihuela Costa from €25/day | Viktoriia Rental Car",
    description:
      "Car rental in Orihuela Costa from €25 a day. We deliver the car to your hotel or apartment. Deposit €250 for first-time clients only.",
    eyebrow: "Orihuela Costa · La Zenia · Cabo Roig",
    lead: "We deliver the car across Orihuela Costa — La Zenia, Playa Flamenca, Cabo Roig, Punta Prima and Villamartín — to a hotel, apartment or villa. Our office is in Torrevieja, at Calle de Pedro Lorca 114. We also deliver along the Costa Blanca and to Alicante Airport, free when the rental is 7 days or more. The child seat is free, and we do not block your card.",
    whereTitle: "Delivery in Orihuela Costa",
    where: "La Zenia, Playa Flamenca, Cabo Roig, Punta Prima and Villamartín. We bring the car to the hotel, apartment or villa.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates — we will check availability.",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars for Orihuela Costa",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "Orihuela Costa questions",
    faqs: [
      {
        q: "Where in Orihuela Costa do you deliver the car?",
        a: "Across Orihuela Costa: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima and Villamartín, to a hotel, apartment or villa.",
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
    footer: "Viktoriia Rental Car Spain · Orihuela Costa",
  },
  ru: {
    h1: "Аренда авто в Ориуэла-Коста",
    title: "Аренда авто в Ориуэла-Коста от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в Ориуэла-Коста от 25 € в сутки. Привезём машину к отелю или апартаментам. Залог 250 € только для новых клиентов.",
    eyebrow: "Ориуэла-Коста · La Zenia · Cabo Roig",
    lead: "Доставляем автомобиль по всей Ориуэла-Коста — La Zenia, Playa Flamenca, Cabo Roig, Punta Prima и Villamartín — к отелю, апартаментам или вилле. Офис в Торревьехе, Calle de Pedro Lorca 114. Также привозим машину по Коста-Бланке и в аэропорт Аликанте: от 7 дней доставка в аэропорт бесплатная. Детское кресло бесплатно, карту не блокируем.",
    whereTitle: "Доставка по Ориуэла-Коста",
    where: "La Zenia, Playa Flamenca, Cabo Roig, Punta Prima и Villamartín. Привозим автомобиль к отелю, апартаментам или вилле.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты — проверим наличие.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили для Ориуэла-Коста",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про Ориуэла-Коста",
    faqs: [
      {
        q: "Куда в Ориуэла-Коста доставляете машину?",
        a: "По всей Ориуэла-Коста: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima и Villamartín, к отелю, апартаментам или вилле.",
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
    footer: "Viktoriia Rental Car Spain · Ориуэла-Коста",
  },
  ua: {
    h1: "Оренда авто в Оріуела-Коста",
    title: "Оренда авто в Оріуела-Коста від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в Оріуела-Коста від 25 € за добу. Привеземо авто до готелю або апартаментів. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Оріуела-Коста · La Zenia · Cabo Roig",
    lead: "Доставляємо авто по всій Оріуела-Коста — La Zenia, Playa Flamenca, Cabo Roig, Punta Prima і Villamartín — до готелю, апартаментів або вілли. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Також привозимо авто Коста-Бланкою і в аеропорт Аліканте: від 7 днів доставка в аеропорт безкоштовна. Дитяче крісло безкоштовно, картку не блокуємо.",
    whereTitle: "Доставка Оріуела-Коста",
    where: "La Zenia, Playa Flamenca, Cabo Roig, Punta Prima і Villamartín. Привозимо авто до готелю, апартаментів або вілли.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати — перевіримо наявність.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі для Оріуела-Коста",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про Оріуела-Коста",
    faqs: [
      {
        q: "Куди в Оріуела-Коста доставляєте авто?",
        a: "По всій Оріуела-Коста: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima і Villamartín, до готелю, апартаментів або вілли.",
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
    footer: "Viktoriia Rental Car Spain · Оріуела-Коста",
  },
  pl: {
    h1: "Wynajem samochodów w Orihuela Costa",
    title: "Wynajem samochodów Orihuela Costa od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów w Orihuela Costa od 25 € za dzień. Dowozimy auto do hotelu lub apartamentu. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "Orihuela Costa · La Zenia · Cabo Roig",
    lead: "Dowozimy auto po całej Orihuela Costa — La Zenia, Playa Flamenca, Cabo Roig, Punta Prima i Villamartín — do hotelu, apartamentu albo willi. Biuro jest w Torrevieja, przy Calle de Pedro Lorca 114. Dowozimy też po Costa Blanca i na lotnisko w Alicante: od 7 dni dostawa na lotnisko jest bezpłatna. Fotelik jest gratis, karty nie blokujemy.",
    whereTitle: "Dostawa w Orihuela Costa",
    where: "La Zenia, Playa Flamenca, Cabo Roig, Punta Prima i Villamartín. Przywozimy auto do hotelu, apartamentu albo willi.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty — sprawdzimy dostępność.",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody do Orihuela Costa",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o Orihuela Costa",
    faqs: [
      {
        q: "Gdzie w Orihuela Costa dowozicie auto?",
        a: "Po całej Orihuela Costa: La Zenia, Playa Flamenca, Cabo Roig, Punta Prima i Villamartín, do hotelu, apartamentu albo willi.",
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
    footer: "Viktoriia Rental Car Spain · Orihuela Costa",
  },
};

export const orihuelaLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
