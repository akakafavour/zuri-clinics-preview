import type { Metadata, Viewport } from "next";
import { Inter_Tight, Great_Vibes } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { PreviewBadge } from "@/components/PreviewBadge";
import { IS_PREVIEW } from "@/src/content/clinic";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter-tight" });
// Preview stand-in for her script logo file — swap for the real vector at launch.
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });

export const metadata: Metadata = {
  title: "Zuri Clinics — Be Zuri, Be Flawless",
  description: "Skin, hair and wellness care for melanin-rich skin in Ajah, Lagos and Dawaki, Abuja. Open prices, WhatsApp booking.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0A2A5E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${interTight.variable} ${script.variable}`}>
        <Nav />
        <main>{children}</main>
        <Footer />
        {IS_PREVIEW && <PreviewBadge />}
      </body>
    </html>
  );
}
