"use client";
import { useState } from "react";
import Link from "next/link";
import { treatments } from "@/lib/data";
import { BookBtn, Faq } from "@/components/ui";

const Arrow = () => (
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 18 18 6M9 6h9v9"/></svg>
);

const programs = [
 { name: "Skin & Dermatology", list: "Consultation · Facials · Melanin Glow", price: "Facials from ₦55,000", tone: "light" },
 { name: "Injectables & Threads", list: "Botox & fillers · PDO threads", price: "From ₦180,000", tone: "light" },
 { name: "Hair & Scalp", list: "Hair transplant, planned at consultation", price: "From ₦3,000,000", tone: "light" },
 { name: "Body & Wellness", list: "Weight-loss injection · Fat dissolving", price: "From ₦90,000", tone: "navy" },
];

export default function Home() {
 const [loc, setLoc] = useState("Ajah, Lagos");
 return <>
  {/* Hero — Eterna wordmark + portrait card, Beyond Ordinary glass card + circular CTA */}
  <section className="hero"><div className="wrap hero-grid">
   <div className="hero-panel">
    <p className="hero-clinic">Dermatology-led clinics in Ajah, Lagos and Dawaki, Abuja</p>
    <h1><span className="wordmark">Zuri</span><span className="hero-tag">Be Zuri,<br/>be flawless.</span></h1>
    <p className="hero-sub">Skin, hair and wellness care for melanin-rich skin. Assessed first, priced openly.</p>
    <div className="hero-foot">
     <BookBtn dark/>
     <p className="hero-locs">Ajah, Lagos<br/>Dawaki, Abuja</p>
    </div>
   </div>
   <div className="hero-photo">
    <img src="/images/hero.jpg" alt="Glowing melanin skin at Zuri Clinics"/>
    <div className="glass-card">
     <p className="glass-title">Open prices</p>
     <dl>
      <div><dt>Consultation</dt><dd>₦30,000</dd></div>
      <div><dt>Facials</dt><dd>from ₦55,000</dd></div>
      <div><dt>Botox &amp; fillers</dt><dd>from ₦190,000</dd></div>
     </dl>
    </div>
    <Link href="/book/" className="disc-cta"><Arrow/><span>Book a visit</span></Link>
   </div>
  </div></section>

  {/* Service rows — Russian list rhythm */}
  <section className="section wrap">
   <div className="sec-head">
    <div><h2>What we treat</h2><p className="sec-sub">Every treatment starts with a consultation. Prices are open before you book.</p></div>
    <BookBtn dark/>
   </div>
   <div className="svc-rows">{treatments.map(t => (
    <Link key={t.slug} href={`/treatments/${t.slug}/`} className="svc-row">
     <img src={t.img} alt=""/>
     <span className="svc-text"><span className="svc-name">{t.name}</span><span className="svc-desc">{t.desc}</span></span>
     <span className="svc-price">{t.price}</span>
     <span className="arrow-disc" aria-hidden="true"><Arrow/></span>
    </Link>))}
   </div>
  </section>

  {/* Standards band — Eterna deep-colour band, navy in the red role */}
  <section className="wrap"><div className="standards">
   <div className="standards-main">
    <h2>Our standard of care</h2>
    <p className="standards-intro">Assessment before any treatment plan, and a final price confirmed before you proceed.</p>
    <div className="standards-grid">
     <div><h3>Dermatology-led</h3><p>Care led by dermatology, not guesswork.</p></div>
     <div><h3>Melanin-skin focus</h3><p>Treatments chosen for melanin-rich skin.</p></div>
     <div><h3>Open prices</h3><p>Consultation ₦30,000. No price surprises.</p></div>
     <div><h3>Two clinics</h3><p>Ajah, Lagos and Dawaki, Abuja.</p></div>
    </div>
   </div>
   <div className="standards-card">
    <img src="/images/products.jpg" alt=""/>
    <h3>December at Zuri</h3>
    <p>20% off treatments. Free skin consultation with any facial.</p>
    <BookBtn dark/>
   </div>
  </div></section>

  {/* Why us — Russian cards around a centre word */}
  <section className="section wrap">
   <div className="why-grid">
    <div className="why-card"><h3>Consultation</h3><p>Assessment before any treatment plan. ₦30,000, in Ajah or Dawaki.</p></div>
    <div className="why-centre">
     <span className="rings" aria-hidden="true"><span/><span/><span/></span>
     <h2>Why<br/>Zuri?</h2>
    </div>
    <div className="why-card"><h3>Plan &amp; price</h3><p>Your plan and final price are confirmed before you proceed.</p></div>
    <div className="why-card"><h3>Treatment</h3><p>Dermatology-led care for melanin-rich skin, hair and body.</p></div>
    <div className="why-card"><h3>Aftercare</h3><p>Aftercare guidance and follow-up after your visit.</p></div>
   </div>
  </section>

  {/* Care programs bento — Eterna tiles, Russian arrow discs */}
  <section className="wrap">
   <div className="sec-head centre">
    <div><h2>Care, planned around your skin</h2><p className="sec-sub">Programmes are selected individually, after a professional consultation.</p></div>
   </div>
   <div className="programs">
    <div className="prog-photo"><img src="/images/facial.jpg" alt="Facial treatment at Zuri Clinics"/></div>
    {programs.map(p => (
     <Link key={p.name} href="/treatments/" className={`prog ${p.tone === "navy" ? "prog-navy" : ""}`}>
      <span className="prog-name">{p.name}</span>
      <span className="prog-list">{p.list}</span>
      <span className="prog-price">{p.price}</span>
      <span className="arrow-disc" aria-hidden="true"><Arrow/></span>
     </Link>))}
   </div>
  </section>

  {/* Circular feature — Russian closing section */}
  <section className="section wrap"><div className="feature">
   <div className="feature-copy">
    <h2>Melanin Glow</h2>
    <p className="feature-who">For uneven tone and texture on melanin-rich skin.</p>
    <p className="feature-price">₦145,000</p>
    <BookBtn dark/>
   </div>
   <div className="feature-circle"><img src="/images/facial.jpg" alt="Melanin Glow facial at Zuri Clinics"/></div>
   <p className="feature-text">Tone, texture and glow — planned at consultation, matched to your skin on the day.</p>
  </div></section>

  <section className="wrap"><div className="loc-grid">
   <div>
    <h2>Find us in Lagos and Abuja.</h2>
    <div className="loc-pills">{["Ajah, Lagos", "Dawaki, Abuja"].map(l => (
     <button key={l} className={loc === l ? "on" : ""} onClick={() => setLoc(l)} aria-pressed={loc === l}>{l}</button>))}
    </div>
    <div className="loc-card" aria-live="polite"><b>{loc}</b><p>Consultation ₦30,000</p></div>
    <BookBtn dark/>
   </div>
   <div className="mapbox"><img src="/images/map.jpg" alt="Map with Ajah and Dawaki locations"/>
    <span className="pin-label pin-ajah" aria-hidden="true">Ajah</span><span className="pin-label pin-dawaki" aria-hidden="true">Dawaki</span>
   </div>
  </div></section>

  <Faq/>
 </>;
}
