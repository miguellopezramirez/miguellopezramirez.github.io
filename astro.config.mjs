// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // use for reference to the site in RSS feeds, sitemaps, etc
  site: 'https://miguellopezramirez.github.io/'
  vite: {
    plugins: [tailwindcss()],
  },
});
