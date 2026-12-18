import Image from "next/image";import ReadyBand from "@/components/ReadyBand";
export default function Page(){return <><section className="mx-auto grid max-w-7xl items-center gap-10 section-pad px-5 md:px-6 lg:grid-cols-2">
<div><h1 className="text-6xl font-semibold leading-[.9] sm:text-8xl">About<br/><span className="text-navy">Zuri Clinics</span></h1>
<p className="mt-6 text-2xl font-semibold leading-snug">Zuri Clinics was founded to give melanin-rich skin the dermatology it deserves. Care designed for our skin, not adapted for it.</p>
<p className="mt-5 text-lg font-medium text-ink/70">Beauty, skincare, hair restoration and wellness in Ajah, Lagos and Dawaki, Abuja, designed for melanin-rich skin with open prices.</p>
<p className="mt-8 text-4xl font-semibold">Be Zuri, be flawless.</p></div>
<div className="relative h-[560px] overflow-hidden rounded-[28px]"><Image src="/assets/consult.jpg" alt="preview-stock-consultation" fill className="object-cover" sizes="640px"/></div>
</section><ReadyBand/></>}