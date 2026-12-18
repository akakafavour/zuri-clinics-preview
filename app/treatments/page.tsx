import Image from "next/image";import ReadyBand from "@/components/ReadyBand";import {treatments} from "@/lib/data";import BookButton from "@/components/BookButton";
export default function Page(){return <><section className="mx-auto max-w-7xl section-pad px-5 md:px-6">
<h1 className="text-6xl font-semibold leading-[.9] sm:text-8xl">Treatments<br/><span className="text-navy">&amp; Prices</span></h1>
<p className="mt-5 text-xl font-semibold text-ink/70">Open prices. Grouped clearly. Final price confirmed at consultation.</p>
<div className="mt-10 overflow-hidden rounded-[28px] bg-white">{treatments.map(t=><details key={t.code} className="group p-6 sm:p-7">
<summary className="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-4"><span className="text-2xl font-semibold sm:text-3xl">{t.name}<span className="block text-base font-bold text-gold">{t.cat} · {t.code}</span></span><span className="num text-xl font-semibold text-navy sm:text-2xl">{t.price}</span></summary>
<div className="mt-5 grid gap-5 sm:grid-cols-[220px_1fr]"><div className="relative h-44 overflow-hidden rounded-[20px]"><Image src={t.img} alt={t.name} fill className="object-cover" sizes="220px"/></div>
<div><p className="text-lg font-medium text-ink/70">{t.desc}</p><p className="mt-3 font-semibold text-ink/60">Duration and downtime confirmed at consultation.</p>
<BookButton detail={{treatmentCode:t.code}} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-navy ring-1 ring-navy/15">Book {t.name}</BookButton></div></div></details>)}</div>
</section><ReadyBand/></>}