import { defineConfig } from "astro/config";

// GitHub Actions sets GITHUB_ACTIONS=true, so the live build uses the project
// subfolder and local dev/preview runs from the root.
const onGitHub = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  // Live address: https://kaeiwrbj.github.io/asdasPORTFOLIO/
  site: "https://kaeiwrbj.github.io",
  base: onGitHub ? "/asdasPORTFOLIO" : "/",
  // Keep the old flat URLs (about.html, projects.html) so existing links still work.
  build: { format: "file" },
  devToolbar: { enabled: false },
});
