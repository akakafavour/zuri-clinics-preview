import Link from "next/link";import Icon,{WhatsAppIcon} from "./Icon";import {wa} from "@/lib/data";
export default function Footer(){const strip="BE ZURI, BE FLAWLESS ✦ AJAH, LAGOS ✦ DAWAKI, ABUJA ✦ WHATSAPP +234 812 833 1967 ✦ MELANIN-SKIN DERMATOLOGY ✦ ";
return <footer className="mt-24">
<svg viewBox="0 0 1440 70" className="block w-full text-gold" preserveAspectRatio="none" aria-hidden="true"><path d="M0 45 C180 5 360 75 540 40 S900 5 1080 42 S1320 70 1440 35 L1440 70 L0 70 Z" fill="currentColor"/></svg>
<div className="overflow-hidden rounded-t-[32px] bg-ink text-cream">
<div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.3fr_2fr]">
<div><p className="text-7xl font-black leading-[.85] sm:text-8xl">Zuri<span className="text-gold">.</span></p><p className="mt-3 text-sm font-bold tracking-[.35em] text-gold">CLINICS</p>
<p className="mt-6 max-w-sm text-xl font-semibold">Be Zuri, be flawless.</p>
<a href={wa("Hello Zuri Clinics, I would like to book a consultation.")} className="mt-7 inline-flex items-center gap-3 rounded-full bg-wa px-6 py-4 text-lg font-black text-ink"><WhatsAppIcon/>Talk to a dermatologist</a>
<p className="mt-5 flex items-center gap-2 font-semibold text-gold"><WhatsAppIcon size={18}/>+234 812 833 1967</p></div>
<div className="grid gap-10 sm:grid-cols-3">
<div><h3 className="text-lg font-black text-gold">Clinic</h3><ul className="mt-4 space-y-3 font-medium"><li><Link href="/treatments">Treatments</Link></li><li><Link href="/prices">Prices &amp; booking</Link></li><li><Link href="/about">About</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
<div><h3 className="text-lg font-black text-gold">Locations</h3><ul className="mt-4 space-y-3 font-medium"><li>Ajah, Lagos</li><li>Dawaki, Abuja</li><li className="text-cream/70">Exact address shared on booking</li></ul></div>
<div><h3 className="text-lg font-black text-gold">Connect</h3><ul className="mt-4 space-y-3 font-medium">
<li><a className="flex gap-2" href={wa("Hello Zuri Clinics")}><WhatsAppIcon size={20}/>WhatsApp</a></li>
<li><a className="flex gap-2" href="tel:+2348128331967"><Icon name="phone" size={20}/>Phone</a></li>
<li><a className="flex gap-2" href="mailto:zuriclinics@yahoo.com"><Icon name="mail" size={20}/>Email</a></li>
<li><a className="flex gap-2" href="https://instagram.com/zuri_clinics"><Icon name="ig" size={20}/>@zuri_clinics</a></li>
<li><a className="flex gap-2" href="https://facebook.com/zuriclinics"><Icon name="fb" size={20}/>@zuriclinics</a></li></ul></div>
</div></div>
<div className="overflow-hidden bg-navy py-4"><div className="marquee flex w-max whitespace-nowrap text-lg font-black tracking-wide"><span>{strip.repeat(2)}</span><span>{strip.repeat(2)}</span></div></div>
<div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 py-6 text-sm text-cream/70"><span>© 2026 Zuri Clinics</span><span>Prices are December 2026 promotional rates, confirmed at consultation.</span><span>Preview photography, replaced with clinic photos at launch.</span></div>
</div></footer>}
