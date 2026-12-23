import { copy, EMAIL, fleet, langs, MAPS, WA, type Lang } from "@/lib/copy";
import { cityCopy, cityLangs, cityPaths } from "@/lib/torrevieja";
import { airportCopy, airportLangs, airportPaths } from "@/lib/airport";
import { orihuelaCopy, orihuelaLangs, orihuelaPaths } from "@/lib/orihuela";
import { guardamarCopy, guardamarLangs, guardamarPaths } from "@/lib/guardamar";
import { lamataCopy, lamataLangs, lamataPaths } from "@/lib/lamata";
import { elcheCopy, elcheLangs, elchePaths } from "@/lib/elche";
import { alicanteCopy, alicanteLangs, alicantePaths } from "@/lib/alicante";
import { BLOG_DATE, articleCopy, articlePaths, blogIndexCopy, blogIndexPaths, blogLangs } from "@/lib/blog";
import { TRANSFER_DATE, transferCopy, transferPaths } from "@/lib/transfer";
import { CHILDSEAT_DATE, childSeatCopy, childSeatPaths } from "@/lib/childseat";
import { LONGTERM_DATE, longTermCopy, longTermPaths } from "@/lib/longterm";
import { SEATER_DATE, seaterCopy, seaterPaths } from "@/lib/seater";
import { PARKING_DATE, parkingCopy, parkingPaths } from "@/lib/parking";

export const SITE = "https://viktoriiacar.rentals";

export function pageHead(lang: Lang) {
  const t = copy[lang];
  const path = langs.find((item) => item.id === lang)!.path;
  const url = `${SITE}${path === "/" ? "/" : path}`;
  const locale = lang === "ru" ? "ru_RU" : lang === "ua" ? "uk_UA" : lang === "pl" ? "pl_PL" : "en_GB";
  return {
    meta: [
      { title: t.seoTitle },
      { name: "description", content: t.seoDescription },
      { name: "robots", content: "index,follow" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: locale },
      { property: "og:site_name", content: "Viktoriia Rentals" },
      { property: "og:title", content: t.seoTitle },
      { property: "og:description", content: t.seoDescription },
      { property: "og:url", content: url },
      { property: "og:image", content: `${SITE}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...langs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${item.path === "/" ? "/" : item.path}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}/` },
    ],
  };
}

