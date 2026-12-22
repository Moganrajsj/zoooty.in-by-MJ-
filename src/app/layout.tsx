import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Oswald, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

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

export const metadata: Metadata = {
  title: "ZOOOTY — Bespoke Men's Tailor in Salem | Suits, Bandhgalas & Groom Wear",
  description:
    "Salem's premier bespoke men's tailoring house at Monty Plaza, Five Roads. Custom wedding suits, formal court suits, blazers, Jodhpuri bandhgalas, sherwanis, and fine suiting.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${oswald.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-white text-[#161412] antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
