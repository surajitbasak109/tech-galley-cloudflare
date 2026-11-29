import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CATEGORIES } from "@/lib/categories";
import { REVIEW_CATEGORIES } from "@/content/reviews/categories";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string().min(1),
    // An empty "date:" must fail, not turn into 1970
    date: z.preprocess((value) => value ?? undefined, z.coerce.date()),
    summary: z.string().min(1),
    source: z.url({ protocol: /^https?$/ }),
    category: z.enum(CATEGORIES),
    tags: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)).default([]),
    draft: z.boolean().default(false),
    image: z.string().optional(),
    imageAlt: z.string().default(""),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reviews" }),
  schema: z.object({
    title: z.string().trim().min(1),
    date: z.iso.date(),
    summary: z.string().trim().min(1),
    source: z.url({ protocol: /^https?$/ }),
    category: z.enum(REVIEW_CATEGORIES),
    rating: z.number().int().min(1).max(5).optional(),
    tags: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)).default([]),
    draft: z.boolean().default(true),
    image: z.string().trim().min(1).optional(),
    imageAlt: z.string().trim().optional(),
    imageCaption: z.string().trim().optional(),
    geminiPrompt: z.string().trim().optional(),
  }),
});

export const collections = { news, reviews };
