import { createServerFn } from "@tanstack/react-start";
import type { Lang } from "@/lib/copy";

export const BOOKING_EMAIL = "viktoriarental@gmail.com";

export const bookCta: Record<Lang, string> = {
  en: "Book",
  ru: "Забронировать",
  ua: "Забронювати",
  pl: "Zarezerwuj",
};

const locationLabels: Record<Lang, Record<string, string>> = {
  en: {
    office: "Torrevieja office (Pedro Lorca 114)",
    airport: "Alicante Airport",
    orihuela: "Orihuela Costa / La Zenia",
    guardamar: "Guardamar",
    lamata: "La Mata",
    elche: "Elche",
    alicante: "Alicante",
    other: "Other",
  },
  ru: {
    office: "Офис в Торревьехе (Pedro Lorca 114)",
    airport: "Аэропорт Аликанте",
    orihuela: "Ориуэла-Коста / Ла-Сения",
    guardamar: "Гуардамар",
    lamata: "Ла-Мата",
    elche: "Эльче",
    alicante: "Аликанте",
    other: "Другое",
  },
  ua: {
    office: "Офіс у Торрев'єсі (Pedro Lorca 114)",
    airport: "Аеропорт Аліканте",
    orihuela: "Оріуела-Коста / Ла-Сенія",
    guardamar: "Ґвардамар",
    lamata: "Ла-Мата",
    elche: "Ельче",
    alicante: "Аліканте",
    other: "Інше",
  },
  pl: {
    office: "Biuro w Torrevieja (Pedro Lorca 114)",
    airport: "Lotnisko Alicante",
    orihuela: "Orihuela Costa / La Zenia",
    guardamar: "Guardamar",
    lamata: "La Mata",
    elche: "Elche",
    alicante: "Alicante",
    other: "Inne",
  },
};

export const locationIds = ["office", "airport", "orihuela", "guardamar", "lamata", "elche", "alicante", "other"] as const;

export function locationLabel(lang: Lang, id: string) {
  return locationLabels[lang][id] ?? id;
}

export const carValues = [
  "Toyota Yaris Cross",
  "Toyota Yaris",
  "Lexus CT 200h",
  "Toyota Proace City",
  "Citroën C4 (7 seats)",
  "Citroën C4",
  "Fiat 500",
  "Chevrolet Cruze",
  "Renault Megane Cabrio",
  "Help me choose",
] as const;

const helpLabel: Record<Lang, string> = {
  en: "Help me choose",
  ru: "Помогите выбрать",
  ua: "Допоможіть обрати",
  pl: "Pomóżcie wybrać",
};

export function carLabel(lang: Lang, value: string) {
  return value === "Help me choose" ? helpLabel[lang] : value;
}

const dialCodes = ["+34", "+48", "+380", "+7", "+44", "+49", "+33", "+39", "+31", "+351", "+46", "+1"];

