"use client";
import Image from "next/image";import {useEffect,useRef,useState} from "react";import Icon,{WhatsAppIcon} from "./Icon";import {wa} from "@/lib/data";
const cards=[
 {name:"Consultation",price:"₦30,000",img:"/assets/consult.jpg",rot:-5},
 {name:"Melanin Glow",price:"₦145,000",img:"/assets/facial.jpg",rot:0},
 {name:"Botox & fillers",price:"from ₦190,000",img:"/assets/hero.jpg",rot:5},
];
export default function Hero(){
 const [spread,setSpread]=useState(0);const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{const mq=matchMedia("(prefers-reduced-motion: reduce)");if(mq.matches){setSpread(1);return}
  const t=setTimeout(()=>setSpread(.55),1200);
  const onScroll=()=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();const p=Math.min(1,Math.max(.35,1-r.top/700));setSpread(p)};
  addEventListener("scroll",onScroll,{passive:true});return()=>{clearTimeout(t);removeEventListener("scroll",onScroll)}},[]);
 return <section ref={ref} className="mx-auto max-w-7xl px-3 pt-4 sm:px-6">
 <div className="overflow-hidden rounded-[28px] bg-navy px-5 py-10 text-cream sm:px-12 lg:py-16">
  <div className="grid items-center gap-12 lg:grid-cols-2">
   <div>
    <p className="rise flex items-center gap-2 font-bold text-gold"><Icon name="follicle"/>Ajah, Lagos · Dawaki, Abuja</p>
    <h1 className="rise mt-5 text-[13vw] font-black uppercase leading-[.9] sm:text-8xl" style={{animationDelay:".1s"}}>Be Zuri,<br/>be <span className="text-gold">flawless.</span></h1>
    <p className="rise mt-6 max-w-xl text-xl font-medium text-cream/85" style={{animationDelay:".2s"}}>Dermatology-led skin, hair and wellness care for melanin-rich skin. Open prices, real faces, easy booking.</p>
    <p className="num mt-6 text-lg font-bold">Consultation ₦30,000 · Facials from ₦55,000 · Botox &amp; fillers from ₦190,000</p>
    <a href={wa("Hello Zuri Clinics, I would like to book a consultation.")} className="mt-8 inline-flex items-center gap-3 rounded-full bg-wa px-7 py-4 text-lg font-black text-ink"><WhatsAppIcon/>Talk to a dermatologist</a>
    <p className="mt-3 font-medium text-cream/70">Opens WhatsApp · Replies during clinic hours</p>
   </div>
   <div className="relative mx-auto h-[520px] w-full max-w-[560px]" aria-label="Featured treatments">
    {cards.map((c,i)=>{const off=(i-1)*(24+spread*165);const rot=c.rot*(1-spread*.7);
     return <article key={c.name} className="absolute left-1/2 top-2 w-[58%] max-w-[270px] overflow-hidden rounded-[24px] bg-white text-ink shadow-2xl transition-transform duration-700 ease-out sm:w-[52%]"
      style={{transform:`translateX(calc(-50% + ${off}px)) rotate(${rot}deg)`,zIndex:i===1?3:2}}>
      <div className="relative h-[360px]"><Image src={c.img} alt={c.name} fill className="object-cover" sizes="300px" priority={i===1}/></div>
      <div className="p-5"><h2 className="text-2xl font-black">{c.name}</h2><p className="num mt-1 text-xl font-black text-navy">{c.price}</p></div>
     </article>})}
   </div>
  </div>
  <div className="mt-12 grid gap-4 rounded-[24px] bg-ink p-6 font-bold sm:grid-cols-4">
   {[["spark","Dermatology-led"],["drop","Melanin-skin focus"],["follicle","Open prices"],["pin","Ajah & Dawaki"]].map(([n,t])=><p key={t} className="flex items-center gap-3"><span className="text-gold"><Icon name={n}/></span>{t}</p>)}
  </div>
 </div></section>;
}
