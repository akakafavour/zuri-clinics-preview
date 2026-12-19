import Link from "next/link";
import { treatments } from "@/lib/data";
import { BookBtn } from "@/components/ui";
export function generateStaticParams(){ return treatments.map(t=>({slug:t.slug})); }
export default async function Detail({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const t=treatments.find(x=>x.slug===slug) ?? treatments[0];
 const related=treatments.filter(x=>x.slug!==t.slug).slice(0,3);
 return <section className="wrap section"><div className="detail-grid">
  <div>
   <h1>{t.name}</h1>
   <p className="detail-price">{t.price} · Consultation ₦30,000</p>
   <p style={{fontSize:19,marginBottom:28}}>{t.desc}</p>
   <BookBtn dark/>
   <h2 style={{margin:"52px 0 16px"}}>Who it is for</h2><p style={{fontSize:18}}>{t.who}</p>
   <h2 style={{margin:"44px 0 20px"}}>What happens</h2>
   <div className="steps" style={{gridTemplateColumns:"1fr 1fr",marginTop:0}}>
    {[["Consultation","Assessment before any treatment plan."],["Plan & price","Final price confirmed before you proceed."],["Treatment","Dermatology-led care for melanin-rich skin."],["Aftercare","Aftercare guidance and follow-up."]].map(([a,d],i)=>(
     <div className="step" key={a}><div className="step-num">{i+1}</div><h3>{a}</h3><p>{d}</p></div>))}
   </div>
   <h2 style={{margin:"44px 0 20px"}}>Related treatments</h2>
   {related.map(r=><Link key={r.slug} href={`/treatments/${r.slug}/`} className="rel-row"><span>{r.name}</span><span>{r.price}</span></Link>)}
  </div>
  <div className="detail-img"><img src={t.img} alt={t.name}/></div>
 </div></section>;
}
