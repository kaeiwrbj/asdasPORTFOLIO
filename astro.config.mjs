import { defineConfig } from "astro/config";

export default defineConfig({
  // Live address: https://kaeiwrbj.github.io/asdasPORTFOLIO/
  site: "https://kaeiwrbj.github.io",
  base: "/asdasPORTFOLIO",
  // Keep the old flat URLs (about.html, projects.html) so existing links still work.
  build: { format: "file" },
});
