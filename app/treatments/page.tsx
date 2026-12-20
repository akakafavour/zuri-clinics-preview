"use client";
import { useState } from "react";
import Link from "next/link";
import { treatments, categories } from "@/lib/data";
import { BookBtn, Faq } from "@/components/ui";
export default function Treatments(){
 const [open,setOpen]=useState<string|null>(null);
 const groups=[...new Set(treatments.map(t=>t.cat))];
 return <>
  <section className="wrap page-head"><h1>Treatments &amp; prices</h1><p>Open prices, grouped clearly.</p></section>
  <section className="wrap"><div className="cat-grid">{categories.map(c=>(
   <div key={c.name} className="cat"><img src={c.img} alt=""/><p className="cat-title">{c.name}</p></div>))}
  </div></section>
  <section className="wrap" id="prices" style={{paddingBottom:20}}>
   {groups.map(g=><div key={g}><h2 className="group-h">{g}</h2><div className="price-list">
    {treatments.filter(t=>t.cat===g).map(t=><div key={t.slug}>
     <button className="price-row" onClick={()=>setOpen(open===t.slug?null:t.slug)} aria-expanded={open===t.slug} aria-controls={`price-${t.slug}`}>
      <span><span className="price-name">{t.name}</span><span className="price-desc">{t.desc}</span></span><span className="pr">{t.price}</span><span className="plus" aria-hidden="true">{open===t.slug?"−":"+"}</span>
     </button>
     {open===t.slug && <div className="price-detail" id={`price-${t.slug}`}><p>{t.who}</p><BookBtn dark/></div>}
    </div>)}
   </div></div>)}
  </section>
  <section className="wrap"><div className="steps">
   {[["Consultation","Assessment before any treatment plan."],["Plan & price","Final price confirmed before you proceed."],["Treatment","Dermatology-led care for melanin-rich skin."],["Aftercare","Aftercare guidance and follow-up."]].map(([t,d])=>(
    <div className="step" key={t}><h3>{t}</h3><p>{d}</p></div>))}
  </div></section>
  <Faq/>
 </>;
}
