import { createRequire } from "module";
import fs from "fs";
import path from "path";

const require = createRequire(import.meta.url);
const { copy, fleet, WA, MAPS, EMAIL } = require("/tmp/copy.cjs");
const root = "/workspace/hostinger-site";
const langs = [
  { id: "en", href: "/", dir: "" },
  { id: "ru", href: "/ru/", dir: "ru" },
  { id: "ua", href: "/ua/", dir: "ua" },
  { id: "pl", href: "/pl/", dir: "pl" },
];

function esc(value) {
  const amp = "&" + "amp;";
  const lt = "&" + "lt;";
  const gt = "&" + "gt;";
  const quot = "&" + "quot;";
  return String(value).replaceAll("&", amp).replaceAll("<", lt).replaceAll(">", gt).replaceAll('"', quot);
}

function page(lang) {
  const t = copy[lang];
  const base = lang === "en" ? "" : "../";
  const htmlLang = lang === "ua" ? "uk" : lang;
  const cars = fleet.map((car) => {
    const price = car.price
      ? `${esc(t.from)} <b>€${esc(car.price)}</b> <span class="muted">${esc(t.day)}</span>`
      : esc(t.onRequest);
    const img = base + car.img.replace(/^\//, "");
    const wa = `https://wa.me/${WA}?text=${encodeURIComponent(`${t.waPrefill} ${car.name}`)}`;
    return `<article class="card"><img src="${img}" alt="${esc(car.name)} rental Torrevieja"><div class="pad"><p class="tag">${esc(car.tag[lang])}</p><h3>${esc(car.name)}</h3><p class="muted">${esc(car.count)} ${esc(t.units)}</p><p class="price">${price}</p><a class="sea" href="${wa}">${esc(t.bookCar)}</a></div></article>`;
  }).join("");
  const faqs = t.faqs.map((item, index) => `<div><button type="button" aria-expanded="${index === 0 ? "true" : "false"}"><span>${esc(item.q)}</span><span>${index === 0 ? "–" : "+"}</span></button><p${index === 0 ? "" : " hidden"}>${esc(item.a)}</p></div>`).join("");
  const nav = langs.map((item) => `<a href="${item.href}" hreflang="${item.id === "ua" ? "uk" : item.id}" class="${item.id === lang ? "on" : ""}">${item.id.toUpperCase()}</a>`).join("");
  const prefill = JSON.stringify(t.waPrefill);
  return `<!doctype html>
<html lang="${htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.seoTitle)}</title>
<meta name="description" content="${esc(t.seoDescription)}">
<link rel="canonical" href="https://viktoriiacar.rentals${lang === "en" ? "/" : `/${lang}/`}">
<link rel="alternate" hreflang="en" href="https://viktoriiacar.rentals/">
<link rel="alternate" hreflang="ru" href="https://viktoriiacar.rentals/ru/">
<link rel="alternate" hreflang="uk" href="https://viktoriiacar.rentals/ua/">
<link rel="alternate" hreflang="pl" href="https://viktoriiacar.rentals/pl/">
<link rel="alternate" hreflang="x-default" href="https://viktoriiacar.rentals/">
<link rel="icon" href="${base}cars/logo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${base}site.css">
</head>
<body>
<header><div class="wrap bar">
  <a class="brand" href="#top"><img src="${base}cars/logo.jpg" alt="Viktoriia Rentals"><span><b>Viktoriia</b><small>Rentals</small></span></a>
  <nav class="sections" aria-label="Sections"><a href="#fleet">${esc(t.nav.fleet)}</a><a href="#how">${esc(t.nav.how)}</a><a href="#offer">${esc(t.nav.offer)}</a><a href="#faq">${esc(t.nav.faq)}</a><a href="#contact">${esc(t.nav.contact)}</a></nav>
  <div class="tools"><nav class="langs" aria-label="Languages">${nav}</nav><a class="btn gold header-book" href="#contact">${esc(t.book)}</a></div>
</div></header>
<main id="top">
  <section class="wrap hero">
    <div>
      <p class="kicker">${esc(t.heroEyebrow)}</p>
      <h1>${esc(t.heroTitle)}</h1>
      <p class="lead">${esc(t.heroLead)}</p>
      <div class="pills">${t.pills.map((pill) => `<span>${esc(pill)}</span>`).join("")}</div>
      <div class="actions"><a class="btn navy" href="https://wa.me/${WA}">${esc(t.book)}</a><a class="btn line" href="#fleet">${esc(t.nav.fleet)}</a></div>
    </div>
    <div class="frame"><img src="${base}cars/logo.jpg" alt="Viktoriia Rentals Car Spain at the airport"></div>
  </section>
  <section class="why"><h2 class="sr">${esc(t.whyTitle)}</h2><div class="wrap why-grid">${t.why.map((item) => `<article><h3>${esc(item.t)}</h3><p>${esc(item.d)}</p></article>`).join("")}</div></section>
  <section id="fleet" class="fleet"><div class="wrap"><h2>${esc(t.fleetTitle)}</h2><p>${esc(t.fleetLead)}</p><div class="cars">${cars}</div></div></section>
  <section id="how" class="how"><div class="wrap how-grid"><h2>${esc(t.howTitle)}</h2>${t.steps.map((step, index) => `<article><p class="num">0${index + 1}</p><h3>${esc(step.t)}</h3><p>${esc(step.d)}</p></article>`).join("")}</div></section>
  <section id="offer" class="wrap offer">
    <div class="copy"><p class="kicker">${esc(t.offerKicker)}</p><h2>${esc(t.offerTitle)}</h2><p>${esc(t.offerBody)}</p><ul>${t.offerPoints.map((point) => `<li>— ${esc(point)}</li>`).join("")}</ul></div>
    <div class="code"><span>Code</span><b class="display">${esc(t.code)}</b><a class="btn gold" href="https://wa.me/${WA}?text=${encodeURIComponent(`${t.waPrefill} ${t.code}`)}">${esc(t.book)}</a></div>
  </section>
  <section class="wrap reviews"><div class="reviews-box"><div><h2>${esc(t.reviewsTitle)}</h2><p class="muted">${esc(t.reviewsBody)}</p></div><a class="btn line" href="${MAPS}">${esc(t.reviewsCta)}</a></div></section>
  <section id="faq" class="wrap faq"><h2>${esc(t.faqTitle)}</h2><div class="faq-list">${faqs}</div></section>
  <section id="contact" class="contact"><div class="wrap">
    <div><h2>${esc(t.contactTitle)}</h2><p class="leadish">${esc(t.contactLead)}</p>
      <p><span class="kicker">${esc(t.office)}</span><br>${esc(t.address)}</p>
      <p><span class="kicker">${esc(t.hours)}</span><br>${esc(t.hoursValue)}</p>
      <p><span class="kicker">WhatsApp</span><br><a href="https://wa.me/${WA}">+34 603 98 46 53</a></p>
      <p><span class="kicker">Email</span><br><a href="mailto:${EMAIL}">${EMAIL}</a></p>
    </div>
    <form>
      <label><span>${esc(t.formName)}</span><input name="name" required></label>
      <label><span>${esc(t.formDates)}</span><input name="dates" placeholder="12–19 Aug"></label>
      <label><span>${esc(t.formCar)}</span><select name="car">${fleet.map((car) => `<option>${esc(car.name)}</option>`).join("")}</select></label>
      <label><span>${esc(t.formNote)}</span><textarea name="note" rows="3"></textarea></label>
      <button class="btn gold" type="submit">${esc(t.formSend)}</button>
    </form>
  </div></section>
</main>
<footer><p>${esc(t.footer)}</p><p>Calle de Pedro Lorca 114, Torrevieja · +34 603 98 46 53</p></footer>
<script>
document.querySelectorAll(".faq-list button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const wasOpen = !answer.hidden;
    document.querySelectorAll(".faq-list p").forEach((el) => { el.hidden = true; });
    document.querySelectorAll(".faq-list button").forEach((el) => {
      el.setAttribute("aria-expanded", "false");
      el.querySelector("span:last-child").textContent = "+";
    });
    if (wasOpen) return;
    answer.hidden = false;
    btn.setAttribute("aria-expanded", "true");
    btn.querySelector("span:last-child").textContent = "–";
  });
});
document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const text = [${prefill}, data.get("name"), data.get("dates"), data.get("car"), data.get("note")].join("\\n");
  window.open("https://wa.me/${WA}?text=" + encodeURIComponent(text), "_blank", "noopener");
});
</script>
</body></html>`;
}

for (const item of langs) {
  const dir = item.dir ? path.join(root, item.dir) : root;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(item.id));
}
fs.writeFileSync(path.join(root, ".htaccess"), "DirectoryIndex index.html index.php\n");
console.log("pages ok");
