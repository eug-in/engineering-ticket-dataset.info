import Link from "next/link";
import { ArrowRight, Download, Database, ShieldCheck, Sparkles } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

export default function HomePage() {
  const stats = [["500", "Synthetic tickets"], ["21", "Metadata fields"], ["2", "Data formats"], ["MIT", "Open license"]];
  return <><Header />
    <main className="gradient-bg overflow-hidden">
      <section className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-300"><Sparkles size={15}/> Built for AI & analytics</div>
          <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">Engineering Ticket Dataset <span className="gradient-text">for AI Training</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl dark:text-slate-300">500 realistic software engineering incidents, bug reports, resolutions, and operational records designed for AI and analytics research.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="/dataset/tickets.csv" download className="inline-flex h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"><Download size={18}/> Download Sample</a>
            <Link href="/dataset" className="inline-flex h-12 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 font-semibold text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white">View Dataset <ArrowRight size={18}/></Link>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="glass relative rounded-3xl p-5 shadow-glass">
            <div className="mb-4 flex items-center justify-between"><span className="font-semibold">Recent incidents</span><span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">Resolved</span></div>
            {[["ENG-001","Payment API latency spikes","P1 · API Gateway"],["ENG-002","Checkout returns 500 error","P1 · Checkout"],["ENG-003","Mobile session expires early","P2 · Authentication"]].map((x) => <div key={x[0]} className="mb-3 rounded-xl border border-slate-200/70 bg-white/70 p-4 dark:border-slate-700/70 dark:bg-slate-900/70"><div className="mb-1 flex justify-between text-xs text-slate-500"><b className="text-blue-600">{x[0]}</b><span>{x[2]}</span></div><p className="font-medium">{x[1]}</p></div>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="glass grid grid-cols-2 rounded-2xl md:grid-cols-4">{stats.map(([n,l],i)=><div key={l} className={`p-6 text-center ${i<3?"border-r border-slate-200 dark:border-slate-800":""}`}><strong className="block text-3xl text-slate-950 dark:text-white">{n}</strong><span className="mt-1 block text-sm text-slate-500">{l}</span></div>)}</div>
      </section>
    </main><Footer /></>;
}
