import type { Entry } from "@/lib/types";
import { ArrowUpRight } from "lucide-react";

interface Labels {
  visit: string;
  newTab: string;
  stack: string;
}

interface Props {
  entries: Entry[];
  labels: Labels;
  // Jobs link the company website, projects link the project itself.
  linkOn: "company" | "title";
}

function ExternalLink({ entry, text, labels }: { entry: Entry; text: string; labels: Labels }) {
  return (
    <a
      href={entry.link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
    >
      {text}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 text-ink-muted" />
      <span className="sr-only">
        ({labels.visit} {text}, {labels.newTab})
      </span>
    </a>
  );
}

function Dates({ entry }: { entry: Entry }) {
  const [from, to] = entry.date.split(" – ");
  return (
    <span className="text-ink">
      <time dateTime={entry.start}>{from}</time> – {entry.end ? <time dateTime={entry.end}>{to}</time> : to}
    </span>
  );
}

export default function JobSpace({ entries, labels, linkOn }: Props) {
  return (
    <ol className="space-y-3">
      {entries.map((entry) => {
        const linked = entry.link.title && entry.link.url;
        return (
          <li key={`${entry.title}-${entry.start}`}>
            <article className="space-y-3 rounded-lg border border-line p-4 lg:p-5">
              <header className="flex flex-col gap-1.5 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-snug text-ink lg:text-base">
                    {linked && linkOn === "title" ? <ExternalLink entry={entry} text={entry.title} labels={labels} /> : entry.title}
                  </h3>
                  <p className="text-sm font-medium text-ink">
                    {linked && linkOn === "company" ? (
                      <ExternalLink entry={entry} text={entry.company} labels={labels} />
                    ) : (
                      entry.company
                    )}
                  </p>
                </div>
                <p className="flex shrink-0 flex-wrap items-center gap-x-2 text-xs text-ink-muted lg:text-sm">
                  <span className="italic">{entry.location}</span>
                  <span aria-hidden="true">·</span>
                  <Dates entry={entry} />
                </p>
              </header>

              <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-ink-muted lg:text-sm">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <ul aria-label={labels.stack} className="flex flex-wrap gap-2 pt-1">
                {entry.skills.map((skill) => (
                  <li key={skill.title} className="group relative">
                    <span className="flex size-7 items-center justify-center rounded-md bg-chip p-1 dark:bg-white/5">
                      <img src={skill.icon} alt={skill.title} width={20} height={20} className="size-full object-contain" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded bg-chip px-2 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      {skill.title}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
