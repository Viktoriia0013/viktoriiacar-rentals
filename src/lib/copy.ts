export type Lang = "en" | "ru" | "ua" | "pl";

export const langs: { id: Lang; label: string; path: "/" | "/ru" | "/ua" | "/pl"; hreflang: string }[] = [
  { id: "en", label: "EN", path: "/", hreflang: "en" },
  { id: "ru", label: "RU", path: "/ru", hreflang: "ru" },
  { id: "ua", label: "UA", path: "/ua", hreflang: "uk" },
  { id: "pl", label: "PL", path: "/pl", hreflang: "pl" },
];

type Copy = {
  nav: { fleet: string; how: string; offer: string; faq: string; contact: string };
  book: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  pills: string[];
  whyTitle: string;
  why: { t: string; d: string }[];
  fleetTitle: string;
  fleetLead: string;
  from: string;
  day: string;
  onRequest: string;
  units: string;
  bookCar: string;
  howTitle: string;
  steps: { t: string; d: string }[];
  offerKicker: string;
  offerTitle: string;
  offerBody: string;
  offerPoints: string[];
  code: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  contactTitle: string;
  contactLead: string;
  office: string;
  address: string;
  hours: string;
  hoursValue: string;
  formName: string;
  formDates: string;
  formCar: string;
  formNote: string;
  formSend: string;
  reviewsTitle: string;
  reviewsBody: string;
  reviewsCta: string;
  footer: string;
  waPrefill: string;
  seoTitle: string;
  seoDescription: string;
  heroQuery?: string;
};

const sharedAddress = "C. de Pedro Lorca, 114, 03182 Torrevieja";

