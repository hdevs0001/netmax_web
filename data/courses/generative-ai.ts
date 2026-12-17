import type { Course } from '@/types/course'

const slug = 'generative-ai-course-chandigarh'
const module = (title: string, topics: string[]) => ({ title, topics })

/**
 * Source: https://netmaxtech.com/generative-ai-course-chandigarh/
 * TODO confirm with Netmax: duration, prerequisites, merged syllabus/module count,
 * practical exercise count, ratings, gallery/event assets and source-specific tool coverage.
 */
export const generativeAI = {
  slug,
  status: 'published',
  meta: {
    title: 'Generative AI Course in Chandigarh | LLMs & Tools | Netmax',
    description: 'Work with LLMs, prompts and AI tools through hands-on projects. Generative AI course in Chandigarh for students and working professionals. Book a free demo.',
    ogImage: 'https://netmaxtech.com/wp-content/uploads/2025/09/Artificial-Intelligence.jpeg',
  },
  card: {
    category: 'AI & Data',
    title: 'Generative AI',
    durationLabel: '6 Weeks',
    modulesLabel: '13 Modules', // TODO: source page says 20; the supplied editorial syllabus has 13.
    modeLabel: 'Online / Offline',
    blurb: 'Build chatbots and AI apps with LLMs, prompts and Python, with a capstone project.',
    image: 'https://netmaxtech.com/wp-content/uploads/2025/09/Artificial-Intelligence.jpeg', // TODO use a confirmed course-specific card image if Netmax supplies one.
    imageAlt: 'Artificial intelligence illustration for the Generative AI course',
    rating: 4.8, // TODO confirm that this rating is course-specific.
  },
  hero: {
    eyebrow: 'LLMs · Prompting · LangChain · Diffusion',
    h1: 'Generative AI Course in Chandigarh',
    accent: 'Generative AI',
    intro: 'At Netmax Technologies, you learn generative AI by building. Every concept is followed by a coding exercise in our lab or on Google Colab, and the course ends with a capstone project you can show to employers. We help with your resume, LinkedIn and interview preparation, and share openings with hiring partners across the Tricity. We cannot promise a job, because that depends on your skills and your interviews.',
    rating: { score: 4.8, count: 868, courseSpecific: false },
    rotatingRoles: ['Generative AI Developer', 'Junior AI Engineer', 'Automation Developer', 'Prompt Engineer'],
    floatingChips: ['Python', 'LLMs', 'LangChain', 'Hugging Face', 'Transformers', 'Diffusion'],
  },
  facts: [
    { icon: 'graduation', value: '13 Modules', label: 'Earn a certification that demonstrates your expertise in generative AI' },
    { icon: 'code', value: 'Beginner level', label: 'No previous coding experience required; Python basics are covered at the start' }, // TODO confirm prerequisites.
    { icon: 'clock', value: '6 weeks', label: '1.5 hours of class a day' }, // TODO confirm duration.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes' },
  ],
  overview: {
    heading: 'Generative AI course overview',
    paragraphs: [
      'NetMax provides a full Generative AI course with practical knowledge, lab facilities and placement assistance.',
      'Objective: equip learners with theoretical knowledge and practical skills in generative AI, including foundational models, large language models (LLMs), LangChain and real-world applications.',
      'Assessment: weekly assignments and a final capstone project.',
    ],
  },
  whatYouLearn: [
    'Work with LLMs through APIs and write effective prompts (zero-shot, few-shot, chain-of-thought).',
    'Build chatbots and AI apps with LangChain and Streamlit.',
    'Use Hugging Face models, Python and Google Colab.',
    'Collect data with APIs and web scraping.',
    'Generate text and images, including style transfer.',
    'Understand VAEs, GANs, transformers and diffusion models.',
    'Fine-tune efficiently with LoRA and quantisation.',
    'Evaluate models with metrics like perplexity, BLEU, ROUGE and FID.',
  ],
  includesHeading: 'This course includes',
  includes: ['100% practical training', '62 coding exercises'], // TODO confirm exercise count.
  syllabusHeading: 'Generative AI syllabus',
  syllabus: {
    groups: [
      {
        title: 'Foundations',
        modules: [
          module('1. Introduction to generative AI and VAEs (Week 1)', [
            'Overview of generative AI: applications (image generation, text generation, music synthesis) and model types (VAEs, GANs, diffusion models, LLMs).',
            'Key concepts: probability distributions, likelihood and latent spaces.',
            'VAEs: encoder-decoder framework, KL divergence and reparameterisation trick.',
            'VAE applications: image denoising and data generation.',
            'Lecture: introduction to generative AI, its impact and VAE theory.',
            'Hands-on: set up Python (TensorFlow/PyTorch, Google Colab, LangChain) and build a simple VAE for MNIST digit generation.',
            'Assignment: explore a generative AI tool (such as DALL·E mini), train a VAE on Fashion-MNIST and analyse the latent space.',
            'Outcomes: understand the scope of generative AI and VAE theory, set up a development environment and generate synthetic data with VAEs.',
          ]),
          module('2. Mathematics and statistics', ['Probability and statistics', 'Linear algebra', 'Calculus']),
          module('3. Machine learning fundamentals', [
            'Machine learning and deep learning algorithms',
            'Supervised and unsupervised learning',
            'Libraries such as Scikit-learn',
            'Algorithms such as decision trees and random forests',
          ]),
          module('4. Deep learning', [
            'Understanding neural networks', 'Activation functions and gradient descent', 'TensorFlow library',
            'Artificial neural networks (ANN)', 'Convolutional neural networks (CNN)', 'Recurrent neural networks (RNN)',
            'Generative adversarial networks (GANs)', 'Variational autoencoders (VAEs)',
          ]),
          module('5. Introduction to GenAI', [
            'Foundations and applications of generative AI',
            'Understanding probability and statistics in generative AI',
            'Introduction to generative models',
            'Deep learning for generative models',
            'Introduction to GANs and autoencoders',
            'Transformers and attention mechanisms (Attention Is All You Need)',
          ]),
        ],
      },
      {
        title: 'Generative models and LLMs',
        modules: [
          module('6. Generative models', [
            'Probabilistic models (GMMs, HMMs)', 'VAEs (latent space, reparameterisation)',
            'GANs (vanilla GAN, cGAN, CycleGAN, StyleGAN, BigGAN)',
          ]),
          module('7. Autoregressive models', ['PixelRNN', 'PixelCNN', 'Language models']),
          module('8. Flow-based models', ['Normalising flows', 'RealNVP', 'Glow']),
          module('9. Diffusion models', ['DDPMs', 'Stable Diffusion', 'Imagen', 'DALL·E']),
          module('10. Training and optimisation techniques', ['Data processing and tokenisation', 'Pre-training vs fine-tuning']),
          module('11. Prompt engineering', ['Zero-shot', 'Few-shot', 'Chain-of-thought']),
          module('12. Efficient training', ['LoRA', 'Quantisation', 'Distillation']),
          module('13. Evaluation and metrics', [
            'Text: perplexity, BLEU, ROUGE, METEOR',
            'Image: FID, Inception Score',
            'Audio: PESQ, MOS',
            'Video: FVD, SSIM',
          ]),
        ],
      },
    ],
  },
  tools: {
    heading: 'Generative AI tools and technologies',
    groups: [
      { label: 'Language and data', items: [
        { name: 'Python', icon: 'python' }, { name: 'NumPy', icon: 'numpy' }, { name: 'Pandas', icon: 'pandas' },
        { name: 'Jupyter Notebook', icon: 'jupyter' }, { name: 'Google Colab', icon: 'google-colab' },
      ] },
      { label: 'Models and apps', items: [
        { name: 'TensorFlow', icon: 'tensorflow' }, { name: 'PyTorch', icon: 'pytorch' }, { name: 'Hugging Face', icon: 'hugging-face' },
        { name: 'LangChain', icon: 'langchain' }, { name: 'Streamlit', icon: 'streamlit' }, { name: 'LLM APIs', icon: 'api' },
      ] },
    ],
  }, // TODO: source also names Matplotlib and Tkinter; confirm before adding. Listed tools without their own syllabus module remain tools only.
  features: ['6 weeks duration', 'Latest syllabus', 'PDF curriculum', '50+ devices', '100% practicals', 'Certificate of completion'], // TODO confirm duration and whether "50+ devices" is current; it appears to be lab boilerplate.
  whyChoose: {
    heading: 'Why choose Netmax for the Generative AI course in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional mentors', text: 'Learn from trainers who work on Python, machine learning and AI projects, not from slides.' },
      { icon: 'award', title: 'Prepare for certification', text: 'Finish with a Netmax completion certificate and a capstone project you can add to your resume and GitHub.' },
      { icon: 'calendar', title: 'Flexible learning, online or offline', text: 'Join in class at our Sector 34A campus or attend live online. Assignments and support are the same in both.' },
      { icon: 'code', title: '100% practical training', text: '62 coding exercises and weekly assignments. You write code in every class.' },
      { icon: 'refresh', title: 'Latest curriculum', text: 'LLMs, LangChain, Hugging Face, prompt engineering and diffusion models are part of the syllabus.' },
      { icon: 'wallet', title: 'Affordable fees', text: 'Call +91 8699644644 for the latest fee. Instalment options are available. Try a free demo first.' },
      { icon: 'live', title: 'Live expert sessions', text: 'Ask doubts live in class and get one-to-one help from your trainer when you are stuck.' },
      { icon: 'sparkles', title: 'AI-driven learning', text: 'Practise on Python, Google Colab, Hugging Face, LangChain, TensorFlow/PyTorch and Streamlit.' },
    ],
  },
  whoIsFor: {
    heading: 'Who is this programme for?',
    items: [
      { icon: 'graduation', label: 'Education', text: 'B.Tech, BCA, MCA, B.Sc and similar students who want a practical AI skill before placements.' },
      { icon: 'briefcase', label: 'Work experience', text: 'Developers, analysts and testers who want to add GenAI skills to their current role.' },
      { icon: 'trending', label: 'Career stage', text: 'Comfortable with computers? Start here and move into AI roles step by step.' },
      { icon: 'target', label: 'Aspirations', text: 'Build AI tools and automations for your own work or your clients.' },
    ],
    trial: { heading: 'Need free trial classes?', text: 'Call us on +91 8699644644 and take your 2 days of free demo classes.' },
  },
  outcomes: {
    heading: 'Jobs after the course',
    abilities: [],
    roles: [
      { title: 'Junior AI Engineer', text: 'Help build and test AI features inside products. Mostly Python, model work and fixing what breaks. Skills: deep learning, TensorFlow/PyTorch, Hugging Face.' },
      { title: 'Generative AI Developer', text: 'Build apps on top of LLMs, such as chatbots, document tools and small assistants. Skills: LLM APIs, LangChain, Streamlit.' },
      { title: 'Prompt Engineer', text: 'Write and test prompts so an AI tool gives reliable answers. Rarely a standalone fresher role, so treat it as an extra skill. Skills: zero-shot, few-shot and chain-of-thought prompting.' },
      { title: 'Automation Developer', text: 'Connect AI tools with daily business work, like replying to enquiries, sorting documents or preparing reports. Skills: Python, APIs, web scraping.' },
      { title: 'Data Analyst with AI skills', text: 'Analyse data as usual, and use AI to clean it, find patterns and explain results faster. Skills: Pandas, NumPy, Python.' },
    ],
    rolesNote: 'A certificate alone rarely gets an interview. Your work does. By the end you will have your coding exercises and a capstone project. Put them on GitHub, explain them in your resume and be ready to talk about how you built them.',
  },
  careerAssistance: {
    heading: 'Career assistance',
    items: ['Placement support', 'Professional resume help', 'LinkedIn and profile optimisation', 'Interview readiness training'],
    text: 'We help with your resume and LinkedIn profile, take mock interviews and share openings from hiring partners across the Tricity. We do not promise a job or a salary. That depends on your skills, your projects and how you do in interviews.',
  },
  certification: {
    heading: 'Generative AI certification in Chandigarh',
    benefits: [
      { title: 'Certify your skills', text: "Netmax's industry-oriented certificate validates the practical skills you gained during training." },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition.' },
      { title: 'Advance in your career', text: 'Share your certificate with employers to highlight your capabilities and job-ready proficiency.' },
    ],
    image: '/placeholder.svg', // TODO replace with the approved certificate image.
  },
  galleryHeading: 'Life at Netmax Technologies',
  // TODO confirm the event spelling/name (the legacy source alternates between TECON and Ticon).
  gallery: [
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/TICON-Awards.jpeg', alt: 'TiEcon Best Professional Team at Hackathon award' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/seminar-workspace-with-students.jpeg', alt: 'Seminar workspace with students' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/Ticon-corporate-event-training-session.jpeg', alt: 'TiEcon corporate event training session' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/colleagues-discussion-Seminar.jpeg', alt: 'Colleagues in discussion at a training seminar' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/Teacher-day-celebration.jpeg', alt: "Teachers' Day celebration at Netmax Technologies" },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/python-training-lab-group-images.jpeg', alt: 'Python training lab group' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/tech-seminar-event.jpeg', alt: 'Tech seminar' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/live-conference-attendance.jpeg', alt: 'Live conference seminar attendance' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/award-ceremony-students.jpeg', alt: 'Award ceremony with students' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/Datascience-training-lab.jpeg', alt: 'Data science training lab' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/datascience-certification.jpeg', alt: 'Data science certification completion' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/data-analytics-certificate-given-to-student.jpeg', alt: 'Data analytics certificate given to a student' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/completion-of-certificate.jpeg', alt: 'Course completion certificate' },
  ],
  description: {
    heading: 'Generative AI course explained in plain words',
    paragraphs: [
      'What is generative AI? It is a type of artificial intelligence that creates new content: text, images, code, audio or video. The model learns patterns from a large amount of existing data, then produces something new that follows those patterns.',
      'ChatGPT and Gemini write text. Stable Diffusion and DALL·E make images. All of them are built on ideas you study in this course, such as transformers, GANs, VAEs and diffusion models.',
      'How the course runs at Netmax: it takes about 6 weeks, at 1.5 hours a day. Most of that time goes into coding, not slides. You complete 62 coding exercises, get weekly assignments and finish with a capstone project.', // TODO confirm duration and exercise count.
      'You work in Python with Jupyter Notebook and Google Colab. The tools include TensorFlow, PyTorch, Hugging Face, LangChain, NumPy and Pandas. You also work with LLMs through APIs and build small apps with Streamlit.',
      'Your first week: set up Python, Google Colab and LangChain, then build a simple variational autoencoder (VAE) that generates handwritten digits from MNIST. For the assignment, try a tool like DALL·E mini and train a VAE on Fashion-MNIST to see how the latent space behaves. It is a small result, but it shows how the whole course works: you learn an idea, then you build it the same week.',
      'Where generative AI is used: chatbots and virtual assistants, translation, photo editing, video generation, music, medical imaging and document generation. Teams in marketing, software, customer support and design already use these tools daily, so employers look for people who can use them with care, not just type a prompt.',
      'Who should join: college students, fresh graduates, working developers or analysts, and people switching careers. You do not need to be an expert, and we cover Python basics at the start. But be honest with yourself: there is real maths in this course, and a lot of coding. If you can practise a little every day, you can handle it.',
      'If you only want to use AI tools better at work, our Prompt Engineering course may fit you more. If you want to build AI agents later, finish this course first and then look at our Agentic AI course.',
    ],
  },
  faqHeading: 'Frequently asked questions about the Generative AI course',
  // TODO confirm the editorial grouping: the source has five tabs and a flat list of 14 questions.
  faqs: [
    { category: 'General Information', question: 'What is the duration of the Generative AI course?', answer: 'About 6 weeks (45 days), with 1.5 hours of classroom training and 1.5 hours of practical assignments.' }, // TODO confirm source FAQ also states 6 months.
    { category: 'General Information', question: 'What are the prerequisites for enrolling?', answer: 'There are no particular requirements. A basic understanding of computers and the internet is helpful, and we cover Python basics at the start. The course includes real maths and a lot of coding.' }, // TODO confirm prerequisites.
    { category: 'General Information', question: 'Is the course available online, or do I need to attend in person?', answer: 'We provide classes both in person and online. You can choose the format that suits you.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the Generative AI course?', answer: 'Python, machine learning, deep learning, neural networks, generative models, transformers, prompt engineering and model evaluation. See the syllabus for details.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certificate after completing the course?', answer: 'Yes. You receive a certificate from our institute after completing the course successfully.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain?', answer: 'You gain practical experience through coding exercises, case studies, real-world projects, assignments and a capstone project.' },
    { category: 'Instructors and Support', question: 'Who are the instructors?', answer: 'Our trainers are professionals in the field with years of experience. They bring practical knowledge and real-world insights to the classroom.' },
    { category: 'Instructors and Support', question: 'What kind of support will I receive during the course?', answer: 'You can talk to your teachers and fellow students in one-to-one mentorship sessions.' },
    { category: 'Enrollment and Admission', question: 'How do I enroll in the Generative AI course?', answer: 'Complete the online registration form on our website, or visit our institute to finish registration.' },
    { category: 'Enrollment and Admission', question: 'What is the admission process?', answer: 'You complete an application, attend a short interview and pay the course fee.' }, // TODO confirm the interview step.
    { category: 'Enrollment and Admission', question: 'Are there any scholarships or discounts available?', answer: 'We occasionally offer discounts. Please contact our admissions office to learn more.' }, // TODO confirm; no scholarship is named in the source.
    { category: 'Post-Course Opportunities', question: 'Do you provide career support?', answer: 'Yes. We help with resume building, interview preparation and job placement assistance.' },
    { category: 'Post-Course Opportunities', question: 'What job roles can I expect after the course?', answer: 'Roles you can apply for include Junior AI Engineer, Generative AI Developer, Automation Developer and Data Analyst with AI skills.' }, // TODO source answer was template copy about web designing.
    { category: 'Post-Course Opportunities', question: 'Do you provide job placement assistance?', answer: 'Yes, through our network of industry partners. We do not promise a job.' },
  ],
  related: [
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'data-science-training-in-chandigarh',
    'python-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'devops-certification-training-course-in-chandigarh',
  ],
  downloads: {
    // TODO wire /downloads/generative-ai-syllabus.pdf only after Netmax supplies the approved PDF.
    fallback: { heading: 'Generative AI syllabus', description: 'The approved syllabus PDF is not available yet. Contact Netmax on +91 8699644644 for the current course details.' },
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
  showReviews: false,
  showPlacementLogos: false,
} satisfies Course
