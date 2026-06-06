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
        <EducationHeader />
        <main className="overflow-x-hidden scroll-pt-[4.5rem]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
