import type { Course } from '@/types/course'

const slug = 'business-analytics-course-in-chandigarh'

export const businessAnalytics = {
  slug,
  status: 'published',
  meta: {
    title: 'Business Analytics Course in Chandigarh | Python, SQL | Netmax',
    description: 'Learn Python, SQL, statistics and dashboards for business decisions. Business analytics course in Chandigarh (Sector 34A) with a certificate. Free 2-day demo. Call 8699644644.',
    timeRequired: 'P4M', // TODO confirm with Netmax: the FAQ also mentions a 45-day batch.
  },
  card: {
    // TODO confirm with Netmax: AI & Data is the closest existing supported category.
    category: 'AI & Data',
    title: 'Business Analytics',
    durationLabel: '4 Months', // TODO confirm with Netmax: the FAQ also says 45 days.
    modulesLabel: '8 Modules',
    modeLabel: 'Offline / Online',
    blurb: 'Learn Python, SQL, statistics and dashboards to turn business data into decisions, with a certificate and placement support.',
    image: '/images/course-ai.png', // TODO replace with an approved Business Analytics course image.
    rating: 4.8,
  },
  hero: {
    eyebrow: 'Python · SQL · Statistics · Dashboards',
    h1: 'Business Analytics Course in Chandigarh',
    accent: 'Business Analytics',
    // TODO confirm with Netmax: 20+ years follows the site-wide since-2001 claim; ISO and practical training come from the feature list.
    tagline: '20+ years legacy · ISO certified · Sector 34A campus · 100% practical training',
    intro: 'At Netmax Technologies, our Business Analytics course in Chandigarh equips you to analyse and interpret data and gain insights for business decisions. From visualisation with Python libraries to predictive analytics and statistical modelling, it is designed for professionals and beginners alike.',
    rating: { score: 4.8, count: 868, courseSpecific: false }, // TODO confirm with Netmax: the same count appears on other Netmax pages.
    // No rotatingRoles: the source does not list roles for this course.
    floatingChips: ['Python', 'SQL', 'NumPy', 'Pandas', 'Matplotlib', 'Plotly'],
  },
  facts: [
    { icon: 'layers', value: '8 modules', label: 'Earn a certification that demonstrates your expertise' }, // TODO confirm with Netmax: count is from the eight syllabus headings.
    { icon: 'graduation', value: 'Beginner level', label: 'No previous coding experience required' },
    { icon: 'clock', value: '4 months', label: '1.5 hours/day class' }, // TODO confirm with Netmax: FAQ also mentions 45 days.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes available' },
    { icon: 'star', value: '4.8 out of 5', label: 'Rating shown on the source page' }, // TODO confirm with Netmax: verify this rating is course-specific.
  ],
  overview: {
    heading: 'Business analytics course overview',
    paragraphs: [
      'Business analytics lets you use data for strategic planning, performance analysis and informed decisions. The course covers data collection and preprocessing, databases, statistical analysis and advanced analytics, using SQL and Python to visualise a business and simulate future business cases.',
    ],
  },
  whatYouLearn: [
    'Python for business analysis',
    'Data preprocessing and exploratory data analysis',
    'Visualisation with Matplotlib, Seaborn, Plotly and Dash',
    'Dashboard creation with visualisation libraries',
    'SQL and relational database design',
    'Statistical analysis: hypothesis testing, ANOVA, correlation and regression',
    'Time series analysis and machine learning for business',
    'Text analytics, sentiment analysis and optimisation techniques',
  ],
  learnHeading: 'What you will learn',
  includesHeading: 'This course includes',
  // TODO confirm with Netmax: this Udemy-style list conflicts with the advertised live classes of 1.5 hours per day. Remove the block if these items do not apply.
  includes: [
    '73.5 hours on-demand video', // TODO confirm with Netmax.
    '62 coding exercises', // TODO confirm with Netmax.
    'Certificate of completion', // TODO confirm with Netmax.
    '60 articles', // TODO confirm with Netmax.
  ],
  syllabusHeading: 'Business Analytics course syllabus',
  // TODO confirm with Netmax: the source syllabus is a flat list. These three groups are editorial organisation; numbering follows the eight source headings.
  syllabus: {
    groups: [
      {
        title: 'Foundations & Python',
        modules: [
          {
            title: 'Introduction to Business Analytics',
            topics: [
              'Definition and scope of business analytics',
              'Importance of data-driven decision-making',
              'Overview of analytical techniques and tools',
            ],
          },
          {
            title: 'Foundations of Python for Business Analysis',
            topics: [
              'Introduction to Python programming language',
              'Data types, variables, and basic operations',
              'Control structures (loops, conditionals)',
              'Functions and modules',
            ],
          },
          {
            title: 'Data Manipulation and Analysis with Python',
            topics: [
              'Working with NumPy and Pandas libraries',
              'Data ingestion and preprocessing',
              'Data manipulation techniques (filtering, sorting, grouping)',
              'Exploratory data analysis (EDA)',
            ],
          },
          {
            title: 'Data Visualisation with Python',
            topics: [
              'Introduction to Matplotlib and Seaborn libraries',
              'Creating basic plots (line plots, bar charts, scatter plots)',
              'Advanced visualisation techniques (box plots, pair plots)',
              'Dashboard creation using visualisation libraries (Plotly, Dash)',
            ],
          },
        ],
      },
      {
        title: 'Databases',
        modules: [
          {
            title: 'Introduction to Databases',
            topics: [
              'Overview of database management systems (DBMS)',
              'Relational vs. non-relational databases',
              'Structured Query Language (SQL) basics',
            ],
          },
          {
            title: 'Working with Relational Databases',
            topics: [
              'Database design principles',
              'Creating and querying relational databases using SQL',
              'Data manipulation in SQL (INSERT, UPDATE, DELETE)',
            ],
          },
        ],
      },
      {
        title: 'Statistics & advanced analytics',
        modules: [
          {
            title: 'Statistical Analysis for Business',
            topics: [
              'Hypothesis testing and confidence intervals',
              'Analysis of variance (ANOVA) and chi-square tests',
              'Correlation and regression analysis',
            ],
          },
          {
            title: 'Advanced Topics in Business Analytics',
            topics: [
              'Time series analysis',
              'Machine learning for business analytics (classification, regression)',
              'Text analytics and sentiment analysis',
              'Optimisation techniques for decision support',
            ],
          },
        ],
      },
    ],
  },
  tools: {
    heading: 'Tools covered in the Business Analytics course',
    groups: [
      {
        label: 'Programming & analysis',
        items: [
          { name: 'Python', icon: 'python' },
          { name: 'NumPy', icon: 'numpy' },
          { name: 'Pandas', icon: 'pandas' },
        ],
      },
      {
        label: 'Visualisation',
        items: [
          { name: 'Matplotlib', icon: 'matplotlib' },
          { name: 'Seaborn', icon: 'matplotlib' },
          { name: 'Plotly', icon: 'matplotlib' },
          { name: 'Dash', icon: 'matplotlib' },
        ],
      },
      {
        label: 'Databases',
        items: [{ name: 'SQL', icon: 'api' }],
      },
    ],
  },
  features: [
    'Latest syllabus',
    'Free study material',
    'Live web hosting', // TODO confirm with Netmax: this shared feature may not apply to Business Analytics.
    '100% practicals', // TODO confirm with Netmax: verify how this is measured.
    'Certificate of completion',
    'Working on live projects', // TODO confirm with Netmax: the page does not describe specific project briefs.
    'Interview preparation',
    'ISO certified facility',
  ],
  // TODO confirm with Netmax: rewritten from the course syllabus and support claims; source cards contained Agentic AI template copy.
  whyChoose: {
    heading: 'Why choose Netmax for the Business Analytics course in Chandigarh',
    subheading: 'Build a foundation in Python, databases, visualisation and statistical analysis.',
    items: [
      { icon: 'mentor', title: 'Experienced instructors', text: 'The source describes instructors as professionals with years of experience who bring practical knowledge and real-world insights to the classroom.' },
      { icon: 'award', title: 'Course completion certificate', text: 'The source says learners receive a Netmax certificate after successfully completing the course.' },
      { icon: 'calendar', title: 'Online and classroom options', text: 'The source lists both in-person and online classes; confirm current batch availability with Netmax.' },
      { icon: 'code', title: 'Python data analysis', text: 'Study Python fundamentals, data manipulation and visualisation with Python libraries.' },
      { icon: 'layers', title: 'Database skills', text: 'Learn database concepts, relational database design and SQL queries.' },
      { icon: 'trending', title: 'Statistical methods', text: 'Explore hypothesis testing, ANOVA, correlation, regression and time series analysis.' },
      { icon: 'target', title: 'Beginner-friendly entry', text: 'The source labels the course beginner level and says previous coding experience is not required.' },
      { icon: 'briefcase', title: 'Career assistance', text: 'The source advertises resume, interview and job-placement assistance; these services do not guarantee employment.' },
    ],
  },
  whoIsFor: {
    heading: 'Who is this programme for?',
    subheading: 'The source describes the course as suitable for professionals and beginners alike.',
    items: [
      { icon: 'graduation', label: 'Beginners', text: 'The source says no previous coding experience is required.' },
      { icon: 'briefcase', label: 'Professionals', text: 'The programme is described as suitable for working professionals.' },
      { icon: 'target', label: 'Business-minded learners', text: 'The course focuses on using data for strategic planning, performance analysis and informed decisions.' },
    ],
    trial: {
      heading: 'Need free trial classes?',
      text: 'Call +91 8699644644 and ask about the two days of free demo classes.',
    },
  },
  careerAssistance: {
    heading: 'Career assistance',
    items: [
      '100% placement support', // TODO confirm with Netmax: this wording must not imply a guaranteed job.
      'Professional resume help',
      'LinkedIn & profile optimisation',
      'Interview readiness training',
    ],
    text: 'The source advertises placement assistance and company tie-ups in the Tricity. Assistance does not guarantee an interview, job offer or employment.',
  },
  certification: {
    heading: 'Business Analytics course certification',
    benefits: [
      { title: 'Earn a course certificate', text: 'The source describes a Netmax course completion certificate.' },
      { title: 'Add it to your profile', text: 'The source suggests adding the credential to your LinkedIn profile, resume or CV.' },
      { title: 'Share your achievement', text: 'The source says learners can share the credential on social media and in performance reviews.' },
    ],
    image: '/images/course-ai.png', // TODO replace generic image with the approved Business Analytics certificate artwork.
  },
  // TODO confirm with Netmax: this 2023 third-party forecast is not a current market measurement or a claim about Netmax outcomes.
  description: {
    heading: 'Why learn business analytics?',
    paragraphs: [
      'A report published by Future Market Insights on 26 May 2023 forecast that the global business intelligence market would grow from about US$28.2 billion in 2023 to about US$56.2 billion by 2033, at a projected compound annual growth rate of 7.1%. This is a third-party market forecast, not a measure of local hiring or a promise of employment outcomes.',
    ],
  },
  // TODO confirm with Netmax: duration, practical experience, and the original job-role FAQ contain inconsistent or copied template text.
  faqs: [
    { category: 'General Information', question: 'What is the duration of the Business Analytics course?', answer: 'The source page lists a four-month programme. Its FAQ also mentions a 45-day option. Contact Netmax to confirm whether both batches are currently available and which schedule applies.' },
    { category: 'General Information', question: 'What are the prerequisites for enrolling in the Business Analytics course?', answer: 'The source says there are no particular requirements. A basic understanding of computers and the internet is helpful, and previous coding experience is not required.' },
    { category: 'General Information', question: 'Is the course available online, or do I need to attend classes in person?', answer: 'The source lists both in-person and online classes. Contact Netmax to confirm current batch availability and timings.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What languages are covered in the Business Analytics course?', answer: 'The syllabus lists Python for programming and SQL for database queries. Contact Netmax to confirm whether any other languages are included.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the Business Analytics course?', answer: 'The published syllabus covers business analytics foundations, Python, NumPy, Pandas, data visualisation with Matplotlib, Seaborn, Plotly and Dash, databases and SQL, statistical analysis, time series analysis, machine learning, text analytics and optimisation techniques.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certification upon completing the course?', answer: 'The source says learners receive a certificate from Netmax after successfully completing the course. This is an institute-issued course completion certificate.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain during the course?', answer: 'The source FAQ refers to case studies, projects and assignments, but its wording appears to have been copied from another course. Ask Netmax to confirm the Business Analytics practical exercises and project briefs.' },
    { category: 'Instructors and Support', question: 'Who are the instructors for the course?', answer: 'The source describes instructors as professionals in the field with years of experience who bring practical knowledge and real-world insights to the classroom. Contact Netmax for current faculty details.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'The source says learners can communicate with teachers and other students through one-to-one mentorship sessions. Confirm the current support arrangements with Netmax.' },
    { category: 'Enrollment and Admission', question: 'How do I enrol in the Business Analytics course?', answer: 'The source says you can complete the online registration form on the Netmax website or visit the institute to register in person.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'The source describes an application, a brief interview and course-fee payment as part of admission. Confirm the current process with Netmax.' },
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'The source mentions occasional discounts but does not name a scholarship programme. Contact the admissions office for current offers.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'The source advertises resume review, interview preparation and job assistance. These are support services, not a guarantee of employment.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'The source says Netmax offers job-placement assistance through its network of industry partners. Contact Netmax for details of current support and partner availability.' },
  ],
  faqHeading: 'Business Analytics course: frequently asked questions',
  galleryHeading: 'Learning and events at Netmax',
  // TODO ask Netmax for approved Business Analytics class photographs. These existing site images are contextual training/event photos, not verified Business Analytics batch photos.
  gallery: [
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/10/Data-Science-Training-in-Chandigarh.jpeg', alt: 'Instructor teaching data science concepts in a classroom' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/Datascience-training-lab.jpeg', alt: 'Data science training lab at Netmax' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/Data-analytics-students-training.jpeg', alt: 'Students in a data analytics training session at Netmax' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/seminar-workspace-with-students.jpeg', alt: 'Students attending a technology seminar at Netmax' },
    { src: '/images/award-tiecon.png', alt: 'Netmax students and team at a technology event' },
  ],
  showReviews: false, // TODO ask Netmax for verified Business Analytics student reviews; the source widget is not course-specific.
  showPlacementLogos: false, // The source does not name placement companies or provide approved logos.
  related: [
    'data-science-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'python-training-in-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'devops-certification-training-course-in-chandigarh',
  ],
  downloads: {
    syllabusPdf: '/downloads/business-analytics-syllabus.pdf',
    // TODO ask Netmax whether to supply an interview-questions PDF; the shared LeadCard hides that button when no approved PDF path is configured.
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' }, // TODO confirm with Netmax: use the shared site number; the legacy advisor number is inconsistently formatted.
} satisfies Course