export const copy: Record<Lang, Copy> = {
  en: {
    nav: { fleet: "Fleet", how: "How it works", offer: "Offer", faq: "FAQ", contact: "Contact" },
    book: "Book on WhatsApp",
    heroEyebrow: "Torrevieja · Costa Blanca · Airport",
    heroTitle: "Rent. Relax. Drive the coast.",
    heroQuery: "Car rental in Torrevieja and Costa Blanca",
    heroLead: "Honest car hire with new cars, a price you can trust, and delivery anywhere on the Costa Blanca.",
    pills: ["New cars", "Free child seat", "No card blocks", "Support 24/7"],
    whyTitle: "Why guests stay with us",
    why: [
      { t: "A real fleet, not one of each", d: "Several Yaris Cross, Yaris and Lexus cars — we match the model, not a surprise substitute." },
      { t: "The price is the price", d: "No hidden fees. Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit." },
      { t: "Family-ready", d: "Child seat is free. Minimum rental is 3 days. Pay by card or cash." },
      { t: "We come to you", d: "Office in Torrevieja, delivery across Costa Blanca, and free airport delivery from 7 days." },
    ],
    fleetTitle: "The cars",
    fleetLead: "Same models you see in our WhatsApp catalog. Prices are per day, from 3 days.",
    from: "from",
    day: "/ day",
    onRequest: "price on request",
    units: "in the fleet",
    bookCar: "Ask about this car",
    howTitle: "How it works",
    steps: [
      { t: "Pick a car", d: "Choose the size that fits the trip — city, family or convertible." },
      { t: "Write to us", d: "WhatsApp or the form. We confirm dates, price and delivery point." },
      { t: "Meet the car", d: "Airport, hotel or our office. Short paperwork, keys in hand." },
      { t: "Bring it back", d: "We check the car together and return the deposit immediately." },
    ],
    offerKicker: "First rental",
    offerTitle: "10% off your first booking, from 7 days",
    offerBody: "The discount is for first-time clients who book at least 7 days. Use the code when you write to us. Child seat stays free.",
    offerPoints: ["−10% for first-time clients", "On rentals of 7 days or more", "Free child seat", "Free airport delivery from 7 days"],
    code: "VIKTORIIA10",
    faqTitle: "Questions we hear first",
    faqs: [
      { q: "What documents do I need?", a: "Send a photo of your ID card, passport and driving licence, plus your email and the address where you are staying. We prepare the rental contract and send it to you." },
      { q: "What is the minimum rental?", a: "Three days." },
      { q: "Is insurance included?", a: "Yes. Wheels, tyres and the interior are not covered." },
      { q: "Is there a mileage limit?", a: "No. There is no mileage limit." },
      { q: "How does the deposit work?", a: "Deposit €250 for first-time clients only. Returning trusted clients rent without a deposit." },
      { q: "Can I add a second driver?", a: "Yes, you are welcome to." },
      { q: "Can I rent for a month?", a: "Yes. A month, two months or a year is no problem." },
      { q: "Can you deliver the car to my hotel?", a: "Yes." },
      { q: "Can I collect the car at Alicante airport?", a: "Yes. Airport delivery is free when you book 7 days or more." },
      { q: "Which payments do you take?", a: "Credit card, debit card or cash." },
      { q: "Is a child seat included?", a: "Yes, free of charge." },
      { q: "How does fuel work?", a: "Every car is handed over with a full tank and must be returned with a full tank." },
      { q: "What age and licence do I need?", a: "Driving experience does not matter. The driver's age does. For used cars the driver must be at least 19. For new cars the driver must be at least 27. Our new cars are the Toyota Yaris, the Toyota Yaris Cross and the Toyota Proace City. The other cars are used. A driving licence from any country is accepted, including Russian, Ukrainian, Polish and British licences." },
      { q: "What does delivery cost?", a: "Delivery to Alicante airport is free when the rental is 7 days or more, and €50 when the rental is 3–6 days. Delivery to a hotel in Orihuela Costa, Guardamar or La Mata is free." },
      { q: "Is there an insurance excess?", a: "The insurance is full, with no excess. It does not cover wheels, tyres or damage to the interior." },
    ],
    contactTitle: "Write to Viktoriia",
    contactLead: "We answer on WhatsApp in English, Russian, Ukrainian and Polish.",
    office: "Office",
    address: sharedAddress,
    hours: "Hours",
    hoursValue: "Open 24 hours",
    formName: "Your name",
    formDates: "Dates",
    formCar: "Car",
    formNote: "Message",
    formSend: "Send to WhatsApp",
    reviewsTitle: "Real Google reviews",
    reviewsBody: "The office in Torrevieja is listed at 5.0 on Google. Read the reviews before you book.",
    reviewsCta: "Open Google reviews",
    footer: "Viktoriia Rental Car Spain · Torrevieja",
    waPrefill: "Hello, I would like to rent a car.",
    seoTitle: "Car rental in Torrevieja and Costa Blanca | Viktoriia Rentals",
    seoDescription: "Rent a car in Torrevieja, Costa Blanca and Alicante airport. New cars, free child seat, no card blocks, deposit returned on return. From 3 days.",
  },
  ru: {
    nav: { fleet: "Автопарк", how: "Как арендовать", offer: "Акция", faq: "Вопросы", contact: "Контакты" },
    book: "Написать в WhatsApp",
    heroEyebrow: "Торревьеха · Коста-Бланка · Аэропорт Аликанте",
    heroTitle: "Аренда авто в Торревьехе",
    heroLead: "Новые автомобили, понятная цена и доставка в любую точку Коста-Бланки, в том числе в аэропорт.",
    pills: ["Новые автомобили", "Детское кресло бесплатно", "Без блокировки карты", "На связи круглосуточно"],
    whyTitle: "Почему к нам возвращаются",
    why: [
      { t: "Несколько машин каждой модели", d: "Yaris Cross, Yaris и Lexus есть в нескольких экземплярах. Вы получаете ту модель, которую выбрали." },
      { t: "Цена без сюрпризов", d: "Скрытых платежей нет. Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога." },
      { t: "Удобно с детьми", d: "Детское кресло бесплатно. Минимальный срок аренды — 3 дня. Оплата картой или наличными." },
      { t: "Привезём автомобиль сами", d: "Офис в Торревьехе. Доставка по Коста-Бланке. В аэропорт — бесплатно при аренде от 7 дней." },
    ],
    fleetTitle: "Автомобили",
    fleetLead: "Те же модели, что в каталоге WhatsApp. Цена указана за сутки. Аренда от 3 дней.",
    from: "от",
    day: "/ сутки",
    onRequest: "цена по запросу",
    units: "в автопарке",
    bookCar: "Запросить этот автомобиль",
    howTitle: "Как проходит аренда",
    steps: [
      { t: "Выбираете автомобиль", d: "Городской, семейный или кабриолет — под вашу поездку." },
      { t: "Пишете нам", d: "В WhatsApp или через форму. Мы подтверждаем даты, цену и место выдачи." },
      { t: "Получаете ключи", d: "В аэропорту, у отеля или в офисе. Оформление занимает немного времени." },
      { t: "Возвращаете автомобиль", d: "Осматриваем его вместе и сразу возвращаем залог." },
    ],
    offerKicker: "Первая аренда",
    offerTitle: "Скидка 10% первому клиенту при аренде от 7 дней",
    offerBody: "Скидка для тех, кто арендует у нас впервые, при сроке от 7 дней. Назовите код в переписке. Детское кресло по-прежнему бесплатно.",
    offerPoints: ["Скидка 10% первому клиенту", "При аренде от 7 дней", "Детское кресло бесплатно", "Доставка в аэропорт бесплатно от 7 дней"],
    code: "VIKTORIIA10",
    faqTitle: "Частые вопросы",
    faqs: [
      { q: "Какие документы нужны для аренды?", a: "Для договора пришлите фото ID-карты, паспорта и водительского удостоверения, адрес электронной почты и адрес проживания. Мы подготовим договор и отправим его вам." },
      { q: "Какой минимальный срок аренды?", a: "3 дня." },
      { q: "Страховка включена?", a: "Да, страховка включена. Диски, шины и салон в неё не входят." },
      { q: "Есть ограничение по пробегу?", a: "Нет. Ограничений по пробегу нет." },
      { q: "Какой размер залога?", a: "Залог 250 € только для новых клиентов. Постоянные клиенты, с которыми сложились доверительные отношения, арендуют без залога." },
      { q: "Можно добавить второго водителя?", a: "Да, всегда можно." },
      { q: "Можно арендовать на месяц?", a: "Да. На месяц, на два месяца или на год — без проблем." },
      { q: "Можете привезти машину в отель?", a: "Да, можем." },
      { q: "Можно забрать автомобиль в аэропорту Аликанте?", a: "Да. При аренде от 7 дней доставка в аэропорт бесплатная." },
      { q: "Как можно оплатить?", a: "Кредитной картой, дебетовой картой или наличными." },
      { q: "Детское кресло платное?", a: "Нет, детское кресло бесплатно." },
      { q: "Как с топливом?", a: "Все автомобили выдаются только с полным баком и возвращаются с полным баком." },
      { q: "Какой возраст и какие права нужны?", a: "Стаж вождения не важен, важен возраст водителя. Для подержанных автомобилей водитель от 19 лет, для новых автомобилей от 27 лет. Новые автомобили: Toyota Yaris, Toyota Yaris Cross и Toyota Proace City. Остальные автомобили подержанные. Водительские права подходят любых стран, включая российские, украинские, польские и британские." },
      { q: "Сколько стоит доставка?", a: "Доставка в аэропорт Аликанте при аренде от 7 дней бесплатная, при аренде на 3–6 дней — 50 €. Подача автомобиля в отель в Ориуэле Коста, Гуардамаре и Ла Мате бесплатная." },
      { q: "Есть ли франшиза по страховке?", a: "Страховка полная, без франшизы. Она не покрывает только колёса, шины и повреждения салона." },
    ],
    contactTitle: "Написать Виктории",
    contactLead: "Отвечаем в WhatsApp на русском, украинском, английском и польском.",
    office: "Офис",
    address: sharedAddress,
    hours: "График",
    hoursValue: "Круглосуточно",
    formName: "Имя",
    formDates: "Даты",
    formCar: "Автомобиль",
    formNote: "Сообщение",
    formSend: "Отправить в WhatsApp",
    reviewsTitle: "Отзывы в Google",
    reviewsBody: "Офис в Торревьехе оценён на 5.0. Прочитайте отзывы перед бронированием.",
    reviewsCta: "Открыть отзывы в Google",
    footer: "Viktoriia Rental Car Spain · Торревьеха",
    waPrefill: "Здравствуйте, хочу арендовать автомобиль.",
    seoTitle: "Аренда авто в Торревьехе и на Коста-Бланке | Viktoriia Rentals",
    seoDescription: "Аренда автомобиля в Торревьехе, на Коста-Бланке и в аэропорту Аликанте. Новые авто, детское кресло бесплатно, без блокировки карты. Залог возвращаем сразу.",
  },
  ua: {
    nav: { fleet: "Автопарк", how: "Як це працює", offer: "Акція", faq: "Питання", contact: "Контакти" },
    book: "Написати в WhatsApp",
    heroEyebrow: "Торрев'єха · Коста-Бланка · Аеропорт",
    heroTitle: "Орендуй. Відпочинь. Їдь до моря.",
    heroQuery: "Оренда авто в Торрев'єсі та на Коста-Бланці",
    heroLead: "Чесна оренда: нові авто, зрозуміла ціна і доставка в будь-яку точку Коста-Бланки.",
    pills: ["Нові авто", "Дитяче крісло безкоштовно", "Без блокувань", "На зв'язку 24/7"],
    whyTitle: "Чому повертаються",
    why: [
      { t: "Не одна машина «для фото»", d: "Yaris Cross, Yaris і Lexus — по кілька штук. Ви отримуєте обрану модель." },
      { t: "Ціна без сюрпризів", d: "Прихованих платежів немає. Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави." },
      { t: "Для родини", d: "Дитяче крісло безкоштовно. Мінімум 3 дні. Картка або готівка." },
      { t: "Привеземо самі", d: "Офіс у Торрев'єсі, доставка по Коста-Бланці, в аеропорт безкоштовно від 7 днів." },
    ],
    fleetTitle: "Автомобілі",
    fleetLead: "Ті самі моделі, що в каталозі WhatsApp. Ціна за добу, оренда від 3 днів.",
    from: "від",
    day: "/ доба",
    onRequest: "ціна за запитом",
    units: "у парку",
    bookCar: "Запитати це авто",
    howTitle: "Як це відбувається",
    steps: [
      { t: "Обираєте авто", d: "Міське, сімейне чи кабріолет — під вашу поїздку." },
      { t: "Пишете нам", d: "WhatsApp або форма. Підтверджуємо дати, ціну і місце видачі." },
      { t: "Отримуєте ключі", d: "Аеропорт, готель або офіс. Коротке оформлення." },
      { t: "Повертаєте авто", d: "Оглядаємо разом і одразу віддаємо заставу." },
    ],
    offerKicker: "Перша оренда",
    offerTitle: "Знижка 10% першому клієнту при оренді від 7 днів",
    offerBody: "Знижка для тих, хто орендує вперше, при терміні від 7 днів. Назвіть код у листуванні. Дитяче крісло лишається безкоштовним.",
    offerPoints: ["Знижка 10% першому клієнту", "При оренді від 7 днів", "Дитяче крісло безкоштовно", "Доставка в аеропорт безкоштовно від 7 днів"],
    code: "VIKTORIIA10",
    faqTitle: "Коротко про головне",
    faqs: [
      { q: "Які документи потрібні?", a: "Для договору надішліть фото ID-картки, паспорта і водійського посвідчення, електронну пошту та адресу проживання. Ми підготуємо договір і надішлемо його вам." },
      { q: "Який мінімальний термін?", a: "3 дні." },
      { q: "Страховка включена?", a: "Так. Диски, шини та салон до неї не входять." },
      { q: "Є обмеження пробігу?", a: "Ні. Обмежень пробігу немає." },
      { q: "Який розмір застави?", a: "Застава 250 € лише для нових клієнтів. Постійні клієнти, з якими склалися довірливі стосунки, орендують без застави." },
      { q: "Можна додати другого водія?", a: "Так, завжди можна." },
      { q: "Можна орендувати на місяць?", a: "Так. На місяць, на два місяці або на рік — без проблем." },
      { q: "Можете привезти авто в готель?", a: "Так, можемо." },
      { q: "Можна забрати авто в аеропорту Аліканте?", a: "Так. Від 7 днів доставка в аеропорт безкоштовна." },
      { q: "Чим можна платити?", a: "Кредитною карткою, дебетовою або готівкою." },
      { q: "Дитяче крісло платне?", a: "Ні, дитяче крісло безкоштовно." },
      { q: "Як з паливом?", a: "Усі автомобілі видаються лише з повним баком і повертаються з повним баком." },
      { q: "Який вік і які права потрібні?", a: "Стаж водіння не важливий, важливий вік водія. Для вживаних автомобілів водій від 19 років, для нових автомобілів від 27 років. Нові автомобілі: Toyota Yaris, Toyota Yaris Cross і Toyota Proace City. Решта автомобілів вживані. Водійські права підходять будь-яких країн, включно з російськими, українськими, польськими та британськими." },
      { q: "Скільки коштує доставка?", a: "Доставка в аеропорт Аліканте при оренді від 7 днів безкоштовна, при оренді на 3–6 днів — 50 €. Подача автомобіля в готель в Оріуелі Коста, Гуардамарі та Ла Маті безкоштовна." },
      { q: "Чи є франшиза за страховкою?", a: "Страховка повна, без франшизи. Вона не покриває лише колеса, шини та пошкодження салону." },
    ],
    contactTitle: "Написати Вікторії",
    contactLead: "Відповідаємо в WhatsApp українською, російською, англійською та польською.",
    office: "Офіс",
    address: sharedAddress,
    hours: "Режим",
    hoursValue: "Цілодобово",
    formName: "Ім'я",
    formDates: "Дати",
    formCar: "Автомобіль",
    formNote: "Повідомлення",
    formSend: "Надіслати в WhatsApp",
    reviewsTitle: "Живі відгуки в Google",
    reviewsBody: "Точка в Торрев'єсі має оцінку 5.0. Прочитайте відгуки до броні.",
    reviewsCta: "Відкрити відгуки Google",
    footer: "Viktoriia Rental Car Spain · Торрев'єха",
    waPrefill: "Добрий день, хочу орендувати автомобіль.",
    seoTitle: "Оренда авто в Торрев'єсі та на Коста-Бланці | Viktoriia Rentals",
    seoDescription: "Оренда автомобіля в Торрев'єсі, на Коста-Бланці та в аеропорту Аліканте. Нові авто, дитяче крісло безкоштовно, без блокування картки.",
  },
  pl: {
    nav: { fleet: "Flota", how: "Jak to działa", offer: "Oferta", faq: "FAQ", contact: "Kontakt" },
    book: "Napisz na WhatsApp",
    heroEyebrow: "Torrevieja · Costa Blanca · Lotnisko",
    heroTitle: "Wypożycz. Odpocznij. Jedź nad morze.",
    heroQuery: "Wynajem aut w Torrevieja i na Costa Blanca",
    heroLead: "Uczciwy wynajem: nowe auta, jasna cena i dostawa w dowolne miejsce na Costa Blanca.",
    pills: ["Nowe auta", "Fotelik gratis", "Bez blokad karty", "Kontakt 24/7"],
    whyTitle: "Dlaczego wracają",
    why: [
      { t: "Nie jedno auto „do zdjęcia”", d: "Kilka Yaris Cross, Yaris i Lexusów. Dostajesz wybrany model." },
      { t: "Cena bez niespodzianek", d: "Bez ukrytych opłat. Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji." },
      { t: "Dla rodziny", d: "Fotelik dziecięcy gratis. Minimum 3 dni. Karta albo gotówka." },
      { t: "Przywozimy sami", d: "Biuro w Torrevieja, dostawa na Costa Blanca, na lotnisko gratis od 7 dni." },
    ],
    fleetTitle: "Samochody",
    fleetLead: "Te same modele co w katalogu WhatsApp. Cena za dobę, wynajem od 3 dni.",
    from: "od",
    day: "/ doba",
    onRequest: "cena na zapytanie",
    units: "we flocie",
    bookCar: "Zapytaj o to auto",
    howTitle: "Jak to wygląda",
    steps: [
      { t: "Wybierasz auto", d: "Miejskie, rodzinne albo kabriolet — pod podróż." },
      { t: "Piszesz do nas", d: "WhatsApp albo formularz. Potwierdzamy daty, cenę i miejsce odbioru." },
      { t: "Bierzesz kluczyki", d: "Lotnisko, hotel albo biuro. Krótka formalność." },
      { t: "Oddajesz auto", d: "Oglądamy razem i od razu zwracamy kaucję." },
    ],
    offerKicker: "Pierwszy wynajem",
    offerTitle: "−10% dla pierwszego klienta przy wynajmie od 7 dni",
    offerBody: "Zniżka jest dla osób, które wynajmują u nas pierwszy raz, przy wynajmie od 7 dni. Podaj kod w wiadomości. Fotelik zostaje gratis.",
    offerPoints: ["−10% dla pierwszego klienta", "Przy wynajmie od 7 dni", "Fotelik dziecięcy gratis", "Dostawa na lotnisko gratis od 7 dni"],
    code: "VIKTORIIA10",
    faqTitle: "Najczęstsze pytania",
    faqs: [
      { q: "Jakie dokumenty są potrzebne?", a: "Do umowy wyślij zdjęcie dowodu, paszportu i prawa jazdy, e-mail oraz adres pobytu. Przygotujemy umowę i wyślemy ją do Ciebie." },
      { q: "Jaki jest minimalny okres?", a: "3 dni." },
      { q: "Czy ubezpieczenie jest w cenie?", a: "Tak. Felgi, opony i wnętrze nie są objęte." },
      { q: "Czy jest limit kilometrów?", a: "Nie. Limitu kilometrów nie ma." },
      { q: "Jaka jest kaucja?", a: "Kaucja 250 € tylko dla nowych klientów. Stali zaufani klienci wynajmują bez kaucji." },
      { q: "Czy mogę dodać drugiego kierowcę?", a: "Tak, zawsze można." },
      { q: "Czy mogę wynająć na miesiąc?", a: "Tak. Miesiąc, dwa miesiące albo rok — bez problemu." },
      { q: "Czy dowieziecie auto do hotelu?", a: "Tak." },
      { q: "Czy mogę odebrać auto na lotnisku w Alicante?", a: "Tak. Od 7 dni dostawa na lotnisko jest bezpłatna." },
      { q: "Jakie płatności?", a: "Karta kredytowa, debetowa albo gotówka." },
      { q: "Czy fotelik jest płatny?", a: "Nie, fotelik jest bezpłatny." },
      { q: "Jak z paliwem?", a: "Każdy samochód wydajemy tylko z pełnym bakiem i odbieramy z pełnym bakiem." },
      { q: "Jaki wiek i jakie prawo jazdy?", a: "Staż za kierownicą nie ma znaczenia, liczy się wiek kierowcy. Do samochodów używanych kierowca od 19 lat, do nowych od 27 lat. Nowe samochody to Toyota Yaris, Toyota Yaris Cross i Toyota Proace City. Pozostałe samochody są używane. Przyjmujemy prawo jazdy z dowolnego kraju, w tym rosyjskie, ukraińskie, polskie i brytyjskie." },
      { q: "Ile kosztuje dostawa?", a: "Dostawa na lotnisko w Alicante jest bezpłatna przy wynajmie od 7 dni, a przy wynajmie na 3–6 dni kosztuje 50 €. Podstawienie samochodu do hotelu w Orihuela Costa, Guardamar i La Mata jest bezpłatne." },
      { q: "Czy jest udział własny w ubezpieczeniu?", a: "Ubezpieczenie jest pełne, bez udziału własnego. Nie obejmuje tylko kół, opon i uszkodzeń wnętrza." },
    ],
    contactTitle: "Napisz do Viktorii",
    contactLead: "Odpowiadamy na WhatsApp po polsku, angielsku, rosyjsku i ukraińsku.",
    office: "Biuro",
    address: sharedAddress,
    hours: "Godziny",
    hoursValue: "Całodobowo",
    formName: "Imię",
    formDates: "Daty",
    formCar: "Auto",
    formNote: "Wiadomość",
    formSend: "Wyślij na WhatsApp",
    reviewsTitle: "Prawdziwe opinie w Google",
    reviewsBody: "Punkt w Torrevieja ma ocenę 5.0. Przeczytaj opinie przed rezerwacją.",
    reviewsCta: "Otwórz opinie Google",
    footer: "Viktoriia Rental Car Spain · Torrevieja",
    waPrefill: "Dzień dobry, chcę wynająć samochód.",
    seoTitle: "Wynajem aut w Torrevieja i na Costa Blanca | Viktoriia Rentals",
    seoDescription: "Wynajem samochodu w Torrevieja, na Costa Blanca i na lotnisku Alicante. Nowe auta, fotelik gratis, bez blokady karty, kaucja od razu przy zwrocie.",
  },
};

