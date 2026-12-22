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
      ${
        ["en", "ru", "ua", "pl"].map((id) => `<button data-lang="${id}" class="${id === lang ? "on" : ""}">${id.toUpperCase()}</button>`).join("")
      }
    </div>
  </div></header>`;
}
render();
