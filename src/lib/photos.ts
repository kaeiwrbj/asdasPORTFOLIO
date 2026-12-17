import type { ImageMetadata } from "astro";

// Every photo in src/assets/photos, sorted by file name (photo-1, photo-2, ...).
// To add a photo, drop the file in that folder. Nothing else needs editing.
const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/photos/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
  },
);

export const photos: ImageMetadata[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, mod]) => mod.default);
