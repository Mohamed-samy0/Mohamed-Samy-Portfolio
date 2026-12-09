export function StatusBar() {
  return (
    <footer className="flex shrink-0 items-center justify-between gap-3 bg-primary px-4 py-1.5 font-mono text-[11px] font-medium text-primary-foreground">
      <span className="whitespace-nowrap">⎇ main · ✓ 0 errors</span>
      <span className="hidden sm:inline">React · Next.js · TypeScript</span>
      <span className="whitespace-nowrap">
        <a
          href="https://github.com/Mohamed-samy0"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>
        {" · "}
        <a
          href="https://www.linkedin.com/in/mohamedsamy42302"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          LinkedIn
        </a>
      </span>
    </footer>
  );
}
