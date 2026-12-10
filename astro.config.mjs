import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// format:'file' keeps the old URLs (buoi-1-tiet-1.html) so existing links keep working.
export default defineConfig({
  build: { format: 'file' },
  vite: { plugins: [tailwindcss()] },
});
