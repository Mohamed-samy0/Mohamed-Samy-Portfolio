import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "@/data/projects";
import type { ViewProps } from "./types";

export function ProjectView({ file, open }: ViewProps & { file: string }) {
  const index = Math.max(
    0,
    projects.findIndex((p) => p.slug === file),
  );
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="px-6 sm:px-10 py-8 sm:py-10">
      <p className="font-mono text-xs text-muted-foreground mb-4">
        {`// projects/${p.slug} · ${p.category}`}
      </p>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight">{p.title}</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-foreground/80">{p.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li
                key={t}
                className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-emerald-300"
              >
                {t}
              </li>
            ))}
          </ul>

          <Block label="the hard part" body={p.caseStudy.challenge} />
          <Block label="architecture" body={p.caseStudy.architecture} />
          <Block label="what I learned" body={p.caseStudy.learnings} />

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Run live demo <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium hover:border-primary/50 transition-colors"
            >
              View source <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="min-w-0">
          <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-card">
            <img
              key={p.slug}
              src={p.image}
              alt={`${p.title} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-4 flex items-center justify-between font-mono text-xs">
            <button
              onClick={() => open(prev.slug)}
              aria-label={`Previous project: ${prev.title}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 hover:border-primary/50 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> prev
            </button>
            <span className="text-muted-foreground">
              {pad(index + 1)} / {pad(projects.length)}
            </span>
            <button
              onClick={() => open(next.slug)}
              aria-label={`Next project: ${next.title}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 hover:border-primary/50 transition-colors"
            >
              next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <section className="mt-6">
      <p className="font-mono text-xs text-muted-foreground mb-1.5">{`// ${label}`}</p>
      <p className="text-sm leading-relaxed text-foreground/75">{body}</p>
    </section>
  );
}
