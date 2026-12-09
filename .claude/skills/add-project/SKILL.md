---
name: add-project
description: Adds a new project to the portfolio from its GitHub repo URL.
disable-model-invocation: true
argument-hint: <github-repo-url> [live-demo-url]
---

Add a new project to the portfolio using: $ARGUMENTS

1. Read the GitHub repo (README, package.json) to understand what the project does and its tech stack.
2. Add the project to src/data/projects.ts at the top, following exactly the same shape and writing style as the existing entries, and register its file in the explorer the same way the other projects are.
3. Write the case study only from what the repo actually shows. If something is unclear, ask me instead of inventing it.
4. If there is no screenshot URL, ask me for one.
5. Run npm run lint and npm run build.
6. Show me the new entry, then commit it as "feat: add <project name> project". Do not push.
