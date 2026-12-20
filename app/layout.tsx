import "./globals.css";
import { Inter_Tight, Great_Vibes } from "next/font/google";
import { Nav, Footer } from "@/components/ui";
const inter = Inter_Tight({ subsets:["latin"], weight:["400","500","600","700"], variable:"--font-inter" });
const script = Great_Vibes({ subsets:["latin"], weight:"400", variable:"--font-script" });
export const metadata = { title: "Zuri Clinics — Be Zuri, Be Flawless", description: "Dermatology-led skin, hair and wellness care in Ajah, Lagos and Dawaki, Abuja." };
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body className={`${inter.variable} ${script.variable}`}><a className="skip-link" href="#main">Skip to content</a><Nav/><main id="main">{children}</main><Footer/></body></html>;
}
