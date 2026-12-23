import type { Lang } from "@/lib/copy";
import { articleCopy, articlePaths, blogIndexCopy, blogIndexPaths, blogLangs, blogNav } from "@/lib/blog";
import { TRANSFER_DATE, transferCopy, transferPaths } from "@/lib/transfer";
import { CHILDSEAT_DATE, childSeatCopy, childSeatPaths } from "@/lib/childseat";
import { LONGTERM_DATE, longTermCopy, longTermPaths } from "@/lib/longterm";
import { SEATER_DATE, seaterCopy, seaterPaths } from "@/lib/seater";
import { PARKING_DATE, parkingCopy, parkingPaths } from "@/lib/parking";

const WA_LINK = "https://wa.me/34603984653";
const PHONE = "+34 603 984 653";

export function BlogIndex({ lang }: { lang: Lang }) {
  const t = blogIndexCopy[lang];
  const article = articleCopy[lang];

  return (
    <div className="min-h-screen bg-sand text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <a href={lang === "en" ? "/" : `/${lang}`} className="flex items-center gap-3">
            <img src="/cars/logo.jpg" alt="Viktoriia Rentals blog" className="h-11 w-11 rounded-full object-cover" />
            <span className="leading-tight">
              <span className="block font-display text-lg tracking-wide">Viktoriia</span>
              <span className="block text-xs uppercase tracking-[0.18em] text-muted">Rentals</span>
            </span>
          </a>
          <nav aria-label="Languages">
            <table className="lang-table" cellPadding={0} cellSpacing={6}>
              <tbody>
                <tr>
                  {blogLangs.map((item) => {
                    const on = lang === item.id;
                    return (
                      <td key={item.id} style={{ background: on ? "#0e2744" : "#fffdf9", border: on ? "1px solid #0e2744" : "1px solid #e4dccf", borderRadius: 999 }}>
                        <a href={blogIndexPaths[item.id]} hrefLang={item.hreflang} aria-current={on ? "page" : undefined} style={{ display: "block", padding: "8px 12px", minWidth: 42, textAlign: "center", textDecoration: "none", fontSize: 12, fontWeight: 600, lineHeight: 1, color: on ? "#fffdf9" : "#5c6675" }}>{item.label}</a>
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-5xl text-navy">{t.h1}</h1>
        <p className="mt-4 text-lg text-muted">{t.lead}</p>
        <article className="mt-8 rounded-[1.25rem] border border-line bg-paper p-6">
          <p className="text-sm text-muted"><time dateTime={PARKING_DATE}>{parkingCopy[lang].dateLabel}</time></p>
          <h2 className="mt-2 font-display text-3xl text-navy">
            <a href={parkingPaths[lang]}>{parkingCopy[lang].h1}</a>
          </h2>
          <p className="mt-3 text-muted">{parkingCopy[lang].description}</p>
          <a href={parkingPaths[lang]} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">{t.read}</a>
        </article>
        <article className="mt-8 rounded-[1.25rem] border border-line bg-paper p-6">
          <p className="text-sm text-muted"><time dateTime={SEATER_DATE}>{seaterCopy[lang].dateLabel}</time></p>
          <h2 className="mt-2 font-display text-3xl text-navy">
            <a href={seaterPaths[lang]}>{seaterCopy[lang].h1}</a>
          </h2>
          <p className="mt-3 text-muted">{seaterCopy[lang].description}</p>
          <a href={seaterPaths[lang]} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">{t.read}</a>
        </article>
        <article className="mt-8 rounded-[1.25rem] border border-line bg-paper p-6">
          <p className="text-sm text-muted"><time dateTime={LONGTERM_DATE}>{longTermCopy[lang].dateLabel}</time></p>
          <h2 className="mt-2 font-display text-3xl text-navy">
            <a href={longTermPaths[lang]}>{longTermCopy[lang].h1}</a>
          </h2>
          <p className="mt-3 text-muted">{longTermCopy[lang].description}</p>
          <a href={longTermPaths[lang]} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">{t.read}</a>
        </article>
        <article className="mt-8 rounded-[1.25rem] border border-line bg-paper p-6">
          <p className="text-sm text-muted"><time dateTime={CHILDSEAT_DATE}>{childSeatCopy[lang].dateLabel}</time></p>
          <h2 className="mt-2 font-display text-3xl text-navy">
            <a href={childSeatPaths[lang]}>{childSeatCopy[lang].h1}</a>
          </h2>
          <p className="mt-3 text-muted">{childSeatCopy[lang].description}</p>
          <a href={childSeatPaths[lang]} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">{t.read}</a>
        </article>
        <article className="mt-8 rounded-[1.25rem] border border-line bg-paper p-6">
          <p className="text-sm text-muted"><time dateTime={TRANSFER_DATE}>{transferCopy[lang].dateLabel}</time></p>
          <h2 className="mt-2 font-display text-3xl text-navy">
            <a href={transferPaths[lang]}>{transferCopy[lang].h1}</a>
          </h2>
          <p className="mt-3 text-muted">{transferCopy[lang].description}</p>
          <a href={transferPaths[lang]} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">{t.read}</a>
        </article>
        <article className="mt-8 rounded-[1.25rem] border border-line bg-paper p-6">
          <p className="text-sm text-muted"><time dateTime="2026-12-23">{article.dateLabel}</time></p>
          <h2 className="mt-2 font-display text-3xl text-navy">
            <a href={articlePaths[lang]}>{article.h1}</a>
          </h2>
          <p className="mt-3 text-muted">{article.description}</p>
          <a href={articlePaths[lang]} className="mt-4 inline-flex min-h-11 items-center text-sm font-medium text-sea">{t.read}</a>
        </article>
      </main>
      <footer className="px-4 py-6 text-center text-sm text-muted">
        <p>Viktoriia Rental Car Spain</p>
        <p className="mt-1">Calle de Pedro Lorca 114, Torrevieja · {PHONE}</p>
        <p className="mt-2"><a href={lang === "en" ? "/" : `/${lang}`}>{t.home}</a> · {blogNav[lang]}</p>
        <p className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <a href="https://www.instagram.com/viktoriiarental" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/share/1AB1PbK7kR/" rel="noopener noreferrer">Facebook</a>
          <a href={WA_LINK} rel="noopener noreferrer">WhatsApp</a>
        </p>
      </footer>
    </div>
  );
}
