// Preview data contract: verified items only render as fact.
// Anything null / false / empty below is hidden or shown as
// "shared on booking" until Favour / Zuri Clinics confirms it.
export const IS_PREVIEW = true;

export const clinic = {
  name: "Zuri Clinics",
  tagline: "Be Zuri, be flawless.",
  phone: "+2348128331967",
  phoneDisplay: "+234 812 833 1967",
  whatsapp: "2348128331967",
  email: "zuriclinics@yahoo.com",
  instagram: "@zuri_clinics",
  instagramUrl: "https://instagram.com/zuri_clinics",
  facebook: "@zuriclinics",
  facebookUrl: "https://facebook.com/zuriclinics",
  locations: [
    { id: "ajah", name: "Ajah, Lagos", short: "Ajah", address: null as string | null, hours: null as string | null },
    { id: "dawaki", name: "Dawaki, Abuja", short: "Dawaki", address: null as string | null, hours: null as string | null },
  ],
  consultation: { price: 30000, priceLabel: "₦30,000", deductedFromTreatment: null as boolean | null },
  offer: {
    active: true,
    text: "20% off treatments. Free skin consultation with any facial.",
    label: "December 2026 offer",
    endsAt: null as string | null,
    confirmed: false,
  },
  // Verified December 2026 price book only. Hidden until confirmed:
  // "Treatment from ₦70,000" (scope unknown), Laser peel ₦300,000.
  prices: [
    { code: "Z-01", slug: "consultation", name: "Consultation", price: "₦30,000", from: 30000, confirmed: true, img: "/assets/consult.jpg", alt: "preview-stock-consultation", cat: "Consultation", desc: "Skin assessment and a clear treatment plan with prices confirmed before you commit." },
    { code: "Z-02", slug: "botox-fillers", name: "Botox & fillers", price: "from ₦190,000", from: 190000, confirmed: true, img: "/assets/hero.jpg", alt: "preview-stock-injectable", cat: "Injectables", desc: "Softening lines and restoring volume, planned around your face, not a template." },
    { code: "Z-03", slug: "melanin-glow", name: "Melanin Glow Package", price: "₦145,000", from: 145000, confirmed: true, img: "/assets/facial.jpg", alt: "preview-stock-facial-glow", cat: "Rejuvenation", desc: "Tone, texture and glow for melanin-rich skin. The Zuri signature." },
    { code: "Z-04", slug: "facials", name: "Facials", price: "from ₦55,000", from: 55000, confirmed: true, img: "/assets/facial.jpg", alt: "preview-stock-facial", cat: "Rejuvenation", desc: "Deep cleansing and glow facials matched to your skin on the day." },
    { code: "Z-05", slug: "pdo-threads", name: "PDO threads", price: "from ₦180,000", from: 180000, confirmed: true, img: "/assets/analysis.jpg", alt: "preview-stock-skin-analysis", cat: "Injectables", desc: "Thread lift support for firmer, lifted contours without surgery." },
    { code: "Z-06", slug: "hair-transplant", name: "Hair transplant", price: "from ₦3,000,000", from: 3000000, confirmed: true, img: "/assets/hair.jpg", alt: "preview-stock-hair", cat: "Hair", desc: "2,000+ grafts starting point. Hairline design confirmed at consultation." },
    { code: "Z-07", slug: "weight-loss-injection", name: "Weight-loss injection", price: "from ₦130,000", from: 130000, confirmed: true, img: "/assets/analysis.jpg", alt: "preview-stock-wellness", cat: "Wellness", desc: "Medically guided weight support, assessed at consultation first." },
    { code: "Z-08", slug: "fat-dissolving", name: "Fat dissolving", price: "from ₦90,000", from: 90000, confirmed: true, img: "/assets/consult.jpg", alt: "preview-stock-body", cat: "Wellness", desc: "Targeted fat-dissolving treatment for stubborn areas." },
  ],
  reviews: [] as { name: string; quote: string; source: string }[],
  team: [] as { name: string; role: string; img: string }[],
  // Render only when true, labelled "Claims as stated by Zuri Clinics."
  claims: { dermatologists: false, advancedTech: false },
};

export type Treatment = (typeof clinic.prices)[number];
export type ClinicLocation = (typeof clinic.locations)[number];

export const treatments = clinic.prices.filter((t) => t.confirmed);
export const WA = clinic.whatsapp;
export const wa = (msg: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(msg)}`;

export function bookingMessage(opts: {
  date: string;
  time: string;
  location: string;
  treatment: Treatment;
  name?: string;
}) {
  const lines = [
    "Hello Zuri Clinics, I'd like to book an appointment.",
    `Date: ${opts.date}`,
    `Time: ${opts.time} (preferred)`,
    `Location: ${opts.location}`,
    `Treatment: ${opts.treatment.name} — ${opts.treatment.price}`,
  ];
  if (opts.name?.trim()) lines.push(`Name: ${opts.name.trim()}`);
  return lines.join("\n");
}


export type BookDetail = { locationId?: string; treatmentCode?: string };
