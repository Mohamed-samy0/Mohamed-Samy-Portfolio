const stack = {
  core: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  state: ["Redux Toolkit", "React Query", "Server Actions"],
  backend: ["Supabase", "Prisma", "Stripe", "Clerk", "NextAuth"],
  craft: ["Framer Motion", "Vite", "Git", "VS Code"],
};

export function StackView() {
  const keys = Object.keys(stack) as (keyof typeof stack)[];
  return (
    <div className="px-6 sm:px-10 py-8 sm:py-12">
      <pre className="font-mono text-[13px] sm:text-sm leading-8 overflow-x-auto">
        <code>
          <span className="text-amber-300">{"{"}</span>
          {keys.map((k, ki) => (
            <span key={k} className="block pl-6">
              <span className="text-sky-400">"{k}"</span>: <span className="text-amber-300">[</span>
              {stack[k].map((item, i) => (
                <span key={item}>
                  <span className="text-emerald-400">"{item}"</span>
                  {i < stack[k].length - 1 && ", "}
                </span>
              ))}
              <span className="text-amber-300">]</span>
              {ki < keys.length - 1 && ","}
            </span>
          ))}
          <span className="text-amber-300">{"}"}</span>
        </code>
      </pre>
      <p className="mt-6 font-mono text-xs text-muted-foreground">
        {"// what I reach for every day — and what my shipped projects actually use."}
      </p>
    </div>
  );
}
