import { copyFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const publicRoutes = ['about', 'projects', 'contact'] as const;

// GitHub Pages is a file server. Give each public route a real directory index so
// a direct visit or reload works without requiring a custom server rewrite.
function staticRouteEntries(): Plugin {
  return {
    name: 'portfolio:static-route-entries',
    apply: 'build',
    async writeBundle({ dir }) {
      if (!dir) throw new Error('Portfolio build requires a directory output.');
      const entry = resolve(dir, 'index.html');
      await Promise.all([
        ...publicRoutes.map(async (route) => {
          const directory = resolve(dir, route);
          await mkdir(directory, { recursive: true });
          await copyFile(entry, resolve(directory, 'index.html'));
        }),
        copyFile(entry, resolve(dir, '404.html')),
      ]);
    },
  };
}

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react(), staticRouteEntries()],
});
