import type { Course } from '@/types/course'

const slug = 'data-structure-course-chandigarh'

export const dataStructure = {
  slug,
  status: 'published',
  meta: {
    title: 'Data Structure Course in Chandigarh | Netmax',
    // TODO confirm with Netmax: the live page's exact og:description was not exposed in the rendered page; this uses visible hero copy.
    description: 'Join us to build a strong foundation in Data Structures and enhance your problem-solving skills with our Data Structure Course at Netmax Technologies, Chandigarh! You’ll learn essential concepts like arrays, linked lists, stacks, queues, and more, all through hands-on practice.',
    timeRequired: 'P4M', // TODO confirm with Netmax: FAQ says 45 days with classroom and practical hours.
  },
  card: {
    category: 'Development',
    title: 'Data Structure',
    durationLabel: '4 Months', // TODO confirm with Netmax: FAQ says 45 days.
    modulesLabel: '12 Modules', // TODO confirm with Netmax: hero says 20+ Modules Series.
    modeLabel: 'Online / Offline',
    blurb: 'Learn arrays, linked lists, stacks, queues, trees, graphs, searching and sorting with daily coding practice.',
    image: '/placeholder.svg', // TODO replace with confirmed og:image / approved course artwork.
    imageAlt: 'Data structures and algorithms illustration for the Netmax course',
    rating: 0, // The source card says 4.5 and the hero rating is not course-specific; no rating is displayed here.
  },
  hero: {
    eyebrow: 'Arrays · Linked Lists · Trees · Graphs',
    h1: 'Data Structure Course in Chandigarh',
    accent: 'Data Structure',
    tagline: 'Daily coding practice · Online and offline · Sector 34A campus',
    intro: [
      'Join us to build a strong foundation in Data Structures and enhance your problem-solving skills with our Data Structure Course at Netmax Technologies, Chandigarh. You’ll learn essential concepts like arrays, linked lists, stacks, queues, and more, all through hands-on practice.',
      'Our trainers focus on building your logical thinking through practical examples, not just definitions. You’ll also get to work on problem-solving exercises that mirror what top companies actually ask in technical rounds. By the end of this course, you’ll be able to choose the right data structure for any problem, confidently and efficiently.',
    ],
    rating: { score: 4.8, count: 868, courseSpecific: false }, // TODO confirm with Netmax: same count appears on other course pages; Data Structure card says 4.5.
    // No rotatingRoles: the source page does not state job roles.
    floatingChips: ['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Trees', 'Graphs'],
  },
  facts: [
    { icon: 'layers', value: '12 Modules', label: 'Earn a certificate of completion' }, // TODO confirm with Netmax: hero says 20+ Modules Series.
    { icon: 'graduation', value: 'Beginner level', label: 'A basic understanding of C, C++ or Python is helpful' }, // TODO confirm with Netmax: hero says no previous coding experience is required.
    { icon: 'clock', value: '4 months', label: '1.5 hours of class a day' }, // TODO confirm with Netmax: FAQ says 45 days plus practical assignments.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes' },
  ],
  overview: {
    heading: 'Data structure course overview',
    paragraphs: [
      'Data structure is a crucial part of any programming language and software development process. In the Data Structure course provided by Netmax Technologies, Chandigarh, participants learn and understand various data structures and develop algorithm-designing skills.',
      'The course covers arrays, linked lists, stacks, queues, trees and graphs. Sorting and searching algorithms are also covered, followed by exercises and coding sessions. Trainers focus on logical thinking and problem-solving questions similar to those asked in technical interview rounds.',
    ],
  },
  whatYouLearn: [
    'Learn about sorting algorithms',
    'Learn to store data in different structures',
    'Develop analytical skills in data structures and use them efficiently',
    'Arrays, linked lists, stacks and queues',
    'Binary trees and tree traversals',
    'Graphs with BFS and DFS',
    'Shortest paths with Dijkstra’s algorithm',
    'Linear and binary search',
    'Bubble, selection, insertion, quick and merge sort',
    'Hashing with hash tables and hash functions',
    'Time complexity of common operations',
  ], // TODO confirm with Netmax: bullets after the first three are editorial syllabus summaries.
  learnHeading: 'What you will learn',
  includesHeading: 'This course includes',
  includes: ['Certificate of completion'], // TODO confirm with Netmax: other Udemy-style template items are omitted.
  syllabusHeading: 'Data structure syllabus',
  syllabus: {
    // TODO confirm with Netmax: the source is a flat topic list; these 12 modules consolidate its headings for the shared syllabus component.
    groups: [{
      title: 'Data structures and algorithms',
      modules: [
        { title: '1. Arrays', topics: ['1D and 2D arrays', 'Declaration and initialisation', 'Creation and traversal', 'Insertion and deletion', 'Practice questions', 'Advantages and disadvantages of arrays', 'Applications of arrays'] },
        { title: '2. Linked lists', topics: ['Array vs linked list', 'Singly, circular and doubly linked lists', 'Creation and traversal', 'Insertion at the beginning, end and a specific position', 'Deletion at the beginning, end and a specific position', 'Practice questions'] },
        { title: '3. Stacks', topics: ['Push and pop operations', 'Stack using an array', 'Stack using a linked list', 'Examples'] },
        { title: '4. Queues', topics: ['Enqueue and dequeue operations and applications', 'Queue using an array', 'Queue using a linked list', 'Priority queues'] },
        { title: '5. Binary trees', topics: ['Types of binary trees', 'Recursion', 'Inorder, preorder and postorder traversal', 'Constructing a binary tree from postorder and inorder, or preorder and inorder traversals', 'Practice questions'] },
        { title: '6. Graphs', topics: ['Types and terminology', 'Graph representations: adjacency matrix, adjacency list and multilist', 'Breadth-first search (BFS)', 'Depth-first search (DFS)'] },
        { title: '7. Shortest paths', topics: ['Dijkstra’s single-source shortest path algorithm'] },
        { title: '8. Searching', topics: ['Linear search', 'Binary search', 'Time complexity'] },
        { title: '9. Sorting', topics: ['Bubble sort', 'Selection sort', 'Insertion sort', 'Quick sort', 'Merge sort', 'Time complexity'] },
        { title: '10. Hashing', topics: ['Hash tables', 'Hash functions'] },
        { title: '11. Sorting a linked list', topics: ['Sorting a linked list'] },
        { title: '12. Time complexity', topics: ['Array insertion, deletion and traversal operations', 'Linked-list insertion, deletion and traversal operations', 'Stack operations', 'Queue operations', 'Binary search tree operations'] },
      ],
    }],
  },
  tools: {
    heading: 'Languages and tools',
    groups: [{ label: 'Used in class', items: [
      { name: 'Java', icon: 'java' }, { name: 'C', icon: 'c' }, { name: 'Python', icon: 'python' }, { name: 'Visual Studio Code', icon: 'vscode' },
    ] }],
  }, // TODO confirm with Netmax: source shows four logos only; C++ appears in the FAQ prerequisite, not the logos.
  features: [
    'Latest syllabus', 'Free study material',
    '100% practical training', // TODO confirm with Netmax: change to “Practical training” if the 100% claim is not supported.
    'Certificate of completion',
    'Live projects', // TODO confirm with Netmax: no project is named in the syllabus.
    'Interview preparation',
    'ISO certified facility', // TODO confirm with Netmax: may be generic facility copy.
  ],
  // TODO confirm with Netmax: approve the complete rewritten block; source cards contain copied AI/data-science language.
  whyChoose: {
    heading: 'Why choose Netmax for the Data Structure course in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional trainers', text: 'Learn from trainers who are professionals in the field with years of experience and bring real-world insights to the classroom.' },
      { icon: 'award', title: 'Certificate of completion', text: 'Receive a Netmax certificate after you complete the course successfully.' },
      { icon: 'calendar', title: 'Flexible learning, online or offline', text: 'Join in class at our Sector 34A campus or attend online, with flexible timing.' },
      { icon: 'code', title: 'Practical training', text: 'Work through coding exercises and practice questions on every structure you learn.' },
      { icon: 'target', title: 'Interview-style problem solving', text: 'Trainers focus on logical thinking and the kind of questions asked in technical interview rounds.' },
      { icon: 'wallet', title: 'Clear fees', text: 'Call +91 8699644644 for the latest fee. We occasionally offer discounts, and you can try a free demo class first.' },
      { icon: 'live', title: 'One-to-one support', text: 'Talk to your teachers and fellow students in one-to-one mentorship sessions.' },
      { icon: 'briefcase', title: 'Career support', text: 'Resume building, interview preparation and placement assistance through our network of industry partners.' },
    ],
  },
  // TODO confirm with Netmax: source audience cards are copied Data Science content; these are editorial descriptions based on the FAQ and course description.
  whoIsFor: {
    heading: 'Who is this programme for?',
    items: [
      { icon: 'graduation', label: 'Students', text: 'B.Tech, BCA, MCA and similar students who want strong programming fundamentals.' },
      { icon: 'target', label: 'Interview candidates', text: 'Anyone preparing for technical interview rounds that test arrays, trees, graphs, searching and sorting.' },
      { icon: 'code', label: 'Programmers who want the basics', text: 'Learners with basic C, C++ or Python who want to organise data and write efficient programs.' },
      { icon: 'briefcase', label: 'Career starters', text: 'Beginners who want a first step towards software and programming roles.' },
    ],
    trial: { heading: 'Need free trial classes?', text: 'Call us on +91 8699644644 and take your 2 days of free demo classes.' },
  },
  careerAssistance: {
    heading: 'Career assistance',
    items: ['Placement support', 'Professional resume help', 'LinkedIn and profile optimisation', 'Interview readiness training'],
    text: 'We help with your resume and LinkedIn profile, prepare you for interviews and support your job search through our network of industry partners. We do not promise a job or a salary.',
    // TODO confirm with Netmax: source says “100% placement support” and mentions company tie-ups; neither guarantee nor unverified tie-up claim is repeated.
  },
  certification: {
    heading: 'Data structure certification in Chandigarh',
    benefits: [
      { title: 'Certify your skills', text: 'Netmax’s industry-oriented certificate validates the practical skills you gained during training.' },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition.' },
      { title: 'Advance in your career', text: 'Share your certificate with employers to highlight your capabilities.' },
    ],
    image: '/courses/data-structure-course-chandigarh/certificate.jpg', // TODO replace with the approved course certificate image.
  },
  galleryHeading: 'Life at Netmax Technologies',
  // TODO confirm with Netmax: verify TECON/Ticon event name and replace placeholders with approved real photographs.
  gallery: [
    { src: '/courses/data-structure-course-chandigarh/gallery-1.jpg', alt: 'TECON Best Professional Team at Hackathon award' },
    { src: '/courses/data-structure-course-chandigarh/gallery-2.jpg', alt: 'Seminar workspace with students' },
    { src: '/courses/data-structure-course-chandigarh/gallery-3.jpg', alt: 'Ticon corporate event training session' },
    { src: '/courses/data-structure-course-chandigarh/gallery-4.jpg', alt: 'Java training batch' },
    { src: '/courses/data-structure-course-chandigarh/gallery-5.jpg', alt: 'Teachers’ Day celebration at Netmax Technologies' },
    { src: '/courses/data-structure-course-chandigarh/gallery-6.jpg', alt: 'Python training lab group' },
    { src: '/courses/data-structure-course-chandigarh/gallery-7.jpg', alt: 'Tech seminar event' },
    { src: '/courses/data-structure-course-chandigarh/gallery-8.jpg', alt: 'Full stack certification: students receiving completion certificates' },
    { src: '/courses/data-structure-course-chandigarh/gallery-9.jpg', alt: 'Data science certification completion' },
  ],
  faqHeading: 'Frequently asked questions about the Data Structure course',
  // TODO confirm with Netmax: source has five FAQ tabs; this editorial grouping follows those labels.
  faqs: [
    { category: 'General Information', question: 'What is the duration of the Data Structure course?', answer: 'The course runs for 4 months at 1.5 hours of class a day.' }, // TODO confirm with Netmax: FAQ says 45 days with classroom and practical hours.
    { category: 'General Information', question: 'What are the prerequisites for enrolling?', answer: 'A basic understanding of C, C++ or Python is needed.' },
    { category: 'General Information', question: 'Is the course available online, or do I need to attend in person?', answer: 'We provide classes both in person and online. You can choose the format that suits you.' },
    { category: 'General Information', question: 'Will I receive a certificate after completing the course?', answer: 'Yes. You receive a certificate from our institute after you complete the course successfully.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the Data Structure course?', answer: 'Arrays, linked lists, stacks, queues, binary trees, graphs, shortest paths, searching, sorting, hashing and time complexity. See the syllabus for the full list.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain?', answer: 'You gain hands-on experience through coding exercises, case studies and assignments.' }, // TODO confirm with Netmax: source answer mentions website strategies and real-world projects.
    { category: 'Instructors and Support', question: 'Who are the instructors?', answer: 'Our trainers are professionals in the field with years of experience. They bring practical knowledge and real-world insights to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'You can talk to your teachers and fellow students in one-to-one mentorship sessions.' },
    { category: 'Enrollment and Admission', question: 'How do I enroll in the course?', answer: 'Complete the online registration form on our website, or visit our institute to finish registration.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'You complete an application, attend a short interview and pay the course fee.' }, // TODO confirm with Netmax: confirm interview step.
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'We occasionally offer discounts. Please contact our admissions office to learn more.' }, // TODO confirm with Netmax: source mentions discounts, not scholarships.
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'Yes. We help with resume building, interview preparation and placement assistance.' },
    { category: 'Post-Course Opportunities', question: 'What kind of job roles can I expect after the course?', answer: 'A data structures course builds the programming foundation used in software developer roles and technical interviews. Roles depend on your wider skills and how you do in interviews.' }, // TODO confirm with Netmax: source answer is copied from web designing and states no Data Structure roles.
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'Yes, through our network of industry partners. We do not promise a job.' },
  ],
  related: [
    'python-training-in-chandigarh', 'java-training-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh', 'data-analytics-course-in-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
  ], // TODO confirm with Netmax: editorial selection; C/C++ course is not registered in the current registry.
  downloads: { syllabusPdf: '/downloads/data-structure-syllabus.pdf' },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
  showReviews: false, // TODO ask Netmax for genuine course-specific student reviews.
  showPlacementLogos: false,
} satisfies Course
