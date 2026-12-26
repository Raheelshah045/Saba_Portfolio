"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowDown,ArrowUpRight,ChevronLeft,ChevronRight} from "lucide-react";

const slides=["/hero/1.png","/hero/2.png","/hero/4.png"];

export default function Hero(){
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const timer=window.setInterval(()=>setActive(current=>(current+1)%slides.length),6500);
    return ()=>window.clearInterval(timer);
  },[]);
  const move=(direction)=>setActive(current=>(current+direction+slides.length)%slides.length);
  return <section className="photo-hero" aria-label="Saba Noor portfolio introduction">
    <div className="hero-backdrops" aria-hidden="true">
      <div className="hero-backdrop is-active">
        <Image src={slides[active]} alt="" fill priority={active===0} quality={65} sizes="100vw" />
      </div>
    </div>
    <div className="hero-wash" aria-hidden="true"/>
    <div className="hero-content">
      <div className="hero-copy">
        <p className="hero-kicker">BUSINESS STUDENT · BBA AT SZABIST UNIVERSITY</p>
        <h1>Saba <em>Noor.</em></h1>
        <p className="hero-intro">Building a future in finance and business through practical experience, continuous learning and meaningful connections.</p>
        <div className="hero-actions">
          <Link className="hero-primary" href="/projects">Explore portfolio <ArrowUpRight size={17}/></Link>
          <Link className="hero-secondary" href="/contact">Contact me <ArrowUpRight size={16}/></Link>
        </div>
      </div>
      <aside className="hero-glass">
        <span className="glass-index">01 — 03 / THE JOURNEY</span>
        <div className="glass-monogram"><Image src="/s-logo.png" alt="Saba Noor logo" width={62} height={62} priority /></div>
        <span className="glass-rule"/>
        <h2>Curiosity for numbers.<br/><em>Respect for people.</em></h2>
        <p>BBA · SZABIST University<br/>Branch banking experience · UBL</p>
        <div className="slide-controls" aria-label="Hero image controls">
          <span className="slide-count">0{active+1} <i>/</i> 03</span>
          <button type="button" onClick={()=>move(-1)} aria-label="Previous background"><ChevronLeft size={17}/></button>
          <button type="button" onClick={()=>move(1)} aria-label="Next background"><ChevronRight size={17}/></button>
        </div>
        <div className="slide-progress" aria-hidden="true">{slides.map((src,index)=><span key={src} className={active===index?"current":""}/>)}</div>
      </aside>
    </div>
    <a className="hero-scroll" href="#introduction"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    <span className="hero-location">KARACHI, PAKISTAN</span>
  </section>;
}
