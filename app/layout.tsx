import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Ticket Dataset | AI Training Data",
  description: "Synthetic software engineering ticket dataset with incidents, fixes, SLA metrics, root causes and resolutions for machine learning and analytics.",
  keywords: ["engineering tickets", "synthetic dataset", "AI training", "incident management", "root cause analysis"],
  openGraph: {
    title: "Engineering Ticket Dataset | AI Training Data",
    description: "500 realistic software engineering incidents, bug reports, resolutions, and operational records.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
