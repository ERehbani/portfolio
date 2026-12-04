import type { APIRoute } from "astro";
import { SITE_URL, getDictionary, routes } from "@/i18n";
import { certificates, technologies } from "@/lib/constants";
import type { Entry } from "@/lib/types";

// Plain-text summary for AI assistants (https://llmstxt.org), generated from the same copy as the site.
export const prerender = true;

const url = (path: string) => new URL(path, SITE_URL).href;
const stripTags = (html: string) => html.replace(/<[^>]+>/g, "");

const entry = (item: Entry) =>
  [
    `### ${item.title} — ${item.company}`,
    `${item.location} · ${item.date}${item.link.url ? ` · ${item.link.url}` : ""}`,
    ...item.highlights.map((highlight) => `- ${highlight}`),
    `Stack: ${item.skills.map((skill) => skill.title).join(", ")}`,
  ].join("\n");

export const GET: APIRoute = () => {
  const t = getDictionary("en");
  const { offering, process } = t.services;

  const body = [
    "# Elián Rehbani",
    "",
    `> ${t.meta.home.description}`,
    "",
    "## Pages",
    `- [Portfolio (English)](${url(routes.home.en)}): profile, experience, projects, certifications and skills`,
    `- [Portfolio (Spanish)](${url(routes.home.es)}): same content in Spanish`,
    `- [Services (English)](${url(routes.services.en)}): ${t.meta.services.description}`,
    `- [Services (Spanish)](${url(routes.services.es)}): same content in Spanish`,
    "",
    "## About",
    stripTags(t.about.text),
    "",
    "## Experience",
    ...t.experience.jobs.map(entry),
    "",
    "## Projects",
    ...t.experience.projects.map(entry),
    "",
    "## Certifications",
    ...certificates.map((cert) => `- ${cert.title} — ${cert.institution}`),
    "",
    "## Skills",
    technologies.map((tech) => tech.name).join(", "),
    "",
    "## Services",
    ...offering.items.map((item) => `- ${item.title} (${item.timeline}): ${item.summary}`),
    "",
    `## ${process.title}`,
    ...process.steps.map((step, i) => `${i + 1}. ${step.title} (${step.duration}): ${step.description}`),
    "",
    "## Contact",
    "- Email: elianrhbn@gmail.com",
    "- LinkedIn: https://www.linkedin.com/in/elianrehbani",
    "- GitHub: https://github.com/ERehbani",
    "- Upwork: https://www.upwork.com/freelancers/~01cb5ee7641e3347f8",
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
