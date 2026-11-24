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
  build: {
    target: "es2022",
    sourcemap: false,
  },
});
