import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const SKILL_CATEGORIES = [
  "founders-office",
  "gtm-outbound",
  "research-intel",
  "ops-decision-making",
] as const;

export const SOURCE_TYPES = ["lived", "curated"] as const;

const faqSchema = z.object({
  question: z.string().min(8),
  answer: z.string().min(12),
});

const skills = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/skills",
    generateId: ({ data, entry }) => {
      if (typeof data.slug === "string" && data.slug.length > 0) {
        return data.slug;
      }
      return entry.replace(/\.md$/, "");
    },
  }),
  schema: z.object({
    title: z.string().min(4),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    category: z.enum(SKILL_CATEGORIES),
    source_type: z.enum(SOURCE_TYPES),
    author: z.string().min(2),
    github_url: z.url().optional(),
    license: z.string().min(2),
    last_verified: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    summary: z.string().min(40).max(280),
    proof: z.string().min(8).max(80),
    use_cases: z.array(z.string().min(8)).length(3),
    faqs: z.array(faqSchema).min(2),
  }),
});

const notes = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/notes",
  }),
  schema: z.object({
    title: z.string().min(4),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    summary: z.string().min(20),
    author: z.string().min(2),
    draft: z.boolean().optional(),
  }),
});

export const collections = { skills, notes };
