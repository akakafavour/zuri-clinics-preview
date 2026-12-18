"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import Icon from "./Icon";
import Link from "next/link";
import { treatments } from "@/src/content/clinic";
import { bookHref } from "./BookButton";

const picks = [treatments[2], treatments[1], treatments[5], treatments[6]]; // Glow, Botox, Hair, Weight-loss

export default function SignatureShelf() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const card = el.scrollWidth / picks.length;
    setActive(Math.min(picks.length - 1, Math.round(el.scrollLeft / card)));
  };
  return (
    <section className="mx-auto max-w-7xl section-pad md:px-6">
      <h2 className="px-5 text-5xl font-semibold leading-[.95] md:px-0 md:text-7xl">
        Signature treatments.<br /><span className="text-navy">Clear prices.</span>
      </h2>
      <div ref={ref} onScroll={onScroll}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mt-10 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
        {picks.map((t) => (
          <article key={t.code} className="w-[85vw] shrink-0 snap-center overflow-hidden rounded-[24px] bg-navy text-cream md:w-auto">
            <div className="relative aspect-[4/5] md:aspect-auto md:h-80">
              <Image src={t.img} alt={t.alt} fill className="object-cover" sizes="(max-width:768px) 85vw, 320px" />
            </div>
            <div className="flex items-end justify-between gap-3 p-6">
              <div>
                <h3 className="text-2xl font-semibold leading-tight">{t.name}</h3>
                <p className="num mt-1 text-xl font-semibold text-gold">{t.price}</p>
              </div>
              <Link aria-label={`Book ${t.name}`} href={bookHref({ treatmentCode: t.code })}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-navy">
                <Icon name="arrow" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2 md:hidden" aria-hidden="true">
        {picks.map((t, i) => (
          <span key={t.code} className={`h-2.5 w-2.5 rounded-full ${i === active ? "bg-navy" : "bg-navy/25"}`} />
        ))}
      </div>
    </section>
  );
}
