import { SquareArrowOutUpRight } from "lucide-react";

interface AnimatedStarButtonProps {
  text: string;
  href?: string;
  className?: string;
}

const stars = [
  { position: "-top-3 left-[10%]", style: "text-yellow-300 text-lg", delay: "0s" },
  { position: "-top-3 right-[20%]", style: "text-yellow-400 text-base", delay: "1s" },
  { position: "top-[20%] -right-4", style: "text-amber-400 text-lg", delay: "1.5s" },
  { position: "-bottom-3 right-[15%]", style: "text-amber-300 text-base", delay: "2.5s" },
  { position: "-bottom-3 left-[15%]", style: "text-amber-400 text-sm", delay: "1.3s" },
];

export default function AnimatedStarButton({ text, href = "#", className = "" }: AnimatedStarButtonProps) {
  return (
    <a
      href={href}
      className={`relative inline-flex items-center gap-1.5 rounded-lg bg-chip px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#2a2a2a] ${className}`}
    >
      {stars.map((star) => (
        <span
          key={star.delay}
          aria-hidden="true"
          className={`pointer-events-none absolute opacity-0 animate-twinkle motion-reduce:hidden ${star.position} ${star.style}`}
          style={{ animationDelay: star.delay }}
        >
          ✦
        </span>
      ))}
      <span className="relative whitespace-nowrap">{text}</span>
      <SquareArrowOutUpRight size={16} aria-hidden="true" className="relative" />
    </a>
  );
}
