import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { certificates } from "@/lib/constants";
import type { Dictionary } from "@/i18n";

type Copy = Dictionary["certifications"];

const SWIPE_THRESHOLD = 40;
const arrow =
  "flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-chip hover:text-white";

export default function Certifications({ content }: { content: Copy }) {
  const [index, setIndex] = useState(0);
  // 1 = moving forward (enters from the right), -1 = backward, 0 = first paint (no slide).
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);
  const pointerStart = useRef<number | null>(null);
  const total = certificates.length;
  const certificate = certificates[index];

  const go = (next: number, dir: -1 | 1) => {
    setDirection(dir);
    setIndex((next + total) % total);
  };
  const previous = () => go(index - 1, -1);
  const forward = () => go(index + 1, 1);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") previous();
    else if (event.key === "ArrowRight") forward();
    else return;
    event.preventDefault();
  };

  const onPointerUp = (event: PointerEvent) => {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) forward();
    else previous();
  };

  const slide =
    direction === 0
      ? ""
      : `motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 ${
          direction > 0 ? "motion-safe:slide-in-from-right-8" : "motion-safe:slide-in-from-left-8"
        }`;

  return (
    <section
      aria-labelledby="certifications-title"
      aria-roledescription="carousel"
      onKeyDown={onKeyDown}
      className="bento-card flex h-full flex-col gap-4"
    >
      <h2 id="certifications-title" className="text-2xl font-semibold">
        {content.title}
      </h2>

      <div className="flex flex-1 items-center gap-3">
        <button type="button" onClick={previous} aria-label={content.previous} className={arrow}>
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>

        <div
          className="min-w-0 flex-1 touch-pan-y overflow-hidden"
          onPointerDown={(event) => (pointerStart.current = event.clientX)}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (pointerStart.current = null)}
        >
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} ${content.of} ${total}`}
            className={`flex flex-col items-center gap-2 text-center ${slide}`}
          >
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  title={content.view}
                  className="flex min-h-14 items-center rounded-md px-1 text-base font-medium leading-snug text-ink underline-offset-4 hover:underline 2xl:text-lg"
                >
                  <span className="line-clamp-3">{certificate.title}</span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-h-[90vh] max-w-4xl overflow-auto p-0 sm:max-w-4xl">
                <DialogTitle className="sr-only">
                  {content.image} {certificate.title}
                </DialogTitle>
                <img
                  src={certificate.link}
                  alt={`${content.image} ${certificate.title} — ${certificate.institution}`}
                  className="h-auto w-full object-contain"
                />
              </DialogContent>
            </Dialog>
            <p className="text-sm text-ink-muted">{certificate.institution}</p>
          </div>
        </div>

        <button type="button" onClick={forward} aria-label={content.next} className={arrow}>
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div className="flex justify-center gap-1">
        {certificates.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-label={`${content.goTo} ${i + 1}: ${item.title}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => i !== index && go(i, i > index ? 1 : -1)}
            className="group p-1.5"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                i === index ? "w-5 bg-ink" : "w-2 bg-ink-muted/40 group-hover:bg-ink-muted"
              }`}
            />
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {`${index + 1} ${content.of} ${total}: ${certificate.title}`}
      </p>
    </section>
  );
}
