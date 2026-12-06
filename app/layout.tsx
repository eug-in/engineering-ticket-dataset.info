import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: { default: "Engineering Ticket Dataset | AI Training Data", template: "%s | Engineering Ticket Dataset" },
  description: "Synthetic software engineering ticket dataset with incidents, fixes, SLA metrics, root causes and resolutions for machine learning and analytics.",
  metadataBase: new URL("https://engineering-ticket-dataset.info"),
  openGraph: { title: "Engineering Ticket Dataset | AI Training Data", description: "Realistic synthetic incident records for AI training and engineering analytics.", type: "website" },
};

const links = [["Overview", "/overview"], ["Schema", "/schema"], ["Sample data", "/sample"], ["Downloads", "/downloads"], ["About", "/about"]];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><header className="site-header"><div className="nav-wrap"><Link href="/" className="brand"><span className="brand-mark" aria-hidden="true">⌘</span><span>Engineering<span className="brand-muted">Tickets</span></span></Link><nav aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><ThemeToggle /></div></header><main>{children}</main><footer className="footer"><div className="footer-inner"><Link href="/" className="brand"><span className="brand-mark" aria-hidden="true">⌘</span><span>Engineering<span className="brand-muted">Tickets</span></span></Link><p>© 2026 Eugene Muinde<br />Engineering Ticket Dataset</p></div></footer></body></html>
}
