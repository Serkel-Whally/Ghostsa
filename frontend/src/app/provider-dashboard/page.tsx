"use client";
import { useEffect, useState } from "react";
import { CircleDot, Plus, ShieldCheck } from "lucide-react";
import { getMockProviderListings } from "@/lib/mock-data";
const API=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
const USE_MOCK_DATA=process.env.NEXT_PUBLIC_USE_MOCK_DATA==="true";
type Item={_id:string;title:string;status:string;type:string};
export default function ProviderDashboard(){
 const [items,setItems]=useState<Item[]>([]);
 const [message,setMessage]=useState("Checking your provider session…");
 useEffect(()=>{
  if(USE_MOCK_DATA){setItems(getMockProviderListings());setMessage("");return;}
  fetch(`${API}/api/listings/provider/mine`,{credentials:"include"}).then(async r=>{if(!r.ok)throw new Error("Sign in with a provider account to access this workspace.");const d=await r.json();setItems(d.items);setMessage("");}).catch(e=>setMessage(e.message));
 },[]);
 return <main className="min-h-screen bg-[#080d0b] px-5 py-12 text-[#f5f7f5] sm:px-8"><div className="mx-auto max-w-5xl"><a href="/" className="flex items-center gap-2 text-sm font-bold text-white/50"><CircleDot className="text-[#b9f36b]" size={18}/> Simple</a><div className="mt-12 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold tracking-[.2em] text-[#b9f36b]">PROVIDER WORKSPACE</p><h1 className="mt-3 text-4xl font-black tracking-[-.05em]">Your listings</h1><p className="mt-3 text-white/45">Create and manage your marketplace submissions.</p></div><a href="/provider-dashboard/new" className="rounded-xl bg-[#b9f36b] px-5 py-3 text-sm font-extrabold text-[#10200b]"><Plus className="mr-2 inline" size={16}/> New listing</a></div>
 {USE_MOCK_DATA&&<p className="mt-6 inline-flex rounded-full border border-amber-300/20 bg-amber-300/[.07] px-3 py-2 text-xs font-semibold text-amber-100/80">Demo provider workspace · changes saved in this browser only</p>}
 {message?<p className="mt-10 rounded-xl border border-white/10 p-5 text-sm text-white/60">{message} <a href="/login?next=/provider-dashboard" className="text-[#c8f58e] underline">Sign in</a></p>:<div className="mt-9 space-y-3">{items.length===0?<div className="rounded-2xl border border-dashed border-white/15 p-12 text-center"><p className="text-white/55">You haven't created any listings yet.</p><a href="/provider-dashboard/new" className="mt-4 inline-block text-sm font-semibold text-[#c8f58e]">Create your first listing</a></div>:items.map(item=><div key={item._id} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111b15] p-5"><div><h2 className="font-semibold">{item.title}</h2><p className="mt-1 text-xs text-white/40">{item.type} listing</p></div><span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.status==="published"?"bg-emerald-400/10 text-emerald-200":item.status==="pending_review"?"bg-amber-300/10 text-amber-100":"bg-white/10 text-white/60"}`}>{item.status.replaceAll("_"," ")}</span></div>)}</div>}
 <p className="mt-8 flex items-center gap-2 text-xs text-white/30"><ShieldCheck size={14}/> Submitted listings are reviewed before public visibility.</p></div></main>;
}
