"use client";
import { useEffect,useState } from "react";
import { Ghost,ShieldCheck } from "lucide-react";
const API=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
export default function ProviderOnboarding(){const [message,setMessage]=useState("Preparing your provider profile…");
 useEffect(()=>{fetch(`${API}/api/auth/become-provider`,{method:"POST",credentials:"include"}).then(async r=>{const d=await r.json();if(!r.ok)throw new Error(d.error??"Sign in first");setMessage(d.message);setTimeout(()=>{window.location.href="/provider-dashboard";},1200);}).catch(e=>setMessage(e.message));},[]);
 return <main className="flex min-h-screen items-center justify-center bg-[#09090d] px-6 text-[#eae5f2]"><div className="max-w-md rounded-3xl border border-white/10 bg-[#15131b] p-9 text-center"><Ghost size={40} className="mx-auto text-[#c9a8f3]"/><h1 className="mt-5 text-2xl font-semibold">Become a provider</h1><p className="mt-4 text-sm leading-6 text-white/55">{message}</p><p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/35"><ShieldCheck size={14}/> Provider verification is required for trust status.</p><a href="/login?next=/provider-onboarding" className="mt-6 inline-block text-sm text-[#d2b4f4]">Sign in or create an account</a></div></main>;
}
