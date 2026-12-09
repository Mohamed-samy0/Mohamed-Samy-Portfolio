import { useState } from "react";
import { cn } from "@/lib/utils";
import { dotColor, isProjectFile, type FileId, PROJECT_FILE_IDS } from "./files";

type Props = { active: FileId; open: (file: FileId) => void };

export function Explorer({ active, open }: Props) {
  const [expanded, setExpanded] = useState(true);
  // Keep the folder open while one of its files is the active file.
  const showProjects = expanded || isProjectFile(active);

  return (
    <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-border bg-card/40 p-3 md:overflow-y-auto">
      <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
        Explorer
      </p>
      <nav aria-label="Files" className="flex flex-col gap-0.5">
        <FileButton id="README.md" active={active} open={open} />

        <button
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={showProjects}
          className="flex items-center gap-2 rounded-md px-2 py-1.5 text-left font-mono text-xs text-foreground/80 hover:bg-accent"
        >
          <span className="w-3 text-center text-muted-foreground">{showProjects ? "⌄" : "›"}</span>
          projects/
        </button>
        {showProjects &&
          PROJECT_FILE_IDS.map((id) => (
            <FileButton key={id} id={id} active={active} open={open} nested />
          ))}

        <FileButton id="stack.json" active={active} open={open} />
        <FileButton id="principles.md" active={active} open={open} />
        <FileButton id="activity.log" active={active} open={open} />
        <FileButton id="contact.sh" active={active} open={open} />
      </nav>

      <div className="mt-5 hidden md:block rounded-xl border border-border bg-background/60 p-3.5">
        <p className="flex items-center gap-2 text-xs font-semibold">
          <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open to work
        </p>
        <p className="mt-1.5 text-xs leading-snug text-muted-foreground">
          Freelance &amp; full-time front-end roles.
        </p>
      </div>
    </aside>
  );
}

function FileButton({ id, active, open, nested }: Props & { id: FileId; nested?: boolean }) {
  const isActive = active === id;
  return (
    <button
      onClick={() => open(id)}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex items-start gap-2.5 rounded-md px-2 py-1.5 text-left font-mono text-xs transition-colors",
        nested && "ml-4",
        isActive
          ? "bg-accent text-foreground font-semibold"
          : "text-foreground/70 hover:bg-accent/60",
      )}
    >
      <span className={cn("mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full", dotColor(id))} />
      <span className="break-all">{id}</span>
    </button>
  );
}
