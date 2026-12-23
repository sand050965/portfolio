# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run lint     # ESLint check
```

No test suite is configured.

## Architecture

This is a **Next.js 16 App Router** portfolio site using **React 19**. It is a single-page composition: `app/page.tsx` stacks section components (`Hero`, `Grid`, `WorkExperience`, `Project`, `TechStack`, `Footer`) inside a `Navbar`-wrapped `main`. There are no other routes.

### Content data

All section content (nav items, grid cards, work history, project list, tech stack, etc.) is centralized in `data/index.ts` and consumed by the section components. To change copy, links, or card layout, edit `data/index.ts` rather than the components. Lottie animations (`confetti.json`, `globe.json`) also live in `data/`.

Assets referenced from `data/index.ts` are served from `public/`: tech/project icons in `public/icons/`, project images in `public/projects/`. A wrong path fails silently as a broken image, so confirm the file exists whenever you add or rename one.

`techStacks` groups are organized by what each item *is*, not where it was used:

- **Languages** — programming/markup languages only (runtimes like Node.js are not languages)
- **Frameworks** — backend, frontend and CSS frameworks
- **Databases & Messaging** — data stores plus message brokers (RabbitMQ)
- **Cloud & DevOps** — cloud providers, containers/orchestration, CI/CD, web servers, monitoring
- **Real-Time Communication** — protocols/libraries like WebRTC and Socket.IO
- **Machine Learning** — libraries for building models (PyTorch, Hugging Face, OpenCV, MediaPipe)
- **Developer Tools** — version control, build tools, API clients, design tools
- **AI Tools & Agents** — AI products and agents that are *used*, not built (Claude, Codex, Ollama)

Specific pretrained models (e.g. XLM-R, mBERT) are not tech stack items; name them in the relevant project's description instead.

### Styling

**Tailwind CSS v4** is configured entirely through `app/globals.css` — there is no `tailwind.config.js`. Custom design tokens are declared in `@theme` blocks inside that file:

- `black-100` (`#000319`) — main dark background
- `blue-100`, `purple`, `white-100`, `white-200` — accent palette
- Custom animation utilities (`animate-spotlight`, `animate-shimmer`, etc.) are defined as `@theme` entries and their `@keyframes` live in the same file

Always use the `cn()` helper from `lib/utils.ts` (wraps `clsx` + `tailwind-merge`) for conditional class composition.

### Component library

shadcn/ui is configured with the **`base-nova`** style (see `components.json`). The Aceternity UI registry is wired in:

```bash
# Add an Aceternity component
npx shadcn@latest add "@aceternity/<component-name>"
```

UI primitives belong in `components/ui/`. Section-level components (e.g. `Hero`) live directly in `components/`.

The `Globe` primitive (`components/ui/globe.tsx`, `grid-globe.tsx`) is rendered with `three` + `@react-three/fiber` / `drei` and `three-globe`. It is client-only and heavy — be mindful when touching the bento grid that contains it.

### Theme / dark mode

`next-themes` wraps the app in `app/layout.tsx` with `defaultTheme="dark"`. The dark variant is driven by the `.dark` class (`@custom-variant dark (&:is(.dark *))`). Both light and dark token sets are declared in `app/globals.css`.

### Path aliases

`@/` resolves to the project root, so imports look like `@/components/ui/spotlight` or `@/lib/utils`.
