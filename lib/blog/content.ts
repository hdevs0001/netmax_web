/** Pure helpers shared by the server, the public reader and the editor preview. */
export interface Mark {
  type: string
  attrs?: Record<string, unknown>
}
export interface Node {
  type: string
  text?: string
  attrs?: Record<string, unknown>
  marks?: Mark[]
  content?: Node[]
}

export const EMPTY_DOC: Node = { type: 'doc', content: [{ type: 'paragraph' }] }

export const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 90)
    .replace(/^-+|-+$/g, '')

export function textOf(node: Node): string {
  if (node.text) return node.text
  const inline = node.type === 'paragraph' || node.type === 'heading' || node.type === 'codeBlock'
  return (node.content ?? []).map(textOf).join(inline ? '' : ' ')
}

export const readingMinutes = (text: string) =>
  Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 220))

/** http(s), mailto, or a same-site path. Blocks javascript:, data: and protocol-relative URLs. */
export function isSafeHref(href: string) {
  if (/[\u0000-\u0020\\]/.test(href)) return false
  if (href.startsWith('#')) return true
  if (href.startsWith('/')) return !href.startsWith('//')
  try {
    return ['http:', 'https:', 'mailto:'].includes(new URL(href).protocol)
  } catch {
    return false
  }
}

export interface Heading {
  id: string
  text: string
  level: number
}

/** Assigns a stable, unique id to each heading node. */
export function collectHeadings(doc: Node) {
  const ids = new Map<Node, string>()
  const headings: Heading[] = []
  const used = new Set<string>()
  const walk = (node: Node) => {
    if (node.type === 'heading') {
      const text = textOf(node).trim()
      const base = slugify(text) || 'section'
      let id = `h-${base}`
      for (let n = 2; used.has(id); n++) id = `h-${base}-${n}`
      used.add(id)
      ids.set(node, id)
      if (text) headings.push({ id, text, level: Number(node.attrs?.level) || 2 })
    }
    node.content?.forEach(walk)
  }
  walk(doc)
  return { ids, headings }
}

export const formatDate = (date: Date | string) =>
  new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(
    new Date(date),
  )

/** Asks Cloudinary for a right-sized, modern-format copy. */
export const cloudinaryUrl = (url: string, width: number) =>
  url.startsWith('https://res.cloudinary.com/')
    ? url.replace('/image/upload/', `/image/upload/f_auto,q_auto,c_limit,w_${width}/`)
    : url
