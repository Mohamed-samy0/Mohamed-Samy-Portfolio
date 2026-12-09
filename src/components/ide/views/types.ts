import type { FileId } from "../files";

export type ViewProps = {
  /** Open a file in the editor; `command` overrides the terminal's last-command line. */
  open: (file: FileId, command?: string) => void;
};
