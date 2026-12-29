import type { Metadata } from "next";
import {
  Inter,
  Archivo,
  Plus_Jakarta_Sans,
  Oswald,
  Cormorant_Garamond,
  Archivo_Black,
  Bodoni_Moda,
} from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-archivo",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
  display: "block",
});

const bodoniItalic = Bodoni_Moda({
  weight: ["600", "700"],
  style: ["italic"],
  subsets: ["latin"],
  variable: "--font-bodoni-italic",
  display: "block",
});

export const metadata: Metadata = {
  title: "ZOOOTY — Bespoke Men's Tailor in Salem | Suits, Bandhgalas & Groom Wear",
  description:
    "Salem's premier bespoke men's tailoring house at Monty Plaza, Five Roads. Custom wedding suits, formal court suits, blazers, Jodhpuri bandhgalas, sherwanis, and fine suiting.",
  icons: {
    icon: "/images/logo/zoooty-mark.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${archivo.variable} ${plusJakarta.variable} ${oswald.variable} ${cormorant.variable} ${archivoBlack.variable} ${bodoniItalic.variable}`}
    >
      <body className="min-h-screen bg-white text-[#161412] antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
