import Link from "next/link";
import Image from "next/image";
import "./projects.css";
import {Intro,CTA} from "../../components/shell";
import {projects,activities} from "../../lib/data";
export const metadata={
  title:"Business, Finance & Academic Projects | Saba Noor",
  description:"Explore Saba Noor’s comparative financial analysis of five Pakistani banks, an HRM industry interview, career counselling and community initiatives.",
  openGraph:{type:"website",locale:"en_PK",siteName:"Saba Noor",images:[{url:"/hero/4.png",alt:"Saba Noor portfolio"}],title:"Business, Finance & Academic Projects | Saba Noor",description:"Comparative banking research, HRM learning, career counselling and community initiatives by Saba Noor.",url:"https://saba-noor.vercel.app/projects"},
  keywords:["comparative banking analysis Pakistan","financial analysis Pakistani banks","business student academic projects","HRM industry interview","career counselling volunteer Karachi","community engagement Karachi"],
  alternates:{canonical:"/projects"}
};
const projectCollectionSchema={
  "@context":"https://schema.org",
  "@type":"CollectionPage",
  "name":"Business, Finance & Academic Projects | Saba Noor",
  "url":"https://saba-noor.vercel.app/projects",
  "description":"A collection of Saba Noor’s academic research, HRM learning and community initiatives.",
  "mainEntity":{
    "@type":"ItemList",
    "itemListElement":[
      {"@type":"ListItem","position":1,"item":{"@type":"CreativeWork","name":"Comparative Banking Financial Analysis","description":"A comparative study of UBL, Meezan Bank, Allied Bank, HBL and Faysal Bank, examining financial performance and business models."}},
      {"@type":"ListItem","position":2,"item":{"@type":"CreativeWork","name":"Career Counselling Volunteer","description":"Career guidance support for students in Grades 8–10, introducing career options, education pathways and future planning."}},
      {"@type":"ListItem","position":3,"item":{"@type":"CreativeWork","name":"HRM Industry Interview","description":"An academic interview with the HR Manager at Brookes Pharma to learn about human resource practices and organisational HR operations."}},
      {"@type":"ListItem","position":4,"item":{"@type":"CreativeWork","name":"Tahira Foundation","description":"A community-support initiative associated with Tahira Foundation."}}
    ]
  }
};
export default function Projects(){return <main className="inner"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(projectCollectionSchema)}}/><div className="wrap"><Intro eyebrow="SELECTED WORK & INITIATIVES" title={<>Business, finance<br/><em>& academic projects.</em></>} desc="Comparative banking research, people-focused academic work and community initiatives that continue to shape my perspective."/><section className="section project-context"><small className="eyebrow">RESEARCH & PRACTICAL LEARNING</small><h2>Business, finance and people-focused work</h2><p className="muted">The projects bring together financial research, classroom learning, professional conversations and community participation. One key area of academic interest is comparative banking: studying UBL, Meezan Bank, Allied Bank, HBL and Faysal Bank side by side to understand financial performance, differences in business models and Pakistan’s banking landscape.</p><p className="muted">This work connects with my <Link className="under" href="/education">BBA studies at SZABIST University</Link> and my practical exposure to <Link className="under" href="/experience">branch banking at UBL</Link>.</p></section><div className="projectlist">{projects.map((p)=><article className="project-visual" key={p.n}><Image src={p.image} alt="" fill sizes="(max-width: 720px) 100vw, 50vw" quality={62} className="project-visual-image"/><div className="project-visual-top"><span>{p.n} / {p.type}</span><time>{p.date}</time></div><div className="project-visual-content"><span className="project-visual-status">{p.status}</span><h2>{p.title}</h2><p>{p.desc}</p><p>{p.detail}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div></article>)}</div><section className="section activity-section"><small className="eyebrow">BEYOND THE CLASSROOM</small><h2>Participation & community</h2><p className="muted">Learning, contributing and connecting through shared experiences.</p><div className="activity-gallery">{activities.map(([title,meta,year,image],i)=><article className="activity-visual" key={title}><Image src={image} alt="" fill sizes="(max-width: 720px) 100vw, 50vw" quality={62} className="activity-visual-image"/><span>0{i+1} / {year}</span><div><h3>{title}</h3><p>{meta}</p></div></article>)}</div></section></div><div className="wrap"><CTA/></div></main>}
