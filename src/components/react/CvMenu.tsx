import { ChevronDown, FileDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Props {
  label: string;
  es: string;
  en: string;
}

export default function CvMenu({ label, es, en }: Props) {
  const files = [
    { lang: "es", text: es, flag: "/spanish.webp", href: "/pdf/CV-Elian-Rehbani-2025.pdf" },
    { lang: "en", text: en, flag: "/english.webp", href: "/pdf/CV-Elian-Rehbani-2025-(EN).pdf" },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex w-full items-center justify-center gap-2 rounded-md border border-[#383838] bg-chip px-4 py-3 text-sm text-white transition-colors hover:bg-[#2a2a2a]">
        <FileDown className="size-4" aria-hidden="true" />
        {label}
        <ChevronDown className="size-4" aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 border-gray-600 bg-chip">
        {files.map((file) => (
          <DropdownMenuItem
            key={file.lang}
            asChild
            className="cursor-pointer text-white focus:bg-[#2a2a2a] focus:text-white"
          >
            <a href={file.href} download hrefLang={file.lang}>
              <img src={file.flag} alt="" width={20} height={20} className="size-5 rounded-full object-cover" />
              {file.text}
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
