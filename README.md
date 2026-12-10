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

**`Front-End Engineer · React & Next.js`**

<br/>

[![Portfolio](https://img.shields.io/badge/🌐_Live_Portfolio-000000?style=for-the-badge&logoColor=white)](https://mohamedsamy.engineer)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Mohamed-samy0)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/devmohamedsamy/)
[![Email](https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mohamedsamy42302@email.com)

<br/>

![Top language](https://img.shields.io/github/languages/top/Mohamed-samy0/Mohamed-Samy-Portfolio?style=flat-square&logo=typescript&logoColor=white)

<br/>

[![Live Demo](https://img.shields.io/badge/Live_Demo-mohamedsamy.engineer-FF7A3D?style=for-the-badge&logo=googlechrome&logoColor=white)](https://mohamedsamy.engineer/)

![Lighthouse Performance](https://img.shields.io/badge/Performance-98-brightgreen?style=flat-square&logo=lighthouse&logoColor=white)
![Lighthouse Accessibility](https://img.shields.io/badge/Accessibility-100-brightgreen?style=flat-square&logo=lighthouse&logoColor=white)
![Lighthouse Best Practices](https://img.shields.io/badge/Best_Practices-100-brightgreen?style=flat-square&logo=lighthouse&logoColor=white)
![Lighthouse SEO](https://img.shields.io/badge/SEO-100-brightgreen?style=flat-square&logo=lighthouse&logoColor=white)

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

## ⌨️ Keyboard Shortcuts

| Keys               | Action                                                |
| ------------------ | ----------------------------------------------------- |
| `Ctrl`/`Cmd` + `K` | Open or close Go to file                              |
| `↑` / `↓`          | Move between files in the explorer                    |
| `Home` / `End`     | Jump to the first / last file                         |
| `←` / `→`          | Collapse / expand `projects/`, or move between levels |
| `Enter` / `Space`  | Open the focused file                                 |

---

## ⚡ Performance

Lighthouse (mobile): **98** Performance · **100** Accessibility · **100** Best Practices · **100** SEO

![Lighthouse mobile scores](public/lighthouse.jpg)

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

<div align="center">

**Designed & built by Mohamed Samy**

</div>
