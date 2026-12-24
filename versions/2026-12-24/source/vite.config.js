import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// Builds one classic script + one stylesheet next to this "source" folder, so index.html opens straight from disk.
const classic = { name: "classic-script", transformIndexHtml: { order: "post", handler: html => {
  const tag = html.match(/<script type="module" crossorigin src="[^"]+"><\/script>/)[0];
  return html.replace(tag, "").replace("</body>", "  " + tag.replace('type="module" crossorigin ', "") + "\n</body>").replace(/ crossorigin/g, "");
} } };
export default defineConfig({ base: "./", plugins: [react(), classic], publicDir: "public",
  build: { outDir: "..", emptyOutDir: false, assetsDir: ".", rollupOptions: { output: { format: "iife", entryFileNames: "app.js", assetFileNames: "app[extname]" } } } });
