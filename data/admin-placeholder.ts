/**
 * PLACEHOLDER DATA ONLY
 * ---------------------
 * All records in this file are static sample values for building and previewing
 * the Netmax Admin Overview layout. Replace with real API/database queries when
 * wiring up the backend.
 */

export type SearchFilterKey = 'Courses' | 'Blog' | 'Images' | 'Drives';

export const SEARCH_FILTER_OPTIONS: readonly SearchFilterKey[] = [
  'Courses',
  'Blog',
  'Images',
  'Drives',
] as const;

export const COURSES_SUMMARY = {
  figures: [
    { label: 'Active', value: 24 },
    { label: 'Cohorts', value: 11 },
    { label: 'Drafts', value: 5 },
  ],
  chart: [
    { name: 'W1', count: 14 },
    { name: 'W2', count: 19 },
    { name: 'W3', count: 16 },
    { name: 'W4', count: 23 },
    { name: 'W5', count: 21 },
    { name: 'W6', count: 26 },
    { name: 'W7', count: 24 },
    { name: 'W8', count: 29 },
  ],
};

export const BLOG_VISITS_SUMMARY = {
  average: '2,840',
  minimum: '1,420',
  maximum: '4,610',
  todayKey: 'Tue',
  chart: [
    { day: 'Thu', visits: 2140 },
    { day: 'Fri', visits: 2890 },
    { day: 'Sat', visits: 1420 },
    { day: 'Sun', visits: 1960 },
    { day: 'Mon', visits: 3580 },
    { day: 'Tue', visits: 4610 },
    { day: 'Wed', visits: 3280 },
  ],
};

export const PLACEMENT_DRIVES_SUMMARY = [
  { label: 'Upcoming', value: 6 },
  { label: 'Ongoing', value: 2 },
  { label: 'Completed', value: 18 },
] as const;

export const CAROUSEL_IMAGES_SUMMARY = [
  { label: 'Live', value: 8 },
  { label: 'Draft', value: 3 },
  { label: 'Hidden', value: 4 },
] as const;

export type PostRangeFilter = 'Today' | 'This week' | 'All';

export type PastelKey = 'yellow' | 'pink' | 'olive' | 'blue';

export interface RecentBlogPost {
  id: string;
  title: string;
  category: string;
  time: string;
  range: PostRangeFilter[];
  author: string;
  date: string;
  tags: string[];
  summary: string;
  iconBg: PastelKey;
  iconKind: 'code' | 'cpu' | 'sparkles' | 'layers' | 'terminal';
}

export const RECENT_BLOG_POSTS: RecentBlogPost[] = [
  {
    id: 'post-1',
    title: 'Getting Started with FastAPI & Async Workers',
    category: 'Backend',
    time: '09:30 AM',
    range: ['Today', 'This week', 'All'],
    author: 'Rohan Malhotra',
    date: 'Dec 22, 2026',
    tags: ['Python', 'APIs', 'Backend'],
    summary:
      'A practical walkthrough covering async endpoints, background task queues, and structured error handling for Netmax full-stack learners preparing for production backend interviews.',
    iconBg: 'yellow',
    iconKind: 'code',
  },
  {
    id: 'post-2',
    title: 'Building Responsive Grids Without Layout Shift',
    category: 'Frontend',
    time: '11:15 AM',
    range: ['Today', 'This week', 'All'],
    author: 'Simran Kaur',
    date: 'Dec 22, 2026',
    tags: ['CSS', 'Tailwind', 'UI'],
    summary:
      'Covers aspect-ratio containers, fluid clamp typography, and predictable skeleton sizing so student portfolio projects stay steady across mobile and desktop viewports.',
    iconBg: 'blue',
    iconKind: 'layers',
  },
  {
    id: 'post-3',
    title: 'Preparing for Technical Screening Rounds in 2027',
    category: 'Careers',
    time: '02:00 PM',
    range: ['Today', 'This week', 'All'],
    author: 'Ananya Verma',
    date: 'Dec 22, 2026',
    tags: ['Placements', 'Interviews', 'Roadmap'],
    summary:
      'Summarises recurring system design prompts, SQL query patterns, and communication habits gathered from recent campus placement panels with hiring engineers.',
    iconBg: 'olive',
    iconKind: 'terminal',
  },
  {
    id: 'post-4',
    title: 'Practical Docker Compose Setups for Local Dev',
    category: 'DevOps',
    time: 'Dec 20',
    range: ['This week', 'All'],
    author: 'Kabir Sharma',
    date: 'Dec 20, 2026',
    tags: ['Docker', 'DevOps', 'Containers'],
    summary:
      'Walks through multi-service local environments with health checks, named volumes, and environment layering used in our cloud engineering track.',
    iconBg: 'pink',
    iconKind: 'cpu',
  },
  {
    id: 'post-5',
    title: 'Portfolio Case Studies That Recruiters Actually Read',
    category: 'Design',
    time: 'Dec 18',
    range: ['All'],
    author: 'Meera Nair',
    date: 'Dec 18, 2026',
    tags: ['Portfolio', 'Product', 'Writing'],
    summary:
      'How to trim boilerplate project descriptions down to clear constraints, architectural decisions, and measurable outcomes in under three minutes of reading time.',
    iconBg: 'yellow',
    iconKind: 'sparkles',
  },
];

export interface DriveScheduleEvent {
  id: string;
  title: string;
  company: string;
  location: string;
  startHour: number; // decimal hours, e.g. 9.5 = 09:30
  endHour: number;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  color: PastelKey;
  dayOffset: number; // 0 = today
}

export const INITIAL_DRIVE_EVENTS: DriveScheduleEvent[] = [
  {
    id: 'drive-1',
    title: 'Frontend Engineering Screening',
    company: 'Infosys Finacle',
    location: 'Lab 2 · On-campus',
    startHour: 9,
    endHour: 10.5,
    status: 'Completed',
    color: 'blue',
    dayOffset: 0,
  },
  {
    id: 'drive-2',
    title: 'Cloud & DevOps Technical Panel',
    company: 'Nagarro',
    location: 'Seminar Hall B',
    startHour: 11.25,
    endHour: 12.75,
    status: 'Ongoing',
    color: 'yellow',
    dayOffset: 0,
  },
  {
    id: 'drive-3',
    title: 'Full-Stack HR & Offer Briefing',
    company: 'Zscaler Campus',
    location: 'Hybrid · Room 401',
    startHour: 14,
    endHour: 15.5,
    status: 'Upcoming',
    color: 'olive',
    dayOffset: 0,
  },
  {
    id: 'drive-4',
    title: 'Data Analytics Assessment',
    company: 'Deloitte India',
    location: 'Lab 1 · On-campus',
    startHour: 10,
    endHour: 11.5,
    status: 'Upcoming',
    color: 'pink',
    dayOffset: 1,
  },
  {
    id: 'drive-5',
    title: 'Python Backend Interviews',
    company: 'Tech Mahindra',
    location: 'Room 302 · On-campus',
    startHour: 13.5,
    endHour: 15,
    status: 'Upcoming',
    color: 'blue',
    dayOffset: 2,
  },
];

export const OVERVIEW_SUMMARY_LINE =
  'Track courses, blog traffic, carousel assets, and campus placement drives.';
