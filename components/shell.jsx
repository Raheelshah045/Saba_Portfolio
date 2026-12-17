import Navigation from "./navigation";
import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
export function Shell({children}){return <><a className="skip-link" href="#main-content">Skip to content</a><header className="header"><Navigation/></header><div id="main-content">{children}</div><footer className="footer"><div className="foot"><Link href="/" className="brand"><b>SN</b><span>Saba Noor<small>FINANCE & BUSINESS</small></span></Link><p>Thoughtful analysis. Clear communication. Meaningful work.</p><span>© {new Date().getFullYear()} Saba Noor</span></div></footer></>}
export function Intro({eyebrow,title,desc}){return <header className="intro"><small className="eyebrow">{eyebrow}</small><h1>{title}</h1><p>{desc}</p></header>}
export function CTA(){return <section className="cta"><div><small className="eyebrow">START A CONVERSATION</small><h2>Good work starts with a good conversation.</h2><p>Open to learning opportunities, meaningful projects and professional connections.</p></div><Link href="/contact">Get in touch <ArrowUpRight/></Link></section>}
