"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clinic } from "@/src/content/clinic";
import BookButton from "./BookButton";

const LINKS: [string, string][] = [
  ["Treatments", "/treatments"],
  ["Prices", "/prices"],
  ["Locations", "/locations"],
  ["About", "/about"],
  ["Contact", "/contact"],
  ["Book", "/book"],
];

export function Wordmark({ light = false, big = false }: { light?: boolean; big?: boolean }) {
  return (
    <span className="leading-none">
      <span className={`script block ${big ? "text-6xl" : "text-4xl"} ${light ? "text-cream" : "text-navy"}`}>Zuri Clinics</span>
    </span>
  );
}

export default function Nav() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [menu]);

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-50 bg-cream/95 px-4 py-2 backdrop-blur md:hidden">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="Zuri Clinics home"><Wordmark /></Link>
          <button aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-navy text-2xl font-semibold text-cream">
            {menu ? "×" : "☰"}
          </button>
        </div>
      </header>

      {/* Mobile full-screen menu sheet */}
      {menu && (
        <div className="fixed inset-0 z-[80] flex flex-col bg-navy px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4 text-cream md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between">
            <Wordmark light />
            <button aria-label="Close menu" onClick={() => setMenu(false)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-2xl font-semibold text-navy">×</button>
          </div>
          <nav className="mt-10 grid gap-2">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setMenu(false)}
                className="rounded-[20px] bg-white/10 px-6 py-5 text-[28px] font-semibold leading-none">
                {label}
              </Link>
            ))}
          </nav>
          <BookButton onClick={() => setMenu(false)} className="mt-auto flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-navy">
            Talk to a Dermatologist
          </BookButton>
          <p className="num mt-3 text-center font-semibold text-cream/70">{clinic.phoneDisplay} · Ajah &amp; Dawaki</p>
        </div>
      )}

      {/* Desktop nav (kept) */}
      <header className="sticky top-3 z-50 hidden px-6 md:block">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full bg-navy px-6 py-3 text-cream shadow-xl">
          <Link href="/" aria-label="Zuri Clinics home"><Wordmark light /></Link>
          <div className="flex items-center gap-7 font-semibold">
            {LINKS.slice(0, 4).map(([label, href]) => <Link key={href} href={href}>{label === "Prices" ? "Prices & Booking" : label}</Link>)}
          </div>
          <BookButton className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-base font-semibold text-navy">Book</BookButton>
        </nav>
      </header>
    </>
  );
}
