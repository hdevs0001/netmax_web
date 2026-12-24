import Link from 'next/link'
import { cloudinaryUrl, formatDate } from '@/lib/blog/content'
import type { PostCard as Post } from '@/lib/blog/queries'

export function PostMeta({ post }: { post: Pick<Post, 'authorName' | 'publishedAt' | 'readingMinutes'> }) {
  return (
    <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/60">
      <span className="font-medium text-white/85">{post.authorName}</span>
      {post.publishedAt && <time dateTime={new Date(post.publishedAt).toISOString()}>{formatDate(post.publishedAt)}</time>}
      <span>{post.readingMinutes} min read</span>
    </p>
  )
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article data-enter data-card className={featured ? 'border-b border-white/10 pb-10' : 'border-b border-white/10 py-8'}>
      <div className={featured ? 'flex flex-col gap-5' : 'flex flex-col-reverse gap-5 sm:flex-row sm:items-start sm:justify-between'}>
        <div className="min-w-0 flex-1 space-y-3">
          {featured && <p className="text-sm font-semibold text-leaf-300">Featured article</p>}
          <h2 data-title className={`text-balance text-white ${featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl'} leading-tight`}>
            <Link href={`/blog/${post.slug}`} className="hover:text-leaf-300">{post.title}</Link>
          </h2>
          <p className="line-clamp-3 text-white/70">{post.excerpt}</p>
          <PostMeta post={post} />
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href={`/blog?category=${encodeURIComponent(post.category)}`} className="rounded-full bg-leaf-500 px-3 py-1 font-semibold text-forest-900">
              {post.category}
            </Link>
            {post.tags.slice(0, 3).map((tag) => (
              <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`} className="rounded-full border border-white/15 px-3 py-1 text-white/70 hover:border-leaf-500">
                {tag}
              </Link>
            ))}
          </div>
        </div>
        {post.coverUrl && (
          <Link href={`/blog/${post.slug}`} tabIndex={-1} aria-hidden="true"
            className={`block shrink-0 overflow-hidden rounded-xl ${featured ? 'order-first aspect-[16/9] w-full' : 'aspect-[16/10] w-full sm:w-52'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-image src={cloudinaryUrl(post.coverUrl, featured ? 1400 : 600)} alt={post.coverAlt}
              loading={featured ? 'eager' : 'lazy'} className="size-full object-cover" />
          </Link>
        )}
      </div>
    </article>
  )
}
