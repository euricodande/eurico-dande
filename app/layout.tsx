import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import React from "react";
import {ThemeProvider} from "@/app/context/ThemeContext";

const outfit = Outfit({
  variable: "--font-outfit-var",
  subsets: ["latin"], weight:["400", "500", "600", "700"]
});

const inter = Inter({
  variable: "--font-inter-var",
  subsets: ["latin"], weight:["400"]
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eurico-dande.vercel.app";

export const metadata: Metadata = {
  title: "Eurico Dande | Software Developer",
  description: "Personal portfolio of Eurico Dande, showcasing software development, web development, " +
      "mobile development, software design, and UI/UX projects.",
    metadataBase: new URL(siteUrl),
    manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={"scroll-smooth"}>
      <body
        className={`${outfit.variable} ${inter.variable} antialiased leading-8 overflow-x-hidden font-outfit dark:bg-dark-theme dark:text-white`}
      >
      <ThemeProvider>
        {children}
      </ThemeProvider>
      </body>
    </html>
  );
}
