import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAPI – Viac zákazníkov. Menej rutiny.",
  description: "ZAPI pomáha firmám s marketingom, získavaním zákazníkov a automatizáciou dopytov a faktúr.",
  robots: { index: false, follow: false },
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="sk"><body>{children}</body></html>;
}
