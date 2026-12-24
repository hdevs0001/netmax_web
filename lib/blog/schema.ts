import 'server-only'
import { z } from 'zod'
import { getPublishedCourses } from '@/data/courses'
import { isSafeHref, type Node } from './content'

export const isUploadUrl = (value: string) => {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME
  return !!cloud && value.startsWith(`https://res.cloudinary.com/${cloud}/image/upload/`)
}

const safeHref = z
  .string()
  .max(2000)
  .refine(isSafeHref, 'Link must be http, https, mailto or a site path')
  .refine((href) => {
    const match = href.match(/^\/courses\/([^/?#]+)/)
    return !match || getPublishedCourses().some((c) => c.slug === match[1])
  }, 'That course does not exist')

const mark = z.union([
  z.object({ type: z.enum(['bold', 'italic', 'underline', 'strike', 'code', 'highlight']) }),
  z.object({ type: z.literal('link'), attrs: z.object({ href: safeHref }) }),
])
const text = z.object({ type: z.literal('text'), text: z.string().max(20_000), marks: z.array(mark).max(8).optional() })

const node: z.ZodType<Node> = z.lazy(() => {
  const content = z.array(node).max(2000).optional()
  return z.discriminatedUnion('type', [
    text,
    z.object({ type: z.enum(['paragraph', 'bulletList', 'listItem', 'blockquote']), content }),
    z.object({ type: z.literal('orderedList'), attrs: z.object({ start: z.number().int().min(0).max(10_000).default(1) }).optional(), content }),
    z.object({ type: z.literal('heading'), attrs: z.object({ level: z.union([z.literal(2), z.literal(3), z.literal(4)]) }), content }),
    z.object({ type: z.literal('codeBlock'), attrs: z.object({ language: z.string().max(30).nullish() }).optional(), content }),
    z.object({ type: z.enum(['horizontalRule', 'hardBreak']), marks: z.array(mark).max(8).optional() }),
    z.object({
      type: z.literal('image'),
      attrs: z.object({
        src: z.string().max(2000).refine(isUploadUrl, 'Images must be uploaded through the editor'),
        alt: z.string().max(300).nullish(),
        width: z.number().int().positive().max(20_000).nullish(),
        height: z.number().int().positive().max(20_000).nullish(),
      }),
    }),
  ])
})

/** Iterative guard so hostile nesting cannot overflow the recursive validator. */
function withinLimits(value: unknown) {
  const stack: [unknown, number][] = [[value, 0]]
  let count = 0
  while (stack.length) {
    const [current, depth] = stack.pop()!
    if (depth > 24 || ++count > 8000) return false
    const children = (current as { content?: unknown })?.content
    if (Array.isArray(children)) for (const child of children) stack.push([child, depth + 1])
  }
  return true
}

const doc = z
  .unknown()
  .refine(withinLimits, 'Content is too large or too deeply nested')
  .pipe(z.object({ type: z.literal('doc'), content: z.array(node).max(2000) }))

const line = (max: number) => z.string().trim().max(max)

export const postInput = z.object({
  title: line(160).min(1, 'Add a title'),
  slug: z.union([z.literal(''), line(90).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens')]),
  excerpt: line(320),
  content: doc,
  coverUrl: z.string().max(2000).refine(isUploadUrl, 'Upload the cover through the editor').nullable(),
  coverAlt: line(300),
  category: line(50),
  tags: z.array(line(30).min(1)).max(8).transform((tags) => [...new Set(tags.map((t) => t.toLowerCase()))]),
  authorName: line(80).min(1, 'Add the author name'),
  authorRole: line(100),
  authorBio: line(500),
  featured: z.boolean(),
})
export type PostInput = z.infer<typeof postInput>

export const createInput = postInput
export const updateInput = postInput.extend({ version: z.number().int().positive() })
export const statusInput = z.object({ action: z.enum(['publish', 'unpublish']), version: z.number().int().positive() })
export const idParam = z.string().regex(/^[a-z0-9]{10,40}$/)

const page = z.coerce.number().int().min(1).max(10_000).catch(1)
const filter = z.string().trim().max(100).catch('')
export const publicQuery = z.object({ q: filter.default(''), category: filter.default(''), tag: filter.default(''), page: page.default(1) })
export const adminQuery = z.object({
  q: filter.default(''),
  category: filter.default(''),
  status: z.enum(['', 'DRAFT', 'PUBLISHED']).catch('').default(''),
  page: page.default(1),
})
export const loginInput = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()).pipe(z.string().max(200)),
  password: z.string().min(1).max(200),
})
