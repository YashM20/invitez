import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      // On Windows, a file locked mid-write (EBUSY/EPERM) makes chokidar emit "error". Unhandled,
      // that kills the shared dev server; log it loudly instead and keep serving.
      name: "invitez:watcher-errors",
      configureServer(server) {
        server.watcher.on("error", (err) => {
          server.config.logger.error(`[watcher] ${String(err)}`, { timestamp: true });
        });
      },
    },
  ],
  resolve: {
    alias: [
      {
        find: /^framer$/,
        replacement: path.resolve(__dirname, "src/framer-shim/index.ts"),
      },
    ],
  },
  server: {
    watch: {
      // Large generated/reference trees: watching them is wasteful, and a file locked mid-write
      // (e.g. a capture's .webm) makes the watcher throw EBUSY and crash the dev server.
      // public/t stays watched: Vite's public-file index is built from the watcher, so ignoring it
      // makes files generated after startup 404 (they fall through to index.html).
      ignored: ["**/research/**", "**/verify-reports/**", "**/node_modules/**", "**/.git/**"],
    },
  },
  build: {
    target: "es2022",
    sourcemap: false,
  },
});
