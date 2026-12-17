import "./globals.css";
import "./theme-overrides.css";
import {Shell} from "../components/shell";
export const metadata={metadataBase:new URL("https://saba-noor.vercel.app"),title:{default:"Saba Noor | Business Student",template:"%s | Saba Noor"},description:"Saba Noor is a Business Student at SZABIST University pursuing a BBA, with branch banking experience and interests in business, finance, communication and community engagement.",keywords:["Saba Noor","Business Student","Business Student Karachi","BBA SZABIST","SZABIST University","business student portfolio","banking experience","business communication"],openGraph:{type:"website",locale:"en_PK",siteName:"Saba Noor"},robots:{index:true,follow:true}};
export default function RootLayout({children}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
