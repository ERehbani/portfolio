import { useEffect, useId, useState, type FormEvent } from "react";
import { Check, LoaderCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

type Copy = Dictionary["services"]["contact"];
type Status = "idle" | "sending" | "sent" | "error";

// One island for the whole page: every `<a data-contact="...">` opens it through a delegated listener.
export default function ContactDialog({ copy }: { copy: Copy }) {
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState("");
  const [projectInvalid, setProjectInvalid] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const id = useId();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element | null)?.closest<HTMLElement>("[data-contact]");
      if (!trigger) return;
      event.preventDefault();
      setProject(trigger.dataset.contact ?? "");
      setProjectInvalid(false);
      setStatus("idle");
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // The Radix select is not a native control, so its "required" rule is checked here.
    if (!project) {
      setProjectInvalid(true);
      document.getElementById(`${id}-project`)?.focus();
      return;
    }
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          project,
          message: data.get("message"),
        }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const message = { idle: "", sending: copy.sending, sent: copy.thanks, error: copy.error }[status];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent showCloseButton={false} className="max-h-[90dvh] overflow-y-auto">
        <DialogClose className="absolute top-4 right-4 rounded-md p-1.5 text-foreground opacity-70 transition-opacity hover:opacity-100">
          <X className="size-4" aria-hidden="true" />
          <span className="sr-only">{copy.close}</span>
        </DialogClose>
        <DialogHeader>
          <DialogTitle className="pr-8 text-2xl">{copy.title}</DialogTitle>
          <DialogDescription>{copy.description}</DialogDescription>
        </DialogHeader>

        {status !== "sent" && (
          <form onSubmit={onSubmit} className="grid gap-5">
            <div className="grid gap-2">
              <Label htmlFor={`${id}-name`}>{copy.name}</Label>
              <Input id={`${id}-name`} name="name" autoComplete="name" required className="h-11" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-email`}>{copy.email}</Label>
              <Input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                aria-describedby={`${id}-email-hint`}
                required
                className="h-11"
              />
              <p id={`${id}-email-hint`} className="text-xs text-muted-foreground">
                {copy.emailHint}
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-project`}>{copy.project}</Label>
              <Select
                name="project"
                value={project}
                onValueChange={(value) => {
                  setProject(value);
                  setProjectInvalid(false);
                }}
              >
                <SelectTrigger
                  id={`${id}-project`}
                  aria-required="true"
                  aria-invalid={projectInvalid || undefined}
                  className="h-11 w-full"
                >
                  <SelectValue placeholder={copy.projectPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(copy.options).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor={`${id}-message`}>{copy.message}</Label>
              <Textarea id={`${id}-message`} name="message" required rows={4} className="max-h-48 min-h-28 resize-none" />
            </div>
            <Button type="submit" disabled={status === "sending"} className="h-11 w-full">
              {status === "sending" && <LoaderCircle className="animate-spin" aria-hidden="true" />}
              {copy.submit}
            </Button>
          </form>
        )}

        {/* Persistent live region: collapses visually (but stays announced) while empty. */}
        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm empty:sr-only",
            status === "error" && "text-red-700 dark:text-red-400",
            status === "sent" && "flex flex-col items-center gap-4 py-6 text-center text-lg font-medium",
          )}
        >
          {status === "sent" && (
            <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="size-6" aria-hidden="true" />
            </span>
          )}
          {message || null}
        </p>
      </DialogContent>
    </Dialog>
  );
}
