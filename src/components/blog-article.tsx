import { useState } from "react";
import type { Lang } from "@/lib/copy";
import { articleStructuredData } from "@/lib/seo";
import { airportPaths } from "@/lib/airport";
import { cityPaths } from "@/lib/torrevieja";
import { orihuelaPaths } from "@/lib/orihuela";
import { BLOG_DATE, articleCopy, articlePaths, blogIndexPaths, blogLangs } from "@/lib/blog";

const WA_LINK = "https://wa.me/34603984653";
const PHONE = "+34 603 984 653";

const placeNames: Record<Lang, [string, string, string]> = {
  en: ["Car rental in Torrevieja", "Car rental at Alicante Airport", "Car rental in Orihuela Costa"],
  ru: ["Аренда авто в Торревьехе", "Аренда авто в аэропорту Аликанте", "Аренда авто в Ориуэла-Коста"],
  ua: ["Оренда авто в Торрев'єсі", "Оренда авто в аеропорту Аліканте", "Оренда авто в Оріуела-Коста"],
  pl: ["Wynajem samochodów w Torreviei", "Wynajem samochodów na lotnisku w Alicante", "Wynajem samochodów w Orihuela Costa"],
};

export function BlogArticle({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState<number | null>(0);
  const t = articleCopy[lang];
  const places = [
    { href: cityPaths[lang], label: placeNames[lang][0] },
    { href: airportPaths[lang], label: placeNames[lang][1] },
    { href: orihuelaPaths[lang], label: placeNames[lang][2] },
  ];

  return (
    <div className="min-h-screen bg-sand text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData(lang)) }} />
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <a href={lang === "en" ? "/" : `/${lang}`} className="flex items-center gap-3">
            <img src="/cars/logo.jpg" alt="Viktoriia Rentals blog" className="h-11 w-11 rounded-full object-cover" />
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
                          {blogLangs.map((item) => {
                            const on = lang === item.id;
                            return (
                              <td key={item.id} style={{ background: on ? "#0e2744" : "#fffdf9", border: on ? "1px solid #0e2744" : "1px solid #e4dccf", borderRadius: 999 }}>
                                <a href={articlePaths[item.id]} hrefLang={item.hreflang} aria-current={on ? "page" : undefined} style={{ display: "block", padding: "8px 12px", minWidth: 42, textAlign: "center", textDecoration: "none", fontSize: 12, fontWeight: 600, lineHeight: 1, color: on ? "#fffdf9" : "#5c6675" }}>{item.label}</a>
                              </td>
                            );
                          })}
                        </tr>
                      </tbody>
                    </table>
                  </nav>
                </td>
                <td style={{ paddingLeft: 8 }}>
                  <a href={WA_LINK} className="hidden min-h-11 items-center rounded-full bg-gold px-4 text-sm font-medium text-navy sm:inline-flex">{t.whatsapp}</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </header>

      <main>
        <article className="mx-auto max-w-3xl px-4 py-10 md:py-16">
          <p className="text-xs uppercase tracking-[0.22em] text-gold-deep">{t.kicker}</p>
          <h1 className="mt-3 font-display text-4xl leading-[1.1] text-navy md:text-5xl">{t.h1}</h1>
          <p className="mt-4 text-sm text-muted">
            <time dateTime={BLOG_DATE}>{t.dateLabel}</time>
          </p>
          {t.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="mt-4 text-lg leading-relaxed text-muted">{paragraph}</p>
          ))}
          {t.sections.map((section) => (
            <section key={section.h2} className="mt-10">
              <h2 className="font-display text-3xl text-navy">{section.h2}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="mt-3 leading-relaxed text-muted">{paragraph}</p>
              ))}
            </section>
          ))}
          <section className="mt-10">
            <h2 className="font-display text-3xl text-navy">{t.placesTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t.placesLead}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {places.map((place) => (
                <li key={place.href}>
                  <a href={place.href} className="text-sea">{place.label}</a>
                </li>
              ))}
            </ul>
          </section>
          <section className="mt-10">
            <div className="flex flex-wrap items-center gap-3">
              <a href={WA_LINK} className="inline-flex min-h-12 items-center rounded-full bg-navy px-5 text-paper">{t.whatsapp}</a>
              <a href="tel:+34603984653" className="inline-flex min-h-12 items-center rounded-full border border-navy px-5 text-navy">{PHONE}</a>
            </div>
            <p className="mt-4 text-muted">{t.cta}</p>
            <p className="mt-2 text-sm text-muted">{t.availability}</p>
          </section>
        </article>

        <section id="faq" className="mx-auto max-w-3xl px-4 pb-14">
          <h2 className="font-display text-4xl text-navy">{t.faqTitle}</h2>
          <div className="mt-6 divide-y divide-line border-y border-line">
            {t.faqs.map((item, i) => (
              <div key={item.q}>
                <button type="button" className="w-full text-left" style={{ display: "block", width: "100%", border: 0, background: "transparent", padding: 0, textAlign: "left" }} onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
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
        <p>Viktoriia Rental Car Spain</p>
        <p className="mt-1">Calle de Pedro Lorca 114, Torrevieja · {PHONE}</p>
        <p className="mt-2">
          <a href={lang === "en" ? "/" : `/${lang}`}>{blogIndexCopyHome(lang)}</a>
          {" · "}
          <a href={blogIndexPaths[lang]}>{t.back}</a>
        </p>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="https://www.instagram.com/viktoriiarental" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/share/1AB1PbK7kR/" rel="noopener noreferrer">Facebook</a>
          <a href={WA_LINK} rel="noopener noreferrer">WhatsApp</a>
        </p>
      </footer>
    </div>
  );
}

function blogIndexCopyHome(lang: Lang) {
  return lang === "ru" ? "Главная" : lang === "ua" ? "Головна" : lang === "pl" ? "Strona główna" : "Home";
}