export const bookingCopy = {
  en: {
    title: "Booking request",
    lead: "Two minutes. We check availability and write back on WhatsApp with the price. The form does not calculate a price.",
    pickup: "Pick-up location",
    dropoff: "Drop-off location",
    same: "Same as pick-up",
    address: "Your address",
    pickupDate: "Pick-up date",
    pickupTime: "Pick-up time",
    dropoffDate: "Drop-off date",
    dropoffTime: "Drop-off time",
    flight: "Flight number",
    optional: "optional",
    car: "Car",
    passengers: "Passengers",
    name: "Your name",
    phone: "Phone (WhatsApp)",
    email: "Email",
    options: "Additional options",
    seat: "Child seat or booster (free)",
    driver: "Second driver",
    message: "Message",
    promo: "Promo code",
    send: "Send request",
    sending: "Sending…",
    short: "The minimum rental is 3 days. You can still send this request and we will reply.",
    thanks: "Thank you! We have received your request. We will check availability and write to you on WhatsApp with the price and confirmation.",
    wa: "Send the same request on WhatsApp",
    fail: "The request did not go through. Send it on WhatsApp — the message is already written.",
    required: "Please fill in the required fields.",
  },
  ru: {
    title: "Заявка на бронирование",
    lead: "Две минуты. Мы проверим наличие и напишем в WhatsApp с ценой. Форма цену не считает.",
    pickup: "Место получения",
    dropoff: "Место возврата",
    same: "То же место, что получение",
    address: "Ваш адрес",
    pickupDate: "Дата получения",
    pickupTime: "Время получения",
    dropoffDate: "Дата возврата",
    dropoffTime: "Время возврата",
    flight: "Номер рейса",
    optional: "необязательно",
    car: "Автомобиль",
    passengers: "Количество пассажиров",
    name: "Ваше имя",
    phone: "Телефон (WhatsApp)",
    email: "Электронная почта",
    options: "Дополнительно",
    seat: "Детское кресло или бустер (бесплатно)",
    driver: "Второй водитель",
    message: "Комментарий",
    promo: "Промокод",
    send: "Отправить заявку",
    sending: "Отправляем…",
    short: "Минимальный срок аренды — 3 дня. Заявку всё равно можно отправить, мы ответим.",
    thanks: "Спасибо! Заявка получена. Мы проверим наличие и напишем вам в WhatsApp с ценой и подтверждением.",
    wa: "Отправить ту же заявку в WhatsApp",
    fail: "Заявка не отправилась. Напишите в WhatsApp — текст уже готов.",
    required: "Заполните обязательные поля.",
  },
  ua: {
    title: "Заявка на бронювання",
    lead: "Дві хвилини. Ми перевіримо наявність і напишемо у WhatsApp з ціною. Форма ціну не рахує.",
    pickup: "Місце отримання",
    dropoff: "Місце повернення",
    same: "Те саме місце, що отримання",
    address: "Ваша адреса",
    pickupDate: "Дата отримання",
    pickupTime: "Час отримання",
    dropoffDate: "Дата повернення",
    dropoffTime: "Час повернення",
    flight: "Номер рейсу",
    optional: "необов'язково",
    car: "Автомобіль",
    passengers: "Кількість пасажирів",
    name: "Ваше ім'я",
    phone: "Телефон (WhatsApp)",
    email: "Електронна пошта",
    options: "Додатково",
    seat: "Дитяче крісло або бустер (безкоштовно)",
    driver: "Другий водій",
    message: "Коментар",
    promo: "Промокод",
    send: "Надіслати заявку",
    sending: "Надсилаємо…",
    short: "Мінімальний строк оренди — 3 дні. Заявку все одно можна надіслати, ми відповімо.",
    thanks: "Дякуємо! Заявку отримано. Ми перевіримо наявність і напишемо вам у WhatsApp із ціною та підтвердженням.",
    wa: "Надіслати ту саму заявку в WhatsApp",
    fail: "Заявка не надіслалась. Напишіть у WhatsApp — текст уже готовий.",
    required: "Заповніть обов'язкові поля.",
  },
  pl: {
    title: "Zgłoszenie rezerwacji",
    lead: "Dwie minuty. Sprawdzimy dostępność i odpiszemy na WhatsApp z ceną. Formularz nie liczy ceny.",
    pickup: "Miejsce odbioru",
    dropoff: "Miejsce zwrotu",
    same: "To samo miejsce co odbiór",
    address: "Twój adres",
    pickupDate: "Data odbioru",
    pickupTime: "Godzina odbioru",
    dropoffDate: "Data zwrotu",
    dropoffTime: "Godzina zwrotu",
    flight: "Numer lotu",
    optional: "opcjonalnie",
    car: "Auto",
    passengers: "Liczba pasażerów",
    name: "Imię i nazwisko",
    phone: "Telefon (WhatsApp)",
    email: "E-mail",
    options: "Dodatkowo",
    seat: "Fotelik lub podstawka (gratis)",
    driver: "Drugi kierowca",
    message: "Komentarz",
    promo: "Kod promocyjny",
    send: "Wyślij zgłoszenie",
    sending: "Wysyłamy…",
    short: "Minimalny wynajem to 3 dni. Zgłoszenie i tak można wysłać, odpowiemy.",
    thanks: "Dziękujemy! Zgłoszenie przyjęte. Sprawdzimy dostępność i napiszemy na WhatsApp z ceną i potwierdzeniem.",
    wa: "Wyślij to samo zgłoszenie na WhatsApp",
    fail: "Zgłoszenie nie wyszło. Napisz na WhatsApp — tekst jest już gotowy.",
    required: "Uzupełnij wymagane pola.",
  },
} as const;

export const countryCodes = dialCodes;

export type BookingInput = {
  honey: string;
  startedAt: number;
  lang: Lang;
  subject: string;
  replyTo: string;
  fields: Record<string, string>;
};

export const sendBooking = createServerFn({ method: "POST" })
  .validator((input: BookingInput) => input)
  .handler(async ({ data }) => {
    if (data.honey.trim()) return { ok: true, delivered: false };
    const fields: Record<string, string> = {};
    for (const [key, value] of Object.entries(data.fields)) {
      if (!key.startsWith("_") && typeof value === "string") fields[key] = value.slice(0, 500);
    }
    const response = await fetch(`https://formsubmit.co/ajax/${BOOKING_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: data.subject.slice(0, 180),
        _template: "table",
        _captcha: "false",
        _replyto: data.replyTo,
        ...fields,
      }),
    });
    const json = (await response.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
    const message = String(json.message ?? "");
    const accepted = json.success === true || json.success === "true" || /activat/i.test(message);
    return { ok: response.ok && accepted, delivered: response.ok && accepted, status: response.status, message };
  });
