import './globals.css';import Nav from '@/components/Nav';import Footer from '@/components/Footer';
export const metadata={title:'Zuri Clinics — Your skin, priced in the open',description:'Zuri Clinics Ajah and Dawaki. Treatments with prices published. Book on WhatsApp.'};
export default function Root({children}:{children:React.ReactNode}){return <html lang="en"><body><Nav/><main>{children}</main><Footer/></body></html>}
