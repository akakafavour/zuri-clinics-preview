import Link from "next/link";import {wa} from "@/lib/data";import {WhatsAppIcon} from "./Icon";
export default function Nav(){return <header className="sticky top-3 z-50 px-3 sm:px-6"><nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full bg-navy px-5 py-3 text-cream shadow-xl">
<Link href="/" className="leading-none"><span className="block text-2xl font-black tracking-tight">Zuri</span><span className="block text-[10px] font-bold tracking-[.35em] text-gold">CLINICS</span></Link>
<div className="hidden items-center gap-7 font-semibold md:flex"><Link href="/treatments">Treatments</Link><Link href="/prices">Prices &amp; booking</Link><Link href="/locations">Locations</Link><Link href="/about">About</Link></div>
<a href={wa("Hello Zuri Clinics, I would like to book a consultation.")} className="flex items-center gap-2 rounded-full bg-wa px-4 py-2.5 font-bold text-ink"><WhatsAppIcon size={19}/>Talk to us</a>
</nav></header>}
