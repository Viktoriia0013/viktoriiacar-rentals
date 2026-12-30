import { Conditions } from "@/components/conditions";
import { BookingForm } from "@/components/booking-form";
import { bookCta } from "@/lib/booking";
import { useState } from "react";
import { blogIndexPaths, blogNav } from "@/lib/blog";
import { fleet, type Lang } from "@/lib/copy";
import { cityStructuredData } from "@/lib/seo";
import { cityCopy, cityLangs, cityPaths, homePaths } from "@/lib/torrevieja";
import { airportCopy, airportPaths } from "@/lib/airport";
import { orihuelaCopy, orihuelaPaths } from "@/lib/orihuela";
import { guardamarCopy, guardamarPaths } from "@/lib/guardamar";
import { lamataCopy, lamataPaths } from "@/lib/lamata";
import { elcheCopy, elchePaths } from "@/lib/elche";
import { alicanteCopy, alicantePaths } from "@/lib/alicante";

const WA_LINK = "https://wa.me/34603984653";
const PHONE = "+34 603 984 653";

export function CityPage({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<number | null>(0);
  const t = cityCopy[lang];

  return (
    <div className="min-h-screen bg-sand text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(cityStructuredData(lang)) }} />
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}
        >
          <a href={homePaths[lang]} className="flex items-center gap-3">
            <img src="/cars/logo.jpg" alt="Viktoriia Rentals Torrevieja" className="h-11 w-11 rounded-full object-cover" />
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-wide">Viktoriia</span>
              <span className="block text-xs uppercase tracking-[0.18em] text-muted">Rentals</span>
            </span>
          </a>
          <table align="right" cellPadding={0} cellSpacing={0} style={{ width: "auto", marginLeft: "auto" }}>
            <tbody>
              <tr>
                <td>
                  <nav aria-label="Languages">
                    <table className="lang-table" cellPadding={0} cellSpacing={6}>
                      <tbody>
                        <tr>
                          {cityLangs.map((item) => {
                            const on = lang === item.id;
                            return (
                              <td
                                key={item.id}
                                bgColor={on ? "#0e2744" : "#fffdf9"}
                                style={{ background: on ? "#0e2744" : "#fffdf9", border: on ? "1px solid #0e2744" : "1px solid #e4dccf", borderRadius: 999 }}
                              >
                                <a
                                  href={cityPaths[item.id]}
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
                  <a href="#booking" className="mr-2 hidden min-h-11 items-center rounded-full border border-navy bg-paper px-4 text-sm font-medium text-navy sm:inline-flex">
                    {bookCta[lang]}
                  </a>
                  <a href={WA_LINK} className="hidden min-h-11 items-center rounded-full bg-gold px-4 text-sm font-medium text-navy sm:inline-flex">
                    {t.whatsapp}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">{t.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl leading-[1.05] text-navy md:text-6xl">{t.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t.lead}</p>
          <h2 className="mt-8 font-display text-2xl text-navy">{t.whereTitle}</h2>
          <p className="mt-2 max-w-2xl text-muted">{t.where}</p>
          <p className="mt-4 max-w-2xl text-muted">{t.priceNote}</p>
          <p className="mt-4 max-w-2xl">{t.deposit}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#booking" className="inline-flex min-h-12 items-center rounded-full bg-navy px-5 text-paper">{bookCta[lang]}</a>
            <a href={WA_LINK} className="inline-flex min-h-12 items-center rounded-full border border-navy px-5 text-navy">{t.whatsapp}</a>
            <a href="tel:+34603984653" className="inline-flex min-h-12 items-center rounded-full border border-navy px-5 text-navy">{PHONE}</a>
            <p className="text-sm text-muted">{t.availability}</p>
          </div>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            <a href={airportPaths[lang]} className="text-sm font-medium text-sea">{airportCopy[lang].h1}</a>
            <a href={orihuelaPaths[lang]} className="text-sm font-medium text-sea">{orihuelaCopy[lang].h1}</a>
            <a href={guardamarPaths[lang]} className="text-sm font-medium text-sea">{guardamarCopy[lang].h1}</a>
            <a href={lamataPaths[lang]} className="text-sm font-medium text-sea">{lamataCopy[lang].h1}</a>
            <a href={elchePaths[lang]} className="text-sm font-medium text-sea">{elcheCopy[lang].h1}</a>
            <a href={alicantePaths[lang]} className="text-sm font-medium text-sea">{alicanteCopy[lang].h1}</a>
          </p>
        </section>

        <Conditions lang={lang} />

        <section className="mx-auto max-w-6xl px-4 pb-14">
          <h2 className="font-display text-4xl text-navy">{t.fleetTitle}</h2>
          <p className="mt-3 max-w-xl text-muted">{t.fleetLead}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fleet.map((carItem) => (
              <article key={carItem.id} className="overflow-hidden rounded-[1.25rem] border border-line bg-paper">
                <img src={carItem.img} alt={`${carItem.name} Torrevieja`} className="aspect-[4/3] w-full bg-sand object-contain" />
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-deep">{carItem.tag[lang]}</p>
                  <h3 className="mt-1 font-display text-xl">{carItem.name}</h3>
                  <p className="mt-3 text-lg">
                    {carItem.price ? (
                      <>
                        {t.from} <span className="font-medium">€{carItem.price}</span> <span className="text-sm text-muted">{t.day}</span>
                      </>
                    ) : (
                      <span className="text-base">{t.onRequest}</span>
                    )}
                  </p>
                  <a href={WA_LINK} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">
                    {t.whatsapp}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 pb-16">
          <BookingForm lang={lang} />
        </section>

        <section id="faq" className="mx-auto max-w-3xl px-4 pb-14">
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
      </main>

      <footer className="px-4 py-6 text-center text-sm text-muted">
        <p>{t.footer}</p>
        <p className="mt-1">Calle de Pedro Lorca 114, Torrevieja · {PHONE}</p>
        <p className="mt-2">
          <a href={homePaths[lang]}>{t.home}</a>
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
          <a href={WA_LINK} rel="noopener noreferrer">WhatsApp</a>
        </p>
      </footer>
    </div>
  );
}
