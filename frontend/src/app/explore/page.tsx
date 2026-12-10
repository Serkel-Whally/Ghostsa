"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Search, ShieldCheck, SlidersHorizontal } from "lucide-react";

type Listing = { _id:string; slug:string; title:string; description:string; sport:string; eventName?:string; type:"free"|"paid"; priceMinor:number; currency:string; providerId?:{name?:string}; createdAt:string };
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export default function ExplorePage() {
 const [items,setItems]=useState<Listing[]>([]);
 const [query,setQuery]=useState("");
 const [type,setType]=useState("all");
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 useEffect(()=>{ const controller=new AbortController(); const params=new URLSearchParams(); if(query.trim().length>=2) params.set("q",query.trim()); if(type!=="all") params.set("type",type);
  setLoading(true); fetch(`${API}/api/listings?${params}`,{signal:controller.signal}).then(async r=>{if(!r.ok) throw new Error("Unable to load listings"); return r.json();}).then(data=>setItems(data.items)).catch(e=>{if(e.name!=="AbortError")setError("Marketplace listings are not available yet. Please try again shortly.");}).finally(()=>setLoading(false));
  return ()=>controller.abort();
 },[query,type]);
 return <main className="min-h-screen bg-[#080d12] text-[#f4f7f8]"><header className="border-b border-white/10 px-6 py-5"><div className="mx-auto flex max-w-7xl items-center justify-between"><a href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight"><Code2 className="text-[#42dfa0]"/> kil<span className="text-[#42dfa0]">code</span></a><a href="/login" className="text-sm text-white/60 hover:text-white">Provider access</a></div></header>
 <section className="mx-auto max-w-7xl px-6 py-14"><p className="text-xs font-bold uppercase tracking-[.25em] text-[#5ce3a8]">The Kilcode marketplace</p><h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">Explore codes</h1><p className="mt-4 max-w-2xl text-white/50">Browse listings shared by independent providers. Review each listing carefully and make your own informed decision.</p>
 <div className="mt-9 flex flex-col gap-3 sm:flex-row"><label className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4"><Search size={18} className="text-white/40"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search listings, sports or events" className="w-full bg-transparent py-3 outline-none placeholder:text-white/30"/></label><label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-4"><SlidersHorizontal size={16} className="text-white/50"/><select value={type} onChange={e=>setType(e.target.value)} className="bg-transparent py-3 text-sm outline-none"><option value="all" className="bg-[#101a20]">All listings</option><option value="free" className="bg-[#101a20]">Free</option><option value="paid" className="bg-[#101a20]">Premium</option></select></label></div>
 {error&&<p className="mt-8 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200">{error}</p>}
 {loading?<div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(x=><div key={x} className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[.03]"/>)}</div>:items.length===0?<div className="mt-10 rounded-2xl border border-dashed border-white/15 p-12 text-center"><Code2 size={32} className="mx-auto text-[#5ce3a8]"/><h2 className="mt-4 text-xl font-semibold">No listings found</h2><p className="mt-2 text-sm text-white/45">Try another search or check back when providers publish listings.</p></div>:<div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map((item,i)=><motion.article key={item._id} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:i*.04}} className="rounded-2xl border border-white/10 bg-[#101a20] p-6 transition hover:-translate-y-1 hover:border-[#35d994]/40"><div className="flex items-center justify-between"><span className="rounded-full bg-[#16a36b]/15 px-3 py-1 text-xs text-[#8aebbd]">{item.sport}</span><span className={item.type==="free"?"text-sm text-emerald-300":"text-sm text-[#8aebbd]"}>{item.type==="free"?"Free":`${item.currency} ${(item.priceMinor/100).toFixed(2)}`}</span></div><h2 className="mt-5 text-lg font-semibold">{item.title}</h2><p className="mt-2 line-clamp-3 text-sm leading-6 text-white/50">{item.description}</p><div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/40"><span className="flex items-center gap-1"><ShieldCheck size={14}/> {item.providerId?.name??"Marketplace provider"}</span><a href={`/listing/${item.slug}`} className="flex items-center gap-1 text-white/80 hover:text-[#5ce3a8]">Details <ArrowUpRight size={14}/></a></div></motion.article>)}</div>}
 </section></main>;
}
