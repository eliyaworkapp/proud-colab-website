import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { EducationHeader } from "@/components/education/education-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { getContent, isValidLocale } from "@/content";
import { routing } from "@/i18n/routing";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const { chromeContent } = getContent(locale);

  return {
    title: chromeContent.siteTitle,
    description: chromeContent.siteDescription,
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const content = getContent(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-proud-navy focus:shadow-lg focus:outline-none focus-visible:ring-[3px] focus-visible:ring-proud-focus-ring"
          >
            {content.chromeContent.skipToContent}
          </a>
          <EducationHeader content={content} />
          <main
            id="main-content"
            tabIndex={-1}
            className="overflow-x-hidden scroll-pt-[4.5rem] focus:outline-none"
          >
            {children}
          </main>
          <SiteFooter content={content} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
