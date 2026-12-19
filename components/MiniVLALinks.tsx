import { ArrowUpRight, BookOpen } from "lucide-react";
import { GitHubIcon } from "./icons";
import { miniVLA } from "@/content/projects";

export function MiniVLALinks({ dark = false }: { dark?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
      <a href={miniVLA.website} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 transition-colors ${dark ? "bg-signal text-ink hover:bg-cyan-300" : "bg-blue-600 text-white hover:bg-blue-700"}`}>
        {dark ? "Project website" : "MiniVLA website"} <ArrowUpRight aria-hidden className="h-4 w-4" />
      </a>
      <a href={miniVLA.code} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${dark ? "text-paper ring-1 ring-white/30 hover:bg-white/10" : "bg-white text-ink ring-1 ring-slate-300 hover:bg-slate-50"}`}>
        <GitHubIcon aria-hidden className="h-4 w-4" /> GitHub
      </a>
      <a href={miniVLA.website + "#start"} className={`inline-flex items-center gap-2 py-2 hover:underline ${dark ? "text-signal" : "text-blue-700"}`}>
        <BookOpen aria-hidden className="h-4 w-4" /> Training guide
      </a>
    </div>
  );
}
