# dnlk.info

Personal site of Taras Danyliuk: a home page and a resume, built with
[SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, Vite). Both pages are prerendered.

## Commands

```bash
npm install
npm run dev      # dev server on http://localhost:3003
npm run build    # production build
npm run preview  # serve the production build
npm run check    # type-check
```

Deployment uses `@sveltejs/adapter-auto`, which picks the right adapter for the host
(Vercel, Netlify, Cloudflare). Config lives in `vite.config.ts`; SvelteKit 3 no longer
uses `svelte.config.js`.

## Where things live

| To change...                                     | Edit                                     |
| ------------------------------------------------ | ---------------------------------------- |
| Resume content (jobs, projects, skills, contacts) | `src/lib/data/cv.js`                     |
| Navigation and footer "fun projects" links       | `src/lib/data/site.js`                   |
| Colors, fonts, sizes, spacing                    | `src/lib/styles/theme.css`               |
| Base element styles                              | `src/lib/styles/global.css`              |
| Home page                                        | `src/routes/+page.svelte`                |
| Resume page layout and section order             | `src/routes/resume/+page.svelte`         |
| Site header and footer                           | `src/lib/components/SiteHeader.svelte`, `SiteFooter.svelte` |
| Resume name, summary and contacts block          | `src/lib/components/ResumeHeader.svelte` |
| Experience and education timeline                | `src/lib/components/TimelineItem.svelte` |
| Project entries                                  | `src/lib/components/ProjectItem.svelte`  |
| Tag chips (technologies, skills)                 | `src/lib/components/Tags.svelte`         |
| Contact icons                                    | `src/lib/components/Icon.svelte`         |
| Fonts and `<head>` tags                          | `src/app.html`                           |
| Favicon, robots.txt                              | `static/`                                |

Imports from `src/lib` use the `#lib/...` alias (defined in `package.json` `imports`).
Components use the CSS variables from `theme.css`, so most of a design refresh happens there.
