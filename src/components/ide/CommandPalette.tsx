import { FileDown, Github, Mail } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { dotColor, filePath, STATIC_FILE_IDS, PROJECT_FILE_IDS, type FileId } from "./files";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectFile: (file: FileId) => void;
};

const FILE_ORDER: FileId[] = [
  "README.md",
  ...PROJECT_FILE_IDS,
  ...STATIC_FILE_IDS.filter((f) => f !== "README.md"),
];

/** "Go to file" palette. IdeShell lazy-loads it and owns the Ctrl/Cmd+K shortcut. */
export function CommandPalette({ open, onOpenChange, onSelectFile }: Props) {
  function run(action: () => void) {
    onOpenChange(false);
    action();
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle className="sr-only">Go to file</DialogTitle>
      <DialogDescription className="sr-only">
        Search for a file and press enter to open it in the editor.
      </DialogDescription>
      <CommandInput placeholder="Go to file…" />
      <CommandList>
        <CommandEmpty>No matching files.</CommandEmpty>
        <CommandGroup heading="Files">
          {FILE_ORDER.map((id) => (
            <CommandItem key={id} value={id} onSelect={() => run(() => onSelectFile(id))}>
              <span className={cn("mr-3 h-2 w-2 rounded-full", dotColor(id))} />
              <span className="font-mono text-sm">{id}</span>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {filePath(id)}
              </span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Actions">
          <CommandItem
            value="download cv pdf"
            onSelect={() =>
              run(() => {
                const a = document.createElement("a");
                a.href = "/Mohamed_Samy_CV.pdf";
                a.download = "Mohamed_Samy_CV.pdf";
                a.click();
              })
            }
          >
            <FileDown className="mr-3" /> Download CV (PDF)
          </CommandItem>
          <CommandItem
            value="copy email"
            onSelect={() =>
              run(() => void navigator.clipboard?.writeText("mohamedsamy42302@gmail.com"))
            }
          >
            <Mail className="mr-3" /> Copy email
          </CommandItem>
          <CommandItem
            value="github profile"
            onSelect={() =>
              run(() =>
                window.open("https://github.com/Mohamed-samy0", "_blank", "noopener,noreferrer"),
              )
            }
          >
            <Github className="mr-3" /> Open GitHub profile
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
