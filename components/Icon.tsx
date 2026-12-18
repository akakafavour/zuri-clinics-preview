const paths:Record<string,string>={
 spark:"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18",
 drop:"M12 3c3 4.2 6 7.6 6 11a6 6 0 1 1-12 0c0-3.4 3-6.8 6-11z",
 chair:"M7 4v9h10M7 13l-2 7M17 13l2 7M7 17h10",
 syringe:"M14 4l6 6M12 6l6 6-7 7H5v-6l7-7zM5 19l-2 2",
 wave:"M3 14c3-5 6-5 9 0s6 5 9 0M3 9c3-5 6-5 9 0s6 5 9 0",
 follicle:"M12 21v-8M12 13c0-4 3-5 3-9M12 13c0-4-3-5-3-9M9 21h6",
 pin:"M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10zM9.5 11c1.7-2 3.3-2 5 0",
 phone:"M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
 mail:"M4 6h16v12H4zM4 7l8 6 8-6",
 ig:"M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01",
 fb:"M15 4h-2.5A3.5 3.5 0 0 0 9 7.5V10H6v3h3v7h3v-7h2.5l.5-3H12V7.8c0-.5.4-.8.9-.8H15z",
 arrow:"M6 18L18 6M9 6h9v9",
};
export default function Icon({name,size=22}:{name:string;size?:number}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]||paths.spark}/></svg>;
}
export function WhatsAppIcon({size=22}:{size?:number}){
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>;
}
