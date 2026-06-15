import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Black & Sharp – Barbershop Heidelberg | Haarschnitt & Bartpflege",
  description:
    "Premium Barbershop in Heidelberg. Herrenhaarschnitt, Bartpflege, Heißrasur. 4.8★ Google · Rohrbacher Str. 22 · Tel. 06221 438920",
  openGraph: {
    title: "Black & Sharp – Barbershop Heidelberg",
    description: "Meisterwerk. Jeder Schnitt. Heidelbergs premium Barbershop seit 2018.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${bebas.variable} ${inter.variable} antialiased`}>
      <body className="min-h-full bg-[#0A0A0A]">{children}</body>
    </html>
  );
}
