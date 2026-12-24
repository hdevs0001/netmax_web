import { Fragment, type ReactNode } from 'react'
import { cloudinaryUrl, collectHeadings, isSafeHref, type Node } from '@/lib/blog/content'

/** Turns Tiptap JSON into React elements. No HTML strings are ever injected. */
export function ArticleContent({ doc }: { doc: Node }) {
  const { ids } = collectHeadings(doc)

  const inline = (node: Node): ReactNode =>
    (node.marks ?? []).reduce<ReactNode>((child, mark) => {
      switch (mark.type) {
        case 'bold': return <strong>{child}</strong>
        case 'italic': return <em>{child}</em>
        case 'underline': return <u>{child}</u>
        case 'strike': return <s>{child}</s>
        case 'code': return <code>{child}</code>
        case 'highlight': return <mark>{child}</mark>
        case 'link': {
          const href = String(mark.attrs?.href ?? '')
          if (!isSafeHref(href)) return child
          const external = /^https?:/i.test(href)
          return <a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>{child}</a>
        }
        default: return child
      }
    }, node.text)

  const render = (node: Node, key: number): ReactNode => {
    if (node.type === 'text') return <Fragment key={key}>{inline(node)}</Fragment>
    const kids = node.content?.map(render)
    switch (node.type) {
      case 'paragraph': return <p key={key}>{kids ?? <br />}</p>
      case 'heading': {
        const Tag = `h${node.attrs?.level === 3 ? 3 : node.attrs?.level === 4 ? 4 : 2}` as 'h2'
        return <Tag key={key} id={ids.get(node)}>{kids}</Tag>
      }
      case 'bulletList': return <ul key={key}>{kids}</ul>
      case 'orderedList': return <ol key={key} start={Number(node.attrs?.start) || 1}>{kids}</ol>
      case 'listItem': return <li key={key}>{kids}</li>
      case 'blockquote': return <blockquote key={key}>{kids}</blockquote>
      case 'codeBlock': return <pre key={key}><code>{kids}</code></pre>
      case 'horizontalRule': return <hr key={key} />
      case 'hardBreak': return <br key={key} />
      case 'image':
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={key} src={cloudinaryUrl(String(node.attrs?.src), 1400)} alt={String(node.attrs?.alt ?? '')}
            width={Number(node.attrs?.width) || undefined} height={Number(node.attrs?.height) || undefined}
            loading="lazy" decoding="async" />
        )
      default: return null
    }
  }

  return <>{doc.content?.map(render)}</>
}
