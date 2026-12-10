// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { Plugin } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { projects } from "./src/data/projects";

const SITE_URL = "https://mohamedsamy.engineer/";

// Writes public/sitemap.xml from src/data/projects.ts on every dev/build start, so
// adding a project updates the sitemap. Only touches the file when its content changes.
function sitemap(): Plugin {
  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return {
    name: "portfolio-sitemap",
    buildStart() {
      const urls = [
        SITE_URL,
        ...projects.map((p) => `${SITE_URL}?file=${encodeURIComponent(p.slug)}`),
      ];
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((u) => `  <url><loc>${escape(u)}</loc></url>`),
        "</urlset>",
        "",
      ].join("\n");
      const file = "public/sitemap.xml";
      if (!existsSync(file) || readFileSync(file, "utf8") !== xml) writeFileSync(file, xml);
    },
  };
}

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  plugins: [sitemap()],
});
