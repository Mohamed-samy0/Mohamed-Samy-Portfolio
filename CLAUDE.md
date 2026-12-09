# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Both `bun.lock` and `package-lock.json` exist; `npm run <script>` works.

- `npm run dev`: Vite dev server
- `npm run build` / `npm run build:dev`: production / development build
- `npm run preview`: preview the build
- `npm run lint`: ESLint (`eslint .`)
- `npm run format`: Prettier (`prettier --write .`)

There is no test runner configured.

## Architecture

Single-page portfolio styled as an IDE (Explorer, tabs, Terminal, orange status bar), built on TanStack Start (React 19, Tailwind v4, Framer Motion), scaffolded by Lovable and deployed to Cloudflare Workers (`wrangler.jsonc`). The design screenshots are in `design/`.

- **Vite config**: `vite.config.ts` wraps `@lovable.dev/vite-tanstack-config`, which already includes tanstackStart, React, Tailwind, tsconfig-paths and the Cloudflare plugin. Do not add those plugins manually (duplicate plugins break the app). It redirects the server entry to `src/server.ts`.
- **SSR error handling**: `src/server.ts` wraps the TanStack server entry and turns h3's swallowed `{"unhandled":true,"message":"HTTPError"}` 500s into a branded page (`src/lib/error-capture.ts`, `src/lib/error-page.ts`). `src/start.ts` adds request middleware that does the same for thrown errors.
- **Routing and open file**: file-based. `src/routeTree.gen.ts` is generated; never edit it. There is one route, `src/routes/index.tsx`, which renders `IdeShell` and holds the SEO meta and Google Fonts links. The open file is stored in the URL as `/?file=<name>`; `validateSearch` accepts only ids known to `isFileId` and anything else falls back to `README.md`. `src/routes/__root.tsx` is the document shell (`<html class="dark">`).
- **IDE shell** (`src/components/ide/`): `IdeShell.tsx` reads `?file=` with `useSearch`, holds the terminal's "last command" state, and renders the matching view. Explorer, Terminal (clickable commands), the Ctrl/Cmd+K "Go to file" `CommandPalette` (built on `ui/command.tsx`) and the title bar all open files through one `open(file, command?)` callback that navigates by updating the search param. The mobile layout stacks the explorer above the editor.
- **File registry**: `files.ts` is the single source of truth for file ids, paths, terminal commands and dot colors. Static files are `README.md`, `stack.json`, `principles.md`, `activity.log` and `contact.sh`; project files come from the `slug` of each entry in `src/data/projects.ts`. To add a file, register it in `files.ts` and add a case in `renderView` in `IdeShell.tsx`.
- **Views** (`src/components/ide/views/`): one component per file. `ProjectView` handles every project (prev/next wrap around). `ContactView` validates with zod and POSTs FormData to `https://api.web3forms.com/submit` with a hardcoded public `access_key`. `ActivityView` renders `react-github-calendar` for the GitHub user `Mohamed-samy0` with an orange dark theme.
- **CV**: static file at `public/Mohamed_Samy_CV.pdf`, linked from the title bar and the palette.
- **Styling**: dark-only. Tailwind v4 tokens live in `src/styles.css` (`@theme inline` mapped to CSS variables set on `:root`; `--primary` is the orange accent). There is no light theme or theme toggle. Fonts are Space Grotesk (display), Plus Jakarta Sans and JetBrains Mono. `src/components/ui/*` is shadcn (`components.json`). The `@/` alias maps to `src/`.
