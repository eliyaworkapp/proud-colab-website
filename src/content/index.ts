import * as en from "./en";
import * as fr from "./fr";
import { routing, type Locale } from "@/i18n/routing";

export type SiteContent = typeof en;

const dictionaries: Record<Locale, SiteContent> = {
  en,
  fr: fr as unknown as SiteContent,
};

export function isValidLocale(locale: string): locale is Locale {
  return routing.locales.includes(locale as Locale);
}

export function getContent(locale: string): SiteContent {
  const resolved: Locale = isValidLocale(locale) ? locale : "en";
  return dictionaries[resolved];
}
