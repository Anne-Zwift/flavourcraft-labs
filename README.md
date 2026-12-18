# Agency 2

Next.js: FlavourCraft Labs

Built with: Next.js App Router, TypeScript, and Tailwind CSS.

# Application Architecture & Coding Conventions

This document outlines the folder structure, naming rules, and development conventions for **FlavourCraft Labs** so the team can collaborate with minimal merge conflicts and consistent code quality.

---

## 1. Folder Structure

We use a root-level Next.js App Router structure (without `src/`). Keep `app/` strictly for routing and move reusable UI, state, and business logic into domain-organized folders.

```text
flavourcraft-labs/
├── app/                      # Next.js App Router (routes, layouts, loading/error boundaries)
│   ├── layout.tsx            # Root layout & global context providers
│   ├── page.tsx              # Homepage
│   ├── error.tsx             # App-wide error boundary
│   ├── not-found.tsx         # App-wide 404 page
│   ├── globals.css           # Tailwind CSS v4 imports & @theme tokens
│   └── [route]/              # Feature routes (kebab-case)
│       ├── page.tsx
│       ├── loading.tsx       # Route-level skeleton UI
│       └── error.tsx         # Route-level error boundary
├── components/
│   ├── ui/                   # Generic primitives (Button, Input, Modal, Skeleton)
│   ├── layout/               # Shared layout chrome (Navbar, Footer, Sidebar)
│   └── [domain]/             # Feature-specific components (e.g., products/, cart/)
├── context/                  # Global React Context providers (e.g., CartContext.tsx)
├── lib/
│   ├── api/                  # Typed API fetchers & Server Actions grouped by domain
|   ├── hooks/                # Custom React hooks (e.g., useDebounce.ts, useLocalStorage.ts)
│   ├── types/                # Shared TypeScript interfaces and types
│   └── utils/                # Pure helper functions and validation schemas
└── public/                   # Static assets (images, icons)
```

### Key Organization Rules

- **Keep `app/` thin:** Only place Next.js routing files (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `route.ts`, `icon.tsx`) inside `app/`.
- **Group by domain in `components/` and `lib/`:** Place feature-specific files in subfolders (e.g., `components/recipes/`, `lib/api/recipes.ts`) rather than dumping everything into the top-level folder.
- **Use `@/*` path aliases:** Always import from `@/components/...` or `@/lib/...` instead of deep relative paths (`../../`).
- **Keep custom hooks in `lib/hooks/`:** Place reusable custom hooks (named in `camelCase` with a `use` prefix, e.g., `useCart.ts`) inside `lib/hooks/`.

---

## 2. Coding Conventions

### Naming Standards

| Target                 | Convention              | Example                                 |
| :--------------------- | :---------------------- | :-------------------------------------- |
| **React Components**   | `PascalCase.tsx`        | `RecipeCard.tsx`, `Navbar.tsx`          |
| **Hooks & Utilities**  | `camelCase.ts`          | `useCart.ts`, `formatPrice.ts`          |
| **Context Providers**  | `PascalCaseContext.tsx` | `CartContext.tsx`                       |
| **Route Folders**      | `kebab-case`            | `checkout/success/`, `flavor-profiles/` |
| **Types & Interfaces** | `PascalCase`            | `Recipe`, `CartItem`                    |

### React & Next.js Guidelines

- **Server Components by default:** Keep components as React Server Components unless they require state, effects, browser APIs, or event listeners.
- **Isolate `"use client"`:** Push `"use client"` down to the smallest interactive leaf component rather than marking entire pages as client components.
- **Named exports:** Use named exports (`export function RecipeCard()`) everywhere, except where Next.js requires `export default` (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`).
- **TypeScript strictness:** Avoid `any`. Define shared data shapes in `lib/types/` and type all component props and API responses.

### Styling (Tailwind CSS v4)

- Define global design tokens (brand colors, fonts, spacing) inside `@theme` in `app/globals.css`.
- Prefer standard Tailwind utility classes over custom CSS files.

---

## 3. Git & Workflow Conventions

- **Branches:** Create feature branches from `main` using descriptive prefixes:
  - `feat/<short-description>` (new features)
  - `fix/<short-description>` (bug fixes)
  - `chore/<short-description>` (tooling, docs, refactoring)
  - `docs/<short-description>` (documentation updates)
- **Commits:** Keep commits small, focused, and written in the imperative mood (e.g., `feat: add recipe detail page`, `chore: scaffold folder structure`).
- **Environment Variables:** Never commit `.env.local`. Whenever you add a new environment variable, document its key (without secrets) in `.env.example`.
- **Pre-PR Check:** Run `npm run lint` and `npm run build` locally before opening a Pull Request.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
