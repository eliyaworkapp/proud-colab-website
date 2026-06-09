import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { EducationHeader } from "@/components/education/education-header";
import { SiteFooter } from "@/components/landing/site-footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Proud Co.Lab | Feel at Home, at Work",
  description:
    "A platform built to transform workplace culture — so every individual can show up fully, speak freely, and bring their best work. Every day.",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-192x192.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-proud-navy focus:shadow-lg focus:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
        >
          Skip to main content
        </a>
        <EducationHeader />
        <main
          id="main-content"
          tabIndex={-1}
          className="overflow-x-hidden scroll-pt-[4.5rem] focus:outline-none"
        >
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
