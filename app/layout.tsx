import type {Metadata} from "next";import {Archivo,Manrope} from "next/font/google";import "./globals.css";import Nav from "@/components/Nav";import Footer from "@/components/Footer";import {WhatsAppIcon} from "@/components/Icon";import {wa} from "@/lib/data";
const archivo=Archivo({subsets:["latin"],weight:["700","800","900"],variable:"--font-archivo"});
const manrope=Manrope({subsets:["latin"],weight:["400","500","600","700","800"],variable:"--font-manrope"});
export const metadata:Metadata={title:"Zuri Clinics — Be Zuri, Be Flawless",description:"Dermatology-led skin, hair and wellness care in Ajah, Lagos and Dawaki, Abuja. Open prices, WhatsApp booking."};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body className={`${archivo.variable} ${manrope.variable}`}>
 <Nav/><main>{children}</main><Footer/>
 <a href={wa("Hello Zuri Clinics, I would like to book a consultation.")} aria-label="Book on WhatsApp" className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-wa px-5 py-4 font-black text-ink shadow-2xl md:hidden"><WhatsAppIcon/>Book</a>
 </body></html>}
