"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Moon, Sun, Download, Database, ArrowRight, Github } from "lucide-react";

export default function Header() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const enabled = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(enabled);
    document.documentElement.classList.toggle("dark", enabled);
  }, []);

  const toggle = () => {
    const enabled = !dark;
    setDark(enabled);
    localStorage.setItem("theme", enabled ? "dark" : "light");
    document.documentElement.classList.toggle("dark", enabled);
  };

  const links = [["Dataset", "/dataset"], ["Schema", "/schema"], ["Sample", "/sample"], ["Downloads", "/downloads"], ["About", "/about"]];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-950 dark:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white"><Database size={18} /></span>
          <span className="hidden sm:inline">Engineering Tickets</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([name, href]) => <Link key={href} href={href} className="text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-300">{name}</Link>)}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggle} className="grid h-9 w-9 place-items-center rounded-lg border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200" aria-label="Toggle dark mode">
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button type="button" onClick={() => setOpen(!open)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm md:hidden dark:border-slate-700" aria-expanded={open}>Menu</button>
        </div>
      </nav>
      {open && <div className="grid border-t border-slate-200 px-5 py-3 md:hidden dark:border-slate-800">{links.map(([name, href]) => <Link key={href} onClick={() => setOpen(false)} href={href} className="py-2 text-sm">{name}</Link>)}</div>}
    </header>
  );
}
