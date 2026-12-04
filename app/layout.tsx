import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DronePulverização — Pulverização Agrícola com Drones em Nanuque - MG e Região",
  description:
    "Serviços especializados de pulverização agrícola com drones para café, pastagens e lavouras de todos os portes em Nanuque - MG, Vale do Mucuri, Sul da Bahia e Norte do ES.",
  keywords: [
    "pulverização com drone Nanuque MG",
    "pulverização agrícola drone café",
    "DronePulverização Soluções Agropecuárias",
    "pulverização aérea Vale do Mucuri",
    "drone agrícola Minas Gerais",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#050911] font-sans text-[#F2F6FA] antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
