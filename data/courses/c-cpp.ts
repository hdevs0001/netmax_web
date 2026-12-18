import type { Course } from '@/types/course'

const slug = 'c-cplus-training-in-chandigarh'

export const cCpp = {
  slug,
  status: 'published',
  meta: {
    title: 'C & C++ Training in Chandigarh | Programming Basics | Netmax',
    description: 'Beginner-friendly C and C++ training in Chandigarh at Netmax, with daily coding practice, a certificate and a free demo class. Call 8699644644.',
    timeRequired: 'P4M', // TODO confirm with Netmax: FAQ says 45 days with 1.5 hours of classroom training plus 1.5 hours of practical work.
    ogImage: 'https://netmaxtech.com/wp-content/uploads/2026/08/c.png', // TODO confirm with Netmax: this is the live C/C++ hero image; verify it is also the page's og:image.
  },
  card: {
    category: 'Development',
    title: 'C & C++',
    durationLabel: '4 Months', // TODO confirm with Netmax: FAQ says 45 days.
    modulesLabel: '7 Modules', // TODO confirm with Netmax: hero says 6-module series.
    modeLabel: 'Online / Offline',
    blurb: 'Learn C and C++ from basic syntax to pointers, object-oriented programming and the STL, with daily coding practice and a project.',
    image: 'https://netmaxtech.com/wp-content/uploads/2026/08/c.png', // TODO confirm with Netmax: replace with the approved og:image if this hero image is not the card artwork.
    imageAlt: 'C and C++ programming illustration for the Netmax course',
    rating: 4.8, // TODO confirm with Netmax: hero rating is a shared site rating, not confirmed as course-specific.
  },
  hero: {
    eyebrow: 'C · C++ · OOP · Pointers',
    h1: 'C & C++ Training in Chandigarh',
    accent: 'C & C++',
    tagline: 'Daily coding practice · Online and offline · Sector 34A campus',
    intro: 'Looking to build a strong foundation in programming? Our C/C++ Training in Chandigarh at Netmax Technologies offers comprehensive lessons to help you master both languages. Designed for beginners and professionals alike, the course covers essential programming concepts, from basic syntax in C to advanced object-oriented programming in C++.',
    rating: { score: 4.8, count: 868, courseSpecific: false },
    // No rotating roles: the source page does not name course-specific job titles here.
    floatingChips: ['C', 'C++', 'OOP', 'Pointers', 'STL', 'Templates'],
  },
  facts: [
    { icon: 'layers', value: '7 Modules', label: 'Earn a certificate of completion' }, // TODO confirm with Netmax: hero says 6-module series.
    { icon: 'graduation', value: 'Beginner level', label: 'No coding experience required; basic computer and internet knowledge helps' },
    { icon: 'clock', value: '4 months', label: '1.5 hours of class a day' }, // TODO confirm with Netmax: FAQ says 45 days plus practical training.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes' },
  ],
  overview: {
    heading: 'C and C++ training overview',
    paragraphs: [
      'Our C++ course in Chandigarh is designed to provide a comprehensive understanding of the powerful C++ programming language. Whether you are a beginner or looking to upgrade your skills, this course covers everything from basic syntax and object-oriented programming to advanced concepts such as data structures, algorithms and memory management.',
      'C provides a strong foundation in programming concepts such as data structures, algorithms and memory management. C++ builds on C and introduces object-oriented programming (OOP), allowing you to create complex applications with ease.',
    ],
  },
  whatYouLearn: [
    'Core basics: variables, data types, operators, loops and functions.',
    'Object-oriented programming: classes, objects, inheritance and polymorphism.',
    'Designing efficient algorithms and analysing their complexity.',
    'Dynamic memory allocation and managing memory in programs.',
  ],
  learnHeading: 'What you will learn',
  includesHeading: 'This course includes',
  includes: ['Certificate of completion'], // TODO confirm with Netmax: the Udemy-style video hours, exercise counts, PDF notes and article counts are intentionally omitted.
  syllabusHeading: 'C and C++ syllabus',
  syllabus: {
    // TODO confirm with Netmax: cross-check all seven modules against the live syllabus; the hero says six modules.
    groups: [{
      title: 'C and C++ programming',
      modules: [
        { title: '1. Introduction to C programming', topics: ['C overview', 'Environment setup', 'Basic syntax', 'Variables and operators', 'Control structures'] },
        { title: '2. Functions and arrays', topics: ['Defining and calling functions', 'Parameters and return values', 'Single and multi-dimensional arrays', 'String handling'] },
        { title: '3. Pointers and memory management', topics: ['Pointer basics and arithmetic', 'Dynamic memory allocation', 'Memory leaks'] },
        { title: '4. Introduction to C++ programming', topics: ['History of C++ relative to C', 'Environment setup', 'Syntax differences'] },
        { title: '5. Object-oriented programming', topics: ['Classes and objects', 'Constructors and destructors', 'Inheritance and polymorphism', 'Encapsulation and abstraction', 'Operator and function overloading'] },
        { title: '6. Advanced C++ concepts', topics: ['Templates', 'The Standard Template Library (vectors, lists and maps)', 'Exception handling', 'File handling'] },
        { title: '7. Project work', topics: ['Building a real-world C++ application', 'Applying course concepts', 'Code review and optimisation'] },
      ],
    }],
  },
  tools: {
    heading: 'Languages and tools',
    groups: [{ label: 'Used in class', items: [
      { name: 'C', icon: 'c-language' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'Visual Studio Code', icon: 'vscode' },
      { name: 'Turbo C', icon: 'code' },
    ] }],
  }, // TODO confirm with Netmax: confirm C, C++, Visual Studio Code and Turbo C are all used in current classes; Turbo C is an older DOS-era compiler.
  features: [
    'Latest syllabus',
    'Free study material',
    'Practical training', // TODO confirm with Netmax: source says “100% practicals”.
    'Live projects', // TODO confirm with Netmax: source says “working on live projects”; syllabus lists one project module.
    'Interview preparation',
    'Certificate of completion',
    'ISO certified facility', // TODO confirm with Netmax: verify current facility certification.
  ],
  // TODO confirm with Netmax: approve the complete rewritten block; each statement is limited to claims on the source page.
  whyChoose: {
    heading: 'Why choose Netmax for C and C++ training in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional trainers', text: 'Learn from trainers who are professionals in the field with years of experience.' },
      { icon: 'award', title: 'Certificate of completion', text: 'Receive a Netmax certificate after you complete the course successfully.' },
      { icon: 'calendar', title: 'Flexible learning, online or offline', text: 'Join in class at our Sector 34A campus or attend online, with flexible timing.' },
      { icon: 'code', title: 'Practical coding', text: 'Practise what you learn with coding exercises and a project at the end.' },
      { icon: 'layers', title: 'Clear progression', text: 'Move from C basics and pointers to object-oriented C++, templates and the STL.' },
      { icon: 'wallet', title: 'Clear fees', text: 'Call +91 8699644644 for the latest fee. We occasionally offer discounts, and you can try 2 free demo classes first.' },
      { icon: 'live', title: 'One-to-one support', text: 'Talk to your teachers and fellow students in one-to-one mentorship sessions.' },
      { icon: 'briefcase', title: 'Career support', text: 'Resume building, interview preparation and placement assistance through our network of industry partners.' },
    ],
  },
  whoIsFor: {
    heading: 'Who is this programme for?',
    items: [
      { icon: 'graduation', label: 'B.Tech and M.Tech students', text: 'Engineering students who want strong programming fundamentals.' },
      { icon: 'graduation', label: 'BCA and MCA students', text: 'Computer application students who want to learn C and C++ properly.' },
      { icon: 'target', label: 'Aspiring developers', text: 'People who want to work in software, embedded systems or game development.' },
      { icon: 'briefcase', label: 'IT professionals', text: 'Working IT professionals who want to upgrade their skills.' },
    ],
    trial: { heading: 'Need free trial classes?', text: 'Call us on +91 8699644644 and take 2 free demo classes.' },
  },
  careerAssistance: {
    heading: 'Career assistance',
    items: ['Placement support', 'Professional resume help', 'LinkedIn and profile optimisation', 'Interview readiness training'],
    text: 'We help with your resume and LinkedIn profile, prepare you for interviews and support your job search through our network of industry partners. We do not promise a job or a salary.',
  }, // TODO confirm with Netmax: source advertises “100% Placement Support”, most students securing jobs and company tie-ups in the Tricity; only placement assistance is retained.
  certification: {
    heading: 'C and C++ certification in Chandigarh',
    benefits: [
      { title: 'Certify your skills', text: 'Netmax’s industry-oriented certificate validates the practical skills you gained during training.' },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition.' },
      { title: 'Advance in your career', text: 'Share your certificate with employers to highlight your capabilities.' },
    ],
    image: '/courses/c-cplus-training-in-chandigarh/certificate.jpg', // TODO replace with the approved real certificate image.
  },
  galleryHeading: 'Life at Netmax Technologies',
  // TODO confirm with Netmax: verify the TECON/Ticon event name and replace placeholders with approved real gallery photographs.
  gallery: [
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-1.jpg', alt: 'TiEcon Best Professional Team at Hackathon award' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-2.jpg', alt: 'Seminar workspace with students' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-3.jpg', alt: 'TiEcon corporate event training session' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-4.jpg', alt: 'Java training batch' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-5.jpg', alt: 'Colleagues in discussion at a training seminar' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-6.jpg', alt: 'Teachers’ Day celebration at Netmax Technologies' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-7.jpg', alt: 'Python training lab group' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-8.jpg', alt: 'Tech seminar event' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-9.jpg', alt: 'Live conference seminar attendance' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-10.jpg', alt: 'Award ceremony with students' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-11.jpg', alt: 'Basic computer training programme' },
    { src: '/courses/c-cplus-training-in-chandigarh/gallery-12.jpg', alt: 'Course completion certificate' },
  ],
  // No separate description field: the non-duplicated “Why start with C and C++” copy is incorporated into the overview.
  faqHeading: 'Frequently asked questions about C and C++ training',
  // TODO confirm with Netmax: FAQ category grouping is editorial; five source categories are preserved.
  faqs: [
    { category: 'General Information', question: 'What is the duration of the C and C++ course?', answer: 'The course runs for 4 months at 1.5 hours of class a day.' }, // TODO confirm with Netmax: FAQ says 45 days with 1.5 hours of classroom training and 1.5 hours of practical work.
    { category: 'General Information', question: 'What are the prerequisites for enrolling?', answer: 'There are no particular requirements. A basic understanding of computers and the internet is helpful.' },
    { category: 'General Information', question: 'Is the course available online, or do I need to attend in person?', answer: 'We provide classes both in person and online. You can choose the format that suits you.' },
    { category: 'General Information', question: 'What topics are covered in the C and C++ course?', answer: 'C basics, functions and arrays, pointers and memory management, C++ basics, object-oriented programming, templates and the STL, and a project. See the syllabus for the full list.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certificate after completing the course?', answer: 'Yes. You receive a certificate from our institute after you complete the course successfully.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain?', answer: 'You gain hands-on experience through coding exercises, case studies, assignments and a project.' }, // TODO confirm with Netmax: the source FAQ refers to website strategies and real-world projects; this answer has been corrected for C/C++.
    { category: 'Instructors and Support', question: 'Who are the instructors?', answer: 'Our trainers are professionals in the field with years of experience. They bring practical knowledge and real-world insights to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'You can talk to your teachers and fellow students in one-to-one mentorship sessions.' },
    { category: 'Enrollment and Admission', question: 'How do I enrol in the course?', answer: 'Complete the online registration form on our website, or visit our institute to finish registration.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'You complete an application, attend a short interview and pay the course fee.' }, // TODO confirm with Netmax: confirm whether the interview step is still required.
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'We occasionally offer discounts. Please contact our admissions office to learn more.' }, // TODO confirm with Netmax: no scholarship programme is named on the source page.
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'Yes. We help with resume building, interview preparation and placement assistance.' },
    { category: 'Post-Course Opportunities', question: 'What kind of job roles can I expect after the course?', answer: 'C and C++ are the foundation for software development, embedded systems and game development. The role you get depends on your wider skills and how you do in interviews.' }, // TODO confirm with Netmax: source answer is copied web-design text naming Web Developer and Software Developer; these areas come from the course description.
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'Yes, through our network of industry partners. We do not promise a job.' },
  ],
  related: [
    'data-structure-course-chandigarh',
    'java-training-in-chandigarh',
    'python-training-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'php-training-in-chandigarh',
  ], // TODO confirm with Netmax: related-course selection and order are editorial.
  downloads: { syllabusPdf: '/downloads/c-cpp-syllabus.pdf' },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
  showReviews: false,
  showPlacementLogos: false,
} satisfies Course
