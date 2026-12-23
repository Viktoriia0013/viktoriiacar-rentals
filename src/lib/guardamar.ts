import type { Lang } from "@/lib/copy";

export const guardamarPaths: Record<Lang, string> = {
  en: "/en/car-rental-guardamar",
  ru: "/ru/arenda-avto-gvardamar",
  ua: "/ua/orenda-avto-gvardamar",
  pl: "/pl/wynajem-samochodow-guardamar",
};

type GuardamarCopy = {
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

export const guardamarCopy: Record<Lang, GuardamarCopy> = {
  en: {
    h1: "Car Rental in Guardamar del Segura",
    title: "Car Rental Guardamar from €25/day | Viktoriia Rental Car",
    description:
      "Car rental in Guardamar del Segura from €25 a day. We deliver the car to your hotel or apartment. Deposit €250 for first-time clients only.",
    eyebrow: "Guardamar del Segura · El Raso · La Mata",
    lead: "We deliver the car in Guardamar del Segura and nearby — El Raso, Ciudad Quesada and La Mata — to a hotel, apartment or villa. Our office is in Torrevieja, at Calle de Pedro Lorca 114. We also deliver along the Costa Blanca and to Alicante Airport, free when the rental is 7 days or more. The child seat is free, and we do not block your card.",
    whereTitle: "Delivery in Guardamar",
    where: "Guardamar del Segura, El Raso, Ciudad Quesada and La Mata. We bring the car to the hotel, apartment or villa.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates — we will check availability.",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars for Guardamar",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "Guardamar questions",
    faqs: [
      {
        q: "Where in Guardamar do you deliver the car?",
        a: "In Guardamar del Segura and nearby: El Raso, Ciudad Quesada and La Mata, to a hotel, apartment or villa.",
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
    footer: "Viktoriia Rental Car Spain · Guardamar del Segura",
  },
  ru: {
    h1: "Аренда авто в Гуардамаре",
    title: "Аренда авто в Гуардамаре от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в Гуардамаре, Guardamar del Segura, от 25 € в сутки. Привезём машину к отелю или апартаментам. Залог 250 € только для новых клиентов.",
    eyebrow: "Гуардамар · El Raso · La Mata",
    lead: "Доставляем автомобиль по Гуардамару и рядом — El Raso, Ciudad Quesada и La Mata — к отелю, апартаментам или вилле. Офис в Торревьехе, Calle de Pedro Lorca 114. Также привозим машину по Коста-Бланке и в аэропорт Аликанте: от 7 дней доставка в аэропорт бесплатная. Детское кресло бесплатно, карту не блокируем.",
    whereTitle: "Доставка по Гуардамару",
    where: "Guardamar del Segura, El Raso, Ciudad Quesada и La Mata. Привозим автомобиль к отелю, апартаментам или вилле.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты — проверим наличие.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили для Гуардамара",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про Гуардамар",
    faqs: [
      {
        q: "Куда в Гуардамаре доставляете машину?",
        a: "По Гуардамару и рядом: El Raso, Ciudad Quesada и La Mata, к отелю, апартаментам или вилле.",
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
    footer: "Viktoriia Rental Car Spain · Гуардамар",
  },
  ua: {
    h1: "Оренда авто в Ґвардамарі",
    title: "Оренда авто в Ґвардамарі від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в Ґвардамарі, Guardamar del Segura, від 25 € за добу. Привеземо авто до готелю або апартаментів. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Ґвардамар · El Raso · La Mata",
    lead: "Доставляємо авто Ґвардамаром і поруч — El Raso, Ciudad Quesada і La Mata — до готелю, апартаментів або вілли. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Також привозимо авто Коста-Бланкою і в аеропорт Аліканте: від 7 днів доставка в аеропорт безкоштовна. Дитяче крісло безкоштовно, картку не блокуємо.",
    whereTitle: "Доставка Ґвардамаром",
    where: "Guardamar del Segura, El Raso, Ciudad Quesada і La Mata. Привозимо авто до готелю, апартаментів або вілли.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати — перевіримо наявність.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі для Ґвардамара",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про Ґвардамар",
    faqs: [
      {
        q: "Куди в Ґвардамарі доставляєте авто?",
        a: "Ґвардамаром і поруч: El Raso, Ciudad Quesada і La Mata, до готелю, апартаментів або вілли.",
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
    footer: "Viktoriia Rental Car Spain · Ґвардамар",
  },
  pl: {
    h1: "Wynajem samochodów w Guardamar del Segura",
    title: "Wynajem samochodów Guardamar od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów w Guardamar del Segura od 25 € za dzień. Dowozimy auto do hotelu lub apartamentu. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "Guardamar del Segura · El Raso · La Mata",
    lead: "Dowozimy auto po Guardamar del Segura i w okolicy — El Raso, Ciudad Quesada i La Mata — do hotelu, apartamentu albo willi. Biuro jest w Torrevieja, przy Calle de Pedro Lorca 114. Dowozimy też po Costa Blanca i na lotnisko w Alicante: od 7 dni dostawa na lotnisko jest bezpłatna. Fotelik jest gratis, karty nie blokujemy.",
    whereTitle: "Dostawa w Guardamar",
    where: "Guardamar del Segura, El Raso, Ciudad Quesada i La Mata. Przywozimy auto do hotelu, apartamentu albo willi.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty — sprawdzimy dostępność.",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody do Guardamar",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o Guardamar",
    faqs: [
      {
        q: "Gdzie w Guardamar dowozicie auto?",
        a: "W Guardamar del Segura i w okolicy: El Raso, Ciudad Quesada i La Mata, do hotelu, apartamentu albo willi.",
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
    footer: "Viktoriia Rental Car Spain · Guardamar del Segura",
  },
};

export const guardamarLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
