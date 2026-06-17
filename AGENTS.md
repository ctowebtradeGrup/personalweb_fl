# Agent instructions — portfolio-sara-londono

## Stack

- **Next.js 16.2.9** (App Router) + **React 19.2.4** + **TypeScript 5**
- **Tailwind CSS v4** — no `tailwind.config`. Theme configured via `@theme inline` in `app/globals.css` using CSS custom properties.
- **ESLint 9** with flat config (`eslint.config.mjs`), using `eslint-config-next` core-web-vitals + typescript presets.
- Icons: `lucide-react`
- No test suite, no `typecheck` script.

## Commands

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Lint | `npm run lint` |

Run `npm run build` before committing — it catches type errors and build failures (no separate `tsc` step).

## Project structure

Single-page portfolio (Spanish). All content renders on one route.

- `app/layout.tsx` — root layout, `ThemeProvider` wraps everything, `lang="es"`.
- `app/page.tsx` — composes all section components.
- `app/globals.css` — Tailwind import, design tokens (`[data-theme]` light/dark), custom animations (`.reveal`, `.ticker-track`, `.candle-grid`).
- `components/` — all section components. `"use client"` only where state/effects are needed (e.g. `theme-provider.tsx`, `ticker-tape.tsx`).
- `@/*` path alias maps to project root.

## Theming

- Dark/light mode via `data-theme` attribute on `<html>`, persisted to `localStorage` key `portfolio-theme`.
- Tokens defined as CSS custom properties in `:root` (light) and `[data-theme="dark"]`, bridged to Tailwind via `@theme inline`.
- Default theme: dark. Theme toggle: `useTheme()` hook from `components/theme-provider.tsx`.

## Gotchas

- **Next.js 16 breaking changes**: APIs and conventions differ from earlier versions. Read guides in `node_modules/next/dist/docs/` before modifying Next.js-specific code.
- **Tailwind v4**: No `tailwind.config.js` file. Colors/fonts defined as CSS variables in `globals.css` under `@theme inline`, referenced as `text-accent`, `bg-bg`, etc.
- **Fonts**: Dev uses system font fallbacks. Production restore instructions are in `app/globals.css` (lines 176–212) using `next/font/google`.
- **No CI or test infrastructure** — lint and build are the only verification steps.
