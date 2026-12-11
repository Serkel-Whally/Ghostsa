"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CircleDot, Search, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { mockListings } from "@/lib/mock-data";

type Listing = { _id:string; slug:string; title:string; description:string; sport:string; eventName?:string; type:"free"|"paid"; priceMinor:number; currency:string; providerId?:{name?:string}; createdAt:string };
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true";

export default function ExplorePage() {
 const [items,setItems]=useState<Listing[]>([]);
 const [query,setQuery]=useState("");
 const [type,setType]=useState("all");
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 useEffect(()=>{
  if(USE_MOCK_DATA){
   setItems(mockListings.filter(item=>item.status==="published"));
   setError("");
   setLoading(false);
   return;
  }
  const controller=new AbortController();
  const params=new URLSearchParams();
  if(query.trim().length>=2) params.set("q",query.trim());
  if(type!=="all") params.set("type",type);
  setLoading(true);
  fetch(`${API}/api/listings?${params}`,{signal:controller.signal})
   .then(async r=>{if(!r.ok) throw new Error("Unable to load listings"); return r.json();})
   .then(data=>setItems(data.items))
   .catch(e=>{if(e.name!=="AbortError")setError("Marketplace listings are not available yet. Please try again shortly.");})
   .finally(()=>setLoading(false));
  return ()=>controller.abort();
 },[query,type]);

 const visibleItems=useMemo(()=>{
  if(!USE_MOCK_DATA)return items;
  const normalized=query.trim().toLowerCase();
  return items.filter(item=>(type==="all"||item.type===type)&&(!normalized||[item.title,item.description,item.sport,item.eventName??"",item.providerId?.name??""].join(" ").toLowerCase().includes(normalized)));
 },[items,query,type]);

 return <main className="min-h-screen bg-[#080d0b] text-[#f5f7f5]">
  <header className="border-b border-white/[.07] bg-[#080d0b]/90 px-5 py-5 sm:px-8"><div className="mx-auto flex max-w-7xl items-center justify-between"><a href="/" className="flex items-center gap-3 font-black tracking-tight"><CircleDot className="text-[#b9f36b]"/> simple<span className="text-[#b9f36b]">.</span></a><a href="/login" className="text-sm font-semibold text-white/55 hover:text-white">Provider access</a></div></header>
  <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
   <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold tracking-[.22em] text-[#b9f36b]">THE MARKETPLACE</p><h1 className="mt-3 text-4xl font-black tracking-[-.06em] sm:text-5xl">Explore listings.</h1><p className="mt-4 max-w-2xl text-sm leading-7 text-white/50">Browse provider-submitted content. Review the details and make your own decisions. No outcome is guaranteed.</p></div>{USE_MOCK_DATA&&<span className="rounded-full border border-amber-300/20 bg-amber-300/[.07] px-3 py-2 text-xs font-semibold text-amber-100/80">Demo data enabled</span>}</div>
   <div className="mt-9 flex flex-col gap-3 sm:flex-row"><label className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4"><Search size={18} className="text-white/40"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search listings, sports or events" className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-white/30"/></label><label className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-4"><SlidersHorizontal size={16} className="text-white/50"/><select value={type} onChange={e=>setType(e.target.value)} className="bg-transparent py-3.5 text-sm outline-none"><option value="all" className="bg-[#111b15]">All listings</option><option value="free" className="bg-[#111b15]">Free</option><option value="paid" className="bg-[#111b15]">Premium</option></select></label></div>
   {error&&<p className="mt-8 rounded-xl border border-red-400/20 bg-red-400/5 p-4 text-sm text-red-200">{error}</p>}
   {loading?<div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{[1,2,3].map(x=><div key={x} className="h-56 animate-pulse rounded-2xl border border-white/10 bg-white/[.03]"/>)}</div>:visibleItems.length===0?<div className="mt-10 rounded-2xl border border-dashed border-white/15 p-12 text-center"><Search size={30} className="mx-auto text-[#b9f36b]"/><h2 className="mt-4 text-xl font-bold">No matching listings</h2><p className="mt-2 text-sm text-white/45">Try another search or change the listing filter.</p></div>:<div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visibleItems.map((item,i)=><motion.article key={item._id} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:i*.04}} className="rounded-2xl border border-white/10 bg-[#111b15] p-6 transition hover:-translate-y-1 hover:border-[#b9f36b]/35"><div className="flex items-center justify-between gap-3"><span className="rounded-full bg-[#b9f36b]/10 px-3 py-1 text-xs font-semibold text-[#c9f994]">{item.sport}</span><span className={item.type==="free"?"text-sm font-semibold text-emerald-300":"text-sm font-semibold text-[#d7f8a8]"}>{item.type==="free"?"Free":`${item.currency} ${(item.priceMinor/100).toFixed(2)}`}</span></div><h2 className="mt-5 text-lg font-bold">{item.title}</h2>{item.eventName&&<p className="mt-1 text-xs text-white/35">{item.eventName}</p>}<p className="mt-3 line-clamp-3 text-sm leading-6 text-white/50">{item.description}</p><div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/40"><span className="flex items-center gap-1"><ShieldCheck size={14}/> {item.providerId?.name??"Marketplace provider"}</span><a href={`/listing/${item.slug}`} className="flex items-center gap-1 font-semibold text-[#c8f58e] hover:text-white">Details <ArrowUpRight size={14}/></a></div></motion.article>)}</div>}
  </section>
 </main>;
}
