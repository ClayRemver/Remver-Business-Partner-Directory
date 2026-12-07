import { defineConfig } from "vite";
import { resolve } from "node:path";

// Explicitly build every standalone HTML page so Vercel serves the routes
// as real multi-page entries rather than only shipping the homepage.
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), "index.html"),
        about: resolve(process.cwd(), "about.html"),
        directory: resolve(process.cwd(), "directory.html"),
        howItWorks: resolve(process.cwd(), "how-it-works.html"),
        dashboard: resolve(process.cwd(), "dashboard.html")
      }
    }
  }
});
