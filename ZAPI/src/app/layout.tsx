import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAPI – Inteligentnejšie procesy. Viac priestoru na rast.",
  description:
    "ZAPI pomáha firmám automatizovať dopyty, spracovanie faktúr a firemné reporty pomocou umelej inteligencie.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="sk">
      <body>{children}</body>
    </html>
  );
}
