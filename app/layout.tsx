import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap", axes: ["opsz"] });
const jetbrains = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ecommerce.core829.net"),
  title: "CORE829 E-commerce — E-commerce che vendono davvero",
  description:
    "Il reparto e-commerce di CORE829: strategia, design, foto e video, sviluppo e marketing con il Framework CORE, per negozi online costruiti per vendere.",
  openGraph: {
    title: "CORE829 E-commerce — E-commerce che vendono davvero",
    description: "Strategia, design, foto e video, sviluppo e marketing con il Framework CORE.",
    url: "https://ecommerce.core829.net",
    siteName: "CORE829 E-commerce",
    locale: "it_IT",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f8f8f8", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
