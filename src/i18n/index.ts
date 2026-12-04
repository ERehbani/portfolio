import es from "./es.json";
import en from "./en.json";
import type { Locale } from "@/lib/locale";

export type { Locale };
export type Dictionary = typeof es;

const dictionaries: Record<Locale, Dictionary> = { es, en };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];

export const SITE_URL = "https://www.elianrehbani.com";

export const routes = {
  home: { es: "/", en: "/en" },
  services: { es: "/servicios", en: "/services" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteName = keyof typeof routes;

export const otherLocale = (locale: Locale): Locale => (locale === "es" ? "en" : "es");
