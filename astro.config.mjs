// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow.
// - Repo named <user>.github.io  -> BASE_PATH "/"
// - Any other repo name          -> BASE_PATH "/<repo-name>"
// Locally both fall back to sensible defaults.
export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
});
