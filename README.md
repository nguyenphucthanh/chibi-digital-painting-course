# Chibi Digital course (Astro)

```
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site -> dist/
```

- `src/data/course*.json` — single source of truth (titles, goals, durations, session accent colors). Course 2 is appended as buổi 9–10 in `src/data/lessons.ts`.
- `src/styles/base.css` + `themes.css` — shared tokens and the per-session color schema (`:root[data-session="N"]`).
- `src/layouts/LessonLayout.astro` — page shell (A4 in print, fluid on screen). Slots: `visual`, `art`, `tool`, `in-class`, `homework`; props `brush`, plus optional text overrides.
- `src/components/` — `AppBar`, `LessonHeader`, `TaskCard`; `lesson/` has the content blocks (`Panel`, `VisualBox`, `CompareCard`, `SubBlock`, `GestureCard`, `BrushBox`, `TodayBrush`, ...). Each component owns its CSS (`<style is:global>`), and `lesson/index.ts` re-exports the blocks pages use.
- `src/pages/digital-painting-course/buoi-N-tiet-M.astro` — one per lesson: only the content and hand-made SVGs. URL: `/digital-painting-course/buoi-N-tiet-M`.
- `public/` — images (`assets/`) and `sample.html` (original frame, untouched).
