import type { Course } from '@/types/course'

const slug = 'mysql-training-chandigarh'

export const mysql = {
  slug,
  status: 'published',
  meta: {
    title: 'MySQL Training in Chandigarh | SQL Projects | Netmax',
    description: 'MySQL training in Chandigarh covering SQL queries, joins, indexing and database design, with hands-on practice, a certificate and a free demo class. Call 8699644644.',
    timeRequired: 'P1M', // TODO confirm with Netmax: the page also lists six weeks and FAQ options of 45 days or four months.
    // TODO confirm with Netmax: the live og:image URL could not be extracted from the accessible page text; use the approved source image when supplied.
  },
  card: {
    category: 'Development',
    title: 'MySQL',
    durationLabel: '1 Month',
    modulesLabel: '6 topic groups', // TODO confirm with Netmax: the page says 13 modules but exposes six topic-group headings.
    modeLabel: 'Online / Offline',
    blurb: 'Learn SQL queries, joins, indexing, stored procedures and database design with hands-on practice and a certificate.',
    image: '/placeholder.svg', // TODO replace with the live og:image / approved MySQL course artwork.
    imageAlt: 'MySQL database illustration for the Netmax course',
    rating: 4.8, // TODO confirm with Netmax: the source page rating may not be course-specific.
  },
  hero: {
    eyebrow: 'SQL · Joins · Indexing · Database Design',
    h1: 'MySQL Training in Chandigarh',
    accent: 'MySQL',
    tagline: 'Hands-on practice · Online and offline · Sector 34A campus',
    intro: 'Join Netmax Technologies for industry-focused MySQL training in Chandigarh and gain hands-on experience with real-world projects. The expert-led course is designed for beginners and professionals aiming to build skills in data and web development, from SQL basics to advanced database management.',
    rating: { score: 4.8, count: 244, courseSpecific: false },
    rotatingRoles: ['Database Administrator', 'Backend Developer', 'Data Analyst', 'MySQL Developer'],
    floatingChips: ['MySQL', 'SQL', 'Joins', 'Indexing', 'Triggers', 'Stored Procedures'],
  },
  facts: [
    { icon: 'layers', value: '6 topic groups', label: 'Earn a certificate of completion' }, // TODO confirm with Netmax: source says 13 modules but lists six topic headings.
    { icon: 'graduation', value: 'Beginner level', label: 'No coding experience required; basic computer and internet familiarity helps' },
    { icon: 'clock', value: '1 month', label: '1.5 hours of class a day' }, // TODO confirm with Netmax: source also says six weeks and 45 days or four months.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes' },
  ],
  overview: {
    heading: 'MySQL training overview',
    paragraphs: [
      'Netmax Technologies offers MySQL training in Chandigarh for beginners and professionals. The page lists a one-month schedule with 1.5 hours of class a day, flexible timings and online or offline classes.',
      'The course moves from database concepts, MySQL installation and basic SQL commands to complex joins, subqueries, indexing, views, triggers, stored procedures, functions, transactions, security, backup and recovery, normalisation and database design. The published topic list also includes building a full-featured database system and working through real-time case studies and problem solving.',
    ],
  },
  whatYouLearn: [
    'Understand database concepts, install and set up MySQL, and use basic SQL commands, data types and operators.',
    'Write complex joins and subqueries.',
    'Work with indexing, performance tuning, views and triggers.',
    'Apply query optimisation techniques and MySQL security best practices.',
    'Manage user privileges and roles, and work with backup and recovery.',
    'Write and execute stored procedures, create reusable functions, handle errors, debug and manage transactions.',
    'Apply normalisation techniques, read ER diagrams and design efficient databases.',
    'Build a full-featured database system and work through real-time case studies and problem solving.',
  ],
  learnHeading: 'What you will learn',
  includesHeading: 'This course includes',
  includes: ['Certificate of completion'], // TODO confirm with Netmax: the other Udemy-style hours, exercise and article counts are intentionally excluded.
  syllabusHeading: 'MySQL syllabus',
  syllabus: {
    // TODO confirm with Netmax: the source advertises 13 modules but the live syllabus exposes six topic-group headings, not 13 numbered module headings.
    groups: [{
      title: 'MySQL course topics',
      modules: [
        { title: '1. Fundamentals of MySQL', topics: ['Understanding databases', 'Installation and setup of MySQL', 'Basic SQL commands', 'Data types and operators'] },
        { title: '2. Advanced SQL queries', topics: ['Complex joins and subqueries', 'Indexing and performance tuning', 'Views', 'Triggers'] },
        { title: '3. Database security and administration', topics: ['User privileges and roles', 'Backup and recovery', 'Query optimisation techniques for performance', 'Security best practices in MySQL'] },
        { title: '4. Stored procedures and functions', topics: ['Writing and executing stored procedures', 'Creating reusable functions', 'Error handling and debugging techniques', 'Managing transactions'] },
        { title: '5. Database design and management', topics: ['Normalisation techniques', 'ER diagrams', 'Designing efficient databases'] },
        { title: '6. Hands-on projects', topics: ['Building a full-featured database system', 'Real-time case studies and problem solving'] },
      ],
    }],
  },
  tools: {
    heading: 'Database tools',
    groups: [{ label: 'Used in class', items: [{ name: 'MySQL', icon: 'mysql' }] }],
  }, // TODO ask Netmax to confirm the complete tools list; MySQL Workbench is not named on this source page.
  features: [
    'Latest syllabus',
    'Practical training', // TODO confirm with Netmax: the source says “100% practicals”; use this neutral wording until substantiated.
    'Certificate of completion',
  ],
  // TODO confirm with Netmax: approve the complete rewritten block; cards below are restricted to claims/topics on the MySQL source page.
  whyChoose: {
    heading: 'Why choose Netmax for MySQL training in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional trainers', text: 'Learn from trainers who are professionals in the field with years of experience.' },
      { icon: 'award', title: 'Certificate of completion', text: 'Receive a Netmax certificate after you complete the course successfully.' },
      { icon: 'calendar', title: 'Flexible learning, online or offline', text: 'Join in class at our Sector 34A campus or attend online, with flexible timing.' },
      { icon: 'code', title: 'Hands-on practice', text: 'Practise SQL queries, procedures and triggers, and work towards building a full-featured database system.' },
      { icon: 'layers', title: 'Updated curriculum', text: 'The syllabus covers joins, indexing, transactions, security and database design.' },
      { icon: 'wallet', title: 'Clear fees', text: 'Call +91 8699644644 for the latest fee. Netmax occasionally offers discounts, and you can book a free demo class first.' },
      { icon: 'live', title: 'Live expert sessions', text: 'Ask questions during class and get one-to-one help through mentorship sessions.' },
      { icon: 'briefcase', title: 'Career support', text: 'Get help with resume building, interview preparation and placement assistance through the institute’s industry network.' },
    ],
  },
  whoIsFor: {
    heading: 'Who is this programme for?',
    items: [
      { icon: 'graduation', label: 'Graduates', text: 'B.Tech, BCA or BBA graduates who want database skills.' },
      { icon: 'graduation', label: 'Postgraduates', text: 'M.Tech or MCA graduates who want practical database skills.' },
      { icon: 'briefcase', label: 'Working professionals', text: 'Professionals who want to add MySQL and SQL to their skills.' },
      { icon: 'target', label: 'Students planning to study abroad', text: 'Students who wish to pursue higher studies abroad can also benefit from the course.' },
    ],
    trial: { heading: 'Want to try before you join?', text: 'Book a free demo class. Call +91 8699644644.' },
  },
  outcomes: {
    heading: 'Roles you can apply for',
    roles: ['Database Administrator', 'Backend Developer', 'Data Analyst', 'MySQL Developer', 'Software Developer'],
  },
  careerAssistance: {
    heading: 'Career assistance',
    items: ['Placement support', 'Professional resume help', 'LinkedIn and profile optimisation', 'Interview readiness training'],
    text: 'We help with your resume and LinkedIn profile, prepare you for interviews and support your job search through our network of industry partners. We do not promise a job or a salary.',
  }, // TODO confirm with Netmax: the source advertises placement assistance and resume/interview support but does not detail these exact service deliverables.
  certification: {
    heading: 'MySQL certification in Chandigarh',
    benefits: [
      { title: 'Certify your skills', text: 'Receive a Netmax certificate after successfully completing the course.' },
      { title: 'Stand out from the competition', text: 'Add your course completion certificate to your CV and professional profile.' },
      { title: 'Advance in your career', text: 'Use the certificate to show employers that you have completed MySQL training.' },
    ],
    image: '/courses/mysql-training-chandigarh/certificate.jpg', // TODO replace with the approved course certificate image.
  },
  galleryHeading: 'Learning and events at Netmax',
  // TODO confirm real captions and replace these placeholders with approved photographs from the live gallery.
  gallery: [
    { src: '/courses/mysql-training-chandigarh/gallery-1.jpg', alt: 'Seminar with students' },
    { src: '/courses/mysql-training-chandigarh/gallery-2.jpg', alt: 'Classroom training session' },
    { src: '/courses/mysql-training-chandigarh/gallery-3.jpg', alt: 'College students visiting the Netmax office' },
    { src: '/courses/mysql-training-chandigarh/gallery-4.jpg', alt: 'Web development classroom session' },
    { src: '/courses/mysql-training-chandigarh/gallery-5.jpg', alt: 'Students attending coding classes' },
    { src: '/courses/mysql-training-chandigarh/gallery-6.jpg', alt: 'Students attending a technology seminar' },
    { src: '/courses/mysql-training-chandigarh/gallery-7.jpg', alt: 'IT company placement drive' },
  ],
  faqHeading: 'Frequently asked questions about MySQL training',
  // TODO confirm with Netmax: category grouping is editorial; question wording follows the source FAQ.
  faqs: [
    { category: 'General Information', question: 'What is the duration of the MySQL training?', answer: 'The course is presented as a one-month programme with 1.5 hours of class a day. The source page also lists six weeks in its features and 45 days or four months in its FAQ, so please contact Netmax to confirm the current batch duration.' }, // TODO confirm with Netmax: page also says six weeks and FAQ says 45 days / four months.
    { category: 'General Information', question: 'What are the prerequisites for enrolling in the MySQL course?', answer: 'There are no particular requirements. A basic understanding of computers and the internet is helpful.' },
    { category: 'General Information', question: 'Is the course available online, or do I need to attend classes in person?', answer: 'Classes are available both in person and online. You can select the format that best meets your needs.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the MySQL course?', answer: 'The course introduces database fundamentals, advanced database queries, security and optimisation. The published topics include joins, subqueries, indexing, views, triggers, stored procedures, functions, transactions, database design and hands-on case studies.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain during the course?', answer: 'The course topic list includes building a full-featured database system, real-time case studies and problem solving. The source FAQ’s reference to website strategies appears unrelated to MySQL and has not been carried over.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certificate upon completing the MySQL course?', answer: 'Yes. Netmax says you will receive a certificate from the institute after completing the course successfully.' },
    { category: 'Instructors and Support', question: 'Who are the instructors for the MySQL course?', answer: 'The source describes the instructors as professionals in the field with years of experience who bring practical knowledge and real-world insights to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'The source says you can communicate with teachers and other students through one-to-one mentorship sessions.' },
    { category: 'Enrollment and Admission', question: 'How do I enrol in MySQL training in Chandigarh?', answer: 'You can register by completing the online registration form on the Netmax website or by visiting the institute to complete the registration process.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'The source describes an application, a brief interview and payment of the course fee as the admission process.' }, // TODO confirm with Netmax: confirm that the interview step is still required.
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'Netmax occasionally offers discounts. Contact the admissions office for current details; the source does not name a scholarship programme.' }, // TODO confirm with Netmax: discounts are mentioned; no scholarship is named.
    { category: 'Post-Course Opportunities', question: 'What kind of job roles can I expect after completing the course?', answer: 'The source names database administrator, backend developer and data analyst roles. Its FAQ also names MySQL Developer and Software Developer. These are possible role areas, not guaranteed outcomes.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'The source says Netmax provides help with resume building, interview preparation and job placement assistance.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'Yes. Netmax says it offers job placement assistance through its network of industry partners. This is assistance, not a guarantee of a job.' },
  ],
  related: [
    'data-analytics-course-in-chandigarh',
    'python-training-in-chandigarh',
    'php-training-in-chandigarh',
    'java-training-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'data-science-training-in-chandigarh',
  ], // TODO confirm with Netmax: editorial ordering; only published courses are shown.
  downloads: { syllabusPdf: '/downloads/mysql-syllabus.pdf' },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
  showReviews: false,
  showPlacementLogos: false,
} satisfies Course
