import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SignatureShelf from "@/components/SignatureShelf";
import BookButton from "@/components/BookButton";
import ReadyBand from "@/components/ReadyBand";
import Icon from "@/components/Icon";
import { clinic, treatments } from "@/src/content/clinic";

const icons = ["chair", "drop", "spark", "syringe", "wave", "follicle"];
// Editorial index order per blueprint
const index = [treatments[0], treatments[3], treatments[2], treatments[1], treatments[4], treatments[5]];
const faqs: [string, string][] = [
  ["How do I book?", "Tap Book, pick location, treatment, date and time, and send it on WhatsApp. We confirm your slot and location."],
  ["How much is consultation?", "₦30,000. Your treatment plan and final price are confirmed at consultation."],
  ["Do you treat melanin-rich skin?", "Yes. Melanin-skin care is our focus."],
  ["Where are you located?", "Ajah, Lagos and Dawaki, Abuja. Exact address is shared when you book."],
  ["Are prices fixed?", "Prices shown are December 2026 promotional rates. Final price is confirmed at consultation."],
];
const numbers: [string, string][] = [
  ["₦30,000", "Consultation"],
  ["2", "Locations"],
  ["2,000+", "Grafts starting point"],
  ["20%", "December offer"],
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Treatment index — mobile chunky stack / desktop editorial rows */}
      <section className="mx-auto max-w-7xl section-pad px-5 md:px-6">
        <h2 className="text-5xl font-semibold leading-[.95] md:text-7xl">What We Treat</h2>
        <p className="mt-3 text-xl font-semibold text-ink/70">Open prices. Tap to see what&apos;s involved.</p>
        <div className="mt-8 grid gap-2 md:mt-10 md:gap-0 md:overflow-hidden md:rounded-[28px] md:bg-white">
          {index.map((t, i) => (
            <Link key={t.code} href="/treatments"
              className="group grid min-h-[88px] grid-cols-[auto_1fr_auto] items-center gap-4 rounded-[20px] bg-white p-5 transition hover:bg-cream md:min-h-0 md:grid-cols-[90px_64px_1fr_auto_auto] md:rounded-none md:p-7">
              <span className="num text-4xl font-semibold text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative hidden h-16 w-16 overflow-hidden rounded-2xl md:block">
                <Image src={t.img} alt={t.alt} fill className="object-cover" sizes="64px" />
              </span>
              <span>
                <span className="flex items-center gap-2 text-[22px] font-semibold leading-tight md:text-3xl md:normal-case">
                  <span className="hidden text-gold md:block"><Icon name={icons[i]} /></span>{t.name}
                </span>
                <span className="num mt-1 block text-lg font-semibold text-navy md:hidden">{t.price}</span>
                <span className="mt-1 hidden font-medium text-ink/60 md:block">{t.desc}</span>
              </span>
              <span className="relative h-[72px] w-[72px] overflow-hidden rounded-2xl md:hidden">
                <Image src={t.img} alt={t.alt} fill className="object-cover" sizes="72px" />
              </span>
              <span className="num hidden text-2xl font-semibold text-navy md:block">{t.price}</span>
              <span className="hidden rounded-full bg-navy p-3 text-gold transition group-hover:rotate-45 md:block"><Icon name="arrow" /></span>
            </Link>
          ))}
        </div>
        <Link href="/treatments" className="mt-6 inline-block text-xl font-semibold text-navy underline decoration-gold decoration-4 underline-offset-8 md:normal-case">
          See All Treatments &amp; Prices ↗
        </Link>
      </section>

      <SignatureShelf />

      {/* Why Zuri — mobile portrait + 2x2 number blocks / desktop split */}
      <section className="mx-auto grid max-w-7xl items-stretch gap-4 section-pad px-5 md:gap-6 md:px-6 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] md:aspect-auto md:min-h-[520px]">
          <Image src="/assets/analysis.jpg" alt="preview-stock-skin-analysis" fill className="object-cover" sizes="(max-width:768px) 100vw, 640px" />
        </div>
        <div className="rounded-[28px] bg-white p-6 md:p-12">
          <h2 className="text-5xl font-semibold leading-[.95]">Care Built Around Your Skin</h2>
          <p className="mt-4 text-lg font-semibold text-ink/70 md:mt-5 md:text-xl">
            Skin, hair and wellness care designed for melanin-rich skin, with open prices before you commit.
          </p>
          {(clinic.claims.dermatologists || clinic.claims.advancedTech) && (
            <p className="mt-3 font-semibold text-ink/60">
              {[clinic.claims.dermatologists && "Dermatology-led care", clinic.claims.advancedTech && "Advanced technology"].filter(Boolean).join(" · ")}
              {" "}— claims as stated by Zuri Clinics.
            </p>
          )}
          <div className="num mt-6 grid grid-cols-2 gap-3 md:mt-10 md:gap-8">
            {numbers.map(([n, l], i) => (
              <p key={l} className={`rounded-[20px] p-5 md:rounded-none md:bg-transparent md:p-0 ${i % 2 ? "bg-navy text-cream" : "bg-cream"}`}>
                <span className={`block text-[32px] font-semibold leading-none md:text-5xl ${i % 2 ? "text-gold md:text-navy" : "text-navy"}`}>{n}</span>
                <span className={`mt-2 block text-xs font-semibold tracking-normal md:text-base md:font-bold md:normal-case md:tracking-normal ${i % 2 ? "text-cream/80 md:text-ink/60" : "text-ink/60"}`}>{l}</span>
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Melanin Glow — mobile stack / desktop collage */}
      <section className="mx-auto max-w-7xl section-pad px-5 md:px-6">
        {/* Mobile stack */}
        <div className="overflow-hidden rounded-[28px] md:hidden">
          <div className="bg-white p-6">
            <p className="font-semibold tracking-normal text-gold">Zuri Signature</p>
            <h2 className="mt-2 text-5xl font-semibold leading-[.95]">Melanin Glow</h2>
            <p className="mt-3 text-lg font-semibold text-ink/70">Tone, texture and glow for melanin-rich skin.</p>
          </div>
          <div className="relative h-[46svh] min-h-[320px]">
            <Image src="/assets/facial.jpg" alt="preview-stock-facial-glow" fill className="object-cover" sizes="100vw" />
          </div>
          <div className="bg-navy p-6 text-cream">
            <p className="num text-4xl font-semibold text-gold">₦145,000</p>
            <BookButton detail={{ treatmentCode: "Z-03" }} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-navy">
              Explore Package
            </BookButton>
          </div>
          <div className="bg-cream p-6">
            <p className="font-semibold tracking-normal text-navy">December at Zuri</p>
            <p className="mt-2 text-lg font-semibold text-ink/75">{clinic.offer.text}</p>
            <BookButton whatsapp={false} detail={{ treatmentCode: "Z-04" }} className="mt-4 inline-block text-base font-semibold text-navy underline decoration-navy/30 underline-offset-8">
              Book the December Offer
            </BookButton>
          </div>
        </div>
        {/* Desktop collage (kept) */}
        <div className="relative hidden overflow-hidden rounded-[28px] md:block">
          <div className="relative h-[620px]">
            <Image src="/assets/facial.jpg" alt="preview-stock-facial-glow" fill className="object-cover" sizes="1280px" />
          </div>
          <div className="absolute left-10 top-10 max-w-md rounded-[24px] bg-white p-7">
            <p className="font-semibold tracking-normal text-gold">Zuri Signature</p>
            <h2 className="mt-2 text-5xl font-semibold leading-[.95]">Melanin Glow</h2>
            <p className="mt-3 text-lg font-medium text-ink/70">Tone, texture and glow for melanin-rich skin.</p>
            <p className="num mt-4 text-3xl font-semibold text-navy">₦145,000</p>
            <BookButton detail={{ treatmentCode: "Z-03" }} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-navy ring-1 ring-navy/10">
              Book a Consultation
            </BookButton>
          </div>
          <div className="absolute bottom-5 left-10 rounded-[20px] bg-navy p-5 font-bold text-cream">
            December at Zuri — {clinic.offer.text}
          </div>
        </div>
      </section>

      <ReadyBand />

      {/* Locations + FAQ */}
      <section className="mx-auto max-w-7xl section-pad px-5 md:px-6">
        <h2 className="text-5xl font-semibold md:text-7xl">Find Us</h2>
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
          {clinic.locations.map((l, i) => (
            <article key={l.id} className={`rounded-[24px] p-7 md:rounded-[28px] md:p-8 ${i === 0 ? "bg-navy text-cream" : "bg-cream ring-1 ring-navy/10 md:bg-white"}`}>
              <span className="text-gold"><Icon name="pin" size={36} /></span>
              <h3 className="mt-4 text-4xl font-semibold md:normal-case">{l.name}</h3>
              <p className={`mt-3 text-lg font-semibold ${i === 0 ? "text-cream/75" : "text-ink/65"}`}>
                {l.address ?? "Address & hours shared on booking"}
              </p>
              <BookButton whatsapp={false} detail={{ locationId: l.id }}
                className={`mt-6 inline-flex items-center gap-2 text-base font-semibold underline underline-offset-8 ${i === 0 ? "text-white decoration-white/40" : "text-navy decoration-navy/30"}`}>
                Book at {l.short} ↗
              </BookButton>
            </article>
          ))}
        </div>

        <h2 className="mt-16 text-5xl font-semibold md:mt-20">Questions</h2>
        <div className="mt-6 grid gap-2 md:mt-8 md:gap-0 md:overflow-hidden md:rounded-[28px] md:bg-white">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-[20px] bg-white md:rounded-none">
              <summary className="flex min-h-[64px] cursor-pointer items-center justify-between gap-4 p-5 text-xl font-semibold leading-tight md:p-7 md:text-2xl md:normal-case">
                {q}
                <span className="shrink-0 text-3xl font-semibold text-gold group-open:hidden">+</span>
                <span className="hidden shrink-0 text-3xl font-semibold text-gold group-open:block">−</span>
              </summary>
              <p className="px-5 pb-6 text-lg font-medium text-ink/70 md:px-7">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
