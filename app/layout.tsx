import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { AppStateProvider } from "@/context/state-context";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Venkatadri Properties | Verified Real Estate & Trusted Transactions",
  description: "Discover professionally inspected and legally verified properties. Premium real estate transactions guided by certified experts.",
  keywords: "real estate, verified properties, property inspection, lawyer verified property, buy villa, buy plot, venkatadri properties",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${playfairDisplay.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white">
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
