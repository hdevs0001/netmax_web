import type { Course } from '@/types/course'

const slug = 'web-designing-course-chandigarh'

export const webDesigning = {
  slug,
  status: 'published',
  meta: {
    title: 'Web Designing Course in Chandigarh | HTML, CSS, JS & WordPress | Netmax',
    description:
      'Build real websites with HTML, CSS, JavaScript and WordPress. Practical web designing and development course in Chandigarh with live projects. Free demo.',
  },
  card: {
    category: 'Development', // TODO confirm with Netmax: the source navigation files this under "Web".
    title: 'Web Designing Course',
    durationLabel: '4 Months', // TODO confirm with Netmax: the FAQ says 45 days to 3 months.
    modulesLabel: '11 Modules',
    modeLabel: 'Offline / Online',
    blurb:
      'Learn HTML, CSS, JavaScript, Bootstrap, jQuery and WordPress through real projects, from responsive layouts to dynamic, working websites.',
    image: '/courses/web-designing-course-chandigarh/card.jpg', // TODO confirm with Netmax: replace placeholder with the real course image.
    rating: 4.8,
  },
  hero: {
    eyebrow: 'Web Designing · Front-End · Chandigarh',
    h1: 'Web Designing Course in Chandigarh',
    accent: 'Web Designing',
    intro: [
      'Our Web Designing Course in Chandigarh trains aspiring designers and developers. You learn HTML, CSS, JavaScript, Bootstrap and UI/UX through real projects. No theory overload, just skills companies actually hire for. Boost your resume with an ISO-certified credential and unlock lucrative career opportunities as a UI/UX designer, freelancer or front-end developer.',
      'Finish the course with an ISO-certified credential from Netmax Technologies and walk out ready to work as a UI/UX designer, freelance developer or front-end developer.',
      // TODO confirm with Netmax: the syllabus has no UX module beyond the introductory module title; "lucrative" is a marketing claim.
      // TODO confirm with Netmax: the features list says "ISO certified facility"; confirm that the certificate itself is ISO-certified.
    ],
    rating: { score: 4.8, count: 868 }, // TODO confirm with Netmax: verify current rating and rating count.
    rotatingRoles: ['Web Designer', 'UI/UX Designer', 'Front-End Developer', 'Freelance Developer'],
    // TODO confirm with Netmax: the FAQ lists Web Designer, Front-End Designer and Front-End Developer.
    floatingChips: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery', 'WordPress'],
  },
  facts: [
    { icon: 'layers', value: '11 modules series', label: 'Earn a certification that demonstrates your expertise' },
    { icon: 'graduation', value: 'Beginner level', label: 'No previous experience with coding is required' },
    { icon: 'clock', value: '4 months', label: '1.5 hours/day class' }, // TODO confirm with Netmax: the FAQ says 45 days to 3 months.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes available' },
    { icon: 'star', value: '4.8', label: 'Rated out of 5' },
  ],
  overview: {
    heading: 'Master Web Designing Training in Sector 34 Chandigarh',
    paragraphs: [
      'Are you looking for the best web designing and development training in Chandigarh? Netmax Technologies provides a Web Designing Course in Chandigarh at an advanced level. Our institute is recognised for its industry-oriented curriculum, which includes live project training to ensure practical exposure. Whether you\'re aiming to become a web developer or enhance your design skills, our course is tailored to help you excel in your career.',
      'Join our industrial training in Chandigarh today and take the first step toward becoming a sought-after designing expert. Whether you\'re looking for short-term courses or a complete training course, we have flexible programs that cater to your needs. We also provide job assistance and prepare students for interviews.',
      // TODO confirm with Netmax: lightly edited source wording; confirm this revised copy.
    ],
    demand: {
      heading: 'What is the future scope of web designing?',
      paragraphs: [
        'E-commerce development: E-commerce is experiencing exponential growth, and businesses are keen to establish their online stores.',
        'Progressive web apps: Progressive Web Apps offer enhanced user experiences and faster loading times.',
        'Growing online presence: Businesses and individuals increasingly recognise the importance of a strong online presence.',
        'Mobile-centric world: As mobile devices dominate our lives, web designers and developers skilled in creating mobile-responsive and app-friendly websites will continue to be in high demand.',
        'Digital transformation: Businesses recognise the importance of a strong online presence, which translates into an ever-growing demand for skilled web designers and developers.',
        // TODO confirm with Netmax: the final two points overlap; the exponential-growth claim has no figures; PWAs are not in the syllabus.
      ],
    },
  },
  whatYouLearn: [
    'Build responsive web design',
    'Multimedia and animation integration techniques',
    'User experience (UX) principles',
    'Website security best practices',
    'Search engine optimisation practices',
    'Build web applications',
    'Project deployment and maintenance',
    'Version control with Git',
    // TODO confirm with Netmax: the syllabus does not cover UX principles, security, SEO, web applications, deployment, maintenance or Git; CSS animation is the only syllabus topic touching multimedia.
  ],
  includes: [
    '60 hours of on-demand video',
    '52 coding exercises',
    'Certificate of completion',
    '40 articles',
    // TODO confirm with Netmax: video, coding-exercise and article counts appear copied from a self-paced course listing and may not match classroom training.
  ],
  // TODO confirm with Netmax: the source promises UX principles, website security, SEO, web applications, deployment and maintenance, and Git, but the syllabus has no module for these. The "Introduction to Web Design, UI & UX" module lists HTML topics only. Do not invent modules or topics.
  // TODO confirm with Netmax: preserve repeated topics across JavaScript, Functions, Event listeners and Regular expressions as distinct modules.
  syllabus: {
    groups: [
      {
        title: 'HTML, CSS & Bootstrap', // TODO confirm with Netmax: editorial grouping of the source's flat list.
        modules: [
          {
            title: 'Introduction to web design, UI & UX',
            topics: [
              'Introduction to HTML', 'Editors for coding', 'HTML elements & attributes', 'Block & inline elements',
              'HTML symbols', 'Input types & attributes', 'HTML5 local storage',
            ],
          },
          {
            title: 'Cascading Style Sheets (CSS)',
            topics: [
              'Introduction to CSS', 'Typography (em & rem)', 'Borders & spacing', 'Flex & float',
              'Pseudo-classes & pseudo-elements', 'CSS transformation & animation', 'Media tags, embed & fonts',
            ],
          },
          {
            title: 'Bootstrap',
            topics: [
              'Downloading & linking Bootstrap', 'Bootstrap grid', 'Tables & forms', 'Navigation',
              'Cards, dropdown & toggle', 'Progress bars & spinners', 'Carousel & modals',
            ],
          },
        ],
      },
      {
        title: 'JavaScript & DOM',
        modules: [
          {
            title: 'JavaScript',
            topics: [
              'Introduction to JavaScript', 'How to add JavaScript', 'Variables & data types',
              'JavaScript function basics', 'Events', 'Arrays & array methods', 'Objects & object functions',
              'Date & Math objects', 'Conditional statements', 'Loops: while, for, nested, for…of and forEach',
              'Regular expressions', 'Client-side validations',
              // TODO confirm with Netmax: "for…of" is the interpretation of the source's "OF" in its loop list.
            ],
          },
          {
            title: 'What is the DOM',
            topics: [
              'DOM validations', 'DOM with CSS', 'Making dynamic forms', 'Ajax implementation', 'Making modals using JS',
              // TODO confirm with Netmax: the source says "Model making using Js"; "modals" is the likely meaning.
            ],
          },
          {
            title: 'Functions',
            topics: [
              'Default functions', 'Parameter functions', 'Return functions', 'Arrow functions',
              'Callback functions', 'Callback hell',
            ],
          },
          {
            title: 'Event listeners',
            topics: ['Button action', 'Auto-change select action', 'Key action', 'Hover action', 'Type action'],
          },
          {
            title: 'Regular expressions',
            topics: ['Sequence characters', 'Quantifiers', 'Special characters'],
          },
        ],
      },
      {
        title: 'jQuery, WordPress & Canva',
        modules: [
          {
            title: 'jQuery',
            topics: [
              'Introduction to jQuery', 'jQuery selectors', 'Add/remove classes',
              'jQuery events, effects, traversing', 'Create tabs & dropdown navigation', 'Popup modal',
              'Parallax effects', 'Create an accordion',
            ],
          },
          {
            title: 'WordPress',
            topics: [
              'Creating a website with WordPress', 'WordPress themes',
              'Layout designs in WordPress', 'Managing content in WordPress',
            ],
          },
          {
            title: 'Canva designing',
            topics: [
              'Working with photos', 'Working with text', 'Aligning & layering elements',
              'Downloading, sharing', 'Background remover', 'Transparent background',
            ],
          },
        ],
      },
    ],
  },
  tools: {
    intro: 'Web designing tools and technologies covered in the course.',
    groups: [
      { label: 'Markup & styling', items: [{ name: 'HTML', icon: 'html5' }, { name: 'CSS', icon: 'css3' }, { name: 'Bootstrap', icon: 'bootstrap' }] },
      { label: 'JavaScript', items: [{ name: 'JavaScript', icon: 'javascript' }, { name: 'jQuery', icon: 'api' }] },
      { label: 'Website & design tools', items: [{ name: 'WordPress', icon: 'api' }, { name: 'Canva', icon: 'api' }] },
    ],
  },
  features: [
    'Latest syllabus', 'Free study material', 'Live web hosting', '100% practicals',
    'Certificate of completion', 'Working on live projects', 'Interview preparation', 'ISO certified facility',
  ],
  whyChoose: {
    heading: 'Why choose Netmax for Web Designing Course in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional Mentors', text: 'Learn web designing and development from mentors with real UI/UX and coding experience.' },
      { icon: 'award', title: 'Prepare For Certification', text: 'Prepare for web design and development exams with practice tasks and expert guidance.' },
      { icon: 'calendar', title: 'Flexible Learning Online/ Offline', text: 'Choose flexible batches for web designing and development suited to all learners.' },
      { icon: 'code', title: '100% Practical Training', text: 'Practice real web projects using HTML, CSS, JavaScript, layouts and responsive design.' },
      { icon: 'refresh', title: 'Latest Curriculum', text: 'Learn modern UI/UX, frontend coding, CMS and complete website building.' },
      { icon: 'wallet', title: 'Affordable Fees', text: 'Start web designing and development training with practical modules at affordable price.' },
      { icon: 'live', title: 'Live Expert Session', text: 'Attend live sessions to understand design flow, coding logic and real project work.' },
      { icon: 'sparkles', title: 'AI-Driven Learning', text: 'Use AI tools to speed up design ideas, code improvements, and website building tasks.' },
    ],
  },
  whoIsFor: {
    heading: 'Who is this program for?',
    items: [], // The source's audience copy is unrelated Data Science text; do not reuse it.
    trial: { heading: 'Need free trial classes?', text: 'Call us on +91 8699644644 and take your 2 days free demo classes.' },
  },
  outcomes: {
    heading: 'Career opportunities after the Web Designing course',
    abilities: [],
    roles: ['Web Designer', 'Front-End Designer', 'Front-End Developer'],
  },
  careerAssistance: {
    heading: 'Career assistance: your future, our mission',
    items: ['Resume building', 'Interview preparation', 'Job placement assistance'],
    text: 'We at Netmax Technologies provide job assistance and most of our students have secured jobs in various companies. We have tie-ups with many companies in the Tricity.',
  },
  certification: {
    heading: 'Industry-recognized certification',
    benefits: [
      { title: 'Certify your skills', text: 'Netmax industry-oriented certificate validates the practical skills you have gained during training.' },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition.' },
      { title: 'Advance in your career', text: 'Share your certification with employers to highlight your capabilities and job-ready proficiency.' },
    ],
    image: '/courses/web-designing-course-chandigarh/certificate.jpg', // TODO confirm with Netmax: replace placeholder with the real certificate image.
  },
  showReviews: false, // TODO ask Netmax for real student reviews: the source widget is empty.
  gallery: [
    { src: '/images/award-tiecon.png', alt: 'TECON Awards Best Professional Team at Hackathon' },
    { src: '/images/lab.png', alt: 'Seminar workspace with students' },
    { src: '/images/faculty.png', alt: 'Corporate event training session' },
    { src: '/images/live-projects.png', alt: 'Students working on practical projects' },
    { src: '/images/hero-student.png', alt: 'Students at Netmax Technologies' },
    { src: '/images/portrait-1.png', alt: 'Training and student activities at Netmax' },
    // TODO confirm with Netmax: map the source gallery photos to the correct local assets before launch.
  ],
  description: {
    heading: 'Web Designing Course Description',
    paragraphs: [
      'Web designing is the process of creating the visual layout, structure and user experience of a website, including elements like colours, fonts, graphics and navigation. It involves combining artistic creativity with technical skills to build aesthetically pleasing and user-friendly websites.',
    ],
  },
  faqs: [
    { category: 'General Information', question: 'What is the duration of the web designing course?', answer: 'The course is available for the duration of both 45 days and 3 months including 1.5 hours of classroom training and 1.5 hours of practical assignments.' },
    { category: 'General Information', question: 'What are the prerequisites for enrolling in web designing course?', answer: 'For this course, there are no particular requirements. However, having a basic understanding of computers and the internet is helpful.' },
    { category: 'General Information', question: 'Is the course available online, or do I need to attend classes in person?', answer: 'We provide classes both in-person and online. The format that best meets your needs can be selected.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the web designing course?', answer: 'The course covers a wide range of topics, details of which can be found on our website.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certification upon completing the course?', answer: 'Yes, you will receive a certification from our institute after completing the course successfully.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain during the course?', answer: 'You will gain practical expertise with a range of website strategies and tools through the completion of case studies, real-world projects, and assignments.' },
    { category: 'Instructors and Support', question: 'Who are the instructors for the course?', answer: 'Our professors are professionals in the field with years of experience. They bring practical knowledge and real-world insights to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'You will be able to communicate with teachers and other students in one-on-one mentorship sessions.' },
    { category: 'Instructors and Support', question: 'Do you provide career support?', answer: 'Yes, we provide career support by helping in resume building, interview preparation, and job placement assistance.' },
    { category: 'Enrollment and Admission', question: 'How do I enroll in the web designing course?', answer: 'By going to our website and completing the online registration form, you can register. As an alternative, you can come to our institute to finish the registration procedure.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'Completing an application, attending a brief interview, and paying the course price are all part of the admissions process.' },
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'Yes, we occasionally give out a variety of discounts. To learn more, please get in touch with our admissions office.' },
    { category: 'Post-Course Opportunities', question: 'What kind of job roles can I expect after completing the course?', answer: 'After completing a course in web designing, you can pursue job roles such as web designer, front-end designer and front-end developer.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'Yes, we offer job placement assistance through our network of industry partners.' },
  ],
  related: [
    'full-stack-web-developer-training-in-chandigarh', 'python-training-in-chandigarh',
    'mern-and-mean-stack-course-in-chandigarh', 'java-training-in-chandigarh',
    'php-training-in-chandigarh', 'digital-marketing-course-chandigarh',
  ],
  downloads: {
    // The source form exposes only a Download Syllabus button. No interview-questions PDF is supplied.
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course

// TODO confirm with Netmax: the hero roles differ from the FAQ role list; duration differs between the card and FAQ.
// TODO confirm with Netmax: the source's what-you-learn promises and the supplied syllabus are materially inconsistent.
// TODO confirm with Netmax: confirm whether the "ISO-certified credential" wording is accurate.
