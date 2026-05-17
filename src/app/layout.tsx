import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NovaTrust — Decentralized P2P Escrow on Stellar",
  description:
    "Secure, trustless P2P escrow and payments powered by Stellar blockchain and TrustlessWork.",
  keywords: ["stellar", "escrow", "p2p", "blockchain", "trustless", "payments"],
  openGraph: {
    title: "NovaTrust",
    description: "Decentralized P2P escrow and payments on Stellar",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
