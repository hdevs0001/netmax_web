import type { Course } from '@/types/course'

const slug = 'prompt-engineering-course-chandigarh'
const module = (title: string, topics: string[]) => ({ title, topics })

/**
 * Source: https://netmaxtech.com/prompt-engineering-course-chandigarh/
 * TODO confirm with Netmax: course-specific rating, exact OG description, duration in FAQ,
 * live-web-hosting and ISO boilerplate, LangChain/LangGraph FAQ scope, and approved images/PDF.
 */
export const promptEngineering = {
  slug,
  status: 'published',
  meta: {
    title: 'Prompt Engineering Course in Chandigarh | Netmax',
    description: 'Learn to write effective prompts for ChatGPT and other AI tools for work and coding. Prompt engineering course in Chandigarh with a free demo. Call 8699644644.', // TODO confirm with Netmax: live OG description could not be verified separately.
    ogImage: 'https://netmaxtech.com/wp-content/uploads/elementor/thumbs/Untitled-design-3-rqchlnnmhcvkbezcls0kl0int7zqqhr05v4k1djscg.png', // TODO confirm with Netmax: source-page hero image is not independently verified as og:image.
    timeRequired: 'P1M', // TODO confirm with Netmax.
  },
  card: {
    category: 'AI & Data',
    title: 'Prompt Engineering',
    durationLabel: '1 Month',
    modulesLabel: '6 Modules',
    modeLabel: 'Online / Offline',
    blurb: 'Learn to write effective prompts for ChatGPT, Grok, Canva AI and Invideo AI, with hands-on practice and a certificate.',
    image: 'https://netmaxtech.com/wp-content/uploads/elementor/thumbs/Untitled-design-3-rqchlnnmhcvkbezcls0kl0int7zqqhr05v4k1djscg.png', // TODO confirm with Netmax: use approved course card image.
    imageAlt: 'AI tools illustration for the Prompt Engineering course',
    rating: 4.8, // TODO confirm with Netmax: source rating is not verified as course-specific.
  },
  hero: {
    eyebrow: 'ChatGPT · Grok · Canva AI · Invideo AI',
    h1: 'Prompt Engineering Course in Chandigarh',
    accent: 'Prompt Engineering',
    tagline: 'Hands-on practice · Online and offline · Sector 34A campus',
    intro: 'Netmax Technologies offers a ChatGPT Prompt Engineering Course in Chandigarh for students, professionals, freelancers and business owners. You will learn how to write precise prompts that get useful results from ChatGPT and other AI tools. The course covers practical use cases across content writing, coding, marketing and automation.',
    rating: { score: 4.8, count: 876, courseSpecific: false },
    floatingChips: ['ChatGPT', 'Grok', 'Canva AI', 'Invideo AI', 'Sora', 'Prompting'],
  },
  facts: [
    { icon: 'graduation', value: '6 Modules', label: 'Earn a certificate that shows your prompt engineering skills' },
    { icon: 'code', value: 'No coding needed', label: 'No previous experience with coding is required' }, // TODO confirm with Netmax: source also labels the course Intermediate.
    { icon: 'clock', value: '1 month', label: '1.5 hours of class a day' }, // TODO confirm with Netmax; the live FAQ has no duration question.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes' },
  ],
  overview: {
    heading: 'Prompt engineering course overview',
    paragraphs: [
      'The Prompt Engineering course at Netmax Technologies is designed for students, professionals, freelancers and business owners who want accurate, reliable and useful results from AI tools such as ChatGPT and Grok. Instead of guessing or writing one-line prompts, you learn structured techniques to guide AI responses, automate tasks and produce work-ready content.',
      'The course covers six hands-on modules over one month, with 1.5 hours of class each day and flexible online or offline batches. You practise prompt design for text, code, images and video generation across the tools covered in the syllabus.',
      'By the end of the course, you will be able to write prompts, troubleshoot poor AI outputs and apply prompt engineering to content writing, coding, marketing and automation.',
    ],
  },
  whatYouLearn: [
    'Introduction to ChatGPT and AI.',
    'Use prompts for content creation, coding and marketing.',
    'Automate tasks using AI prompting for data analysis.',
    'Design advanced prompts using DPO.',
    'Improve AI outputs by testing and refining prompts.',
    'Develop real-world projects with ChatGPT to showcase your skills.',
    'Understand AI logic and context.',
    'Create prompts for image generation and AI design tools.',
    'Generate professional emails, social media content and blogs with AI.',
    'Troubleshoot and optimise prompt results.',
    'Use prompts for learning, research and education.',
    'Understand ethical AI use and avoid bias.',
  ],
  includesHeading: 'This course includes',
  includes: ['Certificate of completion', 'Free study material', 'Practical training', 'Interview preparation'],
  syllabusHeading: 'Prompt engineering syllabus',
  syllabus: {
    groups: [{
      title: 'Prompt Engineering',
      modules: [
        module('1. Prompt engineering foundations', [
          'Core principles: clarity, specificity, context and role-playing.',
          'Prompting techniques: zero-shot, few-shot and structured outputs; avoiding common pitfalls.',
          'Overview of the AI tools used in the course: ChatGPT, Grok, Canva Magic Studio and Sora.',
          'Hands-on practice: write, test and improve prompts across different styles.',
        ]),
        module('2. ChatGPT for text, code and image generation', [
          'Advanced prompting: custom instructions, iterative refinement, JSON and tables.',
          'Professional text generation: emails, reports, documentation and summaries.',
          'Code generation: explanations, debugging and refactoring.',
          'DALL·E image creation: YouTube thumbnails, diagrams and infographics.',
        ]),
        module('3. Canva AI for professional visual design', [
          'Magic Studio: Text-to-Image, Magic Design, Magic Write and Magic Edit/Expand.',
          'Create banners, posters, social media graphics and custom illustrations.',
          'Design logos and simple brand identity elements.',
          'Build PowerPoint and Google Slides presentations with AI-generated layouts and content.',
        ]),
        module('4. Grok for advanced reasoning and problem-solving', [
          'Grok strengths: deep reasoning, real-time knowledge and a truth-seeking approach.',
          'Prompt strategies for technical depth and complex analysis.',
          'Solve IT challenges involving debugging, architecture decisions, optimisation and security.',
          'Work through real-world IT troubleshooting and design scenarios.',
        ]),
        module('5. Invideo AI for video generation', [
          'Text-to-video generation and video length and audio synchronisation.',
          'Craft video prompts using scene descriptions, camera movement, style and consistency.',
          'Professional applications: explainer videos, demos, training animations and concept visuals.',
          'Generate and refine short videos through hands-on practice.',
        ]),
        module('6. Full review and deep practice across all AI tools', [
          'Recap advanced ChatGPT prompt patterns for text, code and images.',
          'Advanced Canva workflows: multi-element designs and presentation polish.',
          'Grok problem-solving: work through harder, multi-step IT challenges.',
          'Sora refinement and storytelling: create detailed and consistent short video sequences.',
        ]),
      ],
    }],
  },
  tools: {
    heading: 'AI tools covered',
    groups: [{
      label: 'Tools used in class',
      items: [
        { name: 'ChatGPT', icon: 'api' },
        { name: 'Grok', icon: 'api' },
        { name: 'Canva AI', icon: 'api' },
        { name: 'Invideo AI', icon: 'api' },
        { name: 'Sora', icon: 'api' },
      ],
    }],
  },
  features: [
    'Latest syllabus',
    'Free study material',
    'Practical-focused training',
    'Certificate of completion',
    'Working on live projects',
    'Interview preparation',
    // TODO confirm with Netmax: live web hosting is not covered by the six-module syllabus.
    // TODO confirm with Netmax: ISO-certified facility claim before publication.
  ],
  whyChoose: {
    heading: 'Why choose Netmax for the Prompt Engineering course in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional mentors', text: 'Learn with guidance from trainers during practical sessions. // TODO confirm trainer-specific details with Netmax.' },
      { icon: 'award', title: 'Prepare for certification', text: 'Prepare for the course completion certificate with practical learning and expert support.' },
      { icon: 'calendar', title: 'Flexible learning online or offline', text: 'Choose online or offline classes to suit your schedule.' },
      { icon: 'code', title: 'Practical training', text: 'Practise prompt writing, testing and refinement across the tools in the syllabus.' },
      { icon: 'refresh', title: 'Latest curriculum', text: 'Learn prompt engineering through the six modules listed in the course syllabus.' },
      { icon: 'wallet', title: 'Affordable fees', text: 'Call +91 8699644644 for the latest fee. Try a free demo first.' },
      { icon: 'live', title: 'Live expert sessions', text: 'Ask questions and get help with course topics during training. // TODO confirm session format with Netmax.' },
    ],
  },
  whoIsFor: {
    heading: 'Who is this programme for?',
    items: [
      { icon: 'graduation', label: 'Beginners and students', text: 'Beginners learning AI basics, school and college students, and fresh graduates exploring AI.' },
      { icon: 'briefcase', label: 'Professionals and career changers', text: 'Working professionals and people considering a career change who want to use AI tools in their work.' },
      { icon: 'code', label: 'IT and non-IT learners', text: 'Learners from IT and non-IT backgrounds, including data analysts and engineers.' },
      { icon: 'target', label: 'Freelancers and business owners', text: 'Freelancers, creators, business owners and managers who want to use prompts in their work.' },
    ],
    trial: { heading: 'Need free trial classes?', text: 'Call us on +91 8699644644 and take your 2 days of free demo classes.' },
    // TODO confirm with Netmax: the six source audience cards are grouped into four cards to fit the shared component.
  },
  careerAssistance: {
    heading: 'Career assistance',
    items: ['Resume building', 'Mock interviews', 'LinkedIn profile help', 'Job assistance'],
    text: 'We help with your resume, take mock interviews and support your job search. We do not promise a job or a salary.',
    // TODO confirm with Netmax: the source calls this a "100% Job Assistance Program"; this page uses non-guaranteed placement assistance wording.
  },
  certification: {
    heading: 'Prompt engineering certification in Chandigarh',
    benefits: [
      { title: 'Certify your skills', text: 'The Netmax industry-oriented certificate validates the practical skills you have gained during training.' },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition.' },
      { title: 'Advance in your career', text: 'Share your certificate with employers to highlight your capabilities.' },
    ],
    image: '/placeholder.svg', // TODO replace with the approved certificate image.
  },
  galleryHeading: 'Gallery',
  gallery: [
    { src: '/placeholder.svg', alt: 'TECON awards at a professional team hackathon' },
    { src: '/placeholder.svg', alt: 'Corporate event and training session' },
    { src: '/placeholder.svg', alt: 'Certificate presentation at an event' },
    { src: '/placeholder.svg', alt: 'Data science training lab' },
    { src: '/placeholder.svg', alt: 'Data science course certificate' },
    { src: '/placeholder.svg', alt: 'Netmax Technologies event' }, // TODO confirm event details; source caption says placement drive.
    { src: '/placeholder.svg', alt: 'Tech seminar event' },
    { src: '/placeholder.svg', alt: 'Seminar at Chitkara University' },
  ], // TODO replace placeholders with eight approved gallery photos.
  description: {
    heading: 'What is Prompt Engineering?',
    paragraphs: [
      'Prompt Engineering is the skill of writing clear and meaningful instructions for AI tools like ChatGPT. When prompts are written correctly, AI gives better, more useful results. In simple words, Prompt Engineering teaches you how to talk to AI properly. It helps you control AI responses with clarity.',
    ],
  },
  faqs: [
    { category: 'General Information', question: 'How is this course useful for students and freshers?', answer: 'Students learn to use AI for projects and assignments, improve interview preparation, build practical portfolios and understand how companies use AI tools. This gives them an early advantage in placements and internships.' },
    { category: 'General Information', question: 'Why is Prompt Engineering becoming an important skill in jobs?', answer: 'Because companies now expect employees to work faster using AI tools, not struggle with them.' },
    { category: 'General Information', question: 'How does this course help working professionals?', answer: 'Working professionals can use prompt engineering to automate reports and documentation, improve decision-making with AI insights, save time on repetitive tasks and upgrade skills without changing careers immediately.' },
    { category: 'General Information', question: 'Is this course helpful for business owners and entrepreneurs?', answer: 'Business owners learn to use AI prompts for marketing content, business planning, customer communication and process automation.' },
    { category: 'General Information', question: 'Who can join the Prompt Engineering course at Netmax Technologies?', answer: 'Students, freshers, working professionals, freelancers and business owners can all join. No specific technical background is required to start.' },
    { category: 'General Information', question: 'Is Prompt Engineering only a short-term trend?', answer: 'The source says it is becoming a basic workplace requirement, similar to Excel or email skills.' },
    { category: 'General Information', question: 'What makes Netmax Technologies different from other institutes?', answer: 'Netmax Technologies focuses on practical, real-life use cases, industry-aligned training, a step-by-step learning approach, mentor support and guidance, and skill development with career clarity.' },
    { category: 'General Information', question: 'I am confused between multiple courses. Can someone guide me?', answer: 'Netmax offers counselling sessions to help individuals identify their goals, current skills and career plans. Based on that, the most suitable course is suggested.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Is the course theoretical or practical?', answer: 'The course is practice-oriented. Learners work on real scenarios such as content creation, automation workflows, problem-solving prompts and productivity use cases.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Does this course help improve daily work efficiency?', answer: 'The source says learners can save time by using AI correctly.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What AI tools are covered in this Prompt Engineering course?', answer: 'The six-module syllabus covers ChatGPT, Grok, Canva Magic Studio, Invideo AI and Sora. // TODO confirm with Netmax: the FAQ separately lists Google Gemini and LLaMA, which are not in the six-module syllabus.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What kind of practical experience will I gain during the training?', answer: 'Learners work on real prompt scenarios, AI task automation examples, problem-solving prompts, and business and productivity use cases.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Do I need coding knowledge to learn Prompt Engineering?', answer: 'No. Coding knowledge is not mandatory. Learners who already know the basics of Python or data tools may understand advanced concepts faster, but beginners can start without coding experience.' },
    { category: 'Curriculum and Learning Outcomes', question: 'How many projects are included in this Prompt Engineering course?', answer: 'The source describes multiple mini-projects and practical assignments, with practice after every module.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What skills will I have after completing the Prompt Engineering course?', answer: 'Learners can design effective prompts for AI tools, improve accuracy and output quality, automate daily tasks using AI, apply AI thinking to real-world problems and use prompt engineering across data, marketing, operations and development.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Does this Prompt Engineering course connect with Data Science or AI careers?', answer: 'The source says prompt engineering connects with data science, AI, analytics and automation. It supports data analysis workflows, AI-assisted decision-making, and model interaction and optimisation.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Are there practical exercises after every module?', answer: 'Yes. Practice tasks are assigned, prompt experiments are performed and real-life scenarios are discussed after each module.' },
    { category: 'Instructors and Support', question: 'Who are the instructors for this Prompt Engineering course?', answer: 'The course is taught by experienced trainers with industry exposure and practical experience using AI tools.' },
    { category: 'Instructors and Support', question: 'Will I get proper guidance if I am a beginner?', answer: 'Beginners receive step-by-step guidance. Trainers explain concepts in simple language and support learners who are new to AI or automation.' },
    { category: 'Instructors and Support', question: 'What kind of support is provided during the course?', answer: 'The source lists instructor-led guidance, doubt-clearing support during sessions, practice support after modules and help with tools and assignments.' },
    { category: 'Instructors and Support', question: 'Can I ask doubts during or after the class?', answer: 'Yes. Learners can ask questions during sessions and after class.' },
    { category: 'Instructors and Support', question: 'Is the training fully practical or mostly theoretical?', answer: 'The source describes the training as mostly practical, with live demonstrations, hands-on exercises and real prompt-building practice. // TODO confirm with Netmax: the source claims 95% practical.' },
    { category: 'Instructors and Support', question: 'Do instructors support students during projects?', answer: 'Trainers support project work by reviewing prompt logic, suggesting improvements, helping debug output issues and guiding real-world use cases.' },
    { category: 'Instructors and Support', question: 'What if I miss a class or need revision support?', answer: 'Revision support is available. Trainers help learners catch up on missed concepts, revise modules and practise again if needed.' },
    { category: 'Instructors and Support', question: 'Is weekend support available for working professionals?', answer: 'The source says weekend support is available for working professionals and business owners who cannot attend weekday sessions regularly.' },
    { category: 'Enrollment and Admission', question: 'How do I enrol in the Prompt Engineering course?', answer: 'Contact the Netmax team, visit the institute or enquire through the website. After counselling, admission confirmation and batch allocation are completed.' },
    { category: 'Enrollment and Admission', question: 'Can working professionals manage this course with their job?', answer: 'The source lists flexible weekday, weekend and sometimes evening sessions to help professionals fit training around work.' },
    { category: 'Enrollment and Admission', question: 'Are demo sessions available?', answer: 'Yes. Demo classes help learners understand the teaching style, see the tools in action and review the course structure with trainers.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process timeline?', answer: 'The source says a batch can start quickly after enrolment confirmation, depending on availability. Early registration can help secure preferred timings.' },
    { category: 'Enrollment and Admission', question: 'Can I switch batches if my timing changes?', answer: 'Batch changes can be requested. The team checks available seats and offers alternate timings; after approval, the learner continues from the next session.' },
    { category: 'Enrollment and Admission', question: 'Do you provide EMI or flexible payment options?', answer: 'The source says instalment plans and online payment options are available. Contact Netmax for current fee and payment details.' },
    { category: 'Post-Course Opportunities', question: 'Will I get placement guidance after enrolling?', answer: 'The source lists support such as interview preparation, resume building, project advice and industry insights.' },
    { category: 'Post-Course Opportunities', question: 'I have a career gap. Will this course still help me?', answer: 'The source says skill-based learning can help learners rebuild confidence and update their knowledge and skills.' },
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance after the course?', answer: 'Yes. The source says placement support is provided, along with resume guidance, interview preparation tips and industry exposure. No job or salary is guaranteed.' },
    { category: 'Post-Course Opportunities', question: 'Will this course help if I want to switch careers?', answer: 'The source says learners can build practical skills, portfolio projects and AI understanding to support career-change discussions.' },
    { category: 'Post-Course Opportunities', question: 'Will I get interview preparation support?', answer: 'The source mentions mock interviews, project discussions and common AI-related questions.' },
    { category: 'Post-Course Opportunities', question: 'Will I have real projects to show recruiters?', answer: 'Yes. The source says practical projects are included to help learners demonstrate their skills and practical understanding.' },
    { category: 'Post-Course Opportunities', question: 'Can these skills help freelancers too?', answer: 'The source says business owners can automate workflows, marketing tasks and decision processes, reducing repetitive work and improving efficiency.' },
    { category: 'Post-Course Opportunities', question: 'What should I do immediately after completing the course?', answer: 'The source recommends polishing projects, updating a resume and applying the skills in practice. Consistent practice helps maintain confidence.' },
    { category: 'Post-Course Opportunities', question: 'Does this course open opportunities in Data Science or AI roles?', answer: 'The source says prompt engineering connects with AI, analytics and data-driven careers, and can support AI and data science workflows, automation, data interpretation and technical roles.' },
    { category: 'Post-Course Opportunities', question: 'Which industries are actively hiring Prompt Engineering skills?', answer: 'The source names IT and software development companies, digital marketing and media agencies, data analytics and AI research teams, e-commerce and business automation sectors, and startups working on AI products and services.' },
  ],
  showReviews: false,
  showPlacementLogos: false,
  related: [
    'generative-ai-course-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'data-science-training-in-chandigarh',
    'python-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'digital-marketing-course-chandigarh',
  ],
  downloads: {
    syllabusPdf: '/downloads/prompt-engineering-syllabus.pdf',
    fallback: {
      heading: 'Prompt Engineering syllabus',
      description: 'The syllabus PDF is not available yet. Contact Netmax on +91 8699644644 for the current course details.',
    },
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
