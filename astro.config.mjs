import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { resolveDeployment } from './scripts/deployment.mjs';

const deployment = resolveDeployment(process.env);

export default defineConfig({
  site: deployment.site,
  base: deployment.base,
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
