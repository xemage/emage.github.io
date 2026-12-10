# emage – personal site

A static site about my technical work: projects, engineering notes and an AI radar that rates
trends against my own projects. Built with [Astro](https://astro.build), deployed to GitHub Pages
by GitHub Actions. Content is plain Markdown, so adding to it is one file per entry.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321, drafts are visible here
npm run build      # production build into dist/
npm run preview    # serve dist/
```

## Add content

```bash
npm run new note    "Title of the note"   engineering   # topic
npm run new project "Project name"        coding        # topic
npm run new radar   "Thing I'm watching"  tool          # tool | technique | platform | model
```

Each command writes a Markdown file with the frontmatter filled in and `draft: true`. Drafts show in
`npm run dev` but are left out of the published site. Set `draft: false`, commit, push: the site
rebuilds on its own.

| Folder | What goes there | Key fields |
| --- | --- | --- |
| `src/content/projects/` | Things I build | `status` (active, paused, done, idea), `topics`, `stack`, `repo`, `featured` |
| `src/content/notes/` | Write-ups: setups, investigations, things learned | `topic`, `projects` (ids of related projects) |
| `src/content/radar/` | AI tools, models, techniques | `ring` (adopt, trial, assess, hold), `relevance`, `projects` |

The file name is the URL: `src/content/notes/runner-hygiene.md` becomes `/notes/runner-hygiene/`.
Link related entries by file name in `projects: [cwso, emage-code]`.

### Other things to edit

- `src/data/site.ts`: handle, intro text, links, and the **Now** list on the home page.
- `src/data/topics.ts`: the topics the site is organised by. Add one here and it gets its own page
  and its own pen on the home-page trend.
- `src/data/about.md`: the About page.

The trend on the home page is computed from the content at build time (cumulative entries per topic
per month), so it grows by itself.

## Keep it public-safe

This repository is public. No addresses, family, employer details, internal IPs, hostnames or
credentials in content or commits. Describe infrastructure by shape, not by address.

## Deploy

**GitHub Pages:** in the repository settings, under Pages, set the source to "GitHub Actions".
Every push to `main` runs `.github/workflows/deploy.yml`, which picks the base path itself:

- repository `xemage/emage.github.io` → `https://xemage.github.io/emage.github.io/`
- repository renamed to `xemage/xemage.github.io` → `https://xemage.github.io/`

Renaming needs no code change; the next push builds for the new address.

**GitLab Pages (optional):** push the same repository to GitLab; `.gitlab-ci.yml` builds it there
with the right base path from `CI_PAGES_URL`.

## Design

The look borrows from high-performance HMI practice (ISA-101): a calm grey surface, colour only
where it carries meaning (project state, trend pens, links). Typeface: Barlow, self-hosted via
Fontsource, so no third-party font requests.
