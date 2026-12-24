import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleView } from '@/components/blog/ArticleView'
import { BlogMotion } from '@/components/blog/BlogMotion'
import { PostCard } from '@/components/blog/PostCard'
import { ReadingProgress } from '@/components/blog/ReadingAids'
import { SiteHeader } from '@/components/header/site-header'
import { SiteFooter } from '@/components/sections/site-footer'
import { cloudinaryUrl, type Node } from '@/lib/blog/content'
import { getPublishedPost, getRelatedPosts } from '@/lib/blog/queries'

export const dynamic = 'force-dynamic'
type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPost((await params).slug)
  if (!post) return { title: 'Article not found' }
  const url = `/blog/${post.slug}`
  const images = post.coverUrl ? [cloudinaryUrl(post.coverUrl, 1200)] : undefined
  return {
    title: `${post.title} | Netmax Blog`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.excerpt, url, type: 'article', images },
    twitter: { card: 'summary_large_image', title: post.title, description: post.excerpt, images },
  }
}

export default async function ArticlePage({ params }: Props) {
  const post = await getPublishedPost((await params).slug)
  if (!post) notFound()
  const related = await getRelatedPosts(post)

  return (
    <>
      <SiteHeader />
      <ReadingProgress targetId="article" />
      <main id="main" className="blog-surface min-h-screen bg-forest-900 px-5 pt-28 pb-24 text-white md:pt-36">
        <ArticleView post={{ ...post, content: post.content as unknown as Node }} />
        {related.length > 0 && (
          <BlogMotion className="mx-auto mt-20 max-w-[1090px] border-t border-white/10 pt-10">
            <h2 className="text-2xl">Related articles</h2>
            <div className="max-w-[720px]">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </BlogMotion>
        )}
        <p className="mx-auto mt-12 max-w-[1090px]"><Link href="/blog" className="text-leaf-300 underline">All articles</Link></p>
      </main>
      <SiteFooter />
    </>
  )
}
