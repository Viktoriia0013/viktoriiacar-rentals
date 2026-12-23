import { useState } from "react";
import { blogIndexPaths, blogNav } from "@/lib/blog";
import { copy, EMAIL, fleet, langs, MAPS, type Lang } from "@/lib/copy";
import { structuredData } from "@/lib/seo";
import { cityCopy, cityPaths } from "@/lib/torrevieja";
import { airportCopy, airportPaths } from "@/lib/airport";
import { orihuelaCopy, orihuelaPaths } from "@/lib/orihuela";
import { guardamarCopy, guardamarPaths } from "@/lib/guardamar";
import { lamataCopy, lamataPaths } from "@/lib/lamata";
import { elcheCopy, elchePaths } from "@/lib/elche";
import { alicanteCopy, alicantePaths } from "@/lib/alicante";

export function HomePage({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [dates, setDates] = useState("");
  const [car, setCar] = useState(fleet[0].name);
  const [note, setNote] = useState("");
  const t = copy[lang];
  const waLink = "https://wa.me/34603984653";

  return (
    <div className="min-h-screen bg-sand text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(lang)) }} />
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}
        >
          <a href="#top" className="flex items-center gap-3">
            <img src="/cars/logo.jpg" alt="Viktoriia Rentals" className="h-11 w-11 rounded-full object-cover" />
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-wide">Viktoriia</span>
              <span className="block text-xs uppercase tracking-[0.18em] text-muted">Rentals</span>
            </span>
          </a>
          <nav aria-label="Sections" className="hidden items-center gap-5 text-sm text-muted md:flex">
            <a href="#fleet" className="hover:text-ink">{t.nav.fleet}</a>
            <a href="#how" className="hover:text-ink">{t.nav.how}</a>
            <a href="#offer" className="hover:text-ink">{t.nav.offer}</a>
            <a href="#faq" className="hover:text-ink">{t.nav.faq}</a>
            <a href="#contact" className="hover:text-ink">{t.nav.contact}</a>
          </nav>
          <table align="right" cellPadding={0} cellSpacing={0} style={{ width: "auto", marginLeft: "auto" }}>
            <tbody>
              <tr>
                <td>
                  <nav aria-label="Languages">
                  <table className="lang-table" cellPadding={0} cellSpacing={6}>
                    <tbody>
                      <tr>
                        {langs.map((item) => {
                          const on = lang === item.id;
                          return (
                            <td
                              key={item.id}
                              bgColor={on ? "#0e2744" : "#fffdf9"}
                              style={{ background: on ? "#0e2744" : "#fffdf9", border: on ? "1px solid #0e2744" : "1px solid #e4dccf", borderRadius: 999 }}
                            >
                              <a
                                href={item.path}
                                hrefLang={item.hreflang}
                                aria-current={on ? "page" : undefined}
                                style={{ display: "block", padding: "8px 12px", minWidth: 42, textAlign: "center", textDecoration: "none", fontSize: 12, fontWeight: 600, lineHeight: 1, color: on ? "#fffdf9" : "#5c6675" }}
                              >
                                {item.label}
                              </a>
                            </td>
                          );
                        })}
                      </tr>
                    </tbody>
                  </table>
                  </nav>
                </td>
                <td style={{ paddingLeft: 8 }}>
                  <a href={waLink} className="hidden min-h-11 items-center rounded-full bg-gold px-4 text-sm font-medium text-navy sm:inline-flex">
                    {t.book}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">{t.heroEyebrow}</p>
            <h1 className="mt-3 font-display text-5xl leading-[1.05] text-navy md:text-6xl">
              <span className="block">{t.heroTitle}</span>
              {t.heroQuery ? <span className="mt-3 block max-w-xl font-sans text-lg font-medium leading-snug tracking-normal md:text-xl">{t.heroQuery}</span> : null}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{t.heroLead}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {t.pills.map((pill) => (
                <span key={pill} className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm">{pill}</span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink} className="inline-flex min-h-12 items-center rounded-full bg-navy px-5 text-paper">{t.book}</a>
              <a href="#fleet" className="inline-flex min-h-12 items-center rounded-full border border-navy px-5 text-navy">{t.nav.fleet}</a>
            </div>
          </div>
          <div className="overflow-hidden rounded-[1.6rem] shadow-[0_20px_50px_rgba(14,39,68,0.18)]">
            <img
              src="/cars/web/hero-512.webp"
              srcSet="/cars/web/hero-320.webp 320w, /cars/web/hero-512.webp 512w"
              sizes="(min-width: 768px) 560px, 92vw"
              alt="Viktoriia Rentals Car Spain at the airport"
              width={512}
              height={512}
              fetchPriority="high"
              decoding="async"
              className="aspect-square w-full bg-sand object-contain md:aspect-[4/3]"
            />
          </div>
        </section>

        <section aria-labelledby="why-title" className="bg-navy text-paper">
          <h2 id="why-title" className="sr-only">{t.whyTitle}</h2>
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-4">
            {t.why.map((item) => (
              <article key={item.t}>
                <h3 className="font-display text-2xl">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand/80">{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="fleet" className="mx-auto max-w-6xl px-4 py-14">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl text-navy">{t.fleetTitle}</h2>
            <p className="mt-3 text-muted">{t.fleetLead}</p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <a href={cityPaths[lang]} className="text-sm font-medium text-sea">{cityCopy[lang].h1}</a>
              <a href={airportPaths[lang]} className="text-sm font-medium text-sea">{airportCopy[lang].h1}</a>
              <a href={orihuelaPaths[lang]} className="text-sm font-medium text-sea">{orihuelaCopy[lang].h1}</a>
              <a href={guardamarPaths[lang]} className="text-sm font-medium text-sea">{guardamarCopy[lang].h1}</a>
              <a href={lamataPaths[lang]} className="text-sm font-medium text-sea">{lamataCopy[lang].h1}</a>
              <a href={elchePaths[lang]} className="text-sm font-medium text-sea">{elcheCopy[lang].h1}</a>
              <a href={alicantePaths[lang]} className="text-sm font-medium text-sea">{alicanteCopy[lang].h1}</a>
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fleet.map((carItem) => (
              <article key={carItem.id} className="overflow-hidden rounded-[1.25rem] border border-line bg-paper">
                <img
                  src={`/cars/web/${carItem.id}-1100.webp`}
                  srcSet={`/cars/web/${carItem.id}-720.webp 720w, /cars/web/${carItem.id}-1100.webp 1100w`}
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 92vw"
                  alt={`${carItem.name} rental Torrevieja`}
                  width={1100}
                  height={825}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full bg-sand object-contain"
                />
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{carItem.tag[lang]}</p>
                  <h3 className="mt-1 font-display text-xl">{carItem.name}</h3>
                  <p className="mt-1 text-sm text-muted">{carItem.count} {t.units}</p>
                  <p className="mt-3 text-lg">{carItem.price ? <>{t.from} <span className="font-medium">€{carItem.price}</span> <span className="text-sm text-muted">{t.day}</span></> : <span className="text-base">{t.onRequest}</span>}</p>
                  <a
                    href={waLink}
                    className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea"
                  >
                    {t.bookCar}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="how" className="border-y border-line bg-paper">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-4">
            <h2 className="font-display text-4xl text-navy md:col-span-4">{t.howTitle}</h2>
            {t.steps.map((step, i) => (
              <article key={step.t}>
                <p className="font-display text-3xl text-gold">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{step.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="offer" className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold-deep">{t.offerKicker}</p>
            <h2 className="mt-2 font-display text-4xl text-navy">{t.offerTitle}</h2>
            <p className="mt-3 text-muted">{t.offerBody}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {t.offerPoints.map((point) => (
                <li key={point} className="flex gap-2"><span className="text-gold">—</span>{point}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.6rem] bg-navy p-8 text-paper">
            <p className="text-sm text-sand/70">Code</p>
            <p className="mt-2 font-display text-4xl tracking-wide text-gold">{t.code}</p>
            <a href={waLink} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-5 font-medium text-navy">{t.book}</a>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 pb-4">
          <div className="rounded-[1.6rem] border border-line bg-paper p-6 md:flex md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-3xl text-navy">{t.reviewsTitle}</h2>
              <p className="mt-2 max-w-xl text-muted">{t.reviewsBody}</p>
            </div>
            <a href={MAPS} rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center rounded-full border border-navy px-5 md:mt-0">{t.reviewsCta}</a>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="font-display text-4xl text-navy">{t.faqTitle}</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {t.faqs.map((item, i) => (
              <div key={item.q}>
                <button
                  type="button"
                  className="w-full text-left"
                  style={{ display: "block", width: "100%", border: 0, background: "transparent", padding: 0, textAlign: "left" }}
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <table width="100%" cellPadding={0} cellSpacing={0} style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      <tr>
                        <td align="left" style={{ textAlign: "left", padding: "16px 16px 16px 0", color: "#0e2744", fontWeight: 500 }}>{item.q}</td>
                        <td align="right" width={32} style={{ width: 32, textAlign: "right", color: "#b8893d", verticalAlign: "middle", whiteSpace: "nowrap" }}>{open === i ? "–" : "+"}</td>
                      </tr>
                    </tbody>
                  </table>
                </button>
                <p className={open === i ? "pb-4 text-sm leading-relaxed text-muted" : "sr-only"}>{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-navy text-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl">{t.contactTitle}</h2>
              <p className="mt-3 text-sand/80">{t.contactLead}</p>
              <address className="mt-8 space-y-4 text-sm not-italic">
                <p><span className="block text-sand/60">{t.office}</span>{t.address}</p>
                <p><span className="block text-sand/60">{t.hours}</span>{t.hoursValue}</p>
                <p><span className="block text-sand/60">WhatsApp</span><a href={waLink}>+34 603 98 46 53</a></p>
                <p><span className="block text-sand/60">Email</span><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
              </address>
            </div>
            <form
              className="space-y-3 rounded-[1.6rem] bg-paper p-5 text-ink"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(waLink, "_blank", "noopener,noreferrer");
              }}
            >
              <label className="block text-sm">
                {t.formName}
                <input value={name} onChange={(e) => setName(e.target.value)} name="name" autoComplete="name" className="mt-1 w-full rounded-xl border border-line bg-sand px-3 py-3" />
              </label>
              <label className="block text-sm">
                {t.formDates}
                <input value={dates} onChange={(e) => setDates(e.target.value)} name="dates" placeholder="12–19 Aug" className="mt-1 w-full rounded-xl border border-line bg-sand px-3 py-3" />
              </label>
              <label className="block text-sm">
                {t.formCar}
                <select value={car} onChange={(e) => setCar(e.target.value)} name="car" className="mt-1 w-full rounded-xl border border-line bg-sand px-3 py-3">
                  {fleet.map((item) => <option key={item.id}>{item.name}</option>)}
                </select>
              </label>
              <label className="block text-sm">
                {t.formNote}
                <textarea value={note} onChange={(e) => setNote(e.target.value)} name="message" rows={3} className="mt-1 w-full rounded-xl border border-line bg-sand px-3 py-3" />
              </label>
              <button type="submit" className="min-h-12 w-full rounded-full bg-gold font-medium text-navy">{t.formSend}</button>
            </form>
          </div>
        </section>
      </main>
      <footer className="px-4 py-6 text-center text-sm text-muted">
        <p>{t.footer}</p>
        <p className="mt-1">Calle de Pedro Lorca 114, Torrevieja · +34 603 98 46 53</p>
        <p className="mt-2">
          <a href={cityPaths[lang]}>{cityCopy[lang].h1}</a>
          {" · "}
          <a href={airportPaths[lang]}>{airportCopy[lang].h1}</a>
          {" · "}
          <a href={orihuelaPaths[lang]}>{orihuelaCopy[lang].h1}</a>
          {" · "}
          <a href={guardamarPaths[lang]}>{guardamarCopy[lang].h1}</a>
          {" · "}
          <a href={lamataPaths[lang]}>{lamataCopy[lang].h1}</a>
          {" · "}
          <a href={elchePaths[lang]}>{elcheCopy[lang].h1}</a>
          {" · "}
          <a href={alicantePaths[lang]}>{alicanteCopy[lang].h1}</a>
        </p>
        <p className="mt-3"><a href={blogIndexPaths[lang]}>{blogNav[lang]}</a></p>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="https://www.instagram.com/viktoriiarental" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/share/1AB1PbK7kR/" rel="noopener noreferrer">Facebook</a>
          <a href={waLink} rel="noopener noreferrer">WhatsApp</a>
        </p>
      </footer>
    </div>
  );
}
