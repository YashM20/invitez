import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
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
      ignored: [
        "**/research/**",
        "**/verify-reports/**",
        "**/public/t/**",
        "**/node_modules/**",
        "**/.git/**",
      ],
    },
  },
  build: {
    target: "es2022",
    sourcemap: false,
  },
});