export const fleet = [
  { id: "yaris-cross", img: "/cars/yaris-cross.png", price: "40–45", count: "10", tag: { en: "Most booked", ru: "Чаще всего", ua: "Найчастіше", pl: "Najczęściej" }, name: "Toyota Yaris Cross" },
  { id: "yaris-cross-grey", img: "/cars/yaris-cross-grey.png", price: "40–45", count: "10", tag: { en: "Most booked", ru: "Чаще всего", ua: "Найчастіше", pl: "Najczęściej" }, name: "Toyota Yaris Cross" },
  { id: "yaris", img: "/cars/yaris.png", price: "30–35", count: "5", tag: { en: "City", ru: "Город", ua: "Місто", pl: "Miasto" }, name: "Toyota Yaris" },
  { id: "lexus", img: "/cars/lexus.png", price: "35–40", count: "3", tag: { en: "Premium", ru: "Премиум", ua: "Преміум", pl: "Premium" }, name: "Lexus CT 200h" },
  { id: "lexus-white", img: "/cars/lexus-white.png", price: "35–40", count: "3", tag: { en: "Premium", ru: "Премиум", ua: "Преміум", pl: "Premium" }, name: "Lexus CT 200h" },
  { id: "proace", img: "/cars/proace.png", price: "55–70", count: "2", tag: { en: "Space", ru: "Багаж", ua: "Багаж", pl: "Bagaż" }, name: "Toyota Proace City" },
  { id: "c4", img: "/cars/c4.png", price: "50–55", count: "2", tag: { en: "7 seats", ru: "7 мест", ua: "7 місць", pl: "7 miejsc" }, name: "Citroën C4 · 7 seats" },
  { id: "c4-hatch", img: "/cars/c4-hatch.jpg", price: "25–30", count: "1", tag: { en: "City", ru: "Город", ua: "Місто", pl: "Miasto" }, name: "Citroën C4" },
  { id: "fiat", img: "/cars/fiat.jpg", price: "30–35", count: "2", tag: { en: "Compact", ru: "Компакт", ua: "Компакт", pl: "Kompakt" }, name: "Fiat 500" },
  { id: "cabrio", img: "/cars/cabrio.png", price: "", count: "1", tag: { en: "Open top", ru: "Кабриолет", ua: "Кабріолет", pl: "Kabriolet" }, name: "Renault Megane Cabrio" },
  { id: "cruze", img: "/cars/cruze.png", price: "35–40", count: "2", tag: { en: "Sedan", ru: "Седан", ua: "Седан", pl: "Sedan" }, name: "Chevrolet Cruze" },
];

export const WA = "34603984653";
export const MAPS = "https://maps.app.goo.gl/EvxVidQft7fzR8rh9";
export const EMAIL = "viktoriiarental@gmail.com";
