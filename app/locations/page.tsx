import Icon from "@/components/Icon";import BookButton from "@/components/BookButton";import {clinic} from "@/src/content/clinic";
export default function Page(){return <section className="mx-auto max-w-7xl section-pad px-5 md:px-6">
<h1 className="text-6xl font-semibold leading-[.9] sm:text-8xl">Our<br/><span className="text-navy">Locations</span></h1>
<div className="mt-10 grid gap-5 md:grid-cols-2">{clinic.locations.map(l=><article key={l.id} className="rounded-[28px] bg-navy p-9 text-cream">
<span className="text-gold"><Icon name="pin" size={42}/></span><h2 className="mt-5 text-5xl font-semibold">{l.name}</h2>
<p className="mt-4 text-lg font-medium text-cream/75">Exact address and opening hours are shared when you book on WhatsApp.</p>
<BookButton detail={{locationId:l.id}} className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-base font-semibold text-navy">Book at {l.short}</BookButton></article>)}</div></section>}