# Chibi Digital course (Astro)

```
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site -> dist/
```

- `src/data/course*.json` — single source of truth (titles, goals, durations, session accent colors). Course 2 is appended as buổi 9–10 in `src/data/lessons.ts`.
- `src/styles/global.css` — Tailwind v4 entry: design tokens (`@theme`), the `screen:` / `mobile:` variants, `@page` A4. `themes.css` holds the per-session colour schema (`:root[data-session="N"]`); tokens such as `text-primary`, `bg-peach-light` read those variables, so they re-theme per session.
- `src/layouts/` — `BaseLayout` (html/head/fonts, the only place global CSS is imported), `IndexLayout` (home + course indexes), `LessonLayout` (2 columns: art | tool, Procreate course) and `ChibiLessonLayout` (single column). Both lesson layouts are thin wrappers over `components/LessonSheet.astro`, which owns the A4 sheet (fluid on screen, fixed 210×297mm via `print:` utilities).
- `src/components/` — `AppBar`, `BackLink`, `LessonHeader`, `LessonSheet`, `TaskCard`, `IndexCard`, `CourseIndex`; `lesson/` has the content blocks (`Panel`, `VisualBox`, `CompareCard`, `SubBlock`, `Kbd`, `Steps`, `BrushBox`, ...). All styling is Tailwind utilities in the markup (no `<style>` blocks); `lesson/index.ts` re-exports the blocks pages use.
- `src/pages/digital-painting-course/buoi-N-tiet-M.astro` — one per lesson: only the content and hand-made SVGs. URL: `/digital-painting-course/buoi-N-tiet-M`.
- `public/` — images (`assets/`) and `sample.html` (original frame, untouched).
