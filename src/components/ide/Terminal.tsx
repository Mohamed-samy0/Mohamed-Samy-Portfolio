import { TERMINAL_COMMANDS, type FileId } from "./files";

type Props = { lastCommand: string; open: (file: FileId, command: string) => void };

export function Terminal({ lastCommand, open }: Props) {
  return (
    <section aria-label="Terminal" className="shrink-0 border-t border-border bg-card/40 px-5 py-3">
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Terminal
      </p>
      <p className="mt-1.5 font-mono text-xs" aria-live="polite">
        <span className="text-emerald-400">➜</span>{" "}
        <span className="text-sky-400">~/portfolio</span> {lastCommand}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {TERMINAL_COMMANDS.map((c) => (
          <button
            key={c.label}
            onClick={() => open(c.file, c.label)}
            className="rounded-md border border-border bg-background/60 px-3 py-1.5 font-mono text-xs font-medium hover:border-primary/50 hover:text-primary transition-colors"
          >
            {c.label}
          </button>
        ))}
      </div>
    </section>
  );
}
