import { defineConfig } from "astro/config";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  vite: {
    build: { cssMinify: "esbuild" },
  },
  integrations: [
    icon({
      include: {
        mdi: ["*"], // (Default) Loads entire Material Design Icon set
        devicon: ["*"],
      },
    }),
  ],
});
