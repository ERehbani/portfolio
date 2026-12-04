import { defineMiddleware } from "astro:middleware";
import { isLocale, preferredLocale } from "@/lib/locale";

// Spanish routes negotiate their language; English URLs are always served as requested.
const englishCounterpart: Record<string, string> = {
  "/": "/en",
  "/servicios": "/services",
};

const VARY = "Accept-Language, Cookie";

export const onRequest = defineMiddleware(async ({ url, request, cookies }, next) => {
  const target = englishCounterpart[url.pathname];
  if (!target) return next();

  // A language picked with the toggle wins over the browser header.
  const chosen = cookies.get("lang")?.value;
  const locale = isLocale(chosen) ? chosen : preferredLocale(request.headers.get("accept-language"));

  if (locale === "en") {
    return new Response(null, {
      status: 307,
      headers: { Location: target + url.search, Vary: VARY },
    });
  }

  const response = await next();
  response.headers.append("Vary", VARY);
  return response;
});
