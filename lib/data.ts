export const WA="2348128331967";
export const wa=(msg:string)=>`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
export const treatments=[
 {code:"Z-01",name:"Consultation",price:"₦30,000",from:30000,img:"/assets/consult.jpg",desc:"Skin assessment and a clear treatment plan with prices confirmed before you commit.",cat:"Consultation"},
 {code:"Z-02",name:"Botox & fillers",price:"from ₦190,000",from:190000,img:"/assets/hero.jpg",desc:"Softening lines and restoring volume, planned around your face, not a template.",cat:"Injectables"},
 {code:"Z-03",name:"Melanin Glow Package",price:"₦145,000",from:145000,img:"/assets/facial.jpg",desc:"Tone, texture and glow for melanin-rich skin. The Zuri signature.",cat:"Rejuvenation"},
 {code:"Z-04",name:"Facials",price:"from ₦55,000",from:55000,img:"/assets/facial.jpg",desc:"Deep cleansing and glow facials matched to your skin on the day.",cat:"Rejuvenation"},
 {code:"Z-05",name:"PDO threads",price:"from ₦180,000",from:180000,img:"/assets/analysis.jpg",desc:"Thread lift support for firmer, lifted contours without surgery.",cat:"Injectables"},
 {code:"Z-06",name:"Hair transplant",price:"from ₦3,000,000",from:3000000,img:"/assets/hair.jpg",desc:"2,000+ grafts starting point. Hairline design confirmed at consultation.",cat:"Hair"},
 {code:"Z-07",name:"Weight-loss injection",price:"from ₦130,000",from:130000,img:"/assets/analysis.jpg",desc:"Medically guided weight support, assessed at consultation first.",cat:"Wellness"},
 {code:"Z-08",name:"Fat dissolving",price:"from ₦90,000",from:90000,img:"/assets/consult.jpg",desc:"Targeted fat-dissolving treatment for stubborn areas.",cat:"Wellness"},
];
export const locations=["Ajah, Lagos","Dawaki, Abuja"];
