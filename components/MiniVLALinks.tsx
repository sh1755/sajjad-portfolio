import { ArrowUpRight, BookOpen } from "lucide-react";
import { GitHubIcon } from "./icons";
import { miniVLA } from "@/content/projects";

export function MiniVLALinks({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
      <a href={miniVLA.website} className="inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-ink transition-colors hover:bg-cyan-300">
        Project website <ArrowUpRight aria-hidden className="h-4 w-4" />
      </a>
      <a href={miniVLA.code} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${dark ? "text-paper ring-1 ring-white/30 hover:bg-white/10" : "bg-ink text-paper hover:bg-ink-3"}`}>
        <GitHubIcon aria-hidden className="h-4 w-4" /> GitHub
      </a>
      <a href={miniVLA.website + "#start"} className={`inline-flex items-center gap-2 py-2 hover:underline ${dark ? "text-signal" : "text-signal-deep"}`}>
        <BookOpen aria-hidden className="h-4 w-4" /> Training guide
      </a>
    </div>
  );
}
