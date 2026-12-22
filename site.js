const { copy, fleet, WA, MAPS, EMAIL } = window.SITE_DATA;
const paths = { en: "", ru: "ru", ua: "ua", pl: "pl" };
let lang = location.pathname.includes("/ru") ? "ru" : location.pathname.includes("/ua") ? "ua" : location.pathname.includes("/pl") ? "pl" : "ru";
if (location.pathname.endsWith("/en") || location.search.includes("lang=en")) lang = "en";
let open = 0;
const app = document.getElementById("app");

function wa(text) {
  return "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
}

function render() {
  const t = copy[lang];
  document.title = t.seoTitle;
  document.documentElement.lang = lang === "ua" ? "uk" : lang;
  app.innerHTML = `
  <header><div class="wrap row">
    <a class="brand" href="#top"><img src="cars/logo.jpg" alt="Viktoriia Rentals"/><span><b>Viktoriia</b><br><small>RENTALS</small></span></a>
    <nav class="sections">
      <a href="#fleet">${t.nav.fleet}</a><a href="#how">${t.nav.how}</a><a href="#offer">${t.nav.offer}</a><a href="#faq">${t.nav.faq}</a><a href="#contact">${t.nav.contact}</a>
    </nav>
    <div class="langs">
      ${["en","ru","ua","pl"].map((id) => `<button data-lang="${id}" class="${id===lang?"on":""}">${id.toUpperCase()}</button>`).join("")}
    </div>
  </div></header>
  <main id="top" class="wrap">
    <section class="hero">
      <div>
        <p class="kicker">${t.heroEyebrow}</p>
        <h1>${t.heroTitle}</h1>
        <p class="lead">${t.heroLead}</p>
        <div class="pills">${t.pills.map((p) => `<span>${p}</span>`).join("")}</div>
        <p><a class="btn navy" href="${wa(t.waPrefill)}">${t.book}</a></p>
      </div>
      <img src="cars/logo.jpg" alt="Viktoriia Rentals Car Spain"/>
    </section>
  </main>
  <section class="why"><div class="wrap grid4">${t.why.map((w) => `<article><h2>${w.t}</h2><p>${w.d}</p></article>`).join("")}</div></section>
  <section id="fleet" class="wrap block">
    <h2>${t.fleetTitle}</h2><p class="muted">${t.fleetLead}</p>
    <div class="cars">${fleet.map((car) => `<article class="card"><img src="${car.img.slice(1)}" alt="${car.name}"/><div><p class="kicker">${car.tag[lang]}</p><h3>${car.name}</h3><p class="muted">${car.count} ${t.units}</p><p class="price">${car.price ? t.from + " €" + car.price + " " + t.day : t.onRequest}</p><a href="${wa(t.waPrefill + " " + car.name)}">${t.bookCar}</a></div></article>`).join("")}</div>
  </section>
  <section id="how" class="wrap block"><h2>${t.howTitle}</h2><div class="grid4">${t.steps.map((s,i) => `<article><p class="kicker">0${i+1}</p><h3>${s.t}</h3><p class="muted">${s.d}</p></article>`).join("")}</div></section>
  <section id="offer" class="wrap offer block">
    <div><p class="kicker">${t.offerKicker}</p><h2>${t.offerTitle}</h2><p>${t.offerBody}</p><ul>${t.offerPoints.map((p) => `<li>${p}</li>`).join("")}</ul></div>
    <div class="code"><span>Code</span><b>${t.code}</b><a class="btn gold" href="${wa(t.waPrefill + " " + t.code)}">${t.book}</a></div>
  </section>
  <section class="wrap block"><h2>${t.reviewsTitle}</h2><p>${t.reviewsBody}</p><p><a href="${MAPS}">${t.reviewsCta}</a></p></section>
  <section id="faq" class="wrap block"><h2>${t.faqTitle}</h2>${t.faqs.map((f,i) => `<button data-faq="${i}">${f.q}</button>${open===i ? `<p class="muted">${f.a}</p>` : ""}`).join("")}</section>
  <section id="contact" class="contact"><div class="wrap offer block">
    <div><h2>${t.contactTitle}</h2><p>${t.contactLead}</p><p>${t.address}</p><p>${t.hoursValue}</p><p><a href="https://wa.me/${WA}">+34 603 98 46 53</a></p><p><a href="mailto:${EMAIL}">${EMAIL}</a></p></div>
    <form id="book">
      <label>${t.formName}<input name="name" required></label>
      <label>${t.formDates}<input name="dates" placeholder="12–19 Aug"></label>
      <label>${t.formCar}<select name="car">${fleet.map((c) => `<option>${c.name}</option>`).join("")}</select></label>
      <label>${t.formNote}<textarea name="note" rows="3"></textarea></label>
      <button class="btn gold" type="submit">${t.formSend}</button>
    </form>
  </div></section>
  <footer>${t.footer}<br>Calle de Pedro Lorca 114, Torrevieja</footer>`;
  app.querySelectorAll("[data-lang]").forEach((btn) => btn.onclick = () => { lang = btn.dataset.lang; render(); });
  app.querySelectorAll("[data-faq]").forEach((btn) => btn.onclick = () => { open = Number(btn.dataset.faq); render(); });
  const form = document.getElementById("book");
  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const text = [t.waPrefill, fd.get("name"), fd.get("dates"), fd.get("car"), fd.get("note")].join("\n");
    window.open(wa(text), "_blank", "noopener");
  };
}
render();
