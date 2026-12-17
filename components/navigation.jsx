"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ArrowUpRight,Menu,X} from "lucide-react";
import {useRef} from "react";

const links=[["Home","/"],["About","/about"],["Experience","/experience"],["Projects","/projects"],["Education","/education"],["Contact","/contact"]];
export default function Navigation(){
  const pathname=usePathname();
  const menuRef=useRef(null);
  const closeMenu=()=>{if(menuRef.current)menuRef.current.open=false;};
  const items=links.map(([label,href])=><Link key={href} href={href} aria-current={pathname===href?"page":undefined} onClick={closeMenu}>{label}</Link>);
  return <header className={`header ${pathname==="/"?"header-home":"header-inner"}`}><div className="nav"><Link href="/" className="brand" aria-label="Saba Noor home"><b>SN</b><span>Saba Noor<small>FINANCE & BUSINESS</small></span></Link><nav aria-label="Main navigation">{items}</nav><Link className="navbutton" href="/contact">Let’s connect <ArrowUpRight size={15}/></Link><details className="mobile" ref={menuRef}><summary aria-label="Open navigation menu"><Menu/></summary><div aria-label="Mobile navigation">{items}</div></details></div></header>;
}
