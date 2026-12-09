import { projects } from "@/data/projects";

export const PROJECT_FILE_IDS = projects.map((p) => p.slug);

export const STATIC_FILE_IDS = [
  "README.md",
  "stack.json",
  "principles.md",
  "contact.sh",
  "activity.log",
] as const;

export type FileId = (typeof STATIC_FILE_IDS)[number] | string;

export const DEFAULT_FILE: FileId = "README.md";

export function isFileId(value: unknown): value is FileId {
  return (
    typeof value === "string" &&
    ((STATIC_FILE_IDS as readonly string[]).includes(value) || PROJECT_FILE_IDS.includes(value))
  );
}

export function isProjectFile(id: FileId) {
  return PROJECT_FILE_IDS.includes(id);
}

/** Path shown next to the tab, e.g. ~/portfolio/projects/nextstore.tsx */
export function filePath(id: FileId) {
  return `~/portfolio/${isProjectFile(id) ? "projects/" : ""}${id}`;
}

/** Terminal command that "opens" a file. */
export function fileCommand(id: FileId) {
  if (id === "contact.sh") return "./contact.sh";
  if (isProjectFile(id)) return `open projects/${id}`;
  return `cat ${id}`;
}

export type TerminalCommand = { label: string; file: FileId };

export const TERMINAL_COMMANDS: TerminalCommand[] = [
  { label: "cat README.md", file: "README.md" },
  { label: "ls projects/", file: PROJECT_FILE_IDS[0] },
  { label: "cat stack.json", file: "stack.json" },
  { label: "cat principles.md", file: "principles.md" },
  { label: "cat activity.log", file: "activity.log" },
  { label: "./contact.sh", file: "contact.sh" },
];

const DOT_COLORS: Record<string, string> = {
  md: "bg-sky-400",
  tsx: "bg-orange-500",
  json: "bg-amber-400",
  sh: "bg-emerald-400",
  log: "bg-zinc-400",
};

export function dotColor(id: FileId) {
  return DOT_COLORS[id.split(".").pop() ?? ""] ?? "bg-zinc-500";
}
