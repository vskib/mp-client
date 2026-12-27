import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    // The pre-rendered footer year; the page updates it once it runs.
    __BUILD_YEAR__: new Date().getFullYear(),
    // The resume button shows only when public/resume.pdf exists.
    __HAS_RESUME__: existsSync(new URL("./public/resume.pdf", import.meta.url)),
  },
});
