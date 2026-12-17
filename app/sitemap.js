const base="https://sabanoor.vercel.app";
export default function sitemap(){return ["","about","experience","projects","education","contact"].map((path)=>({url:base+(path?"/"+path:""),lastModified:new Date(),changeFrequency:path?"monthly":"weekly",priority:path?0.7:1}));}
