"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { clinic, treatments, wa, bookingMessage, type Treatment } from "@/src/content/clinic";
import Icon, { WhatsAppIcon } from "./Icon";

const TIMES = ["10:00 AM", "11:30 AM", "1:00 PM", "3:00 PM", "4:30 PM"];
const FAQS: [string, string][] = [
  ["How Do I Book?", "Pick your location, treatment, date and preferred time on this page, then send it on WhatsApp. We confirm your exact slot and location."],
  ["How Much Is Consultation?", "₦30,000. Your treatment plan and final price are confirmed at consultation."],
  ["Where Are You Located?", "Ajah, Lagos and Dawaki, Abuja. Exact address is shared when you book."],
  ["Are Prices Fixed?", "Prices shown are December 2026 promotional rates. Final price is confirmed at consultation."],
];

/**
 * /book — dedicated booking page.
 * Calendar + preferred time | Location + treatment + name | Live ticket → WhatsApp.
 * Client-side only, no storage. Preselect via ?location=ajah&treatment=Z-02
 */
export default function BookPage() {
  const now = useMemo(() => new Date(), []);
  const [cursor, setCursor] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const [day, setDay] = useState<number | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [locId, setLocId] = useState<string | null>(null);
  const [treat, setTreat] = useState<Treatment | null>(null);
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const lastSend = useRef(0);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const l = q.get("location");
    if (l && clinic.locations.some((x) => x.id === l)) setLocId(l);
    const t = q.get("treatment");
    if (t) {
      const found = treatments.find((x) => x.code === t || x.slug === t);
      if (found) setTreat(found);
    }
  }, []);

  const loc = clinic.locations.find((l) => l.id === locId) || null;
  const dateLabel = day
    ? new Date(cursor.getFullYear(), cursor.getMonth(), day).toLocaleDateString("en-GB", {
        day: "numeric", month: "short", year: "numeric",
      })
    : null;
  const complete = !!(loc && treat && dateLabel && time);
  const msg = complete
    ? bookingMessage({ date: dateLabel!, time: time!, location: loc!.name, treatment: treat!, name })
    : "";
  const daysInMonth = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const firstOffset = (new Date(cursor.getFullYear(), cursor.getMonth(), 1).getDay() + 6) % 7;
  const moveMonth = (n: number) => { setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + n, 1)); setDay(null); };

  const send = () => {
    const t = Date.now();
    if (t - lastSend.current < 800 || !complete) return;
    lastSend.current = t;
    window.open(wa(msg), "_blank");
    setSent(true);
  };

  return (
    <>
      <section className="section-pad mx-auto max-w-7xl px-5 md:px-6">
        <h1 className="font-semibold leading-[1.02]" style={{ fontSize: "clamp(2.9rem, 9vw, 5.5rem)" }}>
          Book Your Visit
        </h1>
        <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-ink/70">
          Pick a date, time, location and treatment. We confirm on WhatsApp.
        </p>

        <div className="mt-12 grid gap-6 rounded-[28px] bg-white p-5 ring-1 ring-navy/10 md:p-10 lg:grid-cols-2">
          {/* Calendar + time */}
          <div>
            <div className="flex items-center justify-between">
              <button aria-label="Previous Month" onClick={() => moveMonth(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-2xl font-semibold text-navy">‹</button>
              <h2 className="text-2xl font-semibold text-navy">
                {cursor.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
              </h2>
              <button aria-label="Next Month" onClick={() => moveMonth(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-2xl font-semibold text-navy">›</button>
            </div>
            <div className="mt-5 grid grid-cols-7 gap-1 text-center text-sm font-semibold text-navy/50">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i} className="py-1">{d}</span>)}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstOffset }).map((_, i) => <span key={"e" + i} />)}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => {
                const past = new Date(cursor.getFullYear(), cursor.getMonth(), d) <
                  new Date(now.getFullYear(), now.getMonth(), now.getDate());
                return (
                  <button key={d} disabled={past} onClick={() => setDay(d)} aria-pressed={day === d}
                    className={`num flex aspect-square min-h-[44px] items-center justify-center rounded-full text-lg font-semibold transition active:scale-110 ${day === d ? "bg-navy text-white ring-4 ring-navy/20" : "bg-cream text-ink hover:bg-navy/10"} ${past ? "opacity-25" : ""}`}>
                    {d}
                  </button>
                );
              })}
            </div>
            <h2 className="mt-8 text-xl font-semibold text-navy">Preferred Time</h2>
            <p className="mt-1 font-medium text-ink/60">Exact slot confirmed on WhatsApp.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TIMES.map((t) => (
                <button key={t} onClick={() => setTime(t)} aria-pressed={time === t}
                  className={`num min-h-[48px] rounded-full px-5 py-3 text-base font-semibold ${time === t ? "bg-navy text-white" : "bg-cream text-navy ring-1 ring-navy/10"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Location + treatment + name */}
          <div>
            <h2 className="text-xl font-semibold text-navy">Location</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {clinic.locations.map((l) => (
                <button key={l.id} onClick={() => setLocId(l.id)} aria-pressed={locId === l.id}
                  className={`rounded-[20px] p-5 text-left ${locId === l.id ? "bg-navy text-white" : "bg-cream text-ink ring-1 ring-navy/10"}`}>
                  <span className={locId === l.id ? "text-white" : "text-navy"}><Icon name="pin" /></span>
                  <span className="mt-2 block text-xl font-semibold">{l.name}</span>
                  <span className={`font-medium ${locId === l.id ? "text-white/75" : "text-ink/60"}`}>
                    {l.address ?? "Address shared on confirmation"}
                  </span>
                </button>
              ))}
            </div>

            <label className="mt-7 block text-xl font-semibold text-navy">Treatment
              <select value={treat?.code ?? ""} onChange={(e) => setTreat(treatments.find((t) => t.code === e.target.value) || null)}
                className="mt-3 w-full rounded-[16px] bg-cream p-4 text-base font-semibold ring-1 ring-navy/10">
                <option value="" disabled>Choose a treatment</option>
                {treatments.map((t) => <option key={t.code} value={t.code}>{t.name} — {t.price}</option>)}
              </select>
            </label>

            <label className="mt-5 block text-xl font-semibold text-navy">
              Your Name <span className="text-base font-medium text-ink/50">(Optional)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name"
                className="mt-3 w-full rounded-[16px] bg-cream p-4 text-base font-semibold ring-1 ring-navy/10 placeholder:text-ink/40" />
            </label>
          </div>

          {/* Ticket + send */}
          <div className="rounded-[24px] bg-ink p-6 text-white md:p-8 lg:col-span-2">
            <p className="font-semibold text-white/70">Your Booking</p>
            <div className="num mt-5 grid gap-4 sm:grid-cols-4">
              {([
                ["Date", dateLabel ?? "Pick a date"],
                ["Time", time ? `${time} (preferred)` : "Pick a time"],
                ["Location", loc?.name ?? "Pick a location"],
                ["Treatment", treat ? `${treat.name} — ${treat.price}` : "Pick a treatment"],
              ] as [string, string][]).map(([k, v]) => (
                <p key={k + v} className="ticket-row">
                  <span className="block text-sm font-semibold text-white/60">{k}</span>
                  <strong className="text-lg font-semibold">{v}</strong>
                </p>
              ))}
            </div>
            {complete && <p className="mt-6 whitespace-pre-line rounded-[16px] bg-white/10 p-4 font-medium leading-relaxed">{msg}</p>}
            <button disabled={!complete} onClick={send}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-navy disabled:opacity-40 sm:w-auto sm:px-8">
              <span className="shrink-0 text-wa"><WhatsAppIcon size={18} /></span>
              {complete ? "Send Booking on WhatsApp" : "Complete Above to Book"}
            </button>
            {sent && (
              <p className="mt-4 font-medium text-white/85">
                Opening WhatsApp…{" "}
                <a href={wa(msg)} target="_blank" rel="noreferrer" className="font-semibold text-white underline underline-offset-4">
                  Tap here if WhatsApp didn&apos;t open
                </a>{" "}
                or call <a href={`tel:${clinic.phone}`} className="num font-semibold text-white underline underline-offset-4">{clinic.phoneDisplay}</a>.
              </p>
            )}
          </div>
        </div>
        <p className="mt-6 font-medium text-ink/60">
          Consultation {clinic.consultation.priceLabel}. December 2026 promotional prices confirmed at consultation.
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-5 pb-[72px] md:px-6 md:pb-[110px]">
        <h2 className="text-5xl font-semibold md:text-6xl">Questions</h2>
        <div className="mt-8 grid gap-2 md:gap-0 md:overflow-hidden md:rounded-[28px] md:bg-white md:ring-1 md:ring-navy/10">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group rounded-[20px] bg-white ring-1 ring-navy/10 md:rounded-none md:ring-0">
              <summary className="flex min-h-[64px] cursor-pointer items-center justify-between gap-4 p-5 text-xl font-semibold leading-tight md:p-7 md:text-2xl">
                {q}
                <span className="shrink-0 text-3xl font-semibold text-navy group-open:hidden">+</span>
                <span className="hidden shrink-0 text-3xl font-semibold text-navy group-open:block">−</span>
              </summary>
              <p className="px-5 pb-6 text-lg font-medium leading-relaxed text-ink/70 md:px-7">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
