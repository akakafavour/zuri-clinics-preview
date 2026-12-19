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
   <div key={c.name} className="cat"><img src={c.img} alt={c.name}/><h3>{c.name}</h3></div>))}
  </div></section>
  <section className="wrap" style={{paddingBottom:20}}>
   {groups.map(g=><div key={g}><h2 className="group-h">{g}</h2><div className="price-list">
    {treatments.filter(t=>t.cat===g).map(t=><div key={t.slug}>
     <button className="price-row" onClick={()=>setOpen(open===t.slug?null:t.slug)} aria-expanded={open===t.slug}>
      <span><h3>{t.name}</h3><span>{t.desc}</span></span><span className="pr">{t.price}</span>
     </button>
     {open===t.slug && <div className="price-detail"><p>{t.who}</p><BookBtn dark/></div>}
    </div>)}
   </div></div>)}
  </section>
  <section className="wrap"><div className="steps">
   {[["Consultation","Assessment before any treatment plan."],["Plan & price","Final price confirmed before you proceed."],["Treatment","Dermatology-led care for melanin-rich skin."],["Aftercare","Aftercare guidance and follow-up."]].map(([t,d],i)=>(
    <div className="step" key={t}><div className="step-num">{i+1}</div><h3>{t}</h3><p>{d}</p></div>))}
  </div></section>
  <Faq/>
 </>;
}
