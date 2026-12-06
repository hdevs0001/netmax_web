export const whySteps = [
  {
    title: 'Prepare for certification',
    text: 'Mock tests and lab simulations to get you exam-ready.',
    image: '/images/lab.png',
    alt: 'Students working in an air-conditioned computer lab',
  },
  {
    title: 'Latest curriculum',
    text: 'The newest frameworks and technologies, built to current industry standards.',
    image: '/images/course-dev.png',
    alt: 'Developer writing code on a laptop',
  },
  {
    title: 'Certified faculty',
    text: 'Professional industrial training in Chandigarh since 2001; thousands of students trained.',
    image: '/images/faculty.png',
    alt: 'Instructor teaching students at a whiteboard',
  },
  {
    title: '100% practical training & placement',
    text: 'Every course is project-based, with live projects and placement assistance.',
    image: '/images/live-projects.png',
    alt: 'Students building an IoT project together',
  },
] as const

export const statementText =
  'Industry-oriented curriculum, expert faculty. Real results in industrial training in Chandigarh.'

export const stats = [
  { value: 25, suffix: '+', label: 'Years of training', note: 'Since 2001' },
  { value: 10000, suffix: '+', label: 'Students trained', note: 'And counting' },
  { value: 24, suffix: '', label: 'Job-oriented courses', note: 'AI to Cloud' },
  { value: 100, suffix: '%', label: 'Placement support', note: 'Every batch' },
] as const

export const bentoTiles = [
  { icon: 'Layers', title: 'Flexible learning options', text: 'Offline and online batches for students and professionals.' },
  { icon: 'UserCheck', title: 'Personalised learning', text: 'Doubt-clearing sessions to build a solid foundation.' },
  { icon: 'Lightbulb', title: 'Simplified learning', text: 'Practical examples with a simplified approach.' },
  { icon: 'BadgeCheck', title: 'Trusted content', text: 'Course content kept current with industry needs.' },
  {
    icon: 'Rocket',
    title: 'Live projects',
    text: 'Work on real projects to build confidence.',
    image: '/images/live-projects.png',
    alt: 'Students working on a live IoT project',
    large: true,
  },
  {
    icon: 'Building2',
    title: 'Best infrastructure',
    text: 'Labs with laptops, computers and air conditioning.',
    image: '/images/lab.png',
    alt: 'Modern computer lab with rows of desktops',
    large: true,
  },
] as const

export type Student = { name: string; company: string; photo: string }

// Last five are placeholders until real placements are shared.
export const students: Student[] = [
  { name: 'Shivam', company: 'Orion eSolution', photo: '/images/portrait-1.png' },
  { name: 'Rajat Rana', company: 'Scale Healthcare', photo: '/images/portrait-3.png' },
  { name: 'Shushant', company: 'Orion eSolution', photo: '/images/portrait-1.png' },
  { name: 'Abhishek', company: 'Orion eSolution', photo: '/images/portrait-3.png' },
  { name: 'Abhinav', company: 'Orion eSolution', photo: '/images/portrait-1.png' },
  { name: 'Simran', company: 'Your company here', photo: '/images/portrait-2.png' },
  { name: 'Priya', company: 'Your company here', photo: '/images/portrait-4.png' },
  { name: 'Harleen', company: 'Your company here', photo: '/images/portrait-2.png' },
  { name: 'Kavya', company: 'Your company here', photo: '/images/portrait-4.png' },
  { name: 'Mohit', company: 'Your company here', photo: '/images/portrait-3.png' },
]

export const awards = [
  {
    title: 'Times of India Innovation Award',
    image: '/images/award-toi.png',
    alt: 'AI smart camera monitoring a city intersection',
    points: [
      'Best Innovative Project Idea in AI & ML',
      'Advanced product delivered at Senworx Labs',
      'AI/ML camera system for smart surveillance',
      'Built for security automation, traffic management and intelligent surveillance',
    ],
  },
  {
    title: 'Best Professional Team — TiEcon 2018 Hackathon',
    image: '/images/award-tiecon.png',
    alt: 'Hackathon team celebrating with a trophy on stage',
    points: [
      'Awarded by Manpreet Singh Badal, Finance Minister of Punjab',
      'Real-time image recognition to detect blacklisted vehicles',
      'AI-powered vehicle detection for public safety',
    ],
  },
] as const

export const badges = [
  'ISO Certified',
  'Times of India Award',
  'TiEcon 2018',
  'Since 2001',
  '100% Placement Support',
] as const

export const projectChips = [
  'Bullet Velocity Measurement (CSIO)',
  'Shadowgraphy for TBRL (DRDO)',
  'IIoT Sensors',
  'Smart Energy Meters',
  'CNC/PLC Digitisation',
  'ML-based Sensors',
  'Industry 4.0',
  'Computer Vision',
  'Smart City Solutions',
] as const

export const automationProducts = [
  {
    tab: 'Vision Inspection',
    title: 'Vision-Based Inspection AI Automation',
    pills: ['Cameras for inspection', 'Detects defects'],
    text: 'Computer vision and deep learning replace manual quality control with faster, more consistent inspection.',
    image: '/images/vision-inspection.png',
    status: { label: 'Defect detected', detail: 'Line 3 · 0.4s', tone: 'warn' },
  },
  {
    tab: 'Digital Checklist',
    title: 'Cloud-Powered Digital Checklist',
    pills: ['Smart inspection', 'Cloud task management'],
    text: 'Assign tasks and track progress in real time.',
    image: '/images/checklist-dashboard.png',
    status: { label: 'Checklist synced', detail: '42 of 45 tasks done', tone: 'ok' },
  },
  {
    tab: 'Air Leak Tester',
    title: 'IIoT Air Leak Tester Machine',
    pills: ['Real-time monitoring', 'Remote reporting'],
    text: 'Connected, data-driven quality control for automotive, HVAC and manufacturing.',
    image: '/images/air-leak-tester.png',
    status: { label: 'Leak test: PASS', detail: '0.02 bar drop', tone: 'ok' },
  },
  {
    tab: 'Digital SOP',
    title: 'IoT-Based Digital SOP',
    pills: ['Digital interface', 'IoT sensors'],
    text: 'Paper SOPs become smart, interactive workflows.',
    image: '/images/digital-sop.png',
    status: { label: 'Step 4 of 9', detail: 'Operator verified', tone: 'ok' },
  },
  {
    tab: 'Poka-Yoke',
    title: 'Pick-to-Light / Pick-to-Open Poka-Yoke',
    pills: ['Smart lights', 'AI-enabled'],
    text: 'LED-guided picking that prevents assembly errors.',
    image: '/images/pick-to-light.png',
    status: { label: 'Wrong bin blocked', detail: 'Bin C-12 · Station 2', tone: 'warn' },
  },
  {
    tab: 'Quality Gate',
    title: 'Cloud IoT Digital Quality Gate',
    pills: ['IoT gateway as gatekeeper', 'Automated validation'],
    text: 'A go/no-go signal from device and cloud data.',
    image: '/images/quality-gate.png',
    status: { label: 'Gate: GO', detail: 'All checks passed', tone: 'ok' },
  },
] as const

export const enquiryCourses = [
  'Digital Marketing',
  'Data Science & ML',
  'Data Analytics',
  'DevOps',
  'Full Stack Development',
  'Cyber Security with CCNA',
  'Generative AI',
  'Amazon Web Services',
  'Python',
  '6 Weeks & 6 Months Industrial Training',
  'Not sure yet',
] as const
