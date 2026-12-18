"use client";
import {useMemo,useState} from "react";import Icon,{WhatsAppIcon} from "./Icon";import {treatments,locations,wa} from "@/lib/data";
const times=["10:00 AM","11:30 AM","1:00 PM","3:00 PM","4:30 PM"];
export default function Booking(){
 const now=new Date();const [cursor,setCursor]=useState(new Date(now.getFullYear(),now.getMonth(),1));
 const [day,setDay]=useState<number|null>(null);const [time,setTime]=useState(times[1]);
 const [loc,setLoc]=useState(locations[0]);const [treat,setTreat]=useState(treatments[1]);
 const [name,setName]=useState("");const [note,setNote]=useState("");
 const days=new Date(cursor.getFullYear(),cursor.getMonth()+1,0).getDate();
 const first=(new Date(cursor.getFullYear(),cursor.getMonth(),1).getDay()+6)%7;
 const dateLabel=day?new Date(cursor.getFullYear(),cursor.getMonth(),day).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"Pick a date";
 const msg=useMemo(()=>`Hello Zuri Clinics, I'd like to book an appointment.\nDate: ${dateLabel}\nTime: ${time}\nLocation: ${loc}\nTreatment: ${treat.name} (${treat.price})${name?`\nName: ${name}`:""}${note?`\nConcern: ${note}`:""}`,[dateLabel,time,loc,treat,name,note]);
 const move=(n:number)=>{setCursor(new Date(cursor.getFullYear(),cursor.getMonth()+n,1));setDay(null)};
 return <section id="book" className="mx-auto max-w-7xl px-3 sm:px-6"><div className="rounded-[28px] bg-navy px-6 py-12 text-cream sm:px-12">
  <h2 className="text-5xl font-black uppercase sm:text-7xl">Book your visit</h2>
  <p className="mt-3 text-xl font-medium text-cream/80">Pick a date, time, location and treatment. We confirm on WhatsApp.</p>
  <div className="mt-10 grid gap-6 rounded-[24px] bg-white p-5 text-ink sm:p-8 lg:grid-cols-2">
   <div>
    <div className="flex items-center justify-between"><button aria-label="Previous month" onClick={()=>move(-1)} className="rounded-full bg-cream px-4 py-2 text-xl font-black">‹</button>
    <h3 className="text-2xl font-black">{cursor.toLocaleDateString("en-GB",{month:"long",year:"numeric"})}</h3>
    <button aria-label="Next month" onClick={()=>move(1)} className="rounded-full bg-cream px-4 py-2 text-xl font-black">›</button></div>
    <div className="mt-5 grid grid-cols-7 gap-1 text-center font-bold text-navy/60">{["M","T","W","T","F","S","S"].map((d,i)=><span key={i}>{d}</span>)}</div>
    <div className="mt-2 grid grid-cols-7 gap-1">
     {Array.from({length:first}).map((_,i)=><span key={"e"+i}/>)}
     {Array.from({length:days},(_,i)=>i+1).map(d=>{const past=new Date(cursor.getFullYear(),cursor.getMonth(),d)<new Date(now.getFullYear(),now.getMonth(),now.getDate());
      return <button key={d} disabled={past} onClick={()=>setDay(d)} className={`num aspect-square rounded-full text-lg font-bold transition ${day===d?"bg-navy text-white ring-4 ring-gold":"hover:bg-cream"} ${past?"opacity-25":""}`}>{d}</button>})}
    </div>
    <h3 className="mt-7 text-xl font-black">Preferred time</h3>
    <div className="mt-3 flex flex-wrap gap-2">{times.map(t=><button key={t} onClick={()=>setTime(t)} className={`num rounded-full px-4 py-2.5 font-bold ring-2 ring-gold ${time===t?"bg-gold text-ink":"bg-white"}`}>{t}</button>)}</div>
    <p className="mt-3 font-medium text-ink/60">Exact slot confirmed on WhatsApp.</p>
   </div>
   <div>
    <h3 className="text-xl font-black">Location</h3>
    <div className="mt-3 grid gap-3 sm:grid-cols-2">{locations.map(l=><button key={l} onClick={()=>setLoc(l)} className={`rounded-[20px] p-5 text-left ring-2 ${loc===l?"bg-cream ring-gold":"ring-navy/10"}`}>
     <span className="text-gold"><Icon name="pin"/></span><span className="mt-2 block text-xl font-black">{l}</span><span className="font-medium text-ink/60">Address shared on confirmation</span></button>)}</div>
    <label className="mt-6 block text-xl font-black">Treatment
     <select value={treat.code} onChange={e=>setTreat(treatments.find(t=>t.code===e.target.value)!)} className="mt-3 w-full rounded-[16px] bg-cream p-4 text-lg font-bold">
      {treatments.map(t=><option key={t.code} value={t.code}>{t.name} — {t.price}</option>)}</select></label>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
     <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name (optional)" className="rounded-[16px] bg-cream p-4 font-semibold"/>
     <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Short concern (optional)" className="rounded-[16px] bg-cream p-4 font-semibold"/>
    </div>
   </div>
   <div className="rounded-[24px] bg-ink p-6 text-cream lg:col-span-2">
    <p className="flex items-center gap-2 font-black tracking-wide text-gold"><Icon name="follicle" size={20}/>BOOKING TICKET</p>
    <div className="num mt-5 grid gap-4 text-lg sm:grid-cols-4">
     {[["DATE",dateLabel],["TIME",time],["LOCATION",loc],["TREATMENT",`${treat.name} — ${treat.price}`]].map(([k,v])=><p key={k}><span className="block text-sm font-bold text-gold">{k}</span><strong>{v}</strong></p>)}
    </div>
    <p className="mt-5 whitespace-pre-line rounded-[16px] bg-white/10 p-4 font-medium">{msg}</p>
    <a href={wa(msg)} className="mt-6 flex items-center justify-center gap-3 rounded-full bg-wa px-7 py-4 text-xl font-black text-ink"><WhatsAppIcon/>Send booking on WhatsApp</a>
   </div>
  </div>
  <p className="mt-5 font-medium text-cream/70">Consultation ₦30,000. December 2026 promotional prices confirmed at consultation.</p>
 </div></section>;
}
