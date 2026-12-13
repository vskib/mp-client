import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    // The resume button shows only when public/resume.pdf exists.
    __HAS_RESUME__: existsSync(new URL("./public/resume.pdf", import.meta.url)),
  },
  server: { proxy: { "/api": "http://localhost:5000" } },
});
