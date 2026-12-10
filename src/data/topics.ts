/**
 * Topics are the areas the site is organised by. To add one, append an entry
 * here, then use its id in a project's `topics`, a note's `topic`.
 * `pen` is the line colour on the home-page trend (keep it to these few).
 */
export const topics = [
  {
    id: 'coding',
    title: 'Coding',
    description: 'Tools, services and agent harnesses I write, mostly in Go, Rust and Python.',
    pen: 'var(--pen-1)',
  },
  {
    id: 'engineering',
    title: 'Engineering',
    description: 'Homelab and infrastructure: Proxmox, LXC, GitLab runners, databases, automation.',
    pen: 'var(--pen-2)',
  },
  {
    id: 'industrial',
    title: 'Industrial automation',
    description: 'OT, SCADA, process control and time-series historians — the day job, seen from the tooling side.',
    pen: 'var(--pen-3)',
  },
  {
    id: 'skills',
    title: 'Skill building',
    description: 'Things I am learning on purpose, and what stuck.',
    pen: 'var(--pen-4)',
  },
  {
    id: 'ai',
    title: 'AI trends',
    description: 'What is moving in AI tooling, and whether it changes anything in my own projects.',
    pen: 'var(--pen-5)',
  },
] as const;

export type TopicId = (typeof topics)[number]['id'];
export const topicIds = topics.map((t) => t.id) as [TopicId, ...TopicId[]];
export const topicById = (id: string) => topics.find((t) => t.id === id);
