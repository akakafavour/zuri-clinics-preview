import Image from "next/image";import Booking from "@/components/Booking";
export default function Page(){return <><section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
<div><h1 className="text-6xl font-black uppercase leading-[.9] sm:text-8xl">About<br/><span className="text-navy">Zuri Clinics</span></h1>
<p className="mt-6 text-2xl font-semibold leading-snug">Zuri Clinics was founded to give melanin-rich skin the dermatology it deserves. Care designed for our skin, not adapted for it.</p>
<p className="mt-5 text-lg font-medium text-ink/70">Beauty, skincare, dermatology, hair restoration and wellness in Ajah, Lagos and Dawaki, Abuja. Dermatology-led care and advanced technology, as stated by Zuri Clinics.</p>
<p className="mt-8 text-4xl font-black">Be Zuri, be flawless.</p></div>
<div className="relative h-[560px] overflow-hidden rounded-[28px]"><Image src="/assets/consult.jpg" alt="Consultation at Zuri Clinics" fill className="object-cover" sizes="640px"/></div>
</section><Booking/></>}