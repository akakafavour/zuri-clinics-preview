import BookButton from "./BookButton";
import { clinic } from "@/src/content/clinic";

export default function ReadyBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 md:px-6">
      <div className="rounded-[28px] bg-navy px-6 py-14 text-center text-white md:px-12 md:py-20">
        <h2 className="text-5xl font-semibold leading-[1.02] md:text-7xl">Ready When You Are</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/85">
          Pick your location, treatment, date and time. We confirm on WhatsApp.
          Consultation ₦30,000, open prices, no surprises.
        </p>
        <div className="mt-8"><BookButton>Book Your Visit</BookButton></div>
        <p className="num mt-5 font-medium text-white/70">{clinic.phoneDisplay} · Ajah &amp; Dawaki</p>
      </div>
    </section>
  );
}
