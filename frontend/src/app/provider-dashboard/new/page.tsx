"use client";
import { useState } from "react";
import { ArrowLeft,CircleDot } from "lucide-react";
import { saveMockProviderListing } from "@/lib/mock-data";
const API=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
const USE_MOCK_DATA=process.env.NEXT_PUBLIC_USE_MOCK_DATA==="true";
export default function NewListing(){
 const [form,setForm]=useState({title:"",description:"",sport:"Football",eventName:"",eventAt:"",type:"free",price:"",currency:"GHS",privateCode:"",expiresAt:""});
 const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 function update(k:keyof typeof form,v:string){setForm(p=>({...p,[k]:v}));}
 async function submit(e:React.FormEvent){
  e.preventDefault();setBusy(true);setMessage("");
  try{
   if(USE_MOCK_DATA){
    const slug=`${form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}-${Date.now().toString().slice(-6)}`;
    saveMockProviderListing({_id:`mock-user-${Date.now()}`,slug,title:form.title,description:form.description,sport:form.sport,eventName:form.eventName,type:form.type as "free"|"paid",priceMinor:form.type==="paid"?Math.round(Number(form.price)*100):0,currency:"GHS",providerId:{name:"Demo Provider"},createdAt:new Date().toISOString(),status:"pending_review"});
    setMessage("Demo listing saved in this browser and marked pending review.");
    window.setTimeout(()=>window.location.href="/provider-dashboard",800);
    return;
   }
   const body={...form,priceMinor:form.type==="paid"?Math.round(Number(form.price)*100):0,eventAt:form.eventAt?new Date(form.eventAt).toISOString():undefined,expiresAt:form.expiresAt?new Date(form.expiresAt).toISOString():undefined};
   delete (body as Record<string,unknown>).price;
   const r=await fetch(`${API}/api/listings`,{method:"POST",credentials:"include",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
   const d=await r.json();if(!r.ok)throw new Error(d.error??"Unable to save listing");
   const submitRes=await fetch(`${API}/api/listings/${d.listing.id}/submit`,{method:"POST",credentials:"include"});
   if(!submitRes.ok)throw new Error("Draft saved, but submission failed. You can submit it from your listing workspace.");
   setMessage("Listing submitted for moderation.");setTimeout(()=>window.location.href="/provider-dashboard",1000);
  }catch(e){setMessage(e instanceof Error?e.message:"Something went wrong");}finally{setBusy(false);}
 }
 const field="w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm text-white outline-none focus:border-[#b9f36b]/60";
 return <main className="min-h-screen bg-[#080d0b] px-5 py-10 text-[#f5f7f5] sm:px-8"><div className="mx-auto max-w-2xl"><a href="/provider-dashboard" className="flex items-center gap-2 text-sm text-white/50"><ArrowLeft size={16}/> Provider workspace</a><div className="mt-9 flex items-center gap-3"><CircleDot className="text-[#b9f36b]"/><p className="text-xs font-bold tracking-[.2em] text-[#b9f36b]">PROVIDER WORKSPACE</p></div><h1 className="mt-3 text-3xl font-black tracking-tight">Create a listing</h1><p className="mt-2 text-sm text-white/45">Submissions are reviewed before appearing publicly. Never promise guaranteed outcomes.</p>
 {USE_MOCK_DATA&&<p className="mt-5 inline-flex rounded-full border border-amber-300/20 bg-amber-300/[.07] px-3 py-2 text-xs font-semibold text-amber-100/80">Demo mode · no backend requests will be made</p>}
 <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#111b15] p-6"><input required minLength={5} maxLength={100} value={form.title} onChange={e=>update("title",e.target.value)} placeholder="Listing title" className={field}/><textarea required minLength={20} maxLength={3000} rows={5} value={form.description} onChange={e=>update("description",e.target.value)} placeholder="Describe the listing clearly" className={field}/><div className="grid gap-4 sm:grid-cols-2"><select value={form.sport} onChange={e=>update("sport",e.target.value)} className={field}><option>Football</option><option>Basketball</option><option>Tennis</option><option>Cricket</option><option>Other</option></select><input value={form.eventName} onChange={e=>update("eventName",e.target.value)} placeholder="Event or competition" className={field}/></div><div className="grid gap-4 sm:grid-cols-2"><select value={form.type} onChange={e=>update("type",e.target.value)} className={field}><option value="free">Free listing</option><option value="paid">Paid listing</option></select>{form.type==="paid"&&<input required type="number" min="0.01" step="0.01" value={form.price} onChange={e=>update("price",e.target.value)} placeholder="Price in GHS" className={field}/>}</div><input type="datetime-local" value={form.eventAt} onChange={e=>update("eventAt",e.target.value)} className={field}/><textarea required minLength={2} maxLength={2000} rows={3} value={form.privateCode} onChange={e=>update("privateCode",e.target.value)} placeholder="Private code/content (never shown publicly)" className={field}/><p className="text-xs leading-5 text-amber-100/50">Private content is stored separately from public listing responses. Do not include personal data.</p>{message&&<p role="status" className="text-sm text-[#d8f6b4]">{message}</p>}<button disabled={busy} className="w-full rounded-xl bg-[#b9f36b] py-3.5 text-sm font-extrabold text-[#10200b] disabled:opacity-50">{busy?"Saving…":USE_MOCK_DATA?"Save demo listing":"Submit for review"}</button></form></div></main>;
}
