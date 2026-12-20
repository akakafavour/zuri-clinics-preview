import { BookBtn } from "@/components/ui";
export default function About(){
 return <>
  <section className="wrap soco">
   <h1>Care built <span className="pill-img"><img src="/images/hero.jpg" alt=""/></span> around melanin skin.</h1>
  </section>
  <section className="wrap" style={{paddingBottom:72}}>
   <div className="about-grid">
    <img src="/images/clinician.jpg" alt="Zuri Clinics clinician"/>
    <img src="/images/room.jpg" alt="Treatment room at Zuri Clinics"/>
   </div>
   <div className="claims">
    <p>Treatments designed for melanin-rich skin, not adapted for it.</p>
    <BookBtn/>
   </div>
   <div className="steps">
    {[["Dermatology-led care","Assessment before any treatment plan."],["Two clinics","Ajah, Lagos and Dawaki, Abuja."],["Melanin-skin focus","Tone, texture and glow, planned for melanin-rich skin."],["Open prices","Prices confirmed before you proceed."]].map(([t,d])=>(
     <div className="step" key={t}><h3>{t}</h3><p>{d}</p></div>))}
   </div>
  </section>
 </>;
}
