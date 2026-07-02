import type { Metadata } from "next";
import "./globals.css";

import { Geist, Geist_Mono } from "next/font/google";
import { Fragment_Mono } from "next/font/google";

import { ViewTransitions } from "next-view-transitions";
import ConstructionBanner from "@/app/components/ConstructionBanner";
import Footer from "@/app/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-fragment-mono",
});

export const metadata: Metadata = {
  title: "Anthony Thach",
  description: "Fullstack developer crafting sleek digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${fragmentMono.variable} antialiased`}
      >
        <ViewTransitions>
          {children}
          <Footer />
          <ConstructionBanner />
        </ViewTransitions>
      </body>
    </html>
  );
}
