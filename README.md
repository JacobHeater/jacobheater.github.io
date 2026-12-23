# jacobheater.com

[![Deploy Next.js site to Pages](https://github.com/jacobheater/jacobheater.github.io/actions/workflows/nextjs.yml/badge.svg)](https://github.com/jacobheater/jacobheater.github.io/actions/workflows/nextjs.yml)

Personal website, resume, and blog for Jacob Heater.

🌐 **Live:** [jacobheater.com](https://jacobheater.com)

## Features

- **Resume** — Print-friendly resume with PDF export, structured data for SEO
- **Blog** — Markdown-based entries on technology, theology, and more
- **Dark/Light Theme** — Persisted preference with flash-free loading

## Tech Stack

- [Next.js 15](https://nextjs.org) with App Router
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [MUI](https://mui.com) components

## Development

```bash
pnpm install
pnpm run dev
```

Open [localhost:3000](http://localhost:3000). Hot reloading is enabled—no need to restart the server when making changes.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start development server |
| `pnpm run build` | Production build |
| `pnpm run start` | Serve production build |
| `pnpm run lint` | Run ESLint |
| `pnpm run check` | Lint and typecheck |

## Project Structure

```
src/app/
├── page.tsx              # Home page
├── layout.tsx            # Root layout with SEO metadata
├── about/resume/         # Resume page + components
├── blog/                 # Blog system with markdown rendering
└── components/           # Shared components
```

## Working with agents

Instructions for coding agents are in [AGENTS.md](AGENTS.md), and review criteria are in [REVIEW.md](REVIEW.md). Claude Code subagents, skills and hooks are in [.claude/](.claude).

## License

© Jacob Heater. All rights reserved.
