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

Optional fields (each hides or relaxes its section when absent):
- Digital Marketing extensions: `hero.tagline`, `whoIsFor.subheading`, salary-bearing `outcomes.roles`, `projectsHeading.intro` / `.closing`, and `showReviews: false` to hide the shared reviews strip.
- `hero.intro` may be a `string[]` (one paragraph each); `whyChoose.subheading`, `faqIntro` (lead paragraphs under the FAQ heading).
- `outcomes.abilities` may be empty (roles only); `careerAssistance.text` can replace `items`.
- `includes` and `tools` may be omitted to hide those sections (AWS Cloud 6 Weeks).
- `projects[].text` / `.stack` are optional (name-only cards); `projectsHeading` overrides the heading and eyebrow.
- `stackBreakdown` adds a "The stack, piece by piece" section (nav label `Stacks`) with a stack toggle (e.g. MERN / MEAN). Build the shared cards once as constants and reuse them in each stack: slots whose card is the same in every stack stay static, only the differing slot animates.
- `usedBy` shows a wordmark strip; `interviewQuestions` (level `Basics` | `Intermediate`, optional `code`) shows the Interview Qs section.
- `overview.demand.sourceUrl` optionally adds an attributed external source link below its paragraphs.

The overview renderer displays the optional `sourceUrl` attribution link when supplied.

- DevOps optional presentation fields: `tools.heading` overrides the shared tools heading, and `galleryHeading` overrides the shared gallery heading; both preserve the existing defaults when omitted.


- Industrial Training optional data: `industrialTraining` adds flexible-learning cards, two duration choices, technology-domain cards, published-course catalog slugs, future-scope copy and enrolment steps. `hero.image` and optional hero CTA fields support a page-specific visual without changing existing records.
- `LeadCard` accepts optional request-only labels and selected-programme metadata; `programmeSelection` is optional and does not affect other course submissions.
