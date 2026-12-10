import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Download } from "lucide-react";
import { Explorer } from "./Explorer";
import { StatusBar } from "./StatusBar";
import { Terminal } from "./Terminal";
import { DEFAULT_FILE, fileCommand, filePath, isProjectFile, type FileId } from "./files";
import { PrinciplesView } from "./views/PrinciplesView";
import { ProjectView } from "./views/ProjectView";
import { ReadmeView } from "./views/ReadmeView";
import { StackView } from "./views/StackView";

// Not on the first view: the GitHub calendar and the zod-validated contact form load in their own
// chunks when their file opens. A direct ?file= load still server-renders them.
const ActivityView = lazy(() =>
  import("./views/ActivityView").then((m) => ({ default: m.ActivityView })),
);
const ContactView = lazy(() =>
  import("./views/ContactView").then((m) => ({ default: m.ContactView })),
);

// The Ctrl/Cmd+K palette (cmdk + Radix Dialog) loads the first time it opens; hovering or focusing
// the title-bar button prefetches it.
const loadPalette = () => import("./CommandPalette");
const CommandPalette = lazy(() => loadPalette().then((m) => ({ default: m.CommandPalette })));

export function IdeShell() {
  const { file } = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const active: FileId = file ?? DEFAULT_FILE;

  // The open file lives in the URL (?file=); the terminal line is local state tied to a file,
  // so back/forward navigation falls back to the default command for that file.
  const [typed, setTyped] = useState<{ file: FileId; command: string } | null>(null);
  const lastCommand = typed?.file === active ? typed.command : fileCommand(active);

  const [paletteOpen, setPaletteOpenState] = useState(false);
  // Stays true after the first open so the dialog keeps its close animation and focus return.
  const [paletteMounted, setPaletteMounted] = useState(false);
  const setPaletteOpen = useCallback((next: boolean) => {
    if (next) setPaletteMounted(true);
    setPaletteOpenState(next);
  }, []);

  // Lives here rather than in CommandPalette so the shortcut works before that chunk has loaded.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteMounted(true);
        setPaletteOpenState((o) => !o);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open = useCallback(
    (id: FileId, command?: string) => {
      setTyped({ file: id, command: command ?? fileCommand(id) });
      void navigate({ search: { file: id }, resetScroll: false });
    },
    [navigate],
  );

  return (
    <div className="flex min-h-screen items-center justify-center p-2 sm:p-6">
      <div className="flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl shadow-black/60 md:h-[min(800px,calc(100vh-3rem))]">
        {/* title bar */}
        <header className="relative flex shrink-0 items-center justify-between border-b border-border bg-card/60 px-4 py-3">
          <div className="flex gap-2" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-zinc-700" />
            <span className="h-3 w-3 rounded-full bg-zinc-700" />
            <span className="h-3 w-3 rounded-full bg-zinc-700" />
          </div>
          <p className="pointer-events-none absolute left-1/2 -translate-x-1/2 font-mono text-xs text-muted-foreground">
            mohamed-samy — portfolio
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPaletteOpen(true)}
              onPointerEnter={() => void loadPalette()}
              onFocus={() => void loadPalette()}
              className="hidden sm:inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 font-mono text-[10px] text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Go to file (Ctrl+K)"
            >
              Ctrl K
            </button>
            <a
              href="/Mohamed_Samy_CV.pdf"
              download="Mohamed_Samy_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 font-mono text-xs font-semibold hover:border-primary/50 transition-colors"
            >
              cv.pdf <Download className="h-3 w-3" />
            </a>
          </div>
        </header>

        {/* explorer + editor */}
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <Explorer active={active} open={open} />

          <div className="flex min-h-[460px] min-w-0 flex-1 flex-col md:min-h-0">
            <div className="flex shrink-0 items-stretch overflow-x-auto border-b border-border bg-card/40 font-mono text-xs">
              <span className="whitespace-nowrap border-t-2 border-t-primary bg-background px-4 py-2.5 font-semibold">
                {active}
              </span>
              <span className="whitespace-nowrap px-4 py-2.5 text-muted-foreground">
                {filePath(active)}
              </span>
            </div>

            <main className="min-h-0 flex-1 overflow-y-auto">
              {/* initial={false}: the server-rendered view is visible at once instead of waiting for
                  hydration to fade it in (it was the LCP element); file switches still animate. */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Suspense fallback={<div className="min-h-[300px]" />}>
                    {renderView(active, open)}
                  </Suspense>
                </motion.div>
              </AnimatePresence>
            </main>

            <Terminal lastCommand={lastCommand} open={open} />
          </div>
        </div>

        <StatusBar />
      </div>

      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            onOpenChange={setPaletteOpen}
            onSelectFile={(id) => open(id)}
          />
        </Suspense>
      )}
    </div>
  );
}

function renderView(file: FileId, open: (file: FileId, command?: string) => void) {
  if (isProjectFile(file)) return <ProjectView file={file} open={open} />;
  switch (file) {
    case "stack.json":
      return <StackView />;
    case "principles.md":
      return <PrinciplesView />;
    case "activity.log":
      return <ActivityView />;
    case "contact.sh":
      return <ContactView />;
    default:
      return <ReadmeView open={open} />;
  }
}
