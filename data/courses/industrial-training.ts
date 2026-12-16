import type { Course } from '@/types/course'

const slug = '6-weeks-6-months-industrial-training-in-chandigarh'

// Source: https://netmaxtech.com/6-weeks-6-months-industrial-training-in-chandigarh/
// TODO confirm with Netmax: the hero says 4 months–6 months while the title/programme section says 6 weeks and 6 months;
// the FAQ instead says 45 days and 6 months. Confirm whether 6 weeks is marketed as 45 days and whether the
// 4-month hero label is outdated. The page keeps the two requested programme choices without rewriting the conflict.
// TODO confirm with Netmax: source says 1.5 classroom hours/day; the FAQ separately adds 1.5 practical-assignment hours.
// TODO confirm with Netmax: current weekend batches, online/offline batch availability, demo offer and two-day duration.
// TODO confirm with Netmax: source rating 4.8 / 868 is not verified as industrial-training-specific.
// TODO confirm with Netmax: the second source audience block contains Data Science-specific work-experience requirements
// that conflict with the broader general industrial-training audience used here.
// TODO confirm with Netmax: mentor/mentorship availability, certification guidance and practical curriculum by track.
// TODO confirm with Netmax: current industry tie-ups/partner details; no employer names or placement statistics are supplied.
// TODO confirm with Netmax: C/C++ is named in the overview but not included in the detailed source domain list.
// TODO confirm with Netmax: provide the actual tools graphic or an explicit tools inventory; none is inferred here.
// TODO confirm with Netmax: provide the combined brochure, track-specific syllabi and approved gallery assets.
// The source AI/ML-specific "Why Join" cards are rewritten as broad programme proposals. Live expert sessions and
// AI-driven learning are omitted until confirmed. Reviews are hidden because no review content is visible on the source page.

