"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import BookButton, { bookHref } from "./BookButton";
import { clinic, treatments } from "@/src/content/clinic";

// Hero deck: Consultation / Facials / Botox (mobile), Melanin Glow centre (desktop)
const mobileCards = [treatments[0], treatments[3], treatments[1]];
const desktopCards = [treatments[0], treatments[2], treatments[1]];

export default function Hero() {
  const [p, setP] = useState(0); // mobile deck spread progress 0→1
  const [spread, setSpread] = useState(0); // desktop
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setP(1); setSpread(1); return; }
    const t = setTimeout(() => setSpread(0.55), 1200);
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // Spec: p = clamp(scrollY / (0.55 * innerHeight))
        setP(Math.min(1, Math.max(0, window.scrollY / (0.55 * window.innerHeight))));
        setSpread(Math.min(1, Math.max(0.35, window.scrollY / 700 + 0.35)));
      });
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); };
  }, []);

  // Once spread, centre the deck so the middle card is active and edges peek.
  useEffect(() => {
    if (p >= 1 && deckRef.current && deckRef.current.scrollLeft === 0) {
      const el = deckRef.current;
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }
  }, [p]);

  return (
    <>
      {/* ---------- MOBILE HERO: full-bleed photo + card deck ---------- */}
      <section className="relative h-[100svh] max-h-[960px] min-h-[720px] overflow-clip bg-ink text-cream md:hidden" aria-label="Zuri Clinics">
        <div className="absolute inset-0" style={{ transform: `scale(${1 + p * 0.06}) translateY(${-p * 8}%)` }}>
          <Image src="/assets/hero.jpg" alt="preview-stock-hero-portrait" fill priority className="object-cover" sizes="100vw" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/45 to-navy/10" aria-hidden="true" />

        <div className="absolute inset-x-0 top-0 px-6 pt-10">
          <h1 className="font-semibold leading-[1.02]" style={{ fontSize: "clamp(2.9rem, 13vw, 4.6rem)" }}>
            <span className="mask-line"><span style={{ animationDelay: "0ms" }}>Be Zuri,</span></span>
            <span className="mask-line"><span style={{ animationDelay: "120ms" }}>Be Flawless.</span></span>
          </h1>
          <p className="rise mt-5 max-w-[88%] text-lg font-medium leading-relaxed text-white/90" style={{ animationDelay: "240ms" }}>
            Skin, hair &amp; wellness care for melanin-rich skin in Ajah &amp; Dawaki.
          </p>
          <p className="num rise mt-4 text-base font-medium text-white" style={{ animationDelay: "360ms" }}>
            Consultation ₦30,000&nbsp;&nbsp;·&nbsp;&nbsp;Facials from ₦55,000
          </p>
          <div className="rise mt-6" style={{ animationDelay: "480ms" }}>
            <BookButton>Book a Consultation</BookButton>
          </div>
        </div>

        {/* Deck: held together → spreads on scroll → snap carousel */}
        <div
          ref={deckRef}
          aria-label="Featured treatments, swipe sideways"
          className={`no-scrollbar absolute inset-x-0 bottom-10 flex gap-4 px-[18vw] pb-2 ${p >= 1 ? "snap-x snap-mandatory overflow-x-auto" : "overflow-hidden"}`}
          style={{ scrollPaddingLeft: "18vw" }}
        >
          {mobileCards.map((c, i) => {
            const heldX = (i - 1) * 5 - i * 68; // vw: pull all three to centre, edges peeking
            const x = heldX * (1 - p);
            const rot = (i - 1) * 4 * (1 - p);
            const scale = 0.92 + p * 0.08;
            const lift = i === 1 ? -12 * p : 0;
            return (
              <Link
                key={c.code}
                href={bookHref({ treatmentCode: c.code })}
                aria-label={`Book ${c.name}, ${c.price}`}
                className="w-[64vw] shrink-0 snap-center overflow-hidden rounded-[20px] bg-white text-left text-ink shadow-2xl"
                style={{
                  transform: `translateX(${x}vw) translateY(${lift}px) rotate(${rot}deg) scale(${scale})`,
                  zIndex: i === 1 ? 3 : 2,
                }}
              >
                <span className="relative block h-[24svh] min-h-[160px]">
                  <Image src={c.img} alt={c.alt} fill className="object-cover" sizes="64vw" priority={i === 1} />
                </span>
                <span className="flex items-center justify-between gap-2 p-4">
                  <span>
                    <span className="block text-xl font-semibold leading-tight">{c.name}</span>
                    <span className="num block text-lg font-semibold text-navy">{c.price}</span>
                  </span>
                  <span className="rounded-full bg-navy p-2.5 text-white"><Icon name="arrow" size={18} /></span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Mobile trust block */}
      <div className="bg-navy px-5 py-5 text-center font-semibold leading-relaxed tracking-normal text-cream md:hidden">
        Melanin-Skin Focus · Open Prices · Ajah &amp; Dawaki
      </div>

      {/* ---------- DESKTOP HERO (kept) ---------- */}
      <section className="mx-auto hidden max-w-7xl px-6 pt-4 md:block">
        <div className="overflow-hidden rounded-[28px] bg-navy px-12 py-16 text-cream">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="rise flex items-center gap-2 font-bold text-gold"><Icon name="follicle" />Ajah, Lagos · Dawaki, Abuja</p>
              <h1 className="rise mt-5 text-8xl font-semibold leading-[.9]" style={{ animationDelay: ".1s" }}>
                Be Zuri,<br />Be Flawless.
              </h1>
              <p className="rise mt-6 max-w-xl text-xl font-medium text-cream/85" style={{ animationDelay: ".2s" }}>
                Skin, hair and wellness care for melanin-rich skin. Open prices, real faces, easy booking.
              </p>
              <p className="num mt-6 text-lg font-bold">Consultation ₦30,000 · Facials from ₦55,000 · Botox &amp; fillers from ₦190,000</p>
              <div className="mt-8"><BookButton>Book a Consultation</BookButton></div>
              <p className="mt-3 font-medium text-cream/70">Opens WhatsApp · Replies during clinic hours</p>
            </div>
            <div className="relative mx-auto h-[520px] w-full max-w-[560px]" aria-label="Featured treatments">
              {desktopCards.map((c, i) => {
                const off = (i - 1) * (24 + spread * 165);
                const rot = (i - 1) * 5 * (1 - spread * 0.7);
                return (
                  <Link key={c.code} href={bookHref({ treatmentCode: c.code })}
                    aria-label={`Book ${c.name}, ${c.price}`}
                    className="absolute left-1/2 top-2 w-[52%] max-w-[270px] overflow-hidden rounded-[24px] bg-white text-left text-ink shadow-2xl transition-transform duration-700 ease-out"
                    style={{ transform: `translateX(calc(-50% + ${off}px)) rotate(${rot}deg)`, zIndex: i === 1 ? 3 : 2 }}>
                    <span className="relative block h-[360px]">
                      <Image src={c.img} alt={c.alt} fill className="object-cover" sizes="300px" priority={i === 1} />
                    </span>
                    <span className="block p-5">
                      <span className="block text-2xl font-semibold">{c.name}</span>
                      <span className="num mt-1 block text-xl font-semibold text-navy">{c.price}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="mt-12 grid gap-4 rounded-[24px] bg-ink p-6 font-bold sm:grid-cols-3">
            {[["drop", "Melanin-skin focus"], ["follicle", "Open prices"], ["pin", "Ajah & Dawaki"]].map(([n, t]) => (
              <p key={t} className="flex items-center gap-3"><span className="text-gold"><Icon name={n} /></span>{t}</p>
            ))}
          </div>
          <p className="num mt-4 font-bold text-cream/70">{clinic.phoneDisplay}</p>
        </div>
      </section>
    </>
  );
}
