import type { Metadata } from "next";
import Link from "next/link";
import { BlogMotion } from "@/components/blog/BlogMotion";
import { PostCard } from "@/components/blog/PostCard";
import { SiteHeader } from "@/components/header/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import "@/components/blog/blog.css";
import { publicQuery } from "@/lib/blog/schema";
import { getTaxonomy, listPublished } from "@/lib/blog/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog | Netmax Technologies",
  description:
    "Articles on programming, data, cloud, security and careers from Netmax Technologies.",
  alternates: { canonical: "/blog" },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function BlogPage({ searchParams }: Props) {
  const query = publicQuery.parse(await searchParams);
  const [{ featured, posts, total, pages }, { categories, tags }] =
    await Promise.all([listPublished(query), getTaxonomy()]);
  const href = (changes: Partial<typeof query>) => {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...query, ...changes }))
      if (value && !(key === "page" && value === 1))
        params.set(key, String(value));
    return params.size ? `/blog?${params}` : "/blog";
  };
  const filtered = !!(query.q || query.category || query.tag);
  const pill = (active: boolean) =>
    `rounded-full px-4 py-1.5 text-sm ${active ? "bg-leaf-500 font-semibold text-forest-900" : "bg-white/10 text-white/80 hover:bg-white/15"}`;

  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="blog-surface min-h-screen bg-forest-900 pt-28 pb-24 text-white md:pt-36"
      >
        <BlogMotion watch={href({})} className="container-x">
          <div className="mb-12 max-w-2xl space-y-4">
            <h1 data-enter className="text-h2">
              The Netmax blog
            </h1>
            <p data-enter className="text-lg text-white/70">
              Practical writing on code, data, cloud, security and getting
              hired.
            </p>
          </div>
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_300px]">
            <section aria-label="Articles" className="min-w-0">
              {filtered && (
                <p className="mb-4 flex flex-wrap items-center gap-3 text-white/70">
                  {total} {total === 1 ? "article" : "articles"} found
                  <Link href="/blog" className="text-leaf-300 underline">
                    Clear filters
                  </Link>
                </p>
              )}
              {featured && <PostCard post={featured} featured />}
              {posts.length > 0 && !filtered && (
                <h2 className="pt-8 text-lg text-white">Latest articles</h2>
              )}
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
              {!featured && posts.length === 0 && (
                <p className="rounded-xl border border-white/10 p-8 text-white/70">
                  {filtered
                    ? "No articles match. Try a different search or clear the filters."
                    : "No articles have been published yet. Please check back soon."}
                </p>
              )}
              {pages > 1 && (
                <nav
                  aria-label="Pagination"
                  className="flex items-center justify-between gap-4 pt-10 text-sm"
                >
                  {query.page > 1 ? (
                    <Link
                      data-press
                      href={href({ page: query.page - 1 })}
                      className={pill(false)}
                    >
                      Newer
                    </Link>
                  ) : (
                    <span />
                  )}
                  <span className="text-white/60">
                    Page {query.page} of {pages}
                  </span>
                  {query.page < pages ? (
                    <Link
                      data-press
                      href={href({ page: query.page + 1 })}
                      className={pill(false)}
                    >
                      Older
                    </Link>
                  ) : (
                    <span />
                  )}
                </nav>
              )}
            </section>
            <aside className="order-first space-y-9 lg:order-none lg:sticky lg:top-28 lg:self-start">
              <form action="/blog" role="search" className="flex gap-2">
                {query.category && (
                  <input type="hidden" name="category" value={query.category} />
                )}
                {query.tag && (
                  <input type="hidden" name="tag" value={query.tag} />
                )}
                <label htmlFor="blog-q" className="sr-only">
                  Search articles
                </label>
                <input
                  id="blog-q"
                  key={query.q}
                  name="q"
                  type="search"
                  maxLength={100}
                  defaultValue={query.q}
                  placeholder="Search articles"
                  className="min-w-0 flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm placeholder:text-white/45"
                />
                <button
                  data-press
                  className="rounded-full bg-ember-500 px-5 text-sm font-semibold text-forest-900"
                >
                  Search
                </button>
              </form>
              {categories.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-base">Categories</h2>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <Link
                        key={c.name}
                        data-press
                        href={href({
                          category: query.category === c.name ? "" : c.name,
                          page: 1,
                        })}
                        className={pill(query.category === c.name)}
                      >
                        {c.name} ({c.count})
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {tags.length > 0 && (
                <div className="hidden space-y-3 lg:block">
                  <h2 className="text-base">Popular tags</h2>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <Link
                        key={tag}
                        data-press
                        href={href({
                          tag: query.tag === tag ? "" : tag,
                          page: 1,
                        })}
                        className={pill(query.tag === tag)}
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              <p className="hidden border-t border-white/10 pt-6 text-sm text-white/65 lg:block">
                Looking for hands-on training?{" "}
                <Link
                  href="/#courses"
                  className="font-semibold text-ember-400 underline"
                >
                  Browse Netmax courses
                </Link>
              </p>
            </aside>
          </div>
        </BlogMotion>
      </main>
      <SiteFooter />
    </>
  );
}
