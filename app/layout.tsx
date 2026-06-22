import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Super SDR — IA de Vendas no WhatsApp",
  description:
    "Automatize sua prospecção e converta mais leads com agentes de IA no WhatsApp. Integração com CRM, roteamento inteligente e muito mais.",
  openGraph: {
    title: "Super SDR — IA de Vendas no WhatsApp",
    description: "Automatize sua prospecção com agentes de IA no WhatsApp.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full`}>
      <body className="min-h-full antialiased bg-white text-gray-900">{children}</body>
    </html>
  );
}
