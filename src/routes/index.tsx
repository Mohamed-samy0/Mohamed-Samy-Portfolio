import { createFileRoute } from "@tanstack/react-router";
import { IdeShell } from "@/components/ide/IdeShell";
import { isFileId } from "@/components/ide/files";

export const Route = createFileRoute("/")({
  component: IdeShell,
  validateSearch: (search: Record<string, unknown>): { file?: string } =>
    isFileId(search.file) ? { file: search.file } : {},
  head: () => ({
    meta: [
      { title: "Mohamed Samy | Front-End Engineer" },
      {
        name: "description",
        content:
          "Portfolio of Mohamed Samy, a Front-End Engineer specializing in React, Next.js, and modern web architecture. Exploring AI integration and building scalable UIs.",
      },
      { property: "og:title", content: "Mohamed Samy | Front-End Engineer" },
      {
        property: "og:description",
        content:
          "Portfolio of Mohamed Samy, a Front-End Engineer specializing in React, Next.js, and modern web architecture. Exploring AI integration and building scalable UIs.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/og-image.png" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
});
