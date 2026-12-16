import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({
    pattern: ["**/[^_]*.md", "**/[^_]*.mdx"],
    base: "./src/content/work",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      shortDescription: z.string().max(90),
      publishDate: z.coerce.date(),
      tags: z.array(z.string()),
      img: image(),
      img_alt: z.string().optional(),
      featured: z.boolean().optional(),
      index: z.number().optional(),
    }),
});

export const collections = { work };
