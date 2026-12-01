import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const status = z.enum(['RECON', 'EXPLOITING', 'REPORTED']);

// Arsenal: one file per case. The extra fields only render once status is REPORTED.
const arsenal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/arsenal' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    status,
    summary: z.string(),
    tags: z.array(z.string()),
    proof: z.string(),
    // Case study fields (fill in when REPORTED)
    oneLiner: z.string().optional(),
    stats: z
      .array(z.object({ label: z.string(), value: z.coerce.string() }))
      .max(3)
      .optional(),
    role: z.string().optional(),
    scope: z.string().optional(),
    tools: z.array(z.string()).optional(),
    year: z.number().optional(),
    repo: z.string().url().optional(),
    writeup: z.string().optional(), // slug of a writeup in src/content/writeups
  }),
});

const certs = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/certs' }),
  schema: z.object({
    order: z.number(),
    label: z.string(), // "CERT 01" or "DONE"
    name: z.string(),
    status,
    target: z.string(),
  }),
});

const writeups = defineCollection({
  // Includes _template.md (draft: true, never published) so the collection is never empty.
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(), // box or competition name
    platform: z.string(), // HTB, THM, NCL...
    difficulty: z.string(),
    date: z.coerce.date(),
    trick: z.string(), // one line on the key trick that got you in
    kind: z.enum(['box', 'competition']).default('box'),
    draft: z.boolean().default(false),
  }),
});

const builds = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/builds' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    href: z.string().url().optional(),
    repo: z.string().url().optional(),
    targetOf: z.string().optional(), // arsenal slug this build is a target in
  }),
});

export const collections = { arsenal, certs, writeups, builds };
