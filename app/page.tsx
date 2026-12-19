"use client";
import { useState } from "react";
import Link from "next/link";
import { treatments, categories } from "@/lib/data";
import { BookBtn, Faq } from "@/components/ui";

const showcase = treatments.filter(t=>["consultation","facials","melanin-glow","botox-fillers","hair-transplant","fat-dissolving"].includes(t.slug));
export default function Home(){
 const [active,setActive]=useState(2);
 const [loc,setLoc]=useState("Ajah, Lagos");
 return <>
  <section className="hero"><div className="hero-wm">ZURI</div><div className="wrap hero-grid">
   <div className="hero-copy">
    <h1>Be Zuri,<br/>be flawless.</h1>
    <p className="hero-sub">Dermatology-led skin, hair and wellness care in Ajah, Lagos and Dawaki, Abuja.</p>
    <p className="price-strip">Consultation ₦30,000 · Facials from ₦55,000 · Botox &amp; fillers from ₦190,000</p>
    <BookBtn dark/>
   </div>
   <div className="hero-bento">
    <div className="hero-img"><img src="/images/hero.jpg" alt="Glowing melanin skin at Zuri Clinics"/></div>
    <div className="tile tile-navy"><b>₦30,000</b><span>Consultation</span></div>
    <div className="tile tile-cream"><b>Ajah · Dawaki</b><span>Lagos · Abuja</span></div>
   </div>
  </div></section>

  <section className="section wrap">
   <div className="sec-head"><h2>What we treat</h2><BookBtn dark/></div>
   <div className="cat-grid">{categories.map(c=>(
    <Link key={c.name} href="/treatments/" className="cat"><img src={c.img} alt={c.name}/><h3>{c.name}</h3></Link>))}
   </div>
   <div className="acc">{showcase.map((t,i)=>(
    <button key={t.slug} className={`acc-item ${active===i?"active":""}`} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onClick={()=>setActive(i)} aria-label={t.name}>
     <img src={t.img} alt={t.name}/>
     <span className="acc-label"><span>{t.name}</span></span>
     <span className="acc-body"><h3>{t.name}</h3><p>{t.price}</p></span>
    </button>))}
   </div>
  </section>

  <section className="wrap"><div className="why-band">
   <img src="/images/room.jpg" alt=""/>
   <div className="why-inner">
    <div className="why-top"><h2>Why Zuri</h2><p>Dermatology-led care, advanced technology and a melanin-skin focus, in Ajah and Dawaki.</p></div>
    <div className="stat-card">
     <div className="stat"><b>₦30,000</b><span>Consultation</span></div>
     <div className="stat"><b>2</b><span>Clinics — Ajah &amp; Dawaki</span></div>
     <div className="stat"><b>2,000+</b><span>Grafts starting point</span></div>
    </div>
   </div>
  </div>
  <div className="steps">
   {[["Consultation","Assessment before any treatment plan."],["Plan & price","Final price confirmed before you proceed."],["Treatment","Dermatology-led care for melanin-rich skin."],["Aftercare","Aftercare guidance and follow-up."]].map(([t,d],i)=>(
    <div className="step" key={t}><div className="step-num">{i+1}</div><h3>{t}</h3><p>{d}</p></div>))}
  </div></section>

  <section className="section wrap"><div className="bento">
   <div className="b-img1"><img src="/images/facial.jpg" alt="Melanin Glow facial at Zuri Clinics"/></div>
   <div className="b-navy"><h3>Melanin Glow</h3><p>Tone, texture and glow for melanin-rich skin.</p><p className="b-price">₦145,000</p></div>
   <div><img src="/images/consultation.jpg" alt="Consultation at Zuri Clinics"/></div>
   <div className="b-gold"><h3>December at Zuri</h3><p>20% off treatments. Free skin consultation with any facial.</p><div><BookBtn dark/></div></div>
  </div></section>

  <section className="wrap"><div className="loc-grid">
   <div>
    <h2>Find us in Lagos and Abuja.</h2>
    <div className="loc-pills">{["Ajah, Lagos","Dawaki, Abuja"].map(l=>(
     <button key={l} className={loc===l?"on":""} onClick={()=>setLoc(l)}>{l}</button>))}
    </div>
    <div className="loc-card"><b>{loc}</b><p>Consultation ₦30,000</p></div>
    <BookBtn dark/>
   </div>
   <div className="mapbox"><img src="/images/map.jpg" alt="Map with Ajah and Dawaki locations"/>
    <span className="pin-label pin-ajah">Ajah</span><span className="pin-label pin-dawaki">Dawaki</span>
   </div>
  </div></section>

  <Faq/>
 </>;
}
