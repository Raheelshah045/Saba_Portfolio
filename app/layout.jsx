import "./globals.css";
import "./theme-overrides.css";
import {Shell} from "../components/shell";
export const metadata={metadataBase:new URL("https://saba-noor.vercel.app"),title:{default:"Saba Noor | Finance & Business",template:"%s | Saba Noor"},description:"Saba Noor is a BBA student at SZABIST University with branch banking experience, an interest in financial analysis, and a passion for clear communication and community engagement.",keywords:["Saba Noor","Finance student Karachi","BBA SZABIST","banking experience","financial analysis","business communication"],openGraph:{type:"website",locale:"en_PK",siteName:"Saba Noor"},robots:{index:true,follow:true}};
export default function RootLayout({children}){return <html lang="en"><body><Shell>{children}</Shell></body></html>}
