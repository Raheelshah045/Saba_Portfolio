"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {ArrowDown,ArrowUpRight,ChevronLeft,ChevronRight} from "lucide-react";

const slides=["/hero/1.png","/hero/2.png","/hero/4.png"];

export default function Hero(){
  const [active,setActive]=useState(0);
  useEffect(()=>{
    const next=(active+1)%slides.length;
    const preload=new window.Image();
    preload.src=slides[next];
    const timer=window.setInterval(()=>setActive(current=>(current+1)%slides.length),6500);
    return ()=>window.clearInterval(timer);
  },[active]);
  const move=(direction)=>setActive(current=>(current+direction+slides.length)%slides.length);
  return <section className="photo-hero" aria-label="Saba Noor portfolio introduction">
    <div className="hero-backdrops" aria-hidden="true">
      {slides.map((src,index)=><div key={src} className={`hero-backdrop ${active===index?"is-active":""}`} style={{backgroundImage:`url("${src}")`}}/>)}
    </div>
    <div className="hero-wash" aria-hidden="true"/>
    <div className="hero-content">
      <div className="hero-copy">
        <span className="hero-overline"><i/> FINANCE · BUSINESS · PEOPLE</span>
        <p className="hero-kicker">A thoughtful approach to business</p>
        <h1>Saba <em>Noor.</em></h1>
        <p className="hero-intro">Building a future in finance and business through practical experience, continuous learning and meaningful connections.</p>
        <div className="hero-actions">
          <Link className="hero-primary" href="/projects">Explore portfolio <ArrowUpRight size={17}/></Link>
          <Link className="hero-secondary" href="/contact">Contact me <ArrowUpRight size={16}/></Link>
        </div>
      </div>
      <aside className="hero-glass">
        <span className="glass-index">01 — 03 / THE JOURNEY</span>
        <div className="glass-monogram">SN</div>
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
