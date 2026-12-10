"use client";

import { motion } from "framer-motion";
import { ArrowRight, Ghost, ShieldCheck, Store, Sparkles } from "lucide-react";

const highlights = [
  { icon: Store, title: "Ghost Stores", text: "Explore independent provider storefronts and discover their latest listings." },
  { icon: ShieldCheck, title: "SafeTrade", text: "Clear order states and payment verification before digital delivery." },
  { icon: Sparkles, title: "Ghost Drops", text: "Find newly published listings and special releases in one place." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#09090d] text-[#eae5f2]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(100,38,168,.22),transparent_45%),radial-gradient(ellipse_at_0%_50%,rgba(184,0,37,.12),transparent_35%)]" />
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="/" className="flex items-center gap-3 font-semibold tracking-tight"><span className="rounded-xl bg-[#b80025] p-2"><Ghost size={22}/></span>Ghost<span className="text-[#b8a4d6]">Marketplace</span></a>
        <div className="hidden items-center gap-8 text-sm text-white/65 md:flex"><a href="#discover" className="hover:text-white">Explore</a><a href="#features" className="hover:text-white">Why Ghost</a><a href="/providers" className="hover:text-white">Providers</a></div>
        <a href="#discover" className="rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-[#b80025] hover:bg-[#b80025]">Explore marketplace <ArrowRight className="ml-2 inline" size={15}/></a>
      </nav>
      <section id="discover" className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-28 pt-20 md:grid-cols-[1.1fr_.9fr] md:pt-28">
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.65,ease:"easeOut"}}>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#6426a8]/50 bg-[#6426a8]/15 px-4 py-2 text-xs uppercase tracking-[.22em] text-[#c9a8f3]"><Sparkles size={14}/> Discover. Share. Trade.</p>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-.05em] sm:text-6xl lg:text-7xl">Enter the <span className="bg-gradient-to-r from-[#f1eafa] via-[#c9a8f3] to-[#b80025] bg-clip-text text-transparent">unknown.</span><br/>Discover more.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-white/55">A marketplace for discovering betting-code content from independent providers. Browse freely, compare listings and access digital content with clarity.</p>
          <div className="mt-9 flex flex-wrap gap-4"><a href="/explore" className="rounded-full bg-[#b80025] px-6 py-3.5 font-medium shadow-[0_10px_40px_rgba(184,0,37,.22)] transition hover:-translate-y-0.5 hover:bg-[#d0002c]">Explore listings <ArrowRight className="ml-2 inline" size={17}/></a><a href="/login?next=/provider-onboarding" className="rounded-full border border-white/15 px-6 py-3.5 text-white/80 transition hover:border-white/40">Become a provider</a></div>
          <p className="mt-5 text-xs text-white/35">Adults only where legally permitted. No outcomes or winnings are guaranteed.</p>
        </motion.div>
        <motion.div initial={{opacity:0,scale:.94,rotate:2}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:.8,delay:.15}} className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-[#6426a8]/30 to-[#b80025]/20 blur-3xl"/>
          <div className="relative rounded-[2rem] border border-white/10 bg-[#15131b]/90 p-7 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between"><span className="text-sm text-white/50">THE MARKETPLACE</span><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Discover</span></div>
            <div className="my-10 flex h-48 items-center justify-center rounded-2xl border border-[#6426a8]/30 bg-gradient-to-br from-[#6426a8]/25 via-[#17121e] to-[#b80025]/20"><Ghost size={92} strokeWidth={1} className="text-[#d8c5f0] drop-shadow-[0_0_28px_rgba(100,38,168,.7)]"/></div>
            <div className="space-y-3"><div className="h-3 w-2/3 rounded bg-white/15"/><div className="h-2 w-full rounded bg-white/10"/><div className="h-2 w-4/5 rounded bg-white/10"/></div>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-sm text-white/55">Independent providers</span><span className="text-sm font-medium">One marketplace <ArrowRight className="ml-1 inline" size={14}/></span></div>
          </div>
        </motion.div>
      </section>
      <section id="features" className="relative mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-10"><p className="text-xs uppercase tracking-[.24em] text-[#b88ae8]">Built around discovery</p><h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">A clearer way to explore.</h2></div>
        <div className="grid gap-5 md:grid-cols-3">{highlights.map(({icon:Icon,title,text},i)=><motion.article key={title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{delay:i*.1}} className="rounded-2xl border border-white/10 bg-white/[.035] p-6 transition hover:-translate-y-1 hover:border-[#6426a8]/60"><span className="mb-6 inline-flex rounded-xl bg-[#6426a8]/20 p-3 text-[#c9a8f3]"><Icon size={22}/></span><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 leading-7 text-white/50">{text}</p></motion.article>)}</div>
      </section>
      <footer className="relative border-t border-white/10 px-6 py-8 text-center text-xs text-white/35">© {new Date().getFullYear()} GhostMarketplace. Discover responsibly.</footer>
    </main>
  );
}
