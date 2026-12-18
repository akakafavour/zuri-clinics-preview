import Image from "next/image";import Link from "next/link";import Hero from "@/components/Hero";import Booking from "@/components/Booking";import Icon from "@/components/Icon";import {treatments,wa} from "@/lib/data";
const icons=["chair","syringe","spark","drop","wave","follicle"];
const faqs=[["How do I book?","Pick a date above and send it on WhatsApp. We confirm your slot and location."],["How much is consultation?","₦30,000. Your treatment plan and final price are confirmed at consultation."],["Do you treat melanin-rich skin?","Yes. Melanin-skin dermatology is our focus."],["Where are you located?","Ajah, Lagos and Dawaki, Abuja. Exact address is shared when you book."],["Are prices fixed?","Prices shown are December 2026 promotional rates. Final price is confirmed at consultation."]];
export default function Home(){return <>
<Hero/>
<section className="mx-auto max-w-7xl px-6 py-20">
 <h2 className="text-5xl font-black uppercase sm:text-7xl">What we treat</h2>
 <p className="mt-3 text-xl font-semibold text-ink/70">Open prices. No hidden costs.</p>
 <div className="mt-10 overflow-hidden rounded-[28px] bg-white">
 {treatments.slice(0,6).map((t,i)=><Link key={t.code} href="/treatments" className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 p-5 transition hover:bg-cream sm:grid-cols-[90px_64px_1fr_auto_auto] sm:p-7">
  <span className="num text-4xl font-black text-gold">{String(i+1).padStart(2,"0")}</span>
  <span className="relative hidden h-16 w-16 overflow-hidden rounded-2xl sm:block"><Image src={t.img} alt="" fill className="object-cover" sizes="64px"/></span>
  <span><span className="flex items-center gap-2 text-2xl font-black sm:text-3xl"><span className="text-gold"><Icon name={icons[i]}/></span>{t.name}</span><span className="mt-1 block font-medium text-ink/60">{t.desc}</span></span>
  <span className="num text-xl font-black text-navy sm:text-2xl">{t.price}</span>
  <span className="hidden rounded-full bg-navy p-3 text-gold transition group-hover:rotate-45 sm:block"><Icon name="arrow"/></span>
 </Link>)}
 </div>
 <Link href="/treatments" className="mt-6 inline-block text-xl font-black text-navy underline decoration-gold decoration-4 underline-offset-8">See all treatments &amp; prices</Link>
</section>

<section className="mx-auto max-w-7xl px-6 pb-20">
 <h2 className="text-5xl font-black uppercase sm:text-7xl">Signature treatments.<br/><span className="text-navy">Clear prices.</span></h2>
 <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
 {[treatments[2],treatments[1],treatments[5],treatments[6]].map(t=><article key={t.code} className="overflow-hidden rounded-[24px] bg-navy text-cream">
  <div className="relative h-80"><Image src={t.img} alt={t.name} fill className="object-cover" sizes="320px"/></div>
  <div className="flex items-end justify-between gap-3 p-6"><div><h3 className="text-2xl font-black">{t.name}</h3><p className="num mt-1 text-xl font-black text-gold">{t.price}</p></div>
  <a aria-label={`Book ${t.name}`} href={wa(`Hello Zuri Clinics, I would like to book ${t.name} (${t.price}).`)} className="rounded-full bg-gold p-3 text-ink"><Icon name="arrow"/></a></div>
 </article>)}
 </div>
</section>

<section className="mx-auto grid max-w-7xl items-stretch gap-6 px-6 pb-20 lg:grid-cols-2">
 <div className="relative min-h-[520px] overflow-hidden rounded-[28px]"><Image src="/assets/analysis.jpg" alt="Skin analysis at Zuri Clinics" fill className="object-cover" sizes="640px"/></div>
 <div className="rounded-[28px] bg-white p-8 sm:p-12">
  <h2 className="text-5xl font-black uppercase leading-[.95]">Care built around your skin</h2>
  <p className="mt-5 text-xl font-medium text-ink/70">Dermatology-led care, advanced technology and a melanin-skin focus, as stated by Zuri Clinics.</p>
  <div className="num mt-10 grid grid-cols-2 gap-8">
   {[["₦30,000","Consultation"],["2","Locations"],["2,000+","Grafts starting point"],["20%","December offer"]].map(([n,l])=><p key={l}><span className="block text-5xl font-black text-navy">{n}</span><span className="font-bold text-ink/60">{l}</span></p>)}
  </div>
 </div>
</section>

<section className="mx-auto max-w-7xl px-3 pb-20 sm:px-6">
 <div className="relative overflow-hidden rounded-[28px]">
  <div className="relative h-[620px]"><Image src="/assets/facial.jpg" alt="Melanin Glow treatment" fill className="object-cover" sizes="1280px"/></div>
  <div className="absolute left-5 top-5 max-w-md rounded-[24px] bg-white p-7 sm:left-10 sm:top-10">
   <p className="font-black tracking-wide text-gold">ZURI SIGNATURE</p>
   <h2 className="mt-2 text-5xl font-black uppercase leading-[.95]">Melanin Glow</h2>
   <p className="mt-3 text-lg font-medium text-ink/70">Tone, texture and glow for melanin-rich skin.</p>
   <p className="num mt-4 text-3xl font-black text-navy">₦145,000</p>
   <a href={wa("Hello Zuri Clinics, I would like to book the Melanin Glow Package (₦145,000).")} className="mt-5 inline-block rounded-full bg-navy px-6 py-3.5 font-black text-cream">Book consultation</a>
  </div>
  <div className="absolute bottom-5 left-5 right-5 rounded-[20px] bg-navy p-5 font-bold text-cream sm:left-10 sm:right-auto">December at Zuri — 20% off treatments. Free skin consultation with any facial.</div>
 </div>
</section>

<Booking/>

<section className="mx-auto max-w-7xl px-6 py-20">
 <h2 className="text-5xl font-black uppercase sm:text-7xl">Find us</h2>
 <div className="mt-10 grid gap-5 md:grid-cols-2">
 {["Ajah, Lagos","Dawaki, Abuja"].map(l=><article key={l} className="rounded-[28px] bg-white p-8">
  <span className="text-gold"><Icon name="pin" size={36}/></span>
  <h3 className="mt-4 text-4xl font-black">{l}</h3>
  <p className="mt-3 text-lg font-medium text-ink/65">Exact address and opening hours are shared when you book.</p>
  <a href={wa(`Hello Zuri Clinics, I would like to book at ${l}.`)} className="mt-6 inline-block rounded-full bg-navy px-6 py-3.5 font-black text-cream">Book at {l.split(",")[0]}</a>
 </article>)}
 </div>
 <h2 className="mt-20 text-5xl font-black uppercase">Questions</h2>
 <div className="mt-8 overflow-hidden rounded-[28px] bg-white">
 {faqs.map(([q,a])=><details key={q} className="group p-6 sm:p-7"><summary className="flex cursor-pointer items-center justify-between gap-4 text-2xl font-black">{q}<span className="text-gold transition group-open:rotate-45"><Icon name="spark"/></span></summary><p className="mt-3 max-w-3xl text-lg font-medium text-ink/70">{a}</p></details>)}
 </div>
</section>
</>}
