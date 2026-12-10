"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, ChartNoAxesCombined, ChevronRight, CirclePlay, Code2, Compass, LockKeyhole, Search, ShieldCheck, Sparkles, Trophy, Users, Zap } from "lucide-react";

const categories = [
  { icon: "⚽", name: "Football", detail: "Matchday codes & selections" },
  { icon: "🏀", name: "Basketball", detail: "Court-side code drops" },
  { icon: "🎾", name: "Tennis", detail: "Tour-level selections" },
  { icon: "🏆", name: "More sports", detail: "Explore every category" },
];

const features = [
  { icon: Compass, title: "Discover your next code", text: "Explore a growing collection of listings shared by independent providers. Find the sport and format you are looking for." },
  { icon: ShieldCheck, title: "Clarity at every step", text: "See listing details, provider information and clear order states before you decide what to access." },
  { icon: Zap, title: "Made for quick access", text: "Browse as a guest, open a listing and follow a simple, straightforward experience." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d12] text-[#f4f7f8]">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_78%_8%,rgba(31,190,125,.15),transparent_34%),radial-gradient(ellipse_at_4%_45%,rgba(30,112,155,.12),transparent_38%)]" />
      <header className="relative z-20 border-b border-white/[.07] bg-[#080d12]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16a36b] text-[#06150f] shadow-[0_8px_30px_rgba(22,163,107,.25)]"><Code2 size={22} strokeWidth={2.5}/></span>
            <span className="text-xl font-extrabold tracking-[-.06em]">kil<span className="text-[#35d994]">code</span></span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-white/60 md:flex">
            <a href="/explore" className="transition hover:text-white">Explore codes</a>
            <a href="#how-it-works" className="transition hover:text-white">How it works</a>
            <a href="#why-kilcode" className="transition hover:text-white">Why Kilcode</a>
            <a href="/login?next=/provider-onboarding" className="transition hover:text-white">Become a provider</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="/login" className="hidden px-3 py-2 text-sm font-semibold text-white/70 transition hover:text-white sm:inline-flex">Log in</a>
            <a href="/explore" className="inline-flex items-center gap-2 rounded-full bg-[#20bd7a] px-4 py-2.5 text-sm font-bold text-[#06150f] transition hover:-translate-y-0.5 hover:bg-[#39d995] sm:px-5">Explore <ArrowUpRight size={16}/></a>
          </div>
        </nav>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:pb-32 md:pt-24">
        <motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#27c783]/25 bg-[#16a36b]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#58e6a8]"><span className="h-2 w-2 rounded-full bg-[#35d994] shadow-[0_0_12px_#35d994]"/> THE CODE MARKETPLACE</div>
          <h1 className="max-w-3xl text-[clamp(3.3rem,7vw,5.8rem)] font-black leading-[.98] tracking-[-.075em]">Your next code.<br/><span className="bg-gradient-to-r from-[#39df9b] via-[#8af0c2] to-[#e5fff2] bg-clip-text text-transparent">One place.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-[#a6b4b8] sm:text-lg">Discover sports betting codes shared by independent providers. Explore listings, compare details and find your next pick — all in one simple marketplace.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/explore" className="inline-flex items-center gap-2 rounded-full bg-[#20bd7a] px-7 py-4 text-sm font-extrabold text-[#06150f] shadow-[0_12px_40px_rgba(32,189,122,.2)] transition hover:-translate-y-1 hover:bg-[#42dfa0]">Explore marketplace <ArrowRight size={17}/></a>
            <a href="/login?next=/provider-onboarding" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.035] px-7 py-4 text-sm font-semibold text-white/85 transition hover:border-white/35 hover:bg-white/[.07]">Become a provider</a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-white/45"><span className="flex items-center gap-2"><Users size={15} className="text-[#35d994]"/> Independent providers</span><span className="flex items-center gap-2"><LockKeyhole size={15} className="text-[#35d994]"/> Guest-friendly browsing</span><span className="flex items-center gap-2"><BadgeCheck size={15} className="text-[#35d994]"/> Clear listing details</span></div>
        </motion.div>

        <motion.div initial={{opacity:0,scale:.94,y:18}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.75,delay:.12}} className="relative mx-auto w-full max-w-[510px]">
          <div className="absolute -inset-10 rounded-full bg-[#16a36b]/15 blur-3xl"/>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#101a20] p-5 shadow-[0_35px_100px_rgba(0,0,0,.45)] sm:p-7">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-5"><div><p className="text-[10px] font-bold tracking-[.22em] text-[#54dca0]">KILCODE MARKET</p><p className="mt-1 text-lg font-bold">Featured codes</p></div><span className="rounded-full border border-[#35d994]/20 bg-[#16a36b]/10 px-3 py-1.5 text-[10px] font-bold text-[#65e5ae]">DISCOVER</span></div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/[.07] bg-white/[.035] p-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1b704f]/25 text-xl">⚽</span><div className="min-w-0 flex-1"><p className="text-sm font-bold">Football selections</p><p className="mt-1 text-xs text-white/40">Explore provider listings</p></div><ChevronRight size={18} className="text-white/35"/></div>
            <div className="mt-3 rounded-2xl border border-[#35d994]/20 bg-gradient-to-br from-[#153b30] to-[#122129] p-5">
              <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[.18em] text-[#7be7b8]">MARKETPLACE PREVIEW</span><span className="flex items-center gap-1 text-[10px] text-white/45"><CirclePlay size={12}/> LISTING</span></div>
              <div className="mt-7 flex items-center justify-between gap-3"><div><p className="text-2xl font-black tracking-tight">Find your</p><p className="text-2xl font-black tracking-tight text-[#52e0a1]">next selection.</p></div><div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-black/15"><Trophy size={38} className="text-[#73e6b4]" strokeWidth={1.3}/></div></div>
              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4"><span className="text-xs text-white/50">Browse. Compare. Decide.</span><span className="flex items-center gap-1 text-xs font-bold text-[#73e6b4]">Explore <ArrowUpRight size={13}/></span></div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2"><div className="rounded-xl bg-white/[.04] p-3"><Search size={16} className="text-[#5ce3a8]"/><p className="mt-3 text-xs font-bold">Discover</p><p className="mt-1 text-[10px] text-white/35">Find listings</p></div><div className="rounded-xl bg-white/[.04] p-3"><ShieldCheck size={16} className="text-[#5ce3a8]"/><p className="mt-3 text-xs font-bold">Review</p><p className="mt-1 text-[10px] text-white/35">Check details</p></div><div className="rounded-xl bg-white/[.04] p-3"><ChartNoAxesCombined size={16} className="text-[#5ce3a8]"/><p className="mt-3 text-xs font-bold">Choose</p><p className="mt-1 text-[10px] text-white/35">Your decision</p></div></div>
          </div>
        </motion.div>
      </section>

      <section className="relative border-y border-white/[.07] bg-white/[.018]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8"><div className="mb-7 flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-[.2em] text-[#4cdaa0]">EXPLORE BY SPORT</p><h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Find your game.</h2></div><a href="/explore" className="hidden items-center gap-1 text-sm font-semibold text-[#6be4b0] sm:flex">Browse all <ArrowRight size={15}/></a></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{categories.map((item,i)=><motion.a key={item.name} href="/explore" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}} className="group flex items-center gap-4 rounded-2xl border border-white/[.08] bg-[#101a20] p-5 transition hover:-translate-y-1 hover:border-[#35d994]/35 hover:bg-[#13251f]"><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[.05] text-2xl">{item.icon}</span><span className="min-w-0 flex-1"><span className="block font-bold">{item.name}</span><span className="mt-1 block text-xs text-white/40">{item.detail}</span></span><ArrowUpRight size={17} className="text-white/25 transition group-hover:text-[#5ce3a8]"/></motion.a>)}</div>
        </div>
      </section>

      <section id="why-kilcode" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8"><div className="max-w-2xl"><p className="text-xs font-bold tracking-[.2em] text-[#4cdaa0]">THE KILCODE DIFFERENCE</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">A marketplace built around the details.</h2><p className="mt-4 leading-7 text-white/45">Everything starts with clear information and a simple experience — so you can make your own informed decisions.</p></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">{features.map(({icon:Icon,title,text},i)=><motion.article key={title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.08}} className="rounded-3xl border border-white/[.08] bg-[#101a20] p-7 transition hover:-translate-y-1 hover:border-[#35d994]/30"><span className="mb-6 inline-flex rounded-2xl border border-[#35d994]/15 bg-[#16a36b]/10 p-3 text-[#5ce3a8]"><Icon size={22}/></span><h3 className="text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-white/45">{text}</p></motion.article>)}</div>
      </section>

      <section id="how-it-works" className="relative mx-auto max-w-7xl px-5 pb-24 sm:px-8"><div className="overflow-hidden rounded-[2rem] border border-[#35d994]/15 bg-gradient-to-br from-[#102b21] via-[#101a20] to-[#101a20] p-8 sm:p-12"><div className="grid items-center gap-10 md:grid-cols-[1fr_auto]"><div className="max-w-2xl"><p className="text-xs font-bold tracking-[.2em] text-[#64e4ad]">SIMPLE BY DESIGN</p><h2 className="mt-3 text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">Discover. Review. Decide.</h2><p className="mt-4 leading-7 text-white/55">Browse public listings without an account. When you find something relevant, review the provider and listing information before choosing what to do next.</p></div><a href="/explore" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#20bd7a] px-7 py-4 text-sm font-extrabold text-[#06150f] transition hover:bg-[#42dfa0]">Start exploring <ArrowRight size={17}/></a></div></div></section>

      <footer className="relative border-t border-white/[.08] px-5 py-8 sm:px-8"><div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between"><a href="/" className="flex items-center gap-2 text-base font-extrabold tracking-[-.05em] text-white"> <Code2 size={18} className="text-[#42dfa0]"/> kil<span className="text-[#42dfa0]">code</span></a><p>© {new Date().getFullYear()} Kilcode. Explore responsibly.</p><p>18+ only where legally permitted. Betting involves risk. No outcomes or winnings are guaranteed.</p></div></footer>
    </main>
  );
}
