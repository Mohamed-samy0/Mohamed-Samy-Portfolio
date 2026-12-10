import { createFileRoute } from "@tanstack/react-router";
import { IdeShell } from "@/components/ide/IdeShell";
import { isFileId } from "@/components/ide/files";

const SITE_URL = "https://mohamedsamy.engineer/";
const OG_IMAGE = "https://mohamedsamy.engineer/og-image.png";
const OG_IMAGE_ALT = "Mohamed Samy, Front-End Engineer portfolio";
const NAME = "Mohamed Samy";
const JOB_TITLE = "Front-End Engineer";
const TITLE = `${NAME} | ${JOB_TITLE}`;
const DESCRIPTION =
  "Portfolio of Mohamed Samy, a Front-End Engineer specializing in React, Next.js, and modern web architecture. Exploring AI integration and building scalable UIs.";

export const Route = createFileRoute("/")({
  component: IdeShell,
  validateSearch: (search: Record<string, unknown>): { file?: string } =>
    isFileId(search.file) ? { file: search.file } : {},
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: NAME },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Person",
          name: NAME,
          jobTitle: JOB_TITLE,
          url: SITE_URL,
          image: OG_IMAGE,
          sameAs: [
            "https://github.com/Mohamed-samy0",
            "https://www.linkedin.com/in/devmohamedsamy/",
          ],
        },
      },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
});
