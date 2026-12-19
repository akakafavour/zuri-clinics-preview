"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { treatments, wa } from "@/lib/data";

const times=["10:00 AM","11:30 AM","1:00 PM","3:00 PM","4:30 PM"];
function BookInner(){
 const params=useSearchParams();
 const initial=treatments.find(t=>t.slug===params.get("treatment")) ?? treatments[0];
 const [loc,setLoc]=useState(params.get("location")==="dawaki"?"Dawaki, Abuja":"Ajah, Lagos");
 const [treat,setTreat]=useState(initial);
 const [month,setMonth]=useState(0); // 0 Dec 2026, 1 Jan 2027
 const [day,setDay]=useState<number|null>(null);
 const [time,setTime]=useState<string|null>(null);
 const [name,setName]=useState("");
 const year=month===0?2026:2027, mon=month===0?11:0;
 const monthName=month===0?"December 2026":"January 2027";
 const firstDow=(new Date(year,mon,1).getDay()+6)%7;
 const days=new Date(year,mon+1,0).getDate();
 const dateLabel=day?`${day} ${month===0?"Dec 2026":"Jan 2027"}`:"—";
 const ready=!!(day&&time);
 const msg=useMemo(()=>["Hello Zuri Clinics, I'd like to book an appointment.",`Date: ${dateLabel}`,`Time: ${time??""} (preferred)`,`Location: ${loc}`,`Treatment: ${treat.name} — ${treat.price}`,...(name.trim()?[ `Name: ${name.trim()}`]:[])].join("\n"),[dateLabel,time,loc,treat,name]);
 return <>
  <section className="wrap page-head"><h1>Book your visit</h1><p>Pick a location, treatment, date and preferred time. We confirm on WhatsApp.</p></section>
  <section className="wrap" style={{paddingBottom:72}}><div className="book-card">
   <div>
    <p className="field-label">Location</p>
    <div className="chips">{["Ajah, Lagos","Dawaki, Abuja"].map(l=>(
     <button key={l} className={`chip ${loc===l?"on":""}`} onClick={()=>setLoc(l)}>{l}</button>))}
    </div>
    <p className="field-label">Treatment</p>
    <div className="chips">{treatments.map(t=>(
     <button key={t.slug} className={`chip ${treat.slug===t.slug?"on":""}`} onClick={()=>setTreat(t)}>{t.name} · {t.price}</button>))}
    </div>
    <p className="field-label">Date</p>
    <div className="cal-head"><b>{monthName}</b><div className="cal-nav">
     <button onClick={()=>{setMonth(0);setDay(null);}} disabled={month===0} aria-label="Previous month">‹</button>
     <button onClick={()=>{setMonth(1);setDay(null);}} disabled={month===1} aria-label="Next month">›</button>
    </div></div>
    <div className="cal">
     {["M","T","W","T","F","S","S"].map((d,i)=><span key={i} className="dow">{d}</span>)}
     {Array.from({length:firstDow}).map((_,i)=><span key={`e${i}`}/>)}
     {Array.from({length:days},(_,i)=>i+1).map(d=>(
      <button key={d} className={`day ${day===d?"on":""}`} disabled={month===0&&d<19} onClick={()=>setDay(d)}>{d}</button>))}
    </div>
    <p className="field-label">Preferred time</p>
    <div className="chips">{times.map(t=>(
     <button key={t} className={`chip ${time===t?"on":""}`} onClick={()=>setTime(t)}>{t}</button>))}
    </div>
    <p className="field-label">Name</p>
    <input className="name-input" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" autoComplete="name"/>
   </div>
   <aside className="ticket">
    <h3>Your booking</h3>
    <div className="trow"><span>Date</span><span>{dateLabel}</span></div>
    <div className="trow"><span>Time</span><span>{time??"—"}</span></div>
    <div className="trow"><span>Location</span><span>{loc}</span></div>
    <div className="trow"><span>Treatment</span><span>{treat.name} — {treat.price}</span></div>
    <a className="btn btn-light" href={ready?wa(msg):undefined} aria-disabled={!ready} target="_blank" rel="noreferrer">Book a visit</a>
   </aside>
  </div></section>
 </>;
}
export default function Book(){ return <Suspense><BookInner/></Suspense>; }
