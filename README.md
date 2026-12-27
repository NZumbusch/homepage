# nathanzumbusch.de

Built with Astro and Tailwind. `npm install`, then `npm run dev` to preview. A push to `main` publishes the site.

## Add a blog post or a work entry

Create a file in `src/content/blog/`, for example `my-post.md`. The file name becomes the address.

```md
---
title: A short title
date: 2027-01-15
role: Optional line, such as the job and its dates
summary: One or two sentences for the lists.
tags: [work]
draft: false
---

The post itself. Markdown works here.
```

- The tag `work` shows the entry in the Work section of the home page. Newest first, three per page.
- With text below the second `---`, the entry gets its own page, a "Read more" link and a place on `/blog/`.
- Without text it only shows its summary in the Work section.
- "Blog" appears in the menu once there is at least one entry with text.
- `draft: true` hides an entry.

## Change the lists

- Repertoire: one line per piece in `src/data/repertoire.ts`
- Videos: `src/data/videos.ts`, with the picture in `src/assets/videos/`
- The score on the home page: `src/data/score.ts`
- CV: replace `public/cv-nathan-zumbusch-english.pdf`
