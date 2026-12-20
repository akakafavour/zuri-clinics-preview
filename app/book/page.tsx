"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { treatments, wa } from "@/lib/data";

const times=["10:00 AM","11:30 AM","1:00 PM","3:00 PM","4:30 PM"];
function BookInner(){
 const params=useSearchParams();
 const initial=treatments.find(t=>t.slug===params.get("treatment")) ?? treatments[0];
 const [loc,setLoc]=useState(params.get("location")==="dawaki"?"Dawaki, Abuja":"Ajah, Lagos");
 const [treat,setTreat]=useState(initial);
 const [month,setMonth]=useState(0); // 0 = current month, 1 = next month
 const [day,setDay]=useState<number|null>(null);
 const [time,setTime]=useState<string|null>(null);
 const [name,setName]=useState("");
 const [today,setToday]=useState<Date|null>(null);
 useEffect(()=>{ const n=new Date(); n.setHours(0,0,0,0); setToday(n); },[]);
 const base=today??new Date();
 const shown=new Date(base.getFullYear(),base.getMonth()+month,1);
 const year=shown.getFullYear(), mon=shown.getMonth();
 const monthName=shown.toLocaleDateString("en-GB",{month:"long",year:"numeric"});
 const monthShort=shown.toLocaleDateString("en-GB",{month:"short",year:"numeric"});
 const firstDow=(new Date(year,mon,1).getDay()+6)%7;
 const days=new Date(year,mon+1,0).getDate();
 const dateLabel=day?`${day} ${monthShort}`:"—";
 const ready=!!(day&&time);
 const msg=useMemo(()=>["Hello Zuri Clinics, I'd like to book an appointment.",`Date: ${dateLabel}`,`Time: ${time??""} (preferred)`,`Location: ${loc}`,`Treatment: ${treat.name} — ${treat.price}`,...(name.trim()?[ `Name: ${name.trim()}`]:[])].join("\n"),[dateLabel,time,loc,treat,name]);
 return <>
  <section className="wrap page-head"><h1>Book a visit</h1><p>Pick a location, treatment, date and preferred time. We confirm on WhatsApp.</p></section>
  <section className="wrap" style={{paddingBottom:72}}><div className="book-card">
   <div>
    <p className="field-label" id="book-location">Location</p>
    <div className="chips" role="group" aria-labelledby="book-location">{["Ajah, Lagos","Dawaki, Abuja"].map(l=>(
     <button key={l} className={`chip ${loc===l?"on":""}`} onClick={()=>setLoc(l)} aria-pressed={loc===l}>{l}</button>))}
    </div>
    <p className="field-label" id="book-treatment">Treatment</p>
    <div className="chips" role="group" aria-labelledby="book-treatment">{treatments.map(t=>(
     <button key={t.slug} className={`chip ${treat.slug===t.slug?"on":""}`} onClick={()=>setTreat(t)} aria-pressed={treat.slug===t.slug}>{t.name} · {t.price}</button>))}
    </div>
    <p className="field-label" id="book-date">Date</p>
    <div className="cal-head"><b>{monthName}</b><div className="cal-nav">
     <button onClick={()=>{setMonth(0);setDay(null);}} disabled={month===0} aria-label="Previous month">‹</button>
     <button onClick={()=>{setMonth(1);setDay(null);}} disabled={month===1} aria-label="Next month">›</button>
    </div></div>
    <div className="cal" role="group" aria-labelledby="book-date">
     {["M","T","W","T","F","S","S"].map((d,i)=><span key={i} className="dow" aria-hidden="true">{d}</span>)}
     {Array.from({length:firstDow}).map((_,i)=><span key={`e${i}`}/>)}
     {Array.from({length:days},(_,i)=>i+1).map(d=>(
      <button key={d} className={`day ${day===d?"on":""}`} disabled={!today||new Date(year,mon,d)<today} onClick={()=>setDay(d)} aria-pressed={day===d} aria-label={new Date(year,mon,d).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}>{d}</button>))}
    </div>
    <p className="field-label" id="book-time">Preferred time</p>
    <div className="chips" role="group" aria-labelledby="book-time">{times.map(t=>(
     <button key={t} className={`chip ${time===t?"on":""}`} onClick={()=>setTime(t)} aria-pressed={time===t}>{t}</button>))}
    </div>
    <label className="field-label" htmlFor="book-name">Name</label>
    <input id="book-name" className="name-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" autoComplete="name"/>
   </div>
   <aside className="ticket" aria-live="polite">
    <h2>Your booking</h2>
    <div className="trow"><span>Date</span><span>{dateLabel}</span></div>
    <div className="trow"><span>Time</span><span>{time??"—"}</span></div>
    <div className="trow"><span>Location</span><span>{loc}</span></div>
    <div className="trow"><span>Treatment</span><span>{treat.name} — {treat.price}</span></div>
    <a className="btn btn-light" href={ready?wa(msg):undefined} aria-disabled={!ready} aria-describedby={ready?undefined:"book-hint"} target="_blank" rel="noreferrer">Book a visit</a>
    {!ready && <p className="ticket-hint" id="book-hint">Pick a date and a preferred time to continue.</p>}
   </aside>
  </div></section>
 </>;
}
export default function Book(){ return <Suspense><BookInner/></Suspense>; }
