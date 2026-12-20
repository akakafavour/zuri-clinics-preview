"use client";
import { useState } from "react";
import { wa } from "@/lib/data";
import { Socials } from "@/components/ui";
export default function Contact(){
 const [f,setF]=useState({name:"",contact:"",interest:"",message:""});
 const set=(k:string,v:string)=>setF(s=>({...s,[k]:v}));
 const msg=["Hello Zuri Clinics.",`Name: ${f.name}`,`Phone / email: ${f.contact}`,...(f.interest?[`Interest: ${f.interest}`]:[]),`Message: ${f.message}`].join("\n");
 const ready=!!(f.name.trim()&&f.contact.trim()&&f.message.trim());
 return <section className="wrap section">
  <div className="contact-banner"><img src="/images/footer-wave.jpg" alt=""/></div>
  <div className="contact-grid">
   <div>
    <h1>Talk to Zuri.</h1>
    <p className="lead">We reply during clinic hours. Fastest way to book is WhatsApp.</p>
    <Socials/>
    <div className="channels">
     <a className="channel" href="https://wa.me/2348128331967"><span>WhatsApp</span>+234 812 833 1967</a>
     <a className="channel" href="tel:+2348128331967"><span>Phone</span>+234 812 833 1967</a>
     <a className="channel" href="mailto:zuriclinics@yahoo.com"><span>Email</span>zuriclinics@yahoo.com</a>
     <a className="channel" href="https://instagram.com/zuri_clinics"><span>Instagram</span>@zuri_clinics</a>
     <a className="channel" href="https://facebook.com/zuriclinics"><span>Facebook</span>@zuriclinics</a>
     <div className="channel"><span>Locations</span>Ajah, Lagos · Dawaki, Abuja</div>
    </div>
   </div>
   <div className="form-card">
    <label className="field-label" htmlFor="contact-name">Name</label>
    <input id="contact-name" placeholder="Name" value={f.name} onChange={e=>set("name",e.target.value)} autoComplete="name"/>
    <label className="field-label" htmlFor="contact-contact">Phone / email</label>
    <input id="contact-contact" placeholder="Phone / email" value={f.contact} onChange={e=>set("contact",e.target.value)} autoComplete="email"/>
    <label className="field-label" htmlFor="contact-interest">Treatment interest</label>
    <input id="contact-interest" placeholder="Treatment interest" value={f.interest} onChange={e=>set("interest",e.target.value)}/>
    <label className="field-label" htmlFor="contact-message">Message</label>
    <textarea id="contact-message" placeholder="Message" rows={5} value={f.message} onChange={e=>set("message",e.target.value)}/>
    <a className="btn btn-dark" style={{width:"100%"}} href={ready?wa(msg):undefined} aria-disabled={!ready} aria-describedby={ready?undefined:"contact-hint"} target="_blank" rel="noreferrer">Book a visit</a>
    {!ready && <p className="form-hint" id="contact-hint">Add your name, phone or email, and a message to continue.</p>}
   </div>
  </div>
 </section>;
}
