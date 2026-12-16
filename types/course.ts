import type { CourseIcon, ToolIcon } from "@/components/course/icon-map";

export type CourseCategory =
  | "AI & Data"
  | "Development"
  | "Cloud & Security"
  | "Marketing"
  | "Industrial Training";

export interface DataScienceDetails {
  domainSteps: { title: string; text: string }[];
  learningGroups: { title: string; items: string[]; level: 'foundation' | 'advanced' }[];
  tracks: {
    title: string;
    duration: string;
    audience: string;
    description: string;
    schedule: { period: string; title: string; topics: string[] }[];
    availabilityNote: string;
  }[];
  skillGroups: { title: string; items: string[] }[];
  applications: { title: string; items: string[] }[];
  enrollmentSteps: { title: string; text: string }[];
}

export interface IndustrialTrainingDetails {
  learningOptions?: { title: string; description: string }[];
  benefits?: { title: string; description: string }[];
  programOptions?: {
    id: "six-weeks" | "six-months";
    title: string;
    durationLabel: string;
    tagline?: string;
    description: string;
    highlights?: string[];
  }[];
  trainingDomains?: {
    id: string;
    title: string;
    description: string;
    topics?: string[];
    courseSlug?: string;
  }[];
  /** Slugs only; content is always read from published Course records. */
  courseCatalog?: string[];
  futureScope?: string;
  enrollmentSteps?: { title: string; description: string }[];
}

export interface Course {
  /** Equals the ORIGINAL netmaxtech.com slug. */
  slug: string;
  /** draft => notFound() in production + noindex. */
  status: "published" | "draft";
  meta: {
    title: string;
    description: string;
    keywords?: string[];
    ogImage?: string;
    /** ISO 8601 duration for JSON-LD, e.g. "P6M". */
    timeRequired?: string;
  };
  card: {
    category: CourseCategory;
    title: string;
    durationLabel: string;
    modulesLabel: string;
    modeLabel: string;
    blurb: string;
    image: string;
    imagePosition?: string;
    imageAlt?: string;
    rating: number;
  };
  hero: {
    eyebrow: string;
    // --- optional extensions: digital-marketing ---
    tagline?: string;
    demoCta?: boolean;
    /** Uses a request label when no approved syllabus PDF is configured. */
    syllabusRequest?: boolean;
    // --- end optional extensions: digital-marketing ---
    h1: string;
    accent?: string;
    intro: string | string[];
    rating: { score: number; count: number; /** False when the source rating is not confirmed to be course-specific. */ courseSpecific?: boolean };
    rotatingRoles?: string[];
    floatingChips?: string[];
    rotatingRolesPrefix?: string;
    floatingChipsLabel?: string;
    // --- optional extensions: industrial-training ---
    image?: string;
    imageAlt?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaAction?: "lead" | "enroll";
    // --- end optional extensions: industrial-training ---
  };
  facts: { icon: CourseIcon; value: string; label: string }[];
  overview: {
    heading: string;
    paragraphs: string[];
    demand?: {
      heading: string;
      paragraphs: string[];
      sourceUrl?: string;
    };
  };
  whatYouLearn: string[];
  learnHeading?: string;
  featuresHeading?: string;
  syllabusHeading?: string;
  faqHeading?: string;
  lab?: { heading: string; description: string; image: string; alt: string };
  includes?: string[];
  syllabus: {
    groups: {
      title: string;
      modules: { title: string; topics: string[]; reviewNote?: string }[];
    }[];
  };
  tools?: {
    heading?: string;
    intro?: string;
    groups: { label: string; items: { name: string; icon: ToolIcon }[] }[];
    highlights?: { title: string; text: string }[];
  };
  features: string[];
  whyChoose: {
    heading: string;
    subheading?: string;
    items: { icon: CourseIcon; title: string; text: string }[];
  };
  whoIsFor: {
    heading: string;
    subheading?: string;
    items: { icon: CourseIcon; label: string; text: string }[];
    trial: { heading: string; text: string };
  };
  outcomes?: {
    heading: string;
    abilities?: { title: string; text: string }[];
    roles: (
      | string
      | { title: string; salary?: string; text?: string; icon?: CourseIcon }
    )[];
    rolesNote?: string;
  };
  careerAssistance?: { heading: string; items: string[]; text?: string };
  certification?: {
    heading: string;
    benefits: { title: string; text: string }[];
    image?: string;
  };
  description?: { heading: string; paragraphs: string[] };
  stackBreakdown?: {
    heading: string;
    intro: string;
    stacks: {
      id: "mern" | "mean";
      label: string;
      tagline?: string;
      cards: {
        letter: string;
        name: string;
        icon: ToolIcon;
        points: string[];
      }[];
    }[];
  };
  /** Course-specific FAQ entries grouped for the shared FAQ accordion. */
  faqs: {
    category: string;
    question: string;
    answer: string;
  }[];
  faqIntro?: string[];
  galleryHeading?: string;
  gallery?: { src: string; alt: string }[];
  showReviews?: boolean;
  /** Hide the global employer strip when its attribution is not course-specific. */
  showPlacementLogos?: boolean;
  projects?: { title: string; text?: string; stack?: string[]; image?: string; imageAlt?: string }[];
  /** Additional structured sections used by the Data Science course only. */
  dataScienceDetails?: DataScienceDetails;
  // --- optional extensions: industrial-training ---
  industrialTraining?: IndustrialTrainingDetails;
  // --- end optional extensions: industrial-training ---
  projectsHeading?: {
    heading: string;
    label?: string;
    accent?: string;
    intro?: string;
    closing?: string;
  };
  fees?: { label: string; price: string; note?: string }[];
  mentors?: { name: string; role: string; bio: string; photo: string }[];
  usedBy?: { heading: string; names: string[] };
  interviewQuestions?: {
    level: "Basics" | "Intermediate";
    question: string;
    answer: string;
    code?: string;
  }[];
  related: string[];
  downloads: {
    syllabusPdf?: string;
    interviewQuestionsPdf?: string;
    fallback?: { heading: string; description: string };
  };
  contact: { phone: string; callLabel: string };
}

export type CourseSummary = Course["card"] & { slug: string; href: string };
