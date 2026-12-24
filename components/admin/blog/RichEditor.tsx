'use client'

import Highlight from '@tiptap/extension-highlight'
import Image from '@tiptap/extension-image'
import { EditorContent, useEditor, type Editor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { useState } from 'react'
import { isSafeHref, type Node } from '@/lib/blog/content'
import '@/components/blog/blog.css'
import { buttonClass, fieldClass, primaryClass } from './api'
import { uploadImage, type Uploaded } from './upload'

export interface CourseOption {
  slug: string
  title: string
}

interface Props {
  initial: Node
  courses: CourseOption[]
  onChange: (doc: Node) => void
  onError: (message: string) => void
}

export function RichEditor({ initial, courses, onChange, onError }: Props) {
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, protocols: ['mailto'] },
      }),
      Highlight,
      Image,
    ],
    content: initial,
    editorProps: { attributes: { 'aria-label': 'Article body', role: 'textbox', 'aria-multiline': 'true' } },
    onUpdate: ({ editor }) => onChange(editor.getJSON() as Node),
  })
  if (!editor) return <p className="text-sm text-[var(--admin-muted)]">Loading editor…</p>
  return (
    <div>
      <Toolbar editor={editor} courses={courses} onError={onError} />
      <div className="article-prose rounded-b-2xl bg-forest-900 p-5 md:p-8">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

function Toolbar({ editor, courses, onError }: { editor: Editor; courses: CourseOption[]; onError: (m: string) => void }) {
  const [href, setHref] = useState('')
  const [panel, setPanel] = useState<'link' | 'image' | null>(null)
  const [alt, setAlt] = useState('')
  const [uploading, setUploading] = useState(false)
  const chain = () => editor.chain().focus()

  const tool = (label: string, active: boolean, run: () => void) => (
    <button key={label} type="button" aria-pressed={active} onMouseDown={(e) => e.preventDefault()} onClick={run}
      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${active ? 'bg-[var(--admin-primary-bg)] text-[var(--admin-primary-fg)]' : 'hover:bg-[var(--admin-surface-alt)]'}`}>
      {label}
    </button>
  )

  /** Links the selection, or inserts `text` as a new link when nothing is selected. */
  const addLink = (url: string, text: string) => {
    if (editor.state.selection.empty && !editor.isActive('link'))
      chain().insertContent([{ type: 'text', text, marks: [{ type: 'link', attrs: { href: url } }] }, { type: 'text', text: ' ' }]).run()
    else chain().extendMarkRange('link').setLink({ href: url }).run()
  }

  const applyExternal = () => {
    const raw = href.trim()
    const url = /^[a-z]+:|^\/|^#/i.test(raw) ? raw : `https://${raw}`
    if (!raw || !isSafeHref(url)) return onError('Enter a valid web address, such as https://example.com')
    addLink(url, url)
    setHref('')
    setPanel(null)
  }

  const insertImage = async (file: File) => {
    setUploading(true)
    try {
      const image: Uploaded = await uploadImage(file)
      chain().setImage({ src: image.url, alt: alt.trim(), width: image.width, height: image.height }).run()
      setAlt('')
      setPanel(null)
    } catch (e) {
      onError((e as Error).message)
    }
    setUploading(false)
  }

  return (
    <div className="sticky top-0 z-10 rounded-t-2xl border border-[var(--admin-border)] bg-[var(--admin-surface)] p-2">
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5">
        {([2, 3, 4] as const).map((level) => tool(`H${level}`, editor.isActive('heading', { level }), () => chain().toggleHeading({ level }).run()))}
        {tool('Text', editor.isActive('paragraph'), () => chain().setParagraph().run())}
        {tool('Bold', editor.isActive('bold'), () => chain().toggleBold().run())}
        {tool('Italic', editor.isActive('italic'), () => chain().toggleItalic().run())}
        {tool('Underline', editor.isActive('underline'), () => chain().toggleUnderline().run())}
        {tool('Strike', editor.isActive('strike'), () => chain().toggleStrike().run())}
        {tool('Highlight', editor.isActive('highlight'), () => chain().toggleHighlight().run())}
        {tool('Code', editor.isActive('code'), () => chain().toggleCode().run())}
        {tool('Bullets', editor.isActive('bulletList'), () => chain().toggleBulletList().run())}
        {tool('Numbers', editor.isActive('orderedList'), () => chain().toggleOrderedList().run())}
        {tool('Quote', editor.isActive('blockquote'), () => chain().toggleBlockquote().run())}
        {tool('Code block', editor.isActive('codeBlock'), () => chain().toggleCodeBlock().run())}
        {tool('Divider', false, () => chain().setHorizontalRule().run())}
        {tool('Link', editor.isActive('link'), () => {
          setHref(editor.getAttributes('link').href ?? '')
          setPanel(panel === 'link' ? null : 'link')
        })}
        {editor.isActive('link') && tool('Remove link', false, () => chain().extendMarkRange('link').unsetLink().run())}
        {tool('Image', panel === 'image', () => setPanel(panel === 'image' ? null : 'image'))}
        {tool('Undo', false, () => chain().undo().run())}
        {tool('Redo', false, () => chain().redo().run())}
        <select aria-label="Insert a link to a Netmax course" value="" className={`${fieldClass} !w-48 !py-1 !text-xs`}
          onChange={(e) => {
            const course = courses.find((c) => c.slug === e.target.value)
            if (course) addLink(`/courses/${course.slug}`, course.title)
          }}>
          <option value="">Link a course…</option>
          {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
        </select>
      </div>
      {panel === 'link' && (
        <div className="mt-2 flex gap-2">
          <input value={href} onChange={(e) => setHref(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && applyExternal()} placeholder="https://example.com" aria-label="Link address" className={fieldClass} />
          <button type="button" className={primaryClass} onClick={applyExternal}>Apply</button>
        </div>
      )}
      {panel === 'image' && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input value={alt} onChange={(e) => setAlt(e.target.value)} maxLength={300} placeholder="Describe the image (alt text)" aria-label="Image alt text" className={`${fieldClass} sm:!w-80`} />
          <label className={`${buttonClass} cursor-pointer`}>
            {uploading ? 'Uploading…' : 'Choose image'}
            <input type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0]
                e.target.value = ''
                if (file) insertImage(file)
              }} />
          </label>
        </div>
      )}
      {editor.isActive('image') && (
        <label className="mt-2 block text-xs font-medium">
          Alt text for the selected image
          <input value={editor.getAttributes('image').alt ?? ''} maxLength={300} className={`${fieldClass} mt-1`}
            onChange={(e) => editor.commands.updateAttributes('image', { alt: e.target.value })} />
        </label>
      )}
    </div>
  )
}
