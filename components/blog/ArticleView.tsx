import { cloudinaryUrl, collectHeadings, formatDate, type Node } from '@/lib/blog/content'
import { ArticleContent } from './ArticleContent'
import { BlogMotion } from './BlogMotion'
import { TableOfContents } from './ReadingAids'
import './blog.css'

export interface ArticleData {
  title: string
  excerpt: string
  content: Node
  coverUrl: string | null
  coverAlt: string
  category: string
  tags: string[]
  authorName: string
  authorRole: string
  authorBio: string
  publishedAt: Date | string | null
  readingMinutes: number
}

/** The reading layout, shared by the public page and both admin previews. */
export function ArticleView({ post }: { post: ArticleData }) {
  const { headings } = collectHeadings(post.content)
  const author = (
    <div className="space-y-2">
      <p className="flex size-12 items-center justify-center rounded-full bg-leaf-500 font-display text-xl font-bold text-forest-900" aria-hidden="true">
        {post.authorName.charAt(0).toUpperCase()}
      </p>
      <p className="font-semibold text-white">{post.authorName}</p>
      {post.authorRole && <p className="text-sm text-leaf-300">{post.authorRole}</p>}
      {post.authorBio && <p className="text-sm leading-relaxed text-white/65">{post.authorBio}</p>}
    </div>
  )

  return (
    <BlogMotion watch={post.title} className="blog-surface mx-auto grid max-w-[1090px] gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,720px)_minmax(0,1fr)]">
      <article id="article" className="min-w-0">
        <header className="mb-10 space-y-6">
          <p data-enter className="text-sm font-semibold text-leaf-300">{post.category}</p>
          <h1 data-enter className="!font-bold text-4xl leading-[1.25] tracking-tight md:text-5xl md:leading-[1.22]">
            <span className="blog-mark">{post.title || 'Untitled article'}</span>
          </h1>
          <p data-enter className="text-lg text-white/70 md:text-xl">{post.excerpt}</p>
          <p data-enter className="flex flex-wrap gap-x-5 gap-y-1 border-y border-white/10 py-4 text-sm text-white/60">
            <span className="font-medium text-white">{post.authorName}</span>
            <span>{post.readingMinutes} min read</span>
            <span>{post.publishedAt ? formatDate(post.publishedAt) : 'Not published yet'}</span>
          </p>
        </header>
        {post.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cloudinaryUrl(post.coverUrl, 1400)} alt={post.coverAlt} fetchPriority="high" className="mb-10 aspect-[16/9] w-full rounded-xl object-cover" />
        )}
        {headings.length > 0 && (
          <details className="mb-8 rounded-xl border border-white/10 p-4 lg:hidden">
            <summary className="cursor-pointer font-semibold text-white">In this article</summary>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {headings.map((h) => <li key={h.id} className={h.level > 2 ? 'pl-4' : ''}><a href={`#${h.id}`}>{h.text}</a></li>)}
            </ul>
          </details>
        )}
        <div className="article-prose"><ArticleContent doc={post.content} /></div>
        {post.tags.length > 0 && (
          <ul aria-label="Tags" className="mt-12 flex flex-wrap gap-2 text-sm">
            {post.tags.map((tag) => (
              <li key={tag}><a href={`/blog?tag=${encodeURIComponent(tag)}`} className="block rounded-full bg-white/10 px-4 py-1.5 text-white/80 hover:bg-white/15">{tag}</a></li>
            ))}
          </ul>
        )}
        <div className="mt-10 border-t border-white/10 pt-8 lg:hidden">{author}</div>
      </article>
      <aside className="hidden lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-8 overflow-y-auto pr-1" data-lenis-prevent>
          {author}
          <TableOfContents headings={headings} />
        </div>
      </aside>
    </BlogMotion>
  )
}