export const industrialTraining = {
  slug,
  status: 'published',
  meta: {
    title: '6 Weeks & 6 Months Industrial Training in Chandigarh | Netmax Technologies',
    description: 'Join 6 Weeks and 6 Months Industrial Training in Chandigarh at Netmax Technologies. Choose from Data Science, AI, Cloud Computing, Web Development, Full Stack, Java and other practical technology training programs.',
    keywords: [
      '6 weeks industrial training in Chandigarh',
      '6 months industrial training in Chandigarh',
      'industrial training Chandigarh',
      'summer training Chandigarh',
      'IT industrial training',
      'technical training programmes',
    ],
    // Duration is omitted from JSON-LD until the 6-week / 45-day / 4-month discrepancy is confirmed.
  },
  card: {
    category: 'Industrial Training',
    title: '6 Weeks & 6 Months Industrial Training',
    durationLabel: '6 Weeks / 6 Months',
    modulesLabel: 'Multiple Technology Tracks',
    modeLabel: 'Online / Offline',
    blurb: 'Choose practical industrial training in Data Science, AI, Cloud Computing, Web Development, Full Stack Development and more.',
    image: '/images/hero-student.png', // TODO confirm with Netmax: confirm this existing student image is approved for the industrial-training card.
    imageAlt: 'Student learning in a technology training environment',
    rating: 0, // The source rating is shown only with a non-course-specific disclaimer in the hero.
  },
  hero: {
    eyebrow: 'INDUSTRIAL TRAINING · 6 WEEKS · 6 MONTHS · CHANDIGARH',
    h1: '6 Weeks & 6 Months Industrial Training in Chandigarh',
    accent: '6 Weeks & 6 Months',
    intro: [
      'Looking to advance your technical skills? Netmax Technologies offers 6 weeks and 6 months industrial training in Chandigarh, covering in-demand technologies such as Cloud Computing, Artificial Intelligence, Data Science, and more. Our program blends hands-on projects, expert mentorship, and career support.',
      'Our industrial training programmes are designed to help students and professionals upgrade their technical knowledge and gain practical exposure. Participants can explore technology paths such as Python Programming, Machine Learning, Artificial Intelligence, Digital Marketing, Web Designing, Cloud Computing, MERN Full Stack Development, Web Development and more. Students choose a relevant programme rather than studying every listed technology in one course.',
    ],
    rating: { score: 4.8, count: 868, courseSpecific: false },
    rotatingRoles: ['Python Developer', 'Data Analyst', 'Full Stack Developer', 'AI Developer', 'Cloud Engineer'],
    floatingChips: ['Python', 'Data Science', 'AI', 'Cloud Computing', 'Web Development', 'Java'],
    rotatingRolesPrefix: 'Explore paths such as',
    floatingChipsLabel: 'Illustrative technology paths',
    image: '/images/hero-student.png', // TODO confirm with Netmax: verify the existing classroom/student asset is appropriate for this programme.
    imageAlt: 'Student learning in a technology training environment',
    primaryCtaLabel: 'Explore Training Programs',
    primaryCtaHref: '#program-options',
    secondaryCtaLabel: 'Enquire Now',
    secondaryCtaAction: 'lead',
    demoCta: true,
    syllabusRequest: true,
  },
  facts: [
    { icon: 'graduation', value: 'Beginner level', label: 'No previous experience with coding is required' },
    { icon: 'clock', value: '6 Weeks / 6 Months', label: 'Training options stated in the programme section' },
    { icon: 'clock', value: '1.5 hours/day', label: 'Class duration stated on source; confirm current schedule' },
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes; weekend availability to confirm' },
    { icon: 'star', value: '4.8 out of 5', label: 'Source rating; not verified as industrial-training-specific' },
  ],
  overview: {
    heading: '6 Weeks and 6 Months Industrial Training Program',
    paragraphs: [
      'Our 6 Weeks/6 Months Industrial Training in Chandigarh is designed to help students and professionals upgrade their skills with in-demand technologies like Cloud Computing, Data Science, AI, Web Development, Full Stack Development, Java, C & C++ and more. Participants gain practical experience that can enhance their understanding of industry-oriented work.',
      'The subjects listed describe different training paths. Learners select a relevant course or technology domain; the programme is not a single syllabus covering every subject.',
    ],
  },
  whatYouLearn: [],
  syllabus: { groups: [] },
  features: [
    'Practical exercises and project-oriented learning',
    'Technology-specific training paths',
    'Online and in-class learning formats',
    'Institute-issued course completion certificate',
  ],
  industrialTraining: {
    learningOptions: [
      { title: 'Online Training', description: 'Learn from home through interactive online sessions. Current batch availability is subject to confirmation.' },
      { title: 'In-Class Training', description: 'Learn face to face in a collaborative classroom environment.' },
      { title: 'Weekend Batches', description: 'A schedule option for working professionals, subject to current batch availability.' },
      { title: 'Free Demo Class', description: 'Experience the teaching approach and course structure before enrolling. Current offer and duration require confirmation.' },
    ],
    benefits: [
      { title: 'Bridge learning and practice', description: 'Connect academic learning with practical exercises and subject-specific work.' },
      { title: 'Understand industry-oriented work', description: 'Become familiar with practical tasks and workflows in a selected technical domain.' },
      { title: 'Explore relevant technologies', description: 'Get exposure to tools and technologies associated with the chosen training path.' },
      { title: 'Gain project experience', description: 'Apply learning through relevant assignments, case studies and project work.' },
      { title: 'Build confidence through practice', description: 'Strengthen understanding by working through practical activities.' },
      { title: 'Explore technical career paths', description: 'Use domain exposure to understand possible next steps in technology.' },
    ],
    programOptions: [
      {
        id: 'six-weeks',
        title: '6 Weeks Industrial Training',
        durationLabel: '6 Weeks',
        tagline: 'Focused Practical Training',
        description: 'A shorter industrial-training option for students who want focused exposure to a selected technical domain, practical learning, and an introduction to industry-oriented tools and workflows.',
        highlights: ['Short-term training option', 'Practical exposure in a selected technology path', 'Online and in-class formats, subject to availability', 'Free demo class, subject to confirmation'],
      },
      {
        id: 'six-months',
        title: '6 Months Industrial Training',
        durationLabel: '6 Months',
        tagline: 'Extended Technology Training',
        description: 'A longer industrial-training option for learners who want more time to develop technical skills, work through subject-specific topics, and gain practical project exposure.',
        highlights: ['Longer training option', 'Practical and project-oriented learning', 'Multiple technology domains to choose from', 'Weekend batches and career guidance subject to confirmation'],
      },
    ],
    // Catalog entries resolve against published course records only. Data Analytics is omitted because its current record is draft.
    courseCatalog: [
      'digital-marketing-course-chandigarh',
      'data-science-training-in-chandigarh',
      'devops-certification-training-course-in-chandigarh',
      'full-stack-web-developer-training-in-chandigarh',
      'cyber-security-training-course-in-chandigarh',
    ],
    trainingDomains: [
      { id: 'python', title: 'Python Programming', description: 'The source describes Python fundamentals through advanced concepts, data structures, web frameworks and data analytics.', topics: ['Python fundamentals', 'Advanced concepts', 'Data structures', 'Django and Flask', 'Data analytics'], courseSlug: 'python-training-in-chandigarh' },
      { id: 'machine-learning', title: 'Machine Learning', description: 'Explore source-listed machine-learning themes through a relevant Data Science or ML course path.', topics: ['Supervised learning', 'Unsupervised learning', 'Neural networks', 'AI integration'], courseSlug: 'machine-learning-artificial-intelligence-course-in-chandigarh' },
      { id: 'ai', title: 'Artificial Intelligence', description: 'The source lists introductory and advanced AI subject areas; coverage depends on the selected programme.', topics: ['AI fundamentals', 'Robotics', 'Deep Learning', 'Natural Language Processing'], courseSlug: 'machine-learning-artificial-intelligence-course-in-chandigarh' },
      { id: 'digital-marketing', title: 'Digital Marketing', description: 'Explore digital marketing topics in the existing published Digital Marketing course.', topics: ['SEO', 'PPC', 'Google Analytics', 'Content marketing', 'Email marketing', 'Social media'], courseSlug: 'digital-marketing-course-chandigarh' },
      { id: 'web-designing', title: 'Web Designing', description: 'Explore design and front-end topics through the existing Web Designing course.', topics: ['UX', 'UI', 'Responsive design', 'Front-end development'], courseSlug: 'web-designing-course-chandigarh' },
      { id: 'cloud', title: 'Cloud Computing', description: 'The source lists cloud services, virtualization and cloud security as training themes.', topics: ['Cloud services', 'Virtualization', 'Cloud security'], courseSlug: 'cloud-computing-training-in-chandigarh' },
      { id: 'mern', title: 'MERN Full Stack Development', description: 'The source describes front-end, back-end and database technology training. The linked course record is specifically MERN & MEAN.', topics: ['Front-end development', 'Back-end development', 'Database technologies'], courseSlug: 'mern-and-mean-stack-course-in-chandigarh' },
      { id: 'web-development', title: 'Web Development', description: 'Explore the source-listed web development subjects through the existing Full Stack course.', topics: ['HTML', 'CSS', 'Full-stack JavaScript', 'End-to-end web applications'], courseSlug: 'full-stack-web-developer-training-in-chandigarh' },
    ],
    futureScope: 'Industrial training helps learners develop practical skills and real-world experience. It can help students stay familiar with tools and technologies used in industry, build confidence, and explore future career opportunities.',
    enrollmentSteps: [
      { title: 'Select Your Course', description: 'Select the course that aligns with your career goals.' },
      { title: 'Fill the Registration Form', description: 'Provide your details and submit the registration form available on our website.' },
      { title: 'Pay Course Installments', description: 'Discuss the available payment and enrolment process with the admissions team. Confirm payment methods and installment options before enrolment.' },
      { title: 'Start Learning and Build Projects', description: 'Once enrolled, you will receive details about relevant learning materials, schedules and project work.' },
    ],
  },
  // TODO confirm with Netmax: broad rewrites of source AI/ML-specific cards; verify that these apply across all domains.
  whyChoose: {
    heading: 'Why Join Netmax for 6 Weeks & 6 Months Industrial Training in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional Mentors', text: 'Learn with guidance from trainers who help students understand their selected technology domain and work through practical exercises.' },
      { icon: 'award', title: 'Certification Preparation', text: 'Receive guidance about course completion and the relevant learning or assessment requirements for your selected programme.' },
      { icon: 'calendar', title: 'Flexible Learning – Online / Offline', text: 'Choose from available online and in-class learning options, with weekend batches where offered.' },
      { icon: 'code', title: 'Practical Training', text: 'Develop practical knowledge through relevant assignments, case studies and project work in the selected technology track.' },
      { icon: 'refresh', title: 'Latest Curriculum', text: 'Explore technology-specific topics across Data Science, AI, Cloud Computing, Web Development, Programming and other available domains.' },
      { icon: 'wallet', title: 'Affordable Fees', text: 'Contact the admissions team for current programme fees and available options.' },
    ],
  },
  whoIsFor: {
    heading: 'Who Should Join Industrial Training in Chandigarh?',
    items: [
      { icon: 'graduation', label: 'Technical students', text: 'Students pursuing B.Tech, BCA, MCA, B.Sc, M.Sc and M.Tech programmes.' },
      { icon: 'briefcase', label: 'Non-technical students', text: 'Students pursuing courses such as BBA and MBA.' },
      { icon: 'trending', label: 'Higher-study applicants', text: 'Students planning higher studies abroad who want additional technical exposure.' },
      { icon: 'target', label: 'School graduates', text: 'Students who have completed school and are interested in pursuing technical courses in the future.' },
    ],
    trial: {
      heading: 'Need Free Trial Classes?',
      text: 'Call us on +91 8699644644 to ask about a free demo class. The source advertises a two-day offer; current availability is subject to confirmation.',
    },
  },
  outcomes: {
    heading: 'Possible Career Paths After Your Selected Training',
    roles: ['Web Developer', 'Software Engineer', 'Systems Administrator', 'AWS Cloud Architect', 'Software Developer', 'Python Developer', 'Full Stack Developer', 'Data Engineer'],
    rolesNote: 'These are possible roles listed by the source. Suitable opportunities depend on the selected programme, prior experience and demonstrated skills; completing industrial training does not qualify every learner for every role.',
  },
  careerAssistance: {
    heading: 'Netmax Technologies Industrial Training Placement Success',
    text: 'Netmax Technologies describes career and placement assistance for students, including support with resume preparation and interview preparation. The institute also states that it has connections with companies in the Tricity region.',
    items: ['Resume building', 'Interview preparation', 'Job placement assistance'],
    // TODO confirm with Netmax: provide current partner information before presenting industry tie-ups as verified.
  },
  certification: {
    heading: 'Certification in 6 Weeks and 6 Months Courses',
    benefits: [
      { title: 'Certify Your Skills', text: 'Netmax’s industry-oriented certificate validates the practical skills you have gained during training.' },
      { title: 'Stand Out from the Competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to help showcase your training.' },
      { title: 'Advance in Your Career', text: 'Share your course completion certificate with employers to highlight the subjects and skills covered in your selected programme.' },
    ],
    // No certificate image is configured: do not reuse a different course's certificate asset.
  },
  faqs: [
    { category: 'General Information', question: 'What is the duration of the industrial training course?', answer: 'The source page states that the course is available for both 45 days and 6 months, including 1.5 hours of classroom training and 1.5 hours of practical assignments. The page title and programme section instead say 6 weeks and 6 months, while the hero says 4–6 months; confirm the current duration details with Netmax.' },
    { category: 'General Information', question: 'What are the prerequisites for enrolling in the industrial training course?', answer: 'There are no particular requirements. However, a basic understanding of computers and the internet is helpful.' },
    { category: 'General Information', question: 'Is industrial training available online or on campus in Chandigarh?', answer: 'Classes are described as available both in person and online. Students can ask admissions which formats are currently available.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What IT courses are covered under the training?', answer: 'The source lists a range of IT domains, including Web Development, Software Development, Python, Java, PHP, Data Science and AI, Machine Learning, Cloud Computing, Cyber Security, Mobile App Development and Digital Marketing. Detailed coverage depends on the selected training path; the source does not provide a detailed Mobile App Development syllabus.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Is the training fee affordable for students?', answer: 'The source describes its training programmes as competitively priced. Contact Netmax for current fees and programme details.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What languages are covered in industrial training?', answer: 'The source names Python, Java, JavaScript and PHP. The languages and tools covered depend on the selected training programme.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certification upon completing the course?', answer: 'Yes. The source states that students receive an institute-issued certificate after successfully completing the training.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain during industrial training?', answer: 'Practical work depends on the selected training track and may include relevant assignments, case studies and projects. The exact practical curriculum for each track should be confirmed with Netmax.' },
    { category: 'Instructors and Support', question: 'Who are the instructors for the course?', answer: 'The source describes instructors as professionals with experience in their fields who bring practical knowledge and real-world insights to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'The source says students can communicate with teachers and other students, including through one-to-one mentorship sessions. Confirm availability for the selected training option.' },
    { category: 'Enrollment and Admission', question: 'How do I enrol in the industrial training course?', answer: 'Students can complete the online registration form or visit the institute to register in person.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'The source describes completing an application, attending a brief interview and paying the course fee as parts of the admission process. Confirm whether an interview is required for every programme.' },
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'The source says discounts may occasionally be available. Contact the admissions office for current information.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'The source advertises resume building, interview preparation and placement assistance.' },
    { category: 'Post-Course Opportunities', question: 'What job roles can I expect after completing the course?', answer: 'The source lists roles such as Web Developer, Software Engineer, Systems Administrator, AWS Cloud Architect, Software Developer, Python Developer, Full Stack Developer and Data Engineer. Possible roles depend on the selected programme, prior experience and demonstrated skills.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'The source states that job placement assistance is available through its network of industry partners. Employment is not guaranteed; confirm current partner information with Netmax.' },
  ],
  showReviews: false,
  showPlacementLogos: false,
  related: [
    'digital-marketing-course-chandigarh',
    'data-science-training-in-chandigarh',
    'devops-certification-training-course-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'cyber-security-training-course-in-chandigarh',
    'python-training-in-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'cloud-computing-training-in-chandigarh',
    'web-designing-course-chandigarh',
    'mern-and-mean-stack-course-in-chandigarh',
  ],
  downloads: {
    fallback: {
      heading: 'Request Industrial Training Programme Details',
      description: 'There is no approved combined industrial-training brochure or confirmed syllabus PDF for both durations. Submit your details to ask Netmax about the selected programme and technology domain.',
    },
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
  // TODO confirm with Netmax: the source gallery captions refer to different course batches/events, but no matching
  // approved gallery assets are present in this repository. The source tools graphic is also unavailable here.
} satisfies Course
