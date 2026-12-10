import rss from '@astrojs/rss';
import { site } from '../data/site';
import { getNotes, getRadar, getProjects } from '../lib/content';

export async function GET(context) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const [notes, radar, projects] = await Promise.all([getNotes(), getRadar(), getProjects()]);
  const items = [
    ...notes.map((n) => ({
      title: n.data.title,
      description: n.data.summary,
      pubDate: n.data.date,
      link: `${base}/notes/${n.id}/`,
    })),
    ...radar.map((r) => ({
      title: `Radar: ${r.data.title}`,
      description: r.data.summary,
      pubDate: r.data.date,
      link: `${base}/radar/${r.id}/`,
    })),
    ...projects.map((p) => ({
      title: `Project: ${p.data.title}`,
      description: p.data.summary,
      pubDate: p.data.started,
      link: `${base}/projects/${p.id}/`,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: site.title,
    description: site.description,
    site: context.site,
    items,
  });
}
