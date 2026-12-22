import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "tailwindcss";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  css: { postcss: { plugins: [tailwindcss()] } },
  // La compilación SSR solo sirve para prerenderizar: no necesita copiar public/.
  build: { copyPublicDir: !isSsrBuild },
}));
