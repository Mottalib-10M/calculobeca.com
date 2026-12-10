import { defineConfig } from 'vitest/config';
// __BUILD_DAY__ : même définition que astro.config.mjs (tool-specs.ts s'en sert pour la date du jour).
export default defineConfig({ define: { __BUILD_DAY__: JSON.stringify(new Date().toISOString().slice(0, 10)) }, test: { include: ['src/**/*.test.ts', 'tests/**/*.test.ts'] } });
