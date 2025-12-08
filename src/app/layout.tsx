import type { Metadata } from "next";
import localFont from 'next/font/local'
import Sidebar from "@/components/layout/Sidebar";
import "./globals.css";

// Using Google Fonts via CDN in the HTML as seen in vision files, or we can use next/font
// Given the user instructions to use the "format", I will stick to what works best in Next.js
// But the vision code used a CDN link for Inter and Lora.
// Let's use next/font/google to optimize it.

import { Inter, Lora } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Family Hub",
  description: "A private dashboard for your family.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} ${lora.variable} antialiased font-display bg-background-light dark:bg-background-dark`}
      >
        <div className="relative flex min-h-screen w-full">
          <Sidebar />
          <main className="flex-1 p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
