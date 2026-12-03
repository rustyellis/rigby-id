import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// News collection: every story is its own Markdown file in
// src/content/news/. Never put stories in one big file.
// Required frontmatter: title, date, source.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    source: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { news };
