import { ArrowUpRight, Star } from 'lucide-react'
import Image from 'next/image'
import type { Course } from '@/data/courses'
import { cn } from '@/lib/utils'

export function CourseCard({ course, className }: { course: Course; className?: string }) {
  return (
    <article
      data-cursor="View"
      className={cn(
        'group flex flex-col overflow-hidden rounded-3xl border border-forest-800/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf-500',
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={course.image || '/placeholder.svg'}
          alt={`${course.title} classroom`}
          fill
          sizes="(min-width: 1024px) 380px, 80vw"
          style={{ objectPosition: course.objectPosition }}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-forest-900/85 px-3 py-1 text-xs font-semibold text-leaf-300 backdrop-blur">
          {course.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-[length:var(--text-h3)] font-extrabold leading-tight text-forest-800">
          {course.title}
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-forest-800">
          {[course.duration, course.modules, course.mode].map((m) => (
            <li key={m} className="rounded-full bg-mist-100 px-3 py-1.5">
              {m}
            </li>
          ))}
        </ul>
        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-ink/75">{course.description}</p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800">
            <Star aria-hidden="true" className="size-4 fill-ember-500 text-ember-500" />
            4.8 · Top Rated
          </span>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-forest-800 underline-offset-4 hover:underline"
          >
            View course
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>
      </div>
    </article>
  )
}
