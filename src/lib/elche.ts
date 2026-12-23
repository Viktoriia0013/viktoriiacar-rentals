import type { Lang } from "@/lib/copy";

export const elchePaths: Record<Lang, string> = {
  en: "/en/car-rental-elche",
  ru: "/ru/arenda-avto-elche",
  ua: "/ua/orenda-avto-elche",
  pl: "/pl/wynajem-samochodow-elche",
};

type ElcheCopy = {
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

export const elcheCopy: Record<Lang, ElcheCopy> = {
  en: {
    h1: "Car Rental in Elche",
    title: "Car Rental Elche from €25/day | Viktoriia Rental Car",
    description:
      "Car rental in Elche from €25 a day. We deliver the car across Elche. Deposit €250 for first-time clients only.",
    eyebrow: "Elche · Arenales del Sol · Santa Pola",
    lead: "We deliver the car across Elche and nearby — Arenales del Sol, Santa Pola and Gran Alacant — to a hotel, apartment or house. Our office is in Torrevieja, at Calle de Pedro Lorca 114. Elche is close to Alicante Airport: we meet you there, and airport delivery is free when the rental is 7 days or more. We also deliver along the Costa Blanca. The child seat is free, and we do not block your card.",
    whereTitle: "Delivery in Elche",
    where: "Elche, Arenales del Sol, Santa Pola and Gran Alacant. We bring the car to the hotel, apartment or house.",
    priceNote: "The price per day depends on the number of rental days. Rates on this page start from €25 a day.",
    deposit: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit.",
    availability: "Write your dates — we will check availability.",
    whatsapp: "WhatsApp",
    fleetTitle: "Cars for Elche",
    fleetLead: "Same cars as on the homepage. The daily price depends on how many days you book.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    faqTitle: "Elche questions",
    faqs: [
      {
        q: "Where in Elche do you deliver the car?",
        a: "Across Elche and nearby: Arenales del Sol, Santa Pola and Gran Alacant, to a hotel, apartment or house.",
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
    footer: "Viktoriia Rental Car Spain · Elche",
  },
  ru: {
    h1: "Аренда авто в Эльче",
    title: "Аренда авто в Эльче от 25 €/сутки | Viktoriia Rental Car",
    description:
      "Аренда авто в Эльче (Elche) от 25 € в сутки. Доставляем машину по Эльче. Залог 250 € только для новых клиентов.",
    eyebrow: "Эльче · Arenales del Sol · Santa Pola",
    lead: "Доставляем автомобиль по Эльче и рядом — Arenales del Sol, Santa Pola и Gran Alacant — к отелю, апартаментам или дому. Офис в Торревьехе, Calle de Pedro Lorca 114. Эльче рядом с аэропортом Аликанте: встречаем там, при аренде от 7 дней доставка в аэропорт бесплатная. Также привозим машину по Коста-Бланке. Детское кресло бесплатно, карту не блокируем.",
    whereTitle: "Доставка по Эльче",
    where: "Elche, Arenales del Sol, Santa Pola и Gran Alacant. Привозим автомобиль к отелю, апартаментам или дому.",
    priceNote: "Цена за сутки зависит от количества дней аренды. На этой странице стоимость начинается от 25 € в сутки.",
    deposit: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога.",
    availability: "Напишите ваши даты — проверим наличие.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобили для Эльче",
    fleetLead: "Те же машины, что на главной. Цена за сутки зависит от количества дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    faqTitle: "Вопросы про Эльче",
    faqs: [
      {
        q: "Куда в Эльче доставляете машину?",
        a: "По Эльче и рядом: Arenales del Sol, Santa Pola и Gran Alacant, к отелю, апартаментам или дому.",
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
    footer: "Viktoriia Rental Car Spain · Эльче",
  },
  ua: {
    h1: "Оренда авто в Ельче",
    title: "Оренда авто в Ельче від 25 €/добу | Viktoriia Rental Car",
    description:
      "Оренда авто в Ельче (Elche) від 25 € за добу. Доставляємо авто по Ельче. Застава 250 € лише для нових клієнтів.",
    eyebrow: "Ельче · Arenales del Sol · Santa Pola",
    lead: "Доставляємо авто Ельче і поруч — Arenales del Sol, Santa Pola і Gran Alacant — до готелю, апартаментів або будинку. Офіс у Торрев'єсі, Calle de Pedro Lorca 114. Ельче поруч з аеропортом Аліканте: зустрічаємо там, від 7 днів доставка в аеропорт безкоштовна. Також привозимо авто Коста-Бланкою. Дитяче крісло безкоштовно, картку не блокуємо.",
    whereTitle: "Доставка Ельче",
    where: "Elche, Arenales del Sol, Santa Pola і Gran Alacant. Привозимо авто до готелю, апартаментів або будинку.",
    priceNote: "Ціна за добу залежить від кількості днів оренди. На цій сторінці вартість починається від 25 € за добу.",
    deposit: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави.",
    availability: "Напишіть ваші дати — перевіримо наявність.",
    whatsapp: "WhatsApp",
    fleetTitle: "Автомобілі для Ельче",
    fleetLead: "Ті самі авто, що на головній. Ціна за добу залежить від кількості днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    faqTitle: "Питання про Ельче",
    faqs: [
      {
        q: "Куди в Ельче доставляєте авто?",
        a: "Ельче і поруч: Arenales del Sol, Santa Pola і Gran Alacant, до готелю, апартаментів або будинку.",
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
    footer: "Viktoriia Rental Car Spain · Ельче",
  },
  pl: {
    h1: "Wynajem samochodów w Elche",
    title: "Wynajem samochodów Elche od 25 €/dzień | Viktoriia Rental Car",
    description:
      "Wynajem samochodów w Elche od 25 € za dzień. Dowozimy auto po Elche. Kaucja 250 € tylko dla nowych klientów.",
    eyebrow: "Elche · Arenales del Sol · Santa Pola",
    lead: "Dowozimy auto po Elche i w okolicy — Arenales del Sol, Santa Pola i Gran Alacant — do hotelu, apartamentu albo domu. Biuro jest w Torrevieja, przy Calle de Pedro Lorca 114. Elche jest blisko lotniska w Alicante: spotykamy tam, a od 7 dni dostawa na lotnisko jest bezpłatna. Dowozimy też po Costa Blanca. Fotelik jest gratis, karty nie blokujemy.",
    whereTitle: "Dostawa w Elche",
    where: "Elche, Arenales del Sol, Santa Pola i Gran Alacant. Przywozimy auto do hotelu, apartamentu albo domu.",
    priceNote: "Cena za dobę zależy od liczby dni wynajmu. Na tej stronie ceny zaczynają się od 25 € za dzień.",
    deposit: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji.",
    availability: "Napisz swoje daty — sprawdzimy dostępność.",
    whatsapp: "WhatsApp",
    fleetTitle: "Samochody do Elche",
    fleetLead: "Te same auta co na stronie głównej. Cena za dobę zależy od liczby dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    faqTitle: "Pytania o Elche",
    faqs: [
      {
        q: "Gdzie w Elche dowozicie auto?",
        a: "Po Elche i w okolicy: Arenales del Sol, Santa Pola i Gran Alacant, do hotelu, apartamentu albo domu.",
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
    footer: "Viktoriia Rental Car Spain · Elche",
  },
};

export const elcheLangs: { id: Lang; label: string; hreflang: string }[] = [
  { id: "en", label: "EN", hreflang: "en" },
  { id: "ru", label: "RU", hreflang: "ru" },
  { id: "ua", label: "UA", hreflang: "uk" },
  { id: "pl", label: "PL", hreflang: "pl" },
];
