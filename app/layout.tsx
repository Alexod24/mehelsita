import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hola, soy Mehelsita 💖 | Videos, Fotos y Telegram VIP",
  description:
    "Hola, soy Mehelsita. Entra a mi grupo VIP de Telegram, adquiere mis videos grabados con seguidores, packs de fotos y coordina directo por WhatsApp.",
  openGraph: {
    title: "Hola, soy Mehelsita 💖 | Videos, Fotos y Telegram VIP",
    description:
      "Hola, soy Mehelsita. Entra a mi grupo VIP de Telegram, adquiere mis videos grabados con seguidores, packs de fotos y coordina directo por WhatsApp.",
    images: [
      {
        url: "/fotos/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Mehelsita Sex",
      },
    ],
    type: "website",
    locale: "es_PE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hola, soy Mehelsita 💖 | Videos, Fotos y Telegram VIP",
    description:
      "Hola, soy Mehelsita. Entra a mi grupo VIP de Telegram, adquiere mis videos grabados con seguidores, packs de fotos y coordina directo por WhatsApp.",
    images: ["/fotos/og-preview.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-type="place"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#111111] font-sans">
        {children}
      </body>
    </html>
  );
}
