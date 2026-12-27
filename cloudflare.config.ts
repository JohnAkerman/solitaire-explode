import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "solitaire-explode",
    // Static-assets-only Worker: no entrypoint, files are uploaded from the project directory.
    compatibilityDate: "2026-12-27",
    domains: ["solitaire.johnakerman.dev"],
  },
});
