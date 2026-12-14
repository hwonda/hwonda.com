// @ts-check
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.hwonda.com',
  redirects: {
    '/': '/fe',
    '/tpm': '/fe',
    // 기상청 2023 · 2024 · 2025를 한 프로젝트(mmis)로 합치면서 예전 주소를 옮긴다
    '/fe/projects/mmis-2023': '/fe/projects/mmis',
    '/fe/projects/mmis-2024': '/fe/projects/mmis',
    '/fe/projects/mmis2025': '/fe/projects/mmis',
    '/pm/projects/mmis-2023': '/pm/projects/mmis',
    '/pm/projects/mmis-2024': '/pm/projects/mmis',
    '/pm/projects/mmis2025': '/pm/projects/mmis',
    // 스마트 양식장 2025 · 2026을 한 프로젝트(aqua-farm)로 합치면서 예전 주소를 옮긴다
    '/fe/projects/aqua-farm-2025': '/fe/projects/aqua-farm',
    '/pm/projects/aqua-farm-2025': '/pm/projects/aqua-farm',
  },
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.includes('/admin/') &&
        !page.includes('/404') &&
        !page.includes('/pm/notes'),
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
