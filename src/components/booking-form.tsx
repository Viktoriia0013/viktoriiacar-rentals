import { useMemo, useState } from "react";
import type { Lang } from "@/lib/copy";
import { bookingCopy, BOOKING_EMAIL, carLabel, carValues, countryCodes, locationIds, locationLabel } from "@/lib/booking";

const fieldClass = "mt-1 w-full min-h-12 min-w-0 max-w-full rounded-xl border border-line bg-sand px-3 py-3 text-base";

function daysBetween(start: string, end: string) {
  if (!start || !end) return null;
  const a = Date.parse(`${start}T00:00:00`);
  const b = Date.parse(`${end}T00:00:00`);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.round((b - a) / 86400000);
}

export function BookingForm({ lang }: { lang: Lang }) {
  const t = bookingCopy[lang];
  const [honey, setHoney] = useState("");
  const [pickup, setPickup] = useState("office");
  const [pickupAddress, setPickupAddress] = useState("");
  const [same, setSame] = useState(true);
  const [dropoff, setDropoff] = useState("office");
  const [dropoffAddress, setDropoffAddress] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("10:00");
  const [dropoffDate, setDropoffDate] = useState("");
  const [dropoffTime, setDropoffTime] = useState("10:00");
  const [flight, setFlight] = useState("");
  const [car, setCar] = useState(carValues[0]);
  const [passengers, setPassengers] = useState("2");
  const [name, setName] = useState("");
  const [code, setCode] = useState("+34");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [seat, setSeat] = useState(false);
  const [driver, setDriver] = useState(false);
  const [message, setMessage] = useState("");
  const [promo, setPromo] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [formError, setFormError] = useState("");

  const rentalDays = daysBetween(pickupDate, dropoffDate);
  const short = rentalDays !== null && rentalDays < 3;
  const pickupPlace = pickup === "other" ? pickupAddress.trim() : locationLabel(lang, pickup);
  const dropPlace = same ? pickupPlace : dropoff === "other" ? dropoffAddress.trim() : locationLabel(lang, dropoff);

  const waText = useMemo(() => {
    const lines = [
      name,
      `${t.car}: ${carLabel(lang, car)}`,
      `${t.pickup}: ${pickupPlace} ${pickupDate} ${pickupTime}`,
      `${t.dropoff}: ${dropPlace} ${dropoffDate} ${dropoffTime}`,
      `${t.passengers}: ${passengers}`,
      flight ? `${t.flight}: ${flight}` : "",
      seat ? t.seat : "",
      driver ? t.driver : "",
      promo ? `${t.promo}: ${promo}` : "",
      message,
    ].filter(Boolean);
    return `https://wa.me/34603984653?text=${encodeURIComponent(lines.join("\n"))}`;
  }, [car, driver, dropPlace, dropoffDate, dropoffTime, flight, lang, message, name, passengers, pickupDate, pickupPlace, pickupTime, promo, seat, t]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError("");
    if (!pickupPlace || !dropPlace || !pickupDate || !dropoffDate || !name.trim() || !phone.trim() || !email.trim()) {
      setFormError(t.required);
      return;
    }
    if (honey.trim()) {
      setStatus("done");
      return;
    }
    setStatus("sending");
    const yes = lang === "ru" ? "да" : lang === "ua" ? "так" : lang === "pl" ? "tak" : "yes";
    const noWord = lang === "ru" ? "нет" : lang === "ua" ? "ні" : lang === "pl" ? "nie" : "no";
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${BOOKING_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New booking request — ${car} — ${pickupDate}`,
          _template: "table",
          _captcha: "false",
          _replyto: email.trim(),
          Language: lang.toUpperCase(),
          Name: name.trim(),
          Phone: `${code} ${phone.trim()}`,
          Email: email.trim(),
          "Pick-up location": pickupPlace,
          "Drop-off location": dropPlace,
          "Pick-up date": pickupDate,
          "Pick-up time": pickupTime,
          "Drop-off date": dropoffDate,
          "Drop-off time": dropoffTime,
          "Flight number": flight.trim() || "—",
          Car: car,
          Passengers: passengers,
          "Child seat": seat ? yes : noWord,
          "Second driver": driver ? yes : noWord,
          Message: message.trim() || "—",
          "Promo code": promo.trim() || "—",
          "Rental days": rentalDays === null ? "—" : String(rentalDays),
        }),
      });
      const json = (await response.json().catch(() => ({}))) as { success?: boolean | string; message?: string };
      const messageText = String(json.message ?? "");
      const accepted = json.success === true || json.success === "true" || /activat/i.test(messageText);
      setStatus(response.ok && accepted ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div id="booking" className="scroll-mt-24 rounded-[1.6rem] border border-line bg-paper p-5 text-ink sm:p-6">
        <h2 className="font-display text-3xl text-navy">{t.title}</h2>
        <p className="mt-3 text-base leading-relaxed">{t.thanks}</p>
        <a href={waText} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-navy px-5 text-paper">{t.wa}</a>
      </div>
    );
  }

  return (
    <form id="booking" onSubmit={onSubmit} className="relative scroll-mt-24 max-w-full space-y-3 overflow-hidden rounded-[1.6rem] border border-line bg-paper p-4 text-ink sm:p-6" noValidate>
      <h2 className="font-display text-3xl text-navy">{t.title}</h2>
      <p className="text-sm leading-relaxed text-muted">{t.lead}</p>
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>Company<input value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          {t.pickup}
          <select value={pickup} onChange={(e) => setPickup(e.target.value)} className={fieldClass}>
            {locationIds.map((id) => <option key={id} value={id}>{locationLabel(lang, id)}</option>)}
          </select>
        </label>
        <label className="block text-sm">
          {t.dropoff}
          <select value={same ? pickup : dropoff} disabled={same} onChange={(e) => setDropoff(e.target.value)} className={fieldClass}>
            {locationIds.map((id) => <option key={id} value={id}>{locationLabel(lang, id)}</option>)}
          </select>
        </label>
      </div>
      <label className="flex min-h-11 items-center gap-2 text-sm">
        <input type="checkbox" checked={same} onChange={(e) => setSame(e.target.checked)} className="h-5 w-5" />
        {t.same}
      </label>
      {pickup === "other" ? (
        <label className="block text-sm">{t.address}<input value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} className={fieldClass} /></label>
      ) : null}
      {!same && dropoff === "other" ? (
        <label className="block text-sm">{t.address}<input value={dropoffAddress} onChange={(e) => setDropoffAddress(e.target.value)} className={fieldClass} /></label>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">{t.pickupDate}<input type="date" required value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className={fieldClass} /></label>
        <label className="block text-sm">{t.pickupTime}<input type="time" required value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className={fieldClass} /></label>
        <label className="block text-sm">{t.dropoffDate}<input type="date" required value={dropoffDate} onChange={(e) => setDropoffDate(e.target.value)} className={fieldClass} /></label>
        <label className="block text-sm">{t.dropoffTime}<input type="time" required value={dropoffTime} onChange={(e) => setDropoffTime(e.target.value)} className={fieldClass} /></label>
      </div>
      {short ? <p className="rounded-xl bg-sand px-3 py-3 text-sm text-navy">{t.short}</p> : null}
      <label className="block text-sm">{t.flight} <span className="text-muted">({t.optional})</span><input value={flight} onChange={(e) => setFlight(e.target.value)} className={fieldClass} /></label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-sm">
          {t.car}
          <select value={car} onChange={(e) => setCar(e.target.value as (typeof carValues)[number])} className={fieldClass}>
            {carValues.map((value) => <option key={value} value={value}>{carLabel(lang, value)}</option>)}
          </select>
        </label>
        <label className="block text-sm">
          {t.passengers}
          <select value={passengers} onChange={(e) => setPassengers(e.target.value)} className={fieldClass}>
            {Array.from({ length: 9 }, (_, i) => String(i + 1)).map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm">{t.name}<input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} /></label>
      <div className="grid grid-cols-[7.5rem_1fr] gap-3">
        <label className="block text-sm">{t.phone}
          <select value={code} onChange={(e) => setCode(e.target.value)} className={fieldClass}>
            {countryCodes.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="block text-sm">&nbsp;
          <input required type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={fieldClass} />
        </label>
      </div>
      <label className="block text-sm">{t.email}<input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={fieldClass} /></label>
      <fieldset className="space-y-2">
        <legend className="text-sm">{t.options}</legend>
        <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={seat} onChange={(e) => setSeat(e.target.checked)} className="h-5 w-5" />{t.seat}</label>
        <label className="flex min-h-11 items-center gap-2 text-sm"><input type="checkbox" checked={driver} onChange={(e) => setDriver(e.target.checked)} className="h-5 w-5" />{t.driver}</label>
      </fieldset>
      <label className="block text-sm">{t.message} <span className="text-muted">({t.optional})</span><textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} className={fieldClass} /></label>
      <label className="block text-sm">{t.promo} <span className="text-muted">({t.optional})</span><input value={promo} onChange={(e) => setPromo(e.target.value)} className={fieldClass} /></label>
      {formError ? <p className="text-sm text-navy">{formError}</p> : null}
      {status === "error" ? (
        <div className="space-y-3">
          <p className="text-sm">{t.fail}</p>
          <a href={waText} className="inline-flex min-h-12 items-center rounded-full border border-navy px-5">{t.wa}</a>
        </div>
      ) : null}
      <button type="submit" disabled={status === "sending"} className="min-h-12 w-full rounded-full bg-gold font-medium text-navy">{status === "sending" ? t.sending : t.send}</button>
    </form>
  );
}
