import { projects } from "@/data/projects";
import type { ViewProps } from "./types";

export function ReadmeView({ open }: ViewProps) {
  return (
    <div className="px-6 sm:px-10 py-8 sm:py-12 max-w-3xl">
      <p className="font-mono text-xs text-muted-foreground mb-6"># README.md</p>
      <h1 className="font-display text-5xl sm:text-7xl font-bold leading-[1.02] tracking-tight">
        Mohamed Samy<span className="animate-caret text-primary">_</span>
      </h1>
      <p className="mt-6 text-base sm:text-lg leading-relaxed text-foreground/80 max-w-2xl">
        Front-End Engineer building fast, accessible web apps with React &amp; Next.js — from
        e-commerce with real payments to data-heavy dashboards.
      </p>

      <pre className="mt-8 rounded-xl border border-border bg-card p-5 font-mono text-[13px] leading-relaxed overflow-x-auto">
        <code>
          <span className="text-violet-400">const</span>{" "}
          <span className="text-sky-400">engineer</span> = {"{"}
          {"\n  "}focus: <span className="text-emerald-400">"React · Next.js · TypeScript"</span>,
          {"\n  "}projects: <span className="text-amber-300">{projects.length}</span>,{"\n  "}
          status: <span className="text-emerald-400">"available"</span>
          {"\n}"}
        </code>
      </pre>

      <div className="mt-8 flex flex-wrap gap-3">
        <button
          onClick={() => open(projects[0].slug, "ls projects/")}
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Open projects/ →
        </button>
        <button
          onClick={() => open("contact.sh")}
          className="rounded-lg border border-border bg-card px-5 py-2.5 font-mono text-sm hover:border-primary/50 transition-colors"
        >
          ./contact.sh
        </button>
      </div>
    </div>
  );
}
