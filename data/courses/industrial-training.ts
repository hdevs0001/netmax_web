import type { Course } from '@/types/course'

const slug = '6-weeks-6-months-industrial-training-in-chandigarh'

// Source: https://netmaxtech.com/6-weeks-6-months-industrial-training-in-chandigarh/
// Editorial notes are retained as TODOs where the source page is inconsistent or unverified.
export const industrialTraining = {
  slug,
  status: 'published',
  meta: {
    title: '6 Weeks/6 Months Industrial Training Chandigarh | Netmax',
    description: '6-week and 6-month industrial training in Chandigarh for B.Tech, BCA and MCA students: Python, AI, Cloud and more. Free 2-day demo. Call 8699644644.',
    // TODO confirm with Netmax: source hero also says 4 months.
  },
  card: {
    category: 'Development',
    // TODO confirm with Netmax: the existing course category list has no Industrial Training category.
    title: '6 Weeks / 6 Months Industrial Training',
    durationLabel: '6 Weeks / 6 Months',
    // TODO confirm with Netmax: source hero also says 4 months.
    // No module count is stated on the source page.
    modeLabel: 'Offline / Online',
    blurb: 'Industrial training for technical and non-technical students in Python, AI, Cloud, Cyber Security and more, with live projects and a certificate.',
    image: '/placeholder.svg',
    imageAlt: 'Placeholder image for Netmax industrial training',
    rating: 0,
  },
  hero: {
    eyebrow: 'Python · AI · Cloud · Cyber Security',
    h1: '6 Weeks / 6 Months Industrial Training in Chandigarh',
    accent: 'Industrial Training',
    tagline: '20+ years legacy · ISO certified · Sector 34A campus · Hands-on projects',
    // TODO confirm with Netmax: the source says Netmax has trained since 2001 and mentions an ISO certified facility on other pages; confirm the current claim and campus details.
    intro: 'Looking to advance your technical skills? Netmax Technologies offers 6 weeks and 6 months industrial training in Chandigarh, covering in-demand technologies such as Cloud Computing, Artificial Intelligence, Data Science and more. Our programme blends hands-on projects, expert mentorship and career support to help you become job-ready.',
    // TODO confirm with Netmax: the source says "ensuring you're job-ready upon completion"; this wording is softened.
    rating: { score: 0, count: 0, courseSpecific: false },
    // TODO confirm with Netmax: source rating is not confirmed as specific to this programme.
    rotatingRoles: ['Web Developer', 'Software Engineer', 'Python Developer', 'Data Engineer'],
    floatingChips: ['Python', 'Java', 'JavaScript', 'PHP', 'Django', 'Flask'],
  },
  facts: [
    { icon: 'layers', value: 'Multiple tracks', label: 'Earn a certificate that demonstrates your expertise' },
    // TODO confirm with Netmax: the source's "Modules Series" fact has no number; no count is stated.
    { icon: 'graduation', value: 'Beginner level', label: 'No coding experience required' },
    { icon: 'clock', value: '6 weeks or 6 months', label: '1.5 hours of classroom training plus 1.5 hours of practical work a day' },
    // TODO confirm with Netmax: the source hero says "4 months – 6 Months"; the FAQ says 45 days or 6 months.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online, offline and weekend batches' },
  ],
  overview: {
    heading: '6 weeks and 6 months industrial training programme',
    paragraphs: [
      'Our 6 Weeks/6 Months Industrial Training in Chandigarh is designed to help students and professionals upgrade their skills with in-demand technologies like Cloud Computing, Data Science, AI, Web Development, Full Stack development, Java, C & C++ and more. Participants gain practical experience that enhances their career prospects.',
    ],
  },
  whatYouLearn: [
    'Python programming: basics to advanced concepts, including data structures, web frameworks (Django and Flask) and data analytics.',
    'Machine learning: supervised and unsupervised learning, neural networks and AI integration.',
    'Artificial intelligence: AI fundamentals, robotics, deep learning and natural language processing (NLP).',
    'Digital marketing: SEO, PPC, Google Analytics, content marketing, email marketing and social media strategies.',
    'Web designing: user experience (UX) and user interface (UI) design, responsive web design and front-end development.',
    'Cloud computing: cloud services, virtualisation and cloud security.',
    'MERN full stack development: front-end, back-end and database technologies.',
    'Web development: from HTML/CSS to full-stack JavaScript, building end-to-end web applications.',
    'Business analysis and data visualisation.',
    // TODO confirm with Netmax: the source gives no description for the last item. The source also lists Software Development, Java, PHP, Cyber Security and Mobile App Development in an FAQ; confirm the complete track list. "Continuously updated" source claim is not independently verified.
  ],
  learnHeading: 'Topics covered across the industrial training programmes',
  includesHeading: 'Flexible learning options',
  includesIntro: 'Understanding the diverse needs of students, we offer flexible learning options.',
  includes: [
    'Online training: learn from home with interactive online sessions.',
    'In-class training: face-to-face learning in a collaborative environment.',
    'Weekend batches: for working professionals who want to upgrade their skills without disrupting their job.',
    'Free demo class: experience our teaching method and course structure before enrolling.',
  ],
  whyChoose: {
    heading: 'Why join Netmax for 6 weeks and 6 months industrial training in Chandigarh',
    subheading: 'Here is what you get with Netmax industrial training.',
    // TODO confirm with Netmax: the source cards are template text about Machine Learning and AI. These eight cards are editorial rewrites from claims elsewhere on the page; approve the whole block.
    items: [
      { icon: 'mentor', title: 'Professional trainers', text: 'Learn from trainers who are working professionals with years of experience in the field.' },
      { icon: 'award', title: 'Certificate of completion', text: 'Receive a Netmax certificate after you complete the training successfully.' },
      { icon: 'calendar', title: 'Online, classroom and weekend batches', text: 'Pick the format that suits you: online, in-class or weekend batches for working professionals.' },
      { icon: 'code', title: 'Hands-on practical training', text: 'Work on case studies, projects and assignments alongside your classes.' },
      { icon: 'refresh', title: 'Updated course content', text: 'Course content is continuously updated to reflect current trends and technologies.' },
      { icon: 'wallet', title: 'Clear fees', text: 'Call us for the latest fee. We occasionally offer discounts, and you can try a free demo class first.' },
      { icon: 'target', title: 'One-to-one support', text: 'Talk to your teachers and fellow students in one-to-one mentorship sessions.' },
      { icon: 'briefcase', title: 'Career support', text: 'Resume building, interview preparation and placement assistance through our network of industry partners.' },
    ],
  },
  whoIsFor: {
    heading: 'Who should join industrial training in Chandigarh?',
    // No subheading: the source does not provide one for this section.
    items: [
      { icon: 'graduation', label: 'Technical students', text: 'Students doing technical courses such as B.Tech, BCA, MCA, BSc, MSc and M.Tech.' },
      { icon: 'briefcase', label: 'Non-technical students', text: 'Students pursuing non-technical courses such as BBA, MBA and similar programmes.' },
      { icon: 'trending', label: 'Students planning to study abroad', text: 'Students who wish to pursue higher studies abroad can also benefit from our courses.' },
      { icon: 'target', label: 'School pass-outs', text: 'Students who have finished school and are interested in choosing a technical course in future.' },
    ],
    trial: {
      heading: 'Want to try before you join?',
      text: 'Take 2 free demo days. Call +91 8699644644.',
    },
    // TODO confirm with Netmax: the source's second audience block is Data Science template text and is excluded. The og:description names B.Tech, BCA and MCA students; confirm the wider eligibility list above.
  },
  careerAssistance: {
    heading: 'Career support and placement assistance',
    items: ['Resume building', 'Interview preparation', 'Job placement assistance'],
    text: 'At Netmax Technologies we provide job assistance, and most of our students have secured jobs in various companies. We also have tie-ups with reputed companies in the Tricity.',
    // TODO confirm with Netmax: verify placement outcomes and Tricity tie-ups before publication. Do not add partner logos, company names or the four "placed in Orion eSolution" student cards until Netmax supplies consent, photos and wording. No salary guarantees.
  },
  certification: {
    heading: 'Certification in 6 weeks and 6 months courses',
    benefits: [
      { title: 'Certify your skills', text: 'Your Netmax industry-oriented certificate validates the practical skills you gained during training.' },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition.' },
      { title: 'Advance in your career', text: 'Share your certificate with employers to highlight your capabilities and job-ready skills.' },
    ],
    image: '/placeholder.svg',
    // TODO confirm with Netmax: replace the placeholder with the approved current certificate image. Alt text: Netmax Technologies course completion certificate.
  },
  description: {
    heading: 'Benefits and future scope of industrial training in Chandigarh',
    paragraphs: [
      'Our 6-week and 6-month training programmes provide a strong platform to bridge the gap between academic learning and professional skills. Training also gives you the chance to become familiar with an industrial environment alongside your curriculum, which can help give your future the right direction.',
      'Industrial training equips students with practical skills and real-world experience, which helps them become job-ready in a competitive market. It also lets learners stay up to date with the tools and technologies that industries ask for today. In the long run, this practical exposure builds confidence and can open doors to better career opportunities.',
    ],
    // TODO confirm with Netmax: the source's two headings have been combined under one editorial heading and claims softened. This is general-benefit copy, not a Netmax result.
  },
  faqs: [
    { category: 'General Information', question: 'What is the duration of the industrial training course?', answer: 'The source page lists both 45 days and 6 months, with 1.5 hours of classroom training and 1.5 hours of practical assignments.' },
    { category: 'General Information', question: 'What are the prerequisites for enrolling?', answer: 'There are no particular requirements. A basic understanding of computers and the internet is helpful.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Is industrial training available online or on campus in Chandigarh?', answer: 'Netmax states that classes are available both in person and online.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What IT courses are covered under the training?', answer: 'The source lists Web Development, Software Development, Python, Java, PHP, Data Science and AI, Machine Learning, Cloud Computing, Cyber Security, Mobile App Development and Digital Marketing.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What languages are covered?', answer: 'The source lists Python, Java, JavaScript and PHP.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certification after completing the course?', answer: 'Yes. The source says students receive an institute certification after successfully completing the course.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain?', answer: 'The source describes case studies, real-world projects and assignments.' },
    { category: 'Instructors and Support', question: 'Who are the instructors?', answer: 'The source describes instructors as field professionals with years of experience and practical knowledge.' },
    { category: 'Instructors and Support', question: 'What support is available during the course?', answer: 'The source says students can communicate with teachers and other students through one-to-one mentorship sessions.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'The source lists resume building, interview preparation and job placement assistance.' },
    { category: 'Enrollment and Admission', question: 'How do I enroll?', answer: 'The source says students can complete the online registration form or visit the institute to register.' },
    { category: 'Enrollment and Admission', question: 'Are scholarships or discounts available?', answer: 'The source says discounts are occasionally offered. Contact the admissions office for current details.' },
  ],
  showReviews: false,
  showPlacementLogos: false,
  related: [
    'digital-marketing-course-chandigarh',
    'data-science-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'devops-certification-training-course-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'cyber-security-training-course-in-chandigarh',
    // TODO confirm with Netmax: additional related-course entries from the source's popular-courses list are editorial and only published courses are shown.
  ],
  downloads: {
    fallback: {
      heading: 'Industrial training resources',
      description: 'The syllabus and interview-question PDFs are not yet available. Contact Netmax on +91 8699644644 for the current course details.',
    },
    // TODO ask Netmax for a combined industrial-training syllabus PDF and whether to supply an interview-questions PDF or hide that button. No placeholder PDFs are committed.
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
