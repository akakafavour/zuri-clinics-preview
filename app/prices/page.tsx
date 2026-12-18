import Booking from "@/components/Booking";import {treatments} from "@/lib/data";
export default function Page(){return <><section className="mx-auto max-w-7xl px-6 py-16">
<h1 className="text-6xl font-black uppercase leading-[.9] sm:text-8xl">Prices<br/><span className="text-navy">&amp; booking</span></h1>
<div className="num mt-10 overflow-hidden rounded-[28px] bg-white">{treatments.map(t=><p key={t.code} className="flex items-center justify-between gap-4 p-6 text-xl font-black sm:p-7 sm:text-2xl"><span>{t.name}<span className="block text-sm font-bold text-gold">{t.code}</span></span><span className="text-navy">{t.price}</span></p>)}</div>
<p className="mt-5 font-semibold text-ink/60">December 2026 promotional rates, confirmed at consultation.</p></section><Booking/></>}