import type { Course } from '@/types/course'

const slug = 'php-training-in-chandigarh'
const photo = (n: number) => '/courses/' + slug + '/gallery-' + n + '.jpg'

export const php = {
  slug,
  status: 'published',
  meta: {
    title: 'PHP Training in Chandigarh | Core PHP & Laravel | Netmax',
    description:
      'Learn PHP, MySQL and Laravel with hands-on projects and expert guidance. Beginner-friendly PHP training in Chandigarh at Netmax. Book a demo.',
    // TODO confirm with Netmax: rewritten from the source og:description; the original long meta description is keyword-stuffed.
  },
  card: {
    category: 'Development',
    title: 'PHP Training',
    durationLabel: '4 Months', // TODO confirm with Netmax: the FAQ says 45 days to 3 months.
    modulesLabel: '22+ Modules', // TODO confirm with Netmax: the syllabus below has 23 modules; the source header says "22+".
    modeLabel: 'Offline / Online',
    blurb:
      'Learn core PHP, MySQL and the Laravel framework, from HTML, CSS and JavaScript basics to payment gateways, admin panels and user login systems.',
    image: '/courses/php-training-in-chandigarh/card.jpg', // TODO confirm with Netmax: placeholder path; supply the real course card image.
    rating: 4.8,
  },
  hero: {
    eyebrow: 'Core PHP · Laravel · Chandigarh',
    h1: 'PHP Training in Chandigarh',
    accent: 'PHP',
    intro: [
      'Our PHP Training in Chandigarh at Netmax Technologies offers in-depth learning of PHP. Whether you are a beginner or looking to enhance your development skills, this course is designed to equip you with the expertise to build dynamic websites and applications. Learn to create great-looking websites with PHP, the Laravel framework and WordPress.',
      'PHP powers over 75 percent of the web. The course covers core PHP, object-oriented programming, MySQL database handling and full project deployment. By the end, you have working websites in your portfolio and skills that hiring managers in Chandigarh actually look for.',
    ],
    // TODO confirm with Netmax: WordPress is promised here but the syllabus has no WordPress or CMS module.
    // TODO confirm with Netmax: the "75 percent" figure is unsourced on the source page; confirm it or soften it. The syllabus also has no deployment module.
    rating: { score: 4.8, count: 868 },
    rotatingRoles: ['PHP Developer', 'Backend Developer', 'Frontend Developer', 'Software Engineer'],
    // TODO confirm with Netmax: this career list differs from the FAQ's PHP Developer, Web Designer, WordPress Developer and Laravel Developer roles.
    floatingChips: ['PHP', 'Laravel', 'MySQL', 'XAMPP', 'JavaScript', 'Bootstrap'],
  },
  facts: [
    { icon: 'layers', value: '22+ modules series', label: 'Earn a certification that demonstrates your expertise' }, // TODO confirm with Netmax: the syllabus below has 23 modules.
    { icon: 'graduation', value: 'Beginner level', label: 'No previous experience with coding is required' },
    { icon: 'clock', value: '4 months', label: '1.5 hours/day class' }, // TODO confirm with Netmax: the FAQ says 45 days to 3 months.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes available' },
    { icon: 'star', value: '4.8', label: 'Rated out of 5' },
  ],
  overview: {
    heading: 'Master PHP Development with Netmax Technologies',
    paragraphs: [
      'In the ever-evolving digital landscape, web development skills are crucial to success. Among the many programming languages, PHP stands out as a powerful, versatile and widely adopted choice for creating dynamic, data-driven websites. At Netmax Technologies, we understand the importance of staying ahead in this rapidly changing field, which is why we offer comprehensive PHP training in Chandigarh, tailored to help you unlock your web development prowess.',
    ],
    demand: {
      heading: 'What is the future scope of PHP training?',
      paragraphs: [
        'The future scope of PHP training in Chandigarh is bright and promising, as PHP remains one of the most popular server-side scripting languages used for web development. With its open-source nature and robust community support, PHP continues to be a preferred choice for building dynamic websites and web applications. As businesses and organisations increasingly shift to online platforms, the demand for skilled PHP developers is set to rise, offering a wide range of job opportunities.',
      ],
      // TODO confirm with Netmax: this forward-looking claim has no supporting figures; confirm the wording.
    },
  },
  whatYouLearn: [
    'Basics of web designing',
    'Hands-on with HTML, CSS and JavaScript',
    'Core PHP programming',
    'SQL database programming',
    'Projects using core PHP',
    'Working with a Content Management System',
    'Deploying websites',
    'Training on the latest frameworks',
    // TODO confirm with Netmax: the syllabus has no module for core PHP projects, CMS/WordPress or deployment; Laravel is the only framework listed.
  ],
  includes: [
    'Certification of completion',
    '60 articles',
    '73.5 hours of on-demand video',
    '62 coding exercises',
    // TODO confirm with Netmax: article, video and exercise counts look copied from a self-paced course listing and may not match live classroom training.
  ],
  // TODO confirm with Netmax: the source is a flat list; these four syllabus groups are an editorial grouping that preserves its original module order.
  // TODO confirm with Netmax: the source promises SQL database programming, core PHP projects, a CMS/WordPress, deployment, "the latest frameworks" and payment gateway integration. The syllabus has no CMS/WordPress, deployment or core PHP project module, no basic SQL/MySQL setup module (it starts at subqueries and joins), only PayPal and Paytm as payment topics, and Laravel as its only framework. Do not invent missing modules.
  syllabus: {
    groups: [
      {
        title: 'Web foundations',
        modules: [
          {
            title: 'Fundamentals of designing',
            topics: [
              'Designing for the web',
              'Overview of the designing process',
              'Understanding colour models',
              'Image formats and their differences',
            ],
          },
          {
            title: 'Introduction to the web',
            topics: [
              'Introduction to web technologies',
              'Domains and hosting',
              'Web layouts and the grid system',
            ],
          },
          {
            title: 'HTML basics: tags',
            topics: [
              'What is a markup language',
              'Basic structure of HTML',
              'Difference between HTML and XHTML',
              'Head section and elements of the head section',
            ],
          },
          {
            title: 'Forms',
            topics: [
              'Form tag',
              'Attributes of the form',
              'POST and GET methods',
              'Fieldset and legend',
              'Text input and text area',
              'Checkbox and radio button',
              'Dropdown, list and optgroup',
              'File upload and hidden fields',
            ],
          },
          {
            title: 'CSS properties',
            topics: [
              'Introduction to Cascading Style Sheets',
              'Types of CSS',
              'Inline CSS',
              'Internal CSS',
              'External CSS',
            ],
          },
          {
            title: 'Bootstrap components',
            topics: [
              'Cards',
              'Dropdown & toggle',
              'List group',
              'Media object',
              'Inputs & buttons',
              'Pagination',
              'Scroll spy',
              'Progress bars & spinners',
              'Carousel & modals',
            ],
            // TODO confirm with Netmax: the source text is cut off at "Dropdown & Togg"; "toggle" is the likely completion.
          },
          {
            title: 'JavaScript',
            topics: [
              'Introduction to client-side scripting',
              'Introduction to JavaScript',
              'JavaScript types',
              'Variables in JS',
              'Operators in JS',
              'Conditional statements',
              'JavaScript loops',
              'JS popup boxes',
              'JS events',
            ],
          },
          {
            title: 'jQuery',
            topics: [
              'Introduction to jQuery',
              'jQuery selectors',
              'Add/remove classes',
              'Hide/show functions',
              'jQuery events',
              'jQuery traversing',
              'jQuery animate',
              'Create an accordion',
              'Create tabs & dropdown navigation',
              'Popup modal',
            ],
          },
        ],
      },
      {
        title: 'Core PHP',
        modules: [
          {
            title: 'Introduction to PHP',
            topics: [
              'PHP statements and whitespace',
              'PHP functions',
              'Variable types (identifiers)',
              'Type juggling and casting',
            ],
          },
          {
            title: 'Flow control',
            topics: [
              'if / if-else',
              'Simple if condition',
              'Loops: while, do-while, for',
              'break and continue',
            ],
          },
          {
            title: 'Arrays',
            topics: [
              'Indexed arrays',
              'Initializing arrays',
              'Appending to an array',
              'Reading from arrays',
              'Looping through arrays',
              'Exercise: working with indexed arrays',
              'Associative arrays',
              'Initializing associative arrays',
              'Reading from associative arrays',
              'Looping through associative arrays',
            ],
          },
          {
            title: 'String manipulation',
            topics: [
              'Formatting strings',
              'Concatenation',
              'String manipulation functions',
              // TODO confirm with Netmax: the source repeats "Manipulation Functions" as a fourth topic; it is kept once here unless Netmax confirms another topic was intended.
            ],
          },
        ],
      },
      {
        title: 'Data, sessions & OOP',
        modules: [
          {
            title: 'Subqueries, joins and unions',
            topics: [
              'Subqueries',
              'Table aliases',
              'Multi-table joins',
              'Outer joins',
              'UNION, UNION ALL and rules',
            ],
          },
          {
            title: 'Managing data',
            topics: [
              'Querying a database',
              'MySQL overview',
              'MySQL methods and properties',
              'Inserting and updating records',
              'MySQL prepared statements',
            ],
            // TODO confirm with Netmax: the source writes "Mysql()" and "Mysql Methods"; old mysql_ functions were removed in PHP 7. Confirm whether MySQLi or PDO is intended; do not silently rename the topics.
          },
          {
            title: 'Authentication with PHP and SQL',
            topics: [
              'The registration process',
              'Passwords and passphrases',
              'Registration with token',
              'Sessions',
              'Session variables',
              'Cookies',
              '$_REQUEST variables',
            ],
          },
          {
            title: 'Regular expressions',
            topics: [
              'Perl-compatible regular expression functions',
              'Regular expression tester',
              'Regular expression syntax',
              'Start and end ( ^ $ )',
              'Number of occurrences ( ? + * {} )',
              'Common characters ( . \\d \\D \\w \\W \\s \\S )',
            ],
          },
          {
            title: 'Session control and cookies',
            topics: [
              'Sessions',
              'Configuring sessions',
              'Session functions',
              'Cookies',
            ],
          },
          {
            title: 'Classes and objects',
            topics: [
              'Creating an object',
              'Object properties',
              'Object methods',
              'Object constructors and destructors',
              'Class constants',
              'Static methods',
              'Class inheritance',
              'Abstract classes',
              'Implementing interfaces',
              'Object serialization',
            ],
          },
        ],
      },
      {
        title: 'Payments, Laravel & projects',
        modules: [
          {
            title: 'Payment gateway',
            topics: ['PayPal', 'Paytm'],
            // TODO confirm with Netmax: the source lists only two provider names and no payment integration steps.
          },
          {
            title: 'Introduction to Laravel',
            topics: [
              'Introduction to the Laravel PHP framework',
              'Installing Laravel',
              'Artisan CLI (command-line interface)',
              'Laravel directory structure',
            ],
          },
          {
            title: 'Admin panel',
            topics: [
              'Admin panel setup',
              'Introduction',
              'Setting up the admin panel using a Bootstrap theme',
              'Creating the admin login',
              'Creating an admin authentication system',
              'Encrypting and decrypting data',
            ],
          },
          {
            title: 'Forms & input',
            topics: [
              'Creating a contact-us form',
              'Validating user input',
              'Sending email',
              'Creating a file uploader',
              'Validating a file uploader',
              'Creating a custom error message',
            ],
          },
          {
            title: 'Registration & login',
            topics: [
              'Creating a registration and user login form',
              'Using Artisan commands to create the built-in user registration and login system',
              'Authenticating your application',
              'Adding custom fields to the registration form',
              'Creating a user profile page',
            ],
            // TODO confirm with Netmax: modules 21–23 follow the Laravel introduction and module 23 mentions Artisan; confirm that all three are Laravel-based.
          },
        ],
      },
    ],
  },
  tools: {
    intro: 'Learn PHP programming with the latest tools in our course.',
    // TODO confirm with Netmax: the two tool groups are an editorial grouping; the source image shows only these four logos.
    groups: [
      {
        label: 'Language & framework',
        items: [
          { name: 'PHP', icon: 'api' },
          { name: 'Laravel', icon: 'api' },
        ],
      },
      {
        label: 'Database & server',
        items: [
          { name: 'MySQL', icon: 'mysql' },
          { name: 'XAMPP', icon: 'api' },
        ],
      },
    ],
  },
  features: [
    'Latest syllabus',
    'Free study material',
    'Live web hosting',
    '100% practicals',
    'Certificate of completion',
    'Working on live projects',
    'Interview preparation',
    'ISO certified facility',
  ],
  // TODO confirm with Netmax: the source cards were copied from Business Analytics; these PHP-specific versions are rewritten.
  whyChoose: {
    heading: 'Why choose Netmax for PHP training in Chandigarh',
    subheading: 'Invest in your future today and enrol in our PHP training program in Chandigarh.',
    items: [
      { icon: 'mentor', title: 'Professional Mentors', text: 'Learn PHP from mentors who build and ship real web applications.' },
      { icon: 'award', title: 'Prepare for Certification', text: 'Practice, assignments and expert support to earn your Netmax certificate.' },
      { icon: 'calendar', title: 'Flexible learning, online / offline', text: 'Flexible batch options for students and working learners.' },
      { icon: 'code', title: '100% practical training', text: 'Build real PHP projects, from HTML and CSS basics to Laravel admin panels and login systems.' },
      { icon: 'refresh', title: 'Latest curriculum', text: 'Core PHP, MySQL and Laravel aligned with current hiring needs.' },
      { icon: 'wallet', title: 'Affordable fees', text: 'Job-focused modules at affordable pricing.' },
      { icon: 'live', title: 'Live expert session', text: 'Join live sessions to clear doubts and see real PHP workflows.' },
      { icon: 'sparkles', title: 'AI-driven learning', text: 'Use AI tools responsibly to learn and practise faster.' },
    ],
  },
  // TODO confirm with Netmax: these PHP audience cards are rewritten from the source's "Who can learn" list; the original cards were copied from Data Science and contradicted the beginner-level claim.
  whoIsFor: {
    heading: 'Who is this program for?',
    items: [
      { icon: 'graduation', label: 'Education', text: 'Students who have completed 10+2, and graduates in BA, B.Com, M.Com, B.Tech, BCA or MCA.' },
      { icon: 'briefcase', label: 'Work experience', text: 'No coding experience needed; working professionals are welcome.' },
      { icon: 'trending', label: 'Career stage', text: 'Beginners and professionals who want to become PHP developers, plus small business owners and product managers.' },
      { icon: 'target', label: 'Aspirations', text: 'Anyone who wants to build dynamic websites, start a career in PHP development or launch an IT business.' },
    ],
    trial: {
      heading: 'Need free trial classes?',
      text: 'Call us on +91 8699644644 and take your 2 days free demo classes.',
    },
  },
  careerAssistance: {
    heading: 'Netmax Technologies placement success',
    items: [
      'Resume building',
      'Interview preparation',
      'Job placement assistance',
    ],
    text: 'We at Netmax Technologies provide job assistance and most of our students have secured jobs in various companies. We have tie-ups with many companies in the Tricity.',
    // TODO ask Netmax for the partner-company logos mentioned by the source; do not invent company names.
  },
  certification: {
    heading: 'Certification after course completion',
    benefits: [
      { title: 'Certify your skills', text: "Netmax's industry-oriented certificate validates the practical skills you gain during training." },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead.' },
      { title: 'Advance in your career', text: 'Share your certification with employers to highlight your capabilities and job-ready proficiency.' },
    ],
    image: '/courses/php-training-in-chandigarh/certificate.jpg', // TODO confirm with Netmax: placeholder path; supply the real certificate image.
  },
  outcomes: {
    heading: 'Career opportunities after PHP training',
    roles: ['PHP Developer', 'Backend Developer', 'Frontend Developer', 'Software Engineer'],
    rolesNote: 'Completing a PHP course opens up numerous career paths in the ever-evolving tech industry.',
    // TODO confirm with Netmax: the FAQ lists PHP Developer, Web Designer, WordPress Developer and Laravel Developer instead; WordPress is not in the syllabus.
  },
  // TODO ask Netmax for real student reviews: the source page's course-specific review widget is empty.
  // TODO confirm with Netmax: source spells the event TECON/Ticon; verify whether TiEcon is the official name.
  // TODO confirm with Netmax: gallery photos are placeholders; supply the real images. The source has two Teacher's Day entries; only one is retained unless Netmax supplies two distinct photos.
  gallery: [
    { src: photo(1), alt: 'TiEcon Best Professional Team at Hackathon award' },
    { src: photo(2), alt: 'Seminar workspace with students' },
    { src: photo(3), alt: 'TiEcon corporate event training session' },
    { src: photo(4), alt: 'Java and Angular batch (6 weeks & 6 months industrial training)' },
    { src: photo(5), alt: 'Colleagues discussion at a Java training seminar' },
    { src: photo(6), alt: "Teacher's Day celebration at Netmax Technologies" },
    { src: photo(7), alt: 'Python training lab group' },
    { src: photo(8), alt: 'Tech seminar event' },
    { src: photo(9), alt: 'Live conference seminar attendance' },
    { src: photo(10), alt: 'Award ceremony with students' },
    { src: photo(11), alt: 'Full stack certification: students receiving completion certificates' },
    { src: photo(12), alt: 'Data science training lab' },
    { src: photo(13), alt: 'Seminar by Jagdeep Singh at Chitkara University' },
    { src: photo(14), alt: 'CCNA training lab' },
    { src: photo(15), alt: 'Basic computer training program' },
    { src: photo(16), alt: 'Data analytics students training' },
    { src: photo(17), alt: 'Data science certification completion' },
    { src: photo(18), alt: 'Java training certification' },
    { src: photo(19), alt: 'Data analytics and business analytics certificate given to a student' },
    { src: photo(20), alt: 'Course completion certificate' },
    { src: photo(21), alt: 'Industrial training for college students' },
  ],
  description: {
    heading: 'PHP Course Details',
    paragraphs: [
      'Our PHP training program in Chandigarh is designed to cater to learners of all levels, from complete beginners to experienced developers seeking to enhance their skills. Whether you are a student, a working professional or an entrepreneur, our curriculum will empower you to harness the full potential of PHP and create robust, scalable and secure web applications.',
    ],
  },
  faqs: [
    // TODO confirm with Netmax: this answer says 45 days and 3 months, while the course header and facts say 4 months.
    { category: 'General Information', question: 'What is the duration of the PHP course?', answer: 'The course is available for both 45 days and 3 months, including 1.5 hours of classroom training and 1.5 hours of practical assignments.' },
    { category: 'General Information', question: 'What are the prerequisites for enrolling in the PHP course?', answer: 'There are no particular requirements, though a basic understanding of computers and the internet is helpful.' },
    { category: 'General Information', question: 'Is the course available online, or do I need to attend in person?', answer: 'Classes are available both in person and online. Choose the format that suits you.' },
    // TODO confirm with Netmax: this answer is rewritten from the source's generic "details can be found on our website" response.
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the PHP course?', answer: 'HTML, CSS, Bootstrap, JavaScript and jQuery; core PHP including flow control, arrays, strings, regular expressions and object-oriented programming; MySQL queries, joins and data handling; authentication, sessions and cookies; payment gateways; and the Laravel framework with admin panels, forms and user login systems. See the full syllabus above.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certification upon completing the course?', answer: 'Yes, you will receive a certification from our institute after completing the course successfully.' },
    // TODO confirm with Netmax: this answer is rewritten; the source mentioned "a range of website strategies and tools".
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain during the course?', answer: 'You will gain practical experience through case studies, real-world projects and assignments.' },
    { category: 'Instructors and Support', question: 'Who are the instructors for the course?', answer: 'Our instructors are industry professionals with years of experience who bring practical knowledge and real-world insight to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'You can interact with teachers and other students, including one-to-one mentorship sessions.' },
    { category: 'Enrollment and Admission', question: 'How do I enrol in the PHP course?', answer: 'Complete the online registration form on our website, or visit our institute to register in person.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'Complete an application, attend a brief interview and pay the course fee.' },
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'Yes, we occasionally offer discounts. Contact our admissions office to learn more.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'Yes: resume building, interview preparation and job placement assistance.' },
    // TODO confirm with Netmax: this FAQ role list differs from the course outcomes list; WordPress is not in the supplied syllabus.
    { category: 'Post-Course Opportunities', question: 'What kind of job roles can I expect after completing the course?', answer: 'Roles such as PHP Developer, Web Designer, WordPress Developer and Laravel Developer.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'Yes, we offer job placement assistance through our network of industry partners.' },
  ],
  related: [
    'python-training-in-chandigarh',
    'data-science-training-in-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'web-designing-course-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'mern-and-mean-stack-course-in-chandigarh',
  ],
  downloads: {
    syllabusPdf: '/downloads/php-syllabus.pdf',
    // No interviewQuestionsPdf: the shared LeadCard still renders that action and uses its existing no-file WhatsApp/call fallback.
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
