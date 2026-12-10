import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topicIds } from './data/topics';

const topic = z.enum(topicIds);

/** Things I build. One Markdown file per project in src/content/projects/. */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['active', 'paused', 'done', 'idea']),
    started: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topics: z.array(topic).min(1),
    stack: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    link: z.string().url().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

/** Write-ups: what I set up, investigated or learned. */
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    topic,
    projects: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/**
 * AI radar: a trend, tool or technique, rated against my own projects.
 * ring = what I do with it; relevance = where it touches my work.
 */
const radar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/radar' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    ring: z.enum(['adopt', 'trial', 'assess', 'hold']),
    kind: z.enum(['tool', 'technique', 'platform', 'model']),
    relevance: z.string(),
    projects: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes, radar };
