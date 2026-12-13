import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoursePage } from "@/components/course/course-page";
import { courses, getCourseBySlug, getPublishedCourses } from "@/data/courses";
import { site } from "@/data/site";
import type { Course } from "@/types/course";

type Props = { params: Promise<{ slug: string }> };

const isProduction = process.env.NODE_ENV === "production";

export function generateStaticParams() {
  return (isProduction ? getPublishedCourses() : courses).map((c) => ({
    slug: c.slug,
  }));
}

/** Drafts are previewable in development only. */
function load(slug: string) {
  const course = getCourseBySlug(slug);
  if (!course || (course.status === "draft" && isProduction)) notFound();
  return course;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = load((await params).slug);
  const { title, description } = course.meta;
  const url = `/courses/${course.slug}`;
  const image = course.meta.ogImage ?? course.card.image;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(course.status === "draft" && {
      robots: { index: false, follow: false },
    }),
  };
}

function jsonLd(course: Course) {
  const url = `${site.url}/courses/${course.slug}`;
  const { score, count } = course.hero.rating;
  const provider = {
    "@type": "EducationalOrganization",
    name: site.name,
    url: site.url,
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: course.hero.h1,
        description: course.meta.description,
        url,
        provider,
        ...(course.meta.timeRequired && {
          timeRequired: course.meta.timeRequired,
        }),
        ...(count > 0 && {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: score,
            ratingCount: count,
          },
        }),
        hasCourseInstance: ["Online", "Onsite"].map((courseMode) => ({
          "@type": "CourseInstance",
          courseMode,
        })),
      },
      ...(course.faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: course.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: site.url },
          { name: "Courses", item: `${site.url}/#courses` },
          { name: course.card.title, item: url },
        ].map((entry, i) => ({
          "@type": "ListItem",
          position: i + 1,
          ...entry,
        })),
      },
    ],
  };
}

export default async function Page({ params }: Props) {
  const course = load((await params).slug);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd(course)).replace(/</g, "\\u003c"),
        }}
      />
      <CoursePage course={course} />
    </>
  );
}
