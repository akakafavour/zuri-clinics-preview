import { BookBtn } from "@/components/ui";
export default function Locations(){
 return <>
  <section className="wrap page-head"><h1>Our Clinics</h1><p>Exact address and opening hours are shared when you book.</p></section>
  <section className="wrap" style={{paddingBottom:72}}>
   <div className="mapbox"><img src="/images/map.jpg" alt="Map with Ajah and Dawaki locations"/>
    <span className="pin-label pin-ajah" aria-hidden="true">Ajah</span><span className="pin-label pin-dawaki" aria-hidden="true">Dawaki</span>
   </div>
   <div className="loc-cards">
    <div className="loc-big" id="ajah"><h2>Ajah, Lagos</h2><p>Consultation ₦30,000</p><BookBtn dark/></div>
    <div className="loc-big" id="dawaki"><h2>Dawaki, Abuja</h2><p>Consultation ₦30,000</p><BookBtn dark/></div>
   </div>
   <div className="dark-block"><h2>Getting to us</h2>
    <p>Book a visit and we confirm your slot, location and directions on WhatsApp at +234 812 833 1967.</p>
    <p style={{marginTop:26}}><BookBtn/></p>
   </div>
  </section>
 </>;
}
