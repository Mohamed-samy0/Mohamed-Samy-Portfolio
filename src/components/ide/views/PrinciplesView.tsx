const principles = [
  {
    title: "Component-driven UI",
    body: "Small, focused, composable building blocks with predictable props.",
  },
  {
    title: "Compound patterns",
    body: "Flexible APIs that express how parts relate, without prop drilling.",
  },
  {
    title: "Clean architecture",
    body: "Boundaries that scale. SOLID applied pragmatically, not dogmatically.",
  },
];

export function PrinciplesView() {
  return (
    <div className="px-6 sm:px-10 py-8 sm:py-10">
      <p className="font-mono text-xs text-muted-foreground mb-6"># How I build</p>
      <div className="grid gap-4 md:grid-cols-3">
        {principles.map((p, i) => (
          <article key={p.title} className="rounded-xl border border-border bg-card p-5">
            <p className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-3 font-display text-xl font-semibold">{p.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
