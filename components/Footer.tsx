"use client";
import Link from "next/link";
import Icon, { WhatsAppIcon } from "./Icon";
import { clinic } from "@/src/content/clinic";
import BookButton, { bookHref } from "./BookButton";
import { Wordmark } from "./Nav";

export default function Footer() {
  const strip = "Be Zuri, Be Flawless ✦ Ajah, Lagos ✦ Dawaki, Abuja ✦ WhatsApp +234 812 833 1967 ✦ Melanin-Skin Care ✦ ";
  const contact: [string, string, string][] = [
    ["ig", "Instagram", clinic.instagram],
    ["fb", "Facebook", clinic.facebook],
    ["mail", "Email", clinic.email],
    ["phone", "Phone", clinic.phoneDisplay],
  ];
  const hrefs: Record<string, string> = {
    Instagram: clinic.instagramUrl,
    Facebook: clinic.facebookUrl,
    Email: `mailto:${clinic.email}`,
    Phone: `tel:${clinic.phone}`,
  };
  return (
    <footer className="mt-20 md:mt-24">
      <svg viewBox="0 0 1440 70" className="block w-full text-gold" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 45 C180 5 360 75 540 40 S900 5 1080 42 S1320 70 1440 35 L1440 70 L0 70 Z" fill="currentColor" />
      </svg>
      <div className="overflow-hidden rounded-t-[32px] bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:px-6 md:py-16 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Wordmark light big />
            <p className="mt-4 text-xl font-semibold">Be Zuri, be flawless.</p>
            <BookButton className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-navy md:inline-flex md:w-auto md:py-3.5">
              Talk to a Dermatologist
            </BookButton>
            <p className="num mt-5 flex items-center gap-2 text-lg font-semibold text-gold">
              <span className="text-wa"><WhatsAppIcon size={20} /></span>{clinic.phoneDisplay}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 md:gap-10">
            <div>
              <h3 className="text-lg font-semibold text-cream">Clinic</h3>
              <ul className="mt-3 grid gap-2 font-semibold md:mt-4 md:space-y-3">
                {[["Treatments", "/treatments"], ["Prices & booking", "/prices"], ["About", "/about"], ["Contact", "/contact"]].map(([l, h]) => (
                  <li key={h}><Link href={h} className="flex min-h-[48px] items-center rounded-[14px] bg-white/10 px-4 text-lg font-semibold md:min-h-0 md:bg-transparent md:px-0 md:text-base md:font-semibold">{l}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-cream">Locations</h3>
              <ul className="mt-3 space-y-2 font-semibold md:mt-4 md:space-y-3">
                {clinic.locations.map((l) => (
                  <li key={l.id}>
                    <Link href={bookHref({ locationId: l.id })}
                      className="flex min-h-[48px] w-full items-center justify-between rounded-[14px] bg-white/10 px-4 text-left text-lg font-semibold md:min-h-0 md:bg-transparent md:px-0 md:text-base md:font-semibold">
                      {l.name}<span className="md:hidden">↗</span>
                    </Link>
                  </li>
                ))}
                <li className="px-1 text-cream/70 md:px-0">Address shared on booking</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-cream">Connect</h3>
              <ul className="mt-3 grid gap-2 font-semibold md:mt-4 md:space-y-3">
                {contact.map(([icon, label, value]) => (
                  <li key={label}>
                    <a href={hrefs[label]} className="flex min-h-[56px] items-center gap-3 rounded-[14px] bg-white/10 px-4 md:min-h-0 md:bg-transparent md:px-0">
                      <span className="text-gold"><Icon name={icon} size={24} /></span>
                      <span><span className="block font-semibold">{label}</span><span className="num block text-cream/75">{value}</span></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="overflow-hidden bg-navy py-4" aria-hidden="true">
          <div className="marquee flex w-max whitespace-nowrap text-lg font-semibold tracking-normal">
            <span>{strip.repeat(2)}</span><span>{strip.repeat(2)}</span>
          </div>
        </div>
        {/* Extra bottom padding on mobile so the dock never covers legal text */}
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-5 pb-8 pt-6 text-sm font-semibold text-cream/70 md:px-6 md:pb-6">
          <span>© 2026 Zuri Clinics</span>
          <span>Prices are December 2026 promotional rates, confirmed at consultation.</span>
          <span>Preview photography, replaced with clinic photos at launch.</span>
        </div>
      </div>
    </footer>
  );
}
