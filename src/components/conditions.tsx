import type { Lang } from "@/lib/copy";

const conditions: Record<Lang, { title: string; items: { t: string; d: string }[] }> = {
  en: {
    title: "Rental conditions",
    items: [
      { t: "Fuel", d: "Every car is handed over with a full tank and must be returned with a full tank." },
      { t: "Driver", d: "Driving experience does not matter. The driver's age does. For used cars the driver must be at least 19. For new cars the driver must be at least 27. Our new cars are the Toyota Yaris, the Toyota Yaris Cross and the Toyota Proace City. The other cars are used. A driving licence from any country is accepted, including Russian, Ukrainian, Polish and British licences." },
      { t: "Delivery", d: "Delivery to Alicante airport is free when the rental is 7 days or more, and €50 when the rental is 3–6 days. Delivery to a hotel in Orihuela Costa, Guardamar or La Mata is free." },
      { t: "Insurance", d: "The insurance is full, with no excess. It does not cover wheels, tyres or damage to the interior." },
    ],
  },
  ru: {
    title: "Условия аренды",
    items: [
      { t: "Топливо", d: "Все автомобили выдаются только с полным баком и возвращаются с полным баком." },
      { t: "Водитель", d: "Стаж вождения не важен, важен возраст водителя. Для подержанных автомобилей водитель от 19 лет, для новых автомобилей от 27 лет. Новые автомобили: Toyota Yaris, Toyota Yaris Cross и Toyota Proace City. Остальные автомобили подержанные. Водительские права подходят любых стран, включая российские, украинские, польские и британские." },
      { t: "Доставка", d: "Доставка в аэропорт Аликанте при аренде от 7 дней бесплатная, при аренде на 3–6 дней — 50 €. Подача автомобиля в отель в Ориуэле Коста, Гуардамаре и Ла Мате бесплатная." },
      { t: "Страховка", d: "Страховка полная, без франшизы. Она не покрывает только колёса, шины и повреждения салона." },
    ],
  },
  ua: {
    title: "Умови оренди",
    items: [
      { t: "Паливо", d: "Усі автомобілі видаються лише з повним баком і повертаються з повним баком." },
      { t: "Водій", d: "Стаж водіння не важливий, важливий вік водія. Для вживаних автомобілів водій від 19 років, для нових автомобілів від 27 років. Нові автомобілі: Toyota Yaris, Toyota Yaris Cross і Toyota Proace City. Решта автомобілів вживані. Водійські права підходять будь-яких країн, включно з російськими, українськими, польськими та британськими." },
      { t: "Доставка", d: "Доставка в аеропорт Аліканте при оренді від 7 днів безкоштовна, при оренді на 3–6 днів — 50 €. Подача автомобіля в готель в Оріуелі Коста, Гуардамарі та Ла Маті безкоштовна." },
      { t: "Страховка", d: "Страховка повна, без франшизи. Вона не покриває лише колеса, шини та пошкодження салону." },
    ],
  },
  pl: {
    title: "Warunki wynajmu",
    items: [
      { t: "Paliwo", d: "Każdy samochód wydajemy tylko z pełnym bakiem i odbieramy z pełnym bakiem." },
      { t: "Kierowca", d: "Staż za kierownicą nie ma znaczenia, liczy się wiek kierowcy. Do samochodów używanych kierowca od 19 lat, do nowych od 27 lat. Nowe samochody to Toyota Yaris, Toyota Yaris Cross i Toyota Proace City. Pozostałe samochody są używane. Przyjmujemy prawo jazdy z dowolnego kraju, w tym rosyjskie, ukraińskie, polskie i brytyjskie." },
      { t: "Dostawa", d: "Dostawa na lotnisko w Alicante jest bezpłatna przy wynajmie od 7 dni, a przy wynajmie na 3–6 dni kosztuje 50 €. Podstawienie samochodu do hotelu w Orihuela Costa, Guardamar i La Mata jest bezpłatne." },
      { t: "Ubezpieczenie", d: "Ubezpieczenie jest pełne, bez udziału własnego. Nie obejmuje tylko kół, opon i uszkodzeń wnętrza." },
    ],
  },
};

export function Conditions({ lang }: { lang: Lang }) {
  const t = conditions[lang];
  return (
    <section className="mx-auto max-w-6xl px-4 pb-4">
      <div className="rounded-[1.25rem] border border-line bg-paper p-6">
        <h2 className="font-display text-3xl text-navy">{t.title}</h2>
        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          {t.items.map((item) => (
            <div key={item.t}>
              <dt className="font-medium text-navy">{item.t}</dt>
              <dd className="text-muted">{item.d}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
