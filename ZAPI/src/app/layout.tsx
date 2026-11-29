import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAPI – Viac zákazníkov. Menej rutiny.",
  description: "Marketing, Meta Ads a automatizácia dopytov a faktúr pre moderné firmy.",
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="sk"><body>{children}</body></html>;
}
