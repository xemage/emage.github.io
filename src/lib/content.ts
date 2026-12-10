import { getCollection, type CollectionEntry } from 'astro:content';
import { topics } from '../data/topics';

const visible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.DEV || !data.draft;

export async function getProjects() {
  const order = { active: 0, paused: 1, idea: 2, done: 3 } as const;
  return (await getCollection('projects', visible)).sort(
    (a, b) =>
      order[a.data.status] - order[b.data.status] ||
      lastTouched(b).getTime() - lastTouched(a).getTime(),
  );
}

export async function getNotes() {
  return (await getCollection('notes', visible)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export async function getRadar() {
  return (await getCollection('radar', visible)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export const lastTouched = (p: CollectionEntry<'projects'>) =>
  p.data.updated ?? p.data.started;

/** Prefix an internal path with the configured base (GitHub vs GitLab Pages). */
export function url(path = '/') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' });

export const fmtMonth = (d: Date) =>
  d.toLocaleDateString('en-GB', { year: 'numeric', month: 'short' });

export const statusLabel = {
  active: 'Active',
  paused: 'Paused',
  done: 'Done',
  idea: 'Idea',
} as const;

export const ringLabel = {
  adopt: 'Adopt',
  trial: 'Trial',
  assess: 'Assess',
  hold: 'Hold',
} as const;

export const ringMeaning = {
  adopt: 'In daily use in my own setup.',
  trial: 'Running it on a real project to see if it holds up.',
  assess: 'Worth understanding; not using it yet.',
  hold: 'Looked at it; not for me right now.',
} as const;

/**
 * Data for the home-page trend: cumulative number of entries per topic,
 * sampled monthly. Projects count on their start date, notes and radar
 * entries on their publish date. Grows by itself as content is added.
 */
export async function getTrend() {
  const [projects, notes, radar] = await Promise.all([getProjects(), getNotes(), getRadar()]);
  const events: { date: Date; topic: string }[] = [
    ...projects.flatMap((p) => p.data.topics.map((t) => ({ date: p.data.started, topic: t }))),
    ...notes.map((n) => ({ date: n.data.date, topic: n.data.topic })),
    ...radar.map((r) => ({ date: r.data.date, topic: 'ai' })),
  ];
  if (events.length === 0) return { months: [], pens: [] };

  const first = new Date(Math.min(...events.map((e) => e.date.getTime())));
  const now = new Date();
  const months: Date[] = [];
  for (
    let d = new Date(first.getFullYear(), first.getMonth(), 1);
    d <= now;
    d = new Date(d.getFullYear(), d.getMonth() + 1, 1)
  ) {
    months.push(d);
  }

  const pens = topics.map((t) => {
    const mine = events.filter((e) => e.topic === t.id);
    const values = months.map((m) => {
      const end = new Date(m.getFullYear(), m.getMonth() + 1, 1);
      return mine.filter((e) => e.date < end).length;
    });
    return { id: t.id, title: t.title, pen: t.pen, values };
  });

  return { months, pens };
}
