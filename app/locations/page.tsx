import Icon from "@/components/Icon";import {wa} from "@/lib/data";
export default function Page(){return <section className="mx-auto max-w-7xl px-6 py-16">
<h1 className="text-6xl font-black uppercase leading-[.9] sm:text-8xl">Our<br/><span className="text-navy">locations</span></h1>
<div className="mt-10 grid gap-5 md:grid-cols-2">{["Ajah, Lagos","Dawaki, Abuja"].map(l=><article key={l} className="rounded-[28px] bg-navy p-9 text-cream">
<span className="text-gold"><Icon name="pin" size={42}/></span><h2 className="mt-5 text-5xl font-black">{l}</h2>
<p className="mt-4 text-lg font-medium text-cream/75">Exact address and opening hours are shared when you book on WhatsApp.</p>
<a href={wa(`Hello Zuri Clinics, I would like to book at ${l}.`)} className="mt-7 inline-block rounded-full bg-gold px-6 py-3.5 font-black text-ink">Book at {l.split(",")[0]}</a></article>)}</div></section>}