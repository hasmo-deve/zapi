import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAPI – Viac zákazníkov. Menej rutiny.",
  description: "Marketing, Meta Ads, automatizácia dopytov, faktúr a prípravy podkladov k daňovým priznaniam.",
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="sk"><body>{children}</body></html>;
}
