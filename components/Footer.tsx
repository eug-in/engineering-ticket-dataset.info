import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/60 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400">
        <p>© 2026 Eugene Muinde — Engineering Ticket Dataset</p>
        <div className="flex gap-5"><Link href="/schema">Schema</Link><Link href="/downloads">Downloads</Link><Link href="/about">About</Link></div>
      </div>
    </footer>
  );
}
