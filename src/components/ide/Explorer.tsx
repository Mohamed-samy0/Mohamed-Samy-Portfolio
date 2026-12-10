import { useRef, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { dotColor, isProjectFile, type FileId, PROJECT_FILE_IDS } from "./files";

type Props = { active: FileId; open: (file: FileId) => void };

const FOLDER = "projects/";
const TOP_BEFORE = ["README.md"];
const TOP_AFTER = ["stack.json", "principles.md", "activity.log", "contact.sh"];

/**
 * File tree following the WAI-ARIA tree pattern: one Tab stop (roving tabindex),
 * ↑/↓ move, Home/End jump, Enter/Space open, →/← expand, collapse and move between levels.
 * Selection (the open file) does not follow focus; Enter opens the focused file.
 */
export function Explorer({ active, open }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [focusedId, setFocusedId] = useState<string>(active);
  const refs = useRef(new Map<string, HTMLLIElement>());

  // When the open file changes from elsewhere (terminal, palette, prev/next), move the tab stop
  // to it and reveal it if it lives in projects/.
  const [prevActive, setPrevActive] = useState(active);
  if (prevActive !== active) {
    setPrevActive(active);
    setFocusedId(active);
    if (isProjectFile(active)) setExpanded(true);
  }

  const visible = [...TOP_BEFORE, FOLDER, ...(expanded ? PROJECT_FILE_IDS : []), ...TOP_AFTER];
  const tabStop = visible.includes(focusedId) ? focusedId : FOLDER;

  const moveFocus = (id: string) => {
    setFocusedId(id);
    refs.current.get(id)?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const index = visible.indexOf(tabStop);
    const isFolder = tabStop === FOLDER;

    switch (e.key) {
      case "ArrowDown":
        if (index < visible.length - 1) moveFocus(visible[index + 1]);
        break;
      case "ArrowUp":
        if (index > 0) moveFocus(visible[index - 1]);
        break;
      case "Home":
        moveFocus(visible[0]);
        break;
      case "End":
        moveFocus(visible[visible.length - 1]);
        break;
      case "Enter":
      case " ":
        if (isFolder) setExpanded((v) => !v);
        else open(tabStop);
        break;
      case "ArrowRight":
        if (!isFolder) return;
        if (!expanded) setExpanded(true);
        else if (PROJECT_FILE_IDS.length) moveFocus(PROJECT_FILE_IDS[0]);
        break;
      case "ArrowLeft":
        if (isFolder && expanded) setExpanded(false);
        else if (isProjectFile(tabStop)) moveFocus(FOLDER);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  const itemProps = (id: string) => ({
    ref: (el: HTMLLIElement | null) => {
      if (el) refs.current.set(id, el);
      else refs.current.delete(id);
    },
    role: "treeitem",
    tabIndex: id === tabStop ? 0 : -1,
    // Focus events bubble in React; only the item that actually received focus should claim it.
    onFocus: (e: FocusEvent<HTMLLIElement>) => {
      if (e.target === e.currentTarget) setFocusedId(id);
    },
  });

  const file = (id: FileId, level: 1 | 2) => (
    <FileItem
      key={id}
      id={id}
      level={level}
      isActive={active === id}
      onOpen={() => open(id)}
      {...itemProps(id)}
    />
  );

  return (
    <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-border bg-card/40 p-3 md:overflow-y-auto">
      <p
        id="explorer-label"
        className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        Explorer
      </p>
      <nav aria-labelledby="explorer-label">
        <ul role="tree" aria-label="Files" onKeyDown={onKeyDown} className="flex flex-col gap-0.5">
          {TOP_BEFORE.map((id) => file(id, 1))}

          <li
            {...itemProps(FOLDER)}
            aria-level={1}
            aria-expanded={expanded}
            className="group/folder outline-none"
          >
            <Row
              group="folder"
              onClick={() => setExpanded((v) => !v)}
              className="text-foreground/80 hover:bg-accent"
            >
              <span aria-hidden className="w-3 text-center text-muted-foreground">
                {expanded ? "⌄" : "›"}
              </span>
              projects/
            </Row>
            {expanded && (
              <ul role="group" className="mt-0.5 flex flex-col gap-0.5">
                {PROJECT_FILE_IDS.map((id) => file(id, 2))}
              </ul>
            )}
          </li>

          {TOP_AFTER.map((id) => file(id, 1))}
        </ul>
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

type FileItemProps = {
  id: FileId;
  level: 1 | 2;
  isActive: boolean;
  onOpen: () => void;
  ref: (el: HTMLLIElement | null) => void;
  role: string;
  tabIndex: number;
  onFocus: (e: FocusEvent<HTMLLIElement>) => void;
};

function FileItem({ id, level, isActive, onOpen, ...item }: FileItemProps) {
  return (
    <li
      {...item}
      aria-level={level}
      aria-selected={isActive}
      onClick={onOpen}
      className="group/file outline-none"
    >
      <Row
        group="file"
        className={cn(
          "items-start gap-2.5",
          level === 2 && "ml-4",
          isActive
            ? "bg-accent text-foreground font-semibold before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-primary"
            : "text-foreground/70 hover:bg-accent/60",
        )}
      >
        <span
          aria-hidden
          className={cn("mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full", dotColor(id))}
        />
        <span className="break-all">{id}</span>
      </Row>
    </li>
  );
}

/**
 * The visible row of a tree item. The focus ring is drawn here (via the item's named group)
 * rather than on the <li>, so a focused folder doesn't outline its expanded children.
 */
function Row({
  group,
  className,
  onClick,
  children,
}: {
  group: "file" | "folder";
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 font-mono text-xs transition-colors",
        group === "file"
          ? "group-focus-visible/file:ring-2 group-focus-visible/file:ring-inset group-focus-visible/file:ring-primary"
          : "group-focus-visible/folder:ring-2 group-focus-visible/folder:ring-inset group-focus-visible/folder:ring-primary",
        className,
      )}
    >
      {children}
    </div>
  );
}
