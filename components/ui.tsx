"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { faqs } from "@/lib/data";

export const WaIcon = () => (
 <svg viewBox="0 0 24 24" aria-hidden="true" className="wa-ic"><path fill="#25D366" d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 21.8c-1.8 0-3.6-.5-5.2-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.4-7.3c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.2-.8.9-1 1.1-.2.2-.4.2-.6.1-.3-.1-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.5-.9-2.1-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.8 4.3 2.8 1.2 3.3 1 3.9.9.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4z"/></svg>
);
const IgIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>);
const FbIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6v4h3v8h4v-8h3l1-4h-4V6.8c0-.4.3-.8.8-.8H15z"/></svg>);
const MailIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>);
const PhoneIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>);

export function Socials({light=false}:{light?:boolean}) {
 return <div className={`socials ${light?"light":""}`}>
  <a href="https://wa.me/2348128331967" aria-label="WhatsApp"><WaIcon/></a>
  <a href="https://instagram.com/zuri_clinics" aria-label="Instagram @zuri_clinics"><IgIcon/></a>
  <a href="https://facebook.com/zuriclinics" aria-label="Facebook @zuriclinics"><FbIcon/></a>
  <a href="mailto:zuriclinics@yahoo.com" aria-label="Email"><MailIcon/></a>
  <a href="tel:+2348128331967" aria-label="Phone"><PhoneIcon/></a>
 </div>;
}
export const BookBtn = ({dark=false}:{dark?:boolean}) => <Link className={`btn ${dark?"btn-dark":"btn-light"}`} href="/book/">Book a visit</Link>;

const links = [["Home","/"],["Treatments","/treatments/"],["Prices","/treatments/"],["Book","/book/"],["Locations","/locations/"],["About","/about/"],["Contact","/contact/"]];
export function Nav(){
 const [open,setOpen]=useState(false); const path=usePathname();
 return <>
  <header className="navwrap"><nav className="nav">
   <Link href="/" className="logo">Zuri Clinics</Link>
   <div className="navlinks">{links.slice(1,6).map(([n,h])=><Link key={n} href={h}>{n}</Link>)}</div>
   <div className="navright"><BookBtn dark/><button className="menubtn" onClick={()=>setOpen(true)} aria-label="Open menu">Menu</button></div>
  </nav></header>
  {open && <div className="overlay" role="dialog" aria-label="Menu">
   <div className="overlay-img"><img src="/images/clinician.jpg" alt="Zuri Clinics clinician"/></div>
   <div className="overlay-panel">
    <div className="overlay-top"><span className="logo">Zuri Clinics</span><button className="closebtn" onClick={()=>setOpen(false)} aria-label="Close menu">×</button></div>
    <div className="overlay-links">{links.map(([n,h],i)=><Link key={n} href={h} onClick={()=>setOpen(false)} style={{animationDelay:`${i*40}ms`}} className={path===h?"active":""}>{n}</Link>)}</div>
    <div className="overlay-foot"><a href="https://wa.me/2348128331967">+234 812 833 1967</a><Socials/></div>
   </div>
  </div>}
 </>;
}
export function Faq(){
 const [open,setOpen]=useState(0);
 return <section className="section wrap"><div className="faqcard">
  <h2>Frequently Asked Questions</h2>
  <div className="faq-list">{faqs.map(([q,a],i)=>(
   <div className="faq" key={q}>
    <button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}><span>{q}</span><span className="plus">{open===i?"−":"+"}</span></button>
    {open===i && <p>{a}</p>}
   </div>))}
  </div>
 </div>
 <div className="darkcta">
  <h2>Your Zuri journey starts right now.</h2>
  <p>Pick a location, treatment, date and preferred time. We confirm on WhatsApp.</p>
  <BookBtn/>
  <img src="/images/strip.jpg" alt="Consultation, facial treatment and clinic interior at Zuri Clinics"/>
 </div></section>;
}
export function Footer(){
 return <footer className="footer">
  <div className="wrap">
   <div className="foot-top">
    <div><div className="logo light">Zuri Clinics</div><p className="foot-tag">Be Zuri, be flawless.</p><BookBtn/><p className="foot-phone"><a href="tel:+2348128331967">+234 812 833 1967</a></p></div>
    <div className="foot-mark">ZURI</div>
   </div>
   <div className="foot-cols">
    <div><h3>Clinic</h3><Link href="/treatments/">Treatments</Link><Link href="/treatments/">Prices</Link><Link href="/book/">Book</Link><Link href="/about/">About</Link></div>
    <div><h3>Locations</h3><Link href="/locations/">Ajah, Lagos</Link><Link href="/locations/">Dawaki, Abuja</Link></div>
    <div><h3>Connect</h3><a href="https://wa.me/2348128331967">WhatsApp</a><a href="tel:+2348128331967">+234 812 833 1967</a><a href="mailto:zuriclinics@yahoo.com">zuriclinics@yahoo.com</a><a href="https://instagram.com/zuri_clinics">@zuri_clinics</a><a href="https://facebook.com/zuriclinics">@zuriclinics</a><Socials light/></div>
    <div><h3>Promise</h3><p>Dermatology-led care</p><p>Melanin-skin focus</p><p>Open prices</p><p>December offer — 20% off</p></div>
   </div>
  </div>
  <img className="foot-wave" src="/images/footer-wave.jpg" alt=""/>
  <div className="wrap legal">© 2026 Zuri Clinics</div>
 </footer>;
}
