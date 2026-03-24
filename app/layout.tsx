import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Horizonte Alto Rio Incorporadora | Do projeto à realidade",
  description:
    "Empreendimentos modernos com alto padrão de qualidade em São José do Rio Preto. Invista em qualidade, segurança e valorização imobiliária.",
  keywords: [
    "incorporadora",
    "São José do Rio Preto",
    "apartamentos",
    "imóveis",
    "investimento imobiliário",
    "lançamento",
  ],
  openGraph: {
    title: "Horizonte Alto Rio Incorporadora",
    description:
      "Empreendimentos modernos em São José do Rio Preto. Do projeto à realidade.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
