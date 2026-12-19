export const WA = "2348128331967";
export const wa = (m: string) => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
export type Treatment = { slug:string; name:string; price:string; cat:string; img:string; desc:string; who:string };
export const treatments: Treatment[] = [
 {slug:"consultation",name:"Consultation",price:"₦30,000",cat:"Skin & Dermatology",img:"/images/consultation.jpg",desc:"Assessment before any treatment plan.",who:"Anyone starting treatment at Zuri, or unsure where to begin."},
 {slug:"facials",name:"Facials",price:"from ₦55,000",cat:"Skin & Dermatology",img:"/images/facial.jpg",desc:"Facials matched to your skin on the day.",who:"Dull, congested or uneven skin that needs a reset."},
 {slug:"melanin-glow",name:"Melanin Glow",price:"₦145,000",cat:"Skin & Dermatology",img:"/images/facial.jpg",desc:"Tone, texture and glow for melanin-rich skin.",who:"Uneven tone and texture on melanin-rich skin."},
 {slug:"botox-fillers",name:"Botox & fillers",price:"from ₦190,000",cat:"Injectables & Threads",img:"/images/injectables.jpg",desc:"Dermatology-led injectables for melanin-rich skin.",who:"Lines, volume loss and facial balance concerns."},
 {slug:"pdo-threads",name:"PDO threads",price:"from ₦180,000",cat:"Injectables & Threads",img:"/images/injectables.jpg",desc:"Thread support for firmer, lifted contours.",who:"Early laxity along the jaw, cheeks and neck."},
 {slug:"hair-transplant",name:"Hair transplant",price:"from ₦3,000,000",cat:"Hair & Scalp",img:"/images/hair.jpg",desc:"2,000+ grafts starting point.",who:"Hairline and crown restoration, planned at consultation."},
 {slug:"weight-loss-injection",name:"Weight-loss injection",price:"from ₦130,000",cat:"Body & Wellness",img:"/images/room.jpg",desc:"Medically guided weight support.",who:"Assessed at consultation before any plan begins."},
 {slug:"fat-dissolving",name:"Fat dissolving",price:"from ₦90,000",cat:"Body & Wellness",img:"/images/products.jpg",desc:"Targeted treatment for stubborn areas.",who:"Small, stubborn pockets that resist diet and exercise."},
];
export const categories = [
 {name:"Skin & Dermatology",img:"/images/facial.jpg",tone:"cream"},
 {name:"Injectables & Threads",img:"/images/injectables.jpg",tone:"navy"},
 {name:"Hair & Scalp",img:"/images/hair.jpg",tone:"gold"},
 {name:"Body & Wellness",img:"/images/room.jpg",tone:"ink"},
];
export const faqs = [
 ["How do I book?","Book on WhatsApp at +234 812 833 1967. We confirm your slot and location."],
 ["How much is consultation?","Consultation is ₦30,000."],
 ["Do you treat melanin-rich skin?","Yes. Melanin-rich skin is our focus."],
 ["Where are you located?","Ajah, Lagos and Dawaki, Abuja."],
 ["Are prices fixed?","Final price is confirmed at consultation."],
];
