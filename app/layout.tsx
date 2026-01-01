import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pixel & Pizza - Quest Food for Gamers | Zero Lag Delivery",
  description: "Level up your dinner with Pixel & Pizza! Gamer-focused pizzeria with no-lag delivery, anti-grease tech, and legendary taste. Order now for the ultimate quest fuel!",
  keywords: ["pizza delivery", "gaming food", "gamer pizza", "fast delivery", "24/7 pizza", "Berlin pizza"],
  authors: [{ name: "Pixel & Pizza Team" }],
  openGraph: {
    title: "Pixel & Pizza - Quest Food for Gamers",
    description: "Buff your hunger with quest-worthy pizza. Delivered faster than your respawn timer!",
    type: "website",
    locale: "en_US",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FF5733",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