export function structuredData(lang: Lang) {
  const t = copy[lang];
  const path = langs.find((item) => item.id === lang)!.path;
  const url = `${SITE}${path === "/" ? "/" : path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: `+${WA}`,
        email: EMAIL,
        priceRange: "€€",
        currenciesAccepted: "EUR",
        paymentAccepted: "Cash, Credit Card, Debit Card",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        areaServed: ["Torrevieja", "Costa Blanca", "Alicante Airport"],
        sameAs: [
          MAPS,
          "https://www.instagram.com/viktoriiarental",
          "https://www.facebook.com/profile.php?id=61597731998103",
        ],
        inLanguage: langs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "ItemList",
        name: t.fleetTitle,
        itemListElement: fleet.map((car, index) => {
          const [low, high] = car.price.split("–").map((part) => Number(part));
          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Car",
              name: car.name,
              image: `${SITE}${car.img}`,
              brand: car.name.split(" ")[0],
              offers: car.price
                ? {
                    "@type": "Offer",
                    priceCurrency: "EUR",
                    lowPrice: low,
                    highPrice: Number.isFinite(high) ? high : low,
                    unitText: "DAY",
                    availability: "https://schema.org/InStock",
                    url,
                  }
                : undefined,
            },
          };
        }),
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function cityHead(lang: Lang) {
  const t = cityCopy[lang];
  const url = `${SITE}${cityPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...cityLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${cityPaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${cityPaths.en}` },
    ],
  };
}

export function cityStructuredData(lang: Lang) {
  const t = cityCopy[lang];
  const url = `${SITE}${cityPaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["Torrevieja", "Orihuela Costa", "Guardamar", "La Mata", "Elche", "Alicante"],
        inLanguage: cityLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function airportHead(lang: Lang) {
  const t = airportCopy[lang];
  const url = `${SITE}${airportPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...airportLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${airportPaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${airportPaths.en}` },
    ],
  };
}

export function airportStructuredData(lang: Lang) {
  const t = airportCopy[lang];
  const url = `${SITE}${airportPaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["Alicante Airport", "Torrevieja", "Orihuela Costa", "Guardamar", "La Mata", "Elche", "Alicante"],
        inLanguage: airportLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function orihuelaHead(lang: Lang) {
  const t = orihuelaCopy[lang];
  const url = `${SITE}${orihuelaPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...orihuelaLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${orihuelaPaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${orihuelaPaths.en}` },
    ],
  };
}

export function orihuelaStructuredData(lang: Lang) {
  const t = orihuelaCopy[lang];
  const url = `${SITE}${orihuelaPaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["Orihuela Costa", "La Zenia", "Playa Flamenca", "Cabo Roig", "Punta Prima", "Villamartín", "Alicante Airport"],
        inLanguage: orihuelaLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function guardamarHead(lang: Lang) {
  const t = guardamarCopy[lang];
  const url = `${SITE}${guardamarPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...guardamarLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${guardamarPaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${guardamarPaths.en}` },
    ],
  };
}

export function guardamarStructuredData(lang: Lang) {
  const t = guardamarCopy[lang];
  const url = `${SITE}${guardamarPaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["Guardamar del Segura", "El Raso", "Ciudad Quesada", "La Mata", "Alicante Airport"],
        inLanguage: guardamarLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function lamataHead(lang: Lang) {
  const t = lamataCopy[lang];
  const url = `${SITE}${lamataPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...lamataLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${lamataPaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${lamataPaths.en}` },
    ],
  };
}

export function lamataStructuredData(lang: Lang) {
  const t = lamataCopy[lang];
  const url = `${SITE}${lamataPaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["La Mata", "Torrevieja", "Guardamar", "Los Balcones", "Aguas Nuevas", "Alicante Airport"],
        inLanguage: lamataLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function elcheHead(lang: Lang) {
  const t = elcheCopy[lang];
  const url = `${SITE}${elchePaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...elcheLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${elchePaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${elchePaths.en}` },
    ],
  };
}

export function elcheStructuredData(lang: Lang) {
  const t = elcheCopy[lang];
  const url = `${SITE}${elchePaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["Elche", "Arenales del Sol", "Santa Pola", "Gran Alacant", "Alicante Airport"],
        inLanguage: elcheLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function alicanteHead(lang: Lang) {
  const t = alicanteCopy[lang];
  const url = `${SITE}${alicantePaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [
      { rel: "canonical", href: url },
      ...alicanteLangs.map((item) => ({
        rel: "alternate",
        hrefLang: item.hreflang,
        href: `${SITE}${alicantePaths[item.id]}`,
      })),
      { rel: "alternate", hrefLang: "x-default", href: `${SITE}${alicantePaths.en}` },
    ],
  };
}

export function alicanteStructuredData(lang: Lang) {
  const t = alicanteCopy[lang];
  const url = `${SITE}${alicantePaths[lang]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRental",
        name: "Viktoriia Rental Car Spain",
        url,
        image: `${SITE}/cars/yaris-cross.png`,
        telephone: "+34603984653",
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle de Pedro Lorca 114",
          addressLocality: "Torrevieja",
          postalCode: "03182",
          addressRegion: "Alicante",
          addressCountry: "ES",
        },
        areaServed: ["Alicante", "Playa de San Juan", "Cabo de las Huertas", "Albufereta", "El Campello", "Alicante Airport"],
        inLanguage: alicanteLangs.find((item) => item.id === lang)!.hreflang,
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

function blogLinks(paths: Record<Lang, string>) {
  return [
    ...blogLangs.map((item) => ({
      rel: "alternate",
      hrefLang: item.hreflang,
      href: `${SITE}${paths[item.id]}`,
    })),
    { rel: "alternate", hrefLang: "x-default", href: `${SITE}${paths.en}` },
  ];
}

export function blogIndexHead(lang: Lang) {
  const t = blogIndexCopy[lang];
  const url = `${SITE}${blogIndexPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(blogIndexPaths)],
  };
}

export function articleHead(lang: Lang) {
  const t = articleCopy[lang];
  const url = `${SITE}${articlePaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
      { property: "article:published_time", content: BLOG_DATE },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(articlePaths)],
  };
}

export function articleStructuredData(lang: Lang) {
  const t = articleCopy[lang];
  const url = `${SITE}${articlePaths[lang]}`;
  const language = blogLangs.find((item) => item.id === lang)!.hreflang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: t.h1,
        description: t.description,
        datePublished: BLOG_DATE,
        dateModified: BLOG_DATE,
        inLanguage: language,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
        publisher: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function transferHead(lang: Lang) {
  const t = transferCopy[lang];
  const url = `${SITE}${transferPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
      { property: "article:published_time", content: TRANSFER_DATE },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(transferPaths)],
  };
}

export function transferStructuredData(lang: Lang) {
  const t = transferCopy[lang];
  const url = `${SITE}${transferPaths[lang]}`;
  const language = blogLangs.find((item) => item.id === lang)!.hreflang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: t.h1,
        description: t.description,
        datePublished: TRANSFER_DATE,
        dateModified: TRANSFER_DATE,
        inLanguage: language,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
        publisher: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function childSeatHead(lang: Lang) {
  const t = childSeatCopy[lang];
  const url = `${SITE}${childSeatPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
      { property: "article:published_time", content: CHILDSEAT_DATE },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(childSeatPaths)],
  };
}

export function childSeatStructuredData(lang: Lang) {
  const t = childSeatCopy[lang];
  const url = `${SITE}${childSeatPaths[lang]}`;
  const language = blogLangs.find((item) => item.id === lang)!.hreflang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: t.h1,
        description: t.description,
        datePublished: CHILDSEAT_DATE,
        dateModified: CHILDSEAT_DATE,
        inLanguage: language,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
        publisher: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function longTermHead(lang: Lang) {
  const t = longTermCopy[lang];
  const url = `${SITE}${longTermPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
      { property: "article:published_time", content: LONGTERM_DATE },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(longTermPaths)],
  };
}

export function longTermStructuredData(lang: Lang) {
  const t = longTermCopy[lang];
  const url = `${SITE}${longTermPaths[lang]}`;
  const language = blogLangs.find((item) => item.id === lang)!.hreflang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: t.h1,
        description: t.description,
        datePublished: LONGTERM_DATE,
        dateModified: LONGTERM_DATE,
        inLanguage: language,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
        publisher: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function seaterHead(lang: Lang) {
  const t = seaterCopy[lang];
  const url = `${SITE}${seaterPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
      { property: "article:published_time", content: SEATER_DATE },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(seaterPaths)],
  };
}

export function seaterStructuredData(lang: Lang) {
  const t = seaterCopy[lang];
  const url = `${SITE}${seaterPaths[lang]}`;
  const language = blogLangs.find((item) => item.id === lang)!.hreflang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: t.h1,
        description: t.description,
        datePublished: SEATER_DATE,
        dateModified: SEATER_DATE,
        inLanguage: language,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
        publisher: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function parkingHead(lang: Lang) {
  const t = parkingCopy[lang];
  const url = `${SITE}${parkingPaths[lang]}`;
  return {
    meta: [
      { title: t.title },
      { name: "description", content: t.description },
      { name: "robots", content: "index,follow" },
      { property: "article:published_time", content: PARKING_DATE },
    ],
    links: [{ rel: "canonical", href: url }, ...blogLinks(parkingPaths)],
  };
}

export function parkingStructuredData(lang: Lang) {
  const t = parkingCopy[lang];
  const url = `${SITE}${parkingPaths[lang]}`;
  const language = blogLangs.find((item) => item.id === lang)!.hreflang;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: t.h1,
        description: t.description,
        datePublished: PARKING_DATE,
        dateModified: PARKING_DATE,
        inLanguage: language,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
        publisher: { "@type": "Organization", name: "Viktoriia Rental Car Spain", url: SITE },
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
