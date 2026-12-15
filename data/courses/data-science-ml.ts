import { blankCourse } from "@/data/courses/_template";
import type { Course } from "@/types/course";

// DRAFT STUB: only what the homepage card already states.
// TODO meta (title, description), hero, facts, overview, whatYouLearn, includes, syllabus, tools
// TODO features, whyChoose, whoIsFor, outcomes, careerAssistance, certification, description, faqs
// TODO gallery, related, downloads
export const dataScienceMl = {
  ...blankCourse,
  slug: "data-science-training-in-chandigarh",
  status: "draft",
  meta: {
    title: "Data Science & ML | Netmax",
    description: "Master ML & AI by building 20 projects in 120 days.",
  },
  card: {
    category: "AI & Data",
    title: "Data Science & ML",
    durationLabel: "6 Months",
    modulesLabel: "25 Modules",
    modeLabel: "Offline/Online",
    blurb: "Master ML & AI by building 20 projects in 120 days.",
    image: "/images/course-ai.png",
    rating: 4.8,
  },
  hero: {
    ...blankCourse.hero,
    eyebrow: "AI & Data · Chandigarh",
    h1: "Data Science & ML",
    intro: "Master ML & AI by building 20 projects in 120 days.",
  },
} satisfies Course;
