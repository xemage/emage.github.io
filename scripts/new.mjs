#!/usr/bin/env node
// Create a new content file with the right frontmatter.
//
//   npm run new note "Title of the note" engineering
//   npm run new project "Project name" coding
//   npm run new radar "Thing I'm watching" tool
//
// The third argument is the topic for notes/projects, or the kind for radar
// entries (tool, technique, platform, model). New files start as drafts:
// they show in `npm run dev` but not on the published site until you set
// `draft: false`.
import { existsSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [type, title, extra] = process.argv.slice(2);
const types = { note: 'notes', project: 'projects', radar: 'radar' };

const topicsSrc = readFileSync(join(root, 'src/data/topics.ts'), 'utf8');
const topicIds = [...topicsSrc.matchAll(/id: '([^']+)'/g)].map((m) => m[1]);

function fail(msg) {
  console.error(`\n${msg}\n\nUsage: npm run new <note|project|radar> "Title" [topic|kind]\nTopics: ${topicIds.join(', ')}\n`);
  process.exit(1);
}

if (!types[type]) fail(`Unknown type "${type ?? ''}".`);
if (!title) fail('A title is required.');

const today = new Date().toISOString().slice(0, 10);
const slug = title
  .toLowerCase()
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/ß/g, 'ss')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const q = (s) => JSON.stringify(s);

let body;
if (type === 'note') {
  const topic = extra ?? 'engineering';
  if (!topicIds.includes(topic)) fail(`Unknown topic "${topic}".`);
  body = `---
title: ${q(title)}
summary: One or two sentences: what this note is about and why it matters.
date: ${today}
topic: ${topic}
projects: []
draft: true
---

## Context

## What I did

## What I learned
`;
} else if (type === 'project') {
  const topic = extra ?? 'coding';
  if (!topicIds.includes(topic)) fail(`Unknown topic "${topic}".`);
  body = `---
title: ${q(title)}
summary: One sentence: what it does and for whom.
status: active # active | paused | done | idea
started: ${today}
topics: [${topic}]
stack: []
# repo: https://github.com/xemage/...
# link: https://...
featured: false
draft: true
---

## Why

## How it works

## Where it stands
`;
} else {
  const kind = extra ?? 'tool';
  if (!['tool', 'technique', 'platform', 'model'].includes(kind)) fail(`Unknown radar kind "${kind}".`);
  body = `---
title: ${q(title)}
summary: One sentence: what it is.
date: ${today}
ring: assess # adopt | trial | assess | hold
kind: ${kind}
relevance: Where this touches my own projects, in one sentence.
projects: []
draft: true
---

## What it is

## Why this rating

## What would change my mind
`;
}

const dir = join(root, 'src/content', types[type]);
mkdirSync(dir, { recursive: true });
const file = join(dir, `${slug}.md`);
if (existsSync(file)) fail(`${file} already exists.`);
writeFileSync(file, body);
console.log(`Created src/content/${types[type]}/${slug}.md (draft). Set draft: false to publish.`);
