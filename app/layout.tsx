import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Obsidian Growth — AI Receptionist Systems",
  description:
    "Custom-built AI Receptionists designed for established businesses. We handle calls, bookings, and lead qualification — fully managed, 24/7.",
  openGraph: {
    title: "Obsidian Growth — AI Receptionist Systems",
    description:
      "Custom-built AI Receptionists designed for established businesses. We handle calls, bookings, and lead qualification — fully managed, 24/7.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-[#0A0A0A] text-white min-h-screen`}
      >
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
