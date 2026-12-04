export type Locale = "es" | "en";

/**
 * Picks the site locale from an Accept-Language header.
 * English only when it is the visitor's top-ranked language; Spanish otherwise.
 */
export function preferredLocale(acceptLanguage: string | null | undefined): Locale {
  let top = "";
  let topQ = 0;
  for (const part of (acceptLanguage ?? "").split(",")) {
    const [tag, ...params] = part.trim().toLowerCase().split(";");
    if (!tag || tag === "*") continue;
    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const q = qParam ? Number(qParam.slice(2)) : 1;
    // Strictly greater keeps header order on ties.
    if (Number.isFinite(q) && q > topQ) {
      top = tag;
      topQ = q;
    }
  }
  return top.split("-")[0] === "en" ? "en" : "es";
}

export const isLocale = (value: unknown): value is Locale => value === "es" || value === "en";
