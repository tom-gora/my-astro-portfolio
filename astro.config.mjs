import { defineConfig, fontProviders } from "astro/config";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  prefetch: true,
  fonts: [
    {
      provider: fontProviders.bunny(),
      name: "Space Grotesk",
      cssVariable: "--font-brand",
      weights: [700],
      styles: ["normal"],
      fallbacks: ["system-ui"],
    },
    {
      provider: fontProviders.bunny(),
      name: "Inter",
      cssVariable: "--font-body",
      weights: [400],
      styles: ["normal", "italic"],
      fallbacks: ["system-ui"],
    },
  ],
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
