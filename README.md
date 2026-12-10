<div align="center">

```
███╗   ███╗ ██████╗ ██╗  ██╗ █████╗ ███╗   ███╗███████╗██████╗
████╗ ████║██╔═══██╗██║  ██║██╔══██╗████╗ ████║██╔════╝██╔══██╗
██╔████╔██║██║   ██║███████║███████║██╔████╔██║█████╗  ██║  ██║
██║╚██╔╝██║██║   ██║██╔══██║██╔══██║██║╚██╔╝██║██╔══╝  ██║  ██║
██║ ╚═╝ ██║╚██████╔╝██║  ██║██║  ██║██║ ╚═╝ ██║███████╗██████╔╝
╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝╚══════╝╚═════╝
                                                   S A M Y
```

<br/>

**`Full-Stack Developer · UI Craftsman · Problem Solver`**

<br/>

[![Portfolio](https://img.shields.io/badge/🌐_Live_Portfolio-000000?style=for-the-badge&logoColor=white)](https://mohamedsamy.engineer)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Mohamed-samy0)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/devmohamedsamy/)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mohamedsamy42302@email.com)

<br/>

![TypeScript](https://img.shields.io/badge/TypeScript-96.3%25-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3.2%25-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-0.5%25-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

</div>

---

A developer portfolio built as an IDE: browse projects in a file explorer, open them in tabs and run commands from a terminal.

<a href="https://mohamedsamy.engineer/"><img src="docs/screenshots/readme.webp" alt="Portfolio README view: explorer, editor and terminal" /></a>

**Live: [mohamedsamy.engineer](https://mohamedsamy.engineer/)**

---

## ✨ Features

- **File explorer with keyboard navigation**: an accessible tree. `↑`/`↓` move, `Home`/`End` jump, `→`/`←` expand and collapse `projects/`, `Enter`/`Space` open the focused file.
- **Clickable terminal**: commands like `cat stack.json`, `ls projects/` and `./contact.sh` open the matching file, and the prompt shows the last command run.
- **Ctrl/Cmd+K go to file**: a command palette that searches every file and also links the CV.
- **Deep links**: the open file lives in the URL, e.g. [`/?file=prostore.tsx`](https://mohamedsamy.engineer/?file=prostore.tsx). Unknown files fall back to `README.md`.
- **Mobile layout**: the explorer stacks above the editor on small screens.

| Project view (`?file=prostore.tsx`)            | Go to file (Ctrl+K)                               |
| ---------------------------------------------- | ------------------------------------------------- |
| ![Project view](docs/screenshots/project.webp) | ![Command palette](docs/screenshots/palette.webp) |

<p align="center"><img src="docs/screenshots/mobile.webp" alt="Mobile layout" width="300" /></p>

---

## ⚡ Performance

Lighthouse (mobile): **98** Performance · **100** Accessibility · **100** Best Practices · **100** SEO

![Lighthouse mobile scores](public/lighthouse.png)

- **Lazy-loaded views**: the GitHub calendar, the contact form and the command palette are split into their own chunks and load on demand.
- **Self-hosted fonts**: Space Grotesk, Plus Jakarta Sans and JetBrains Mono come from `@fontsource-variable`, with the body font preloaded. No Google Fonts request.
- **No entry animation on first paint**: the first view renders immediately; animations only run when switching files.
- **Client-only GitHub calendar**: rendered only in the browser, with a same-size placeholder on the server, so there is no hydration mismatch and no layout shift.

---

## 🛠️ Tech Stack

| Technology             | Role                        |
| ---------------------- | --------------------------- |
| **TanStack Start**     | SSR and file-based routing  |
| **React 19**           | UI                          |
| **Tailwind CSS v4**    | Styling (dark only)         |
| **Framer Motion**      | View transitions            |
| **Cloudflare Workers** | Hosting and SSR at the edge |

Also: TypeScript, Vite, shadcn/ui (`cmdk` for the palette), Zod, `react-github-calendar` and Web3Forms for the contact form.

---

## 🚀 Running Locally

```bash
git clone https://github.com/Mohamed-samy0/Mohamed-Samy-Portfolio.git
cd Mohamed-Samy-Portfolio
npm install
npm run dev
```

| Script            | Description                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------- |
| `npm run dev`     | Vite dev server                                                                           |
| `npm run build`   | Production build                                                                          |
| `npm run preview` | Serve the built Worker with Wrangler on http://localhost:8787 (run `npm run build` first) |
| `npm run lint`    | ESLint                                                                                    |
| `npm run format`  | Prettier                                                                                  |

---

## 🗂️ Project Structure

```
src/
├── routes/index.tsx          # The only route: SEO meta, validates ?file=
├── components/ide/
│   ├── IdeShell.tsx          # Layout, ?file= state, Ctrl+K shortcut
│   ├── Explorer.tsx          # File tree with keyboard navigation
│   ├── Terminal.tsx          # Clickable commands
│   ├── CommandPalette.tsx    # Go to file
│   ├── files.ts              # File ids, paths and terminal commands
│   └── views/                # One component per file
├── data/projects.ts          # Project case studies
└── styles.css                # Tailwind v4 theme tokens
public/                       # CV, project screenshots, robots.txt, generated sitemap.xml
```

---

## 🤖 Built with Claude Code

The repo includes the setup used to work on it with [Claude Code](https://claude.com/claude-code):

- **[`CLAUDE.md`](CLAUDE.md)**: commands, architecture and conventions (how files are registered, how the sitemap is generated, what not to edit).
- **[`.claude/skills/add-project`](.claude/skills/add-project/SKILL.md)**: `/add-project <github-repo-url> [live-demo-url]` reads a repo, adds the project to `src/data/projects.ts` from what the repo shows, runs lint and build, and waits for approval before committing.
- **[`.claude/hooks/prettier.mjs`](.claude/hooks/prettier.mjs)**: a `PostToolUse` hook (in `.claude/settings.json`) that runs the project's Prettier on every file Claude writes or edits.

---

<div align="center">

**Designed & built by Mohamed Samy**

</div>
