import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 5173,
    strictPort: true,
  },
  build: {
    // NOTE: WebView2 is evergreen Chromium, so modern output is safe everywhere we run.
    target: "chrome120",
    sourcemap: false,
    rolldownOptions: {
      experimental: {
        // NOTE: since rolldown 1.3 (vite 8.4) this pass folds the chunks shared by the
        // lazy views into the entry, pushing it ~25 kB gzip over the cold-start budget
        // in scripts/check-bundle.mjs.
        chunkOptimization: { avoidRedundantChunkLoads: false },
      },
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: ["src/test/setup.ts"],
  },
});
