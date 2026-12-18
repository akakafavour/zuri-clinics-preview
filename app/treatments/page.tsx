import Image from "next/image";import Booking from "@/components/Booking";import {treatments,wa} from "@/lib/data";
export default function Page(){return <><section className="mx-auto max-w-7xl px-6 py-16">
<h1 className="text-6xl font-black uppercase leading-[.9] sm:text-8xl">Treatments<br/><span className="text-navy">&amp; prices</span></h1>
<p className="mt-5 text-xl font-semibold text-ink/70">Open prices. Grouped clearly. Final price confirmed at consultation.</p>
<div className="mt-10 overflow-hidden rounded-[28px] bg-white">{treatments.map(t=><details key={t.code} className="group p-6 sm:p-7">
<summary className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-4"><span className="text-2xl font-black sm:text-3xl">{t.name}<span className="block text-base font-bold text-gold">{t.cat} · {t.code}</span></span><span className="num text-xl font-black text-navy sm:text-2xl">{t.price}</span></summary>
<div className="mt-5 grid gap-5 sm:grid-cols-[220px_1fr]"><div className="relative h-44 overflow-hidden rounded-[20px]"><Image src={t.img} alt={t.name} fill className="object-cover" sizes="220px"/></div>
<div><p className="text-lg font-medium text-ink/70">{t.desc}</p><p className="mt-3 font-semibold text-ink/60">Duration and downtime confirmed at consultation.</p>
<a href={wa(`Hello Zuri Clinics, I would like to book ${t.name} (${t.price}).`)} className="mt-5 inline-block rounded-full bg-navy px-6 py-3 font-black text-cream">Book {t.name}</a></div></div></details>)}</div>
</section><Booking/></>}