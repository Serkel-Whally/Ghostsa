"use client";
import { motion } from "framer-motion";
import { Activity, BadgeCheck, CreditCard, Ghost, LayoutDashboard, ShieldAlert, Users } from "lucide-react";

const modules = [
  {icon:Users,label:"Users & providers",detail:"Review accounts, provider status and verification."},
  {icon:BadgeCheck,label:"Listing moderation",detail:"Review submissions, reports and policy flags."},
  {icon:CreditCard,label:"Orders & payments",detail:"Monitor order states, payment events and disputes."},
  {icon:ShieldAlert,label:"Trust & safety",detail:"Handle risk signals, age controls and escalations."},
];
export default function AdminHome() {
 return <main className="min-h-screen bg-[#09090d] text-[#eae5f2]">
  <aside className="fixed hidden h-screen w-64 border-r border-white/10 bg-[#0e0d13] p-6 md:block"><div className="flex items-center gap-3 text-lg font-semibold"><span className="rounded-lg bg-[#b80025] p-2"><Ghost size={20}/></span>Ghost Admin</div><div className="mt-12 space-y-5 text-sm text-white/55"><p className="flex items-center gap-3 text-white"><LayoutDashboard size={17}/>Overview</p><p className="flex items-center gap-3"><Users size={17}/>People</p><p className="flex items-center gap-3"><BadgeCheck size={17}/>Moderation</p><p className="flex items-center gap-3"><CreditCard size={17}/>Commerce</p><p className="flex items-center gap-3"><Activity size={17}/>Audit activity</p></div></aside>
  <section className="mx-auto max-w-6xl px-6 py-10 md:ml-64 md:px-10"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs uppercase tracking-[.2em] text-[#b88ae8]">Operations</p><h1 className="mt-2 text-3xl font-semibold">Command centre</h1><p className="mt-2 text-sm text-white/45">Marketplace operations and trust oversight.</p></div><span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-4 py-2 text-xs text-amber-200">Setup mode · access control required</span></div>
   <div className="mt-10 grid gap-4 sm:grid-cols-2">{modules.map((m,i)=><motion.article key={m.label} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:i*.08}} className="rounded-2xl border border-white/10 bg-white/[.035] p-6"><m.icon className="mb-5 text-[#c9a8f3]" size={23}/><h2 className="font-semibold">{m.label}</h2><p className="mt-2 text-sm leading-6 text-white/45">{m.detail}</p></motion.article>)}</div>
   <div className="mt-8 rounded-2xl border border-[#b80025]/25 bg-[#b80025]/[.06] p-5 text-sm leading-6 text-white/60"><strong className="text-white">Security note:</strong> This is an initial UI scaffold only. Do not expose this app publicly until server-side admin authentication, MFA, role permissions, audit logging and deployment restrictions are implemented.</div>
  </section>
 </main>;
}
