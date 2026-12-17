import { defineConfig } from "astro/config";

export default defineConfig({
  // Keep the old flat URLs (about.html, projects.html) so existing links still work.
  build: { format: "file" },
});
