import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blogCollection = defineCollection({
  loader: glob({
    pattern: ["**/*.md", "**/*.mdx"],
    base: "./src/content/blog",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lang: z.enum(["en", "es"]).optional().default("en"),
      translationKey: z.string().optional(),
      published: z.coerce.date(),
      // updated: z.coerce.date().optional(),
      draft: z.boolean().optional().default(false),
      description: z.string().optional(),
      author: z.string().optional(),
      series: z.string().optional(),
      tags: z.array(z.string()).optional().default([]),
      coverImage: z
        .strictObject({
          src: image(),
          alt: z.string(),
        })
        .optional(),
      toc: z.boolean().optional().default(true),
    }),
});

const homeCollection = defineCollection({
  loader: glob({ pattern: ["home.md", "home.mdx", "home.*.md", "home.*.mdx"], base: "./src/content" }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(["en", "es"]).optional().default("en"),
      avatarImage: z
        .object({
          src: image(),
          alt: z.string().optional().default("My avatar"),
        })
        .optional(),
      githubCalendar: z.string().optional(), // GitHub username for calendar
    }),
});

const addendumCollection = defineCollection({
  loader: glob({
    pattern: ["addendum.md", "addendum.mdx", "addendum.*.md", "addendum.*.mdx"],
    base: "./src/content",
  }),
  schema: ({ image }) =>
    z.object({
      lang: z.enum(["en", "es"]).optional().default("en"),
      avatarImage: z
        .object({
          src: image(),
          alt: z.string().optional().default("My avatar"),
        })
        .optional(),
    }),
});

export const collections = {
  blog: blogCollection,
  home: homeCollection,
  addendum: addendumCollection,
};
