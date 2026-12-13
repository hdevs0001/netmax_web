# Add a course

1. Copy `data/courses/_template.ts` to `data/courses/<name>.ts`.
2. Rename the export, drop `blankCourse`, and end with `satisfies Course`.
3. Set `slug` to the original netmaxtech.com slug (no slashes).
4. Fill in the content. Leave a section empty or absent to hide it.
5. Icons are string keys from `components/course/icon-map.ts`.
6. Put images in `public/courses/<slug>/`.
7. Put PDFs in `public/downloads/` and set `downloads`.
8. Register the export in the `courses` array in `data/courses.ts` (replace the stub if there is one).
9. Set `status: 'published'` when the content is confirmed. Drafts 404 in production.
10. Add the slug to `publishedCourseSlugs` in `next.config.mjs` (old-URL redirect).
11. Optional: add `href: '/courses/<slug>'` to its item in `data/mega-menu.ts`.
12. Run `pnpm exec tsc --noEmit && pnpm build`.

No component changes are needed.
