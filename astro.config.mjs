import { defineConfig } from "astro/config";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  prefetch: true,
  vite: {
    build: { cssMinify: "esbuild" },
  },
  integrations: [
    icon({
      include: {
        mdi: ["*"],
        devicon: ["*"],
        "streamline-pixel": ["beauty-beard-style"],
        "energy-icons": ["rocket-20"],
      },
    }),
  ],
});
