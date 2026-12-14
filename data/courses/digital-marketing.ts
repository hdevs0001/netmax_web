import type { Course } from "@/types/course";

const slug = "digital-marketing-course-chandigarh";
const photo = (n: number) => `/courses/${slug}/gallery-${n}.jpg`;

export const digitalMarketing = {
  slug,
  status: "published",
  meta: {
    // TODO confirm with Netmax: the source title starts with "Best"; the superlative is dropped.
    title: "Digital Marketing Course in Chandigarh (With AI Tools) | Netmax",
    // TODO confirm with Netmax: the source og:description says "Live Client Ad Budgets"; that claim is not repeated until confirmed.
    description:
      "Learn AI-powered digital marketing in Chandigarh (Sector 34A) with SEO, Google Ads, Meta Ads and live projects. Free 2-day demo class. Call 8699644644.",
  },
  card: {
    category: "Marketing",
    title: "Digital Marketing",
    durationLabel: "4 Months",
    modulesLabel: "13 Modules",
    modeLabel: "Offline / Online",
    blurb:
      "Learn SEO, Google Ads, social media, analytics and AI tools for marketing, with live projects and placement support.",
    image: "/courses/digital-marketing-course-chandigarh/card.jpg", // TODO confirm with Netmax: placeholder; supply the real course-card image.
    rating: 4.8,
  },
  hero: {
    eyebrow: "SEO · Google Ads · Social Media · AI Tools",
    // TODO confirm with Netmax: the source h1 claims "Work on Real Live Ad Budgets"; confirm before using that claim.
    h1: "Digital Marketing Course in Chandigarh",
    accent: "Digital Marketing",
    // TODO confirm with Netmax: the FAQ says teaching since 2001; "20+" is kept as the source writes it.
    tagline:
      "20+ years legacy · ISO certified · Sector 34A campus · 100% practical training",
    intro: [
      "Looking for a digital marketing course in Chandigarh? Netmax Technologies offers training for students, fresh graduates, working professionals and business owners who want to understand online marketing. Learn how SEO, Google Ads, social media, content and analytics help businesses reach the right audience.",
      "Build your knowledge through structured learning, practical exercises and project-based activities. Whether you want to explore a digital marketing career or improve your business's online presence, this course can help you develop a strong foundation.",
    ],
    rating: { score: 4.8, count: 977 },
    rotatingRoles: [
      "Digital Marketer",
      "SEO Executive",
      "Google Ads / PPC Executive",
      "Social Media Manager",
    ],
    floatingChips: [
      "Google Ads",
      "Google Analytics 4",
      "Meta Ads",
      "SEMrush",
      "WordPress",
      "Canva",
    ],
  },
  facts: [
    {
      icon: "layers",
      value: "13 modules",
      label: "Earn a certification that demonstrates your expertise",
    },
    {
      icon: "graduation",
      value: "Beginner level",
      label: "No coding or marketing experience needed",
    },
    { icon: "clock", value: "4 months", label: "1.5 hours/day class" },
    {
      icon: "calendar",
      value: "Flexible schedule",
      label: "Online and offline classes available",
    },
    { icon: "star", value: "4.8", label: "Rated out of 5" },
  ],
  overview: {
    heading: "What is digital marketing, and why learn it now?",
    paragraphs: [
      "When was the last time you searched for a product on Google or discovered a business on social media? These everyday activities are part of digital marketing. Businesses use online channels to connect with potential customers, share useful information, and promote their products or services.",
      "Digital marketing is more than posting on social media. It includes search engine optimisation, paid advertising, content creation, email campaigns, website optimisation, and performance analysis. Each activity serves a different purpose, but they work together to support business goals.",
      "Learning digital marketing helps you understand how customers find businesses online and how marketers measure campaign performance. With practical knowledge and consistent practice, you can explore career paths in SEO, paid advertising, social media, content marketing, and other digital marketing areas.",
    ],
  },
  whatYouLearn: [
    "How search engines work and how to rank a website on Google",
    // TODO confirm with Netmax: who funds the ad budget and whether it is a real ad account; the source says both "real budget" and "practice website or a live ad account".
    "Running Google Ads and Meta Ads with a real budget",
    "Reading Google Analytics 4 and making decisions from the data",
    "Building a basic WordPress website",
    "Writing blogs, ad copy and email sequences",
    "Social media marketing on Instagram, Facebook and LinkedIn",
    "Landing pages and lead generation",
    "Using AI tools for content, keywords and creatives",
  ],
  // TODO confirm with Netmax: 73.5 hours on-demand video is not mentioned elsewhere; the course is described as live classes, 1.5 hours/day.
  includes: [
    "73.5 hours on-demand video",
    "Live projects and 100% practical sessions",
    "Morning, evening and weekend batches",
    "Help with Google Ads, Google Analytics and Meta Blueprint certifications",
  ],
  description: {
    heading: "AEO and GEO: marketing in the age of AI search",
    paragraphs: [
      "People now ask ChatGPT, Gemini and Perplexity before they open Google, so brands need to show up in those answers too. This is called AEO (Answer Engine Optimisation) and GEO (Generative Engine Optimisation). In class, you learn how to write content that AI tools pick up, how to structure FAQs and how to check whether your brand is being mentioned.",
    ],
    // TODO confirm with Netmax: AEO/GEO is not one of the 13 modules; ask where it is taught.
  },
  // TODO confirm with Netmax: the four syllabus groups are editorial; modules 1, 2 and 10 are based on source prose, and module 12 lists certifications rather than classroom topics.
  syllabus: {
    groups: [
      {
        title: "Foundations",
        modules: [
          {
            title: "Foundations of digital marketing",
            topics: [
              "How digital marketing differs from traditional marketing",
              "How search engines work",
              "The journey from visitor to lead to customer",
            ],
          },
          {
            title: "Website planning & creation",
            topics: [
              "Domains and hosting",
              "Setting up WordPress",
              "Building a simple website that goes live",
            ],
          },
        ],
      },
      {
        title: "Search, ads & analytics",
        modules: [
          {
            title: "Search engine optimisation (SEO)",
            topics: [
              "Keyword research and on-page SEO",
              "Off-page SEO and link building",
              "Technical SEO and local SEO",
              "Google Search Console",
              "Google algorithm updates (Panda, Penguin, Core Updates)",
            ],
          },
          {
            title: "Google Ads & PPC",
            topics: [
              "Search, Display and Remarketing campaigns",
              "Bidding strategies and Quality Score",
              "Conversion tracking and campaign optimisation",
            ],
          },
          {
            title: "Google Analytics & Tag Manager",
            topics: [
              "Setting up Google Analytics",
              "User behaviour reports and goal tracking",
              "Google Tag Manager setup",
            ],
          },
        ],
      },
      {
        title: "Content, social & conversion",
        modules: [
          {
            title: "Social media marketing",
            topics: [
              "Facebook and Instagram Ads",
              "LinkedIn for B2B marketing",
              "Content calendars",
              "Measuring return on ad spend",
            ],
          },
          {
            title: "Content marketing & blogging",
            topics: [
              "SEO-optimised blog writing",
              "Content formats (videos, infographics, podcasts)",
              "Content promotion strategy",
            ],
          },
          {
            title: "Email marketing",
            topics: [
              "Building email lists",
              "Writing email sequences and autoresponders",
              "A/B testing and avoiding the spam folder",
              "Tools like Mailchimp",
            ],
          },
          {
            title: "Landing pages & lead generation",
            topics: [
              "Designing high-converting landing pages",
              "Persuasive copywriting",
              "A/B testing and lead-nurturing workflows",
            ],
          },
        ],
      },
      {
        title: "AI, brand & certification",
        modules: [
          {
            title: "Generative AI for digital marketing",
            topics: [
              "ChatGPT for content and ad copy",
              "AI tools for keyword research",
              "AI image tools for creatives",
              "Where AI gets things wrong, and how to fix it before a client sees it",
            ],
          },
          {
            title: "Online reputation management",
            topics: [
              "Monitoring brand mentions",
              "Handling negative reviews",
              "Building a positive online presence",
            ],
          },
          {
            title: "Certifications",
            // TODO confirm with Netmax: source names "Google Adwords" and "Facebook Certification" are normalised here; confirm whether this is exam preparation only. Exams are run by Google and Meta, not Netmax.
            topics: [
              "Google Ads",
              "Google Analytics",
              "Meta (Facebook) certification",
            ],
          },
          {
            title: "Canva designing",
            topics: [
              "Creating social media graphics and ads",
              "Presentations and marketing visuals",
              "Canva's key features for marketers",
            ],
          },
        ],
      },
    ],
  },

  tools: {
    intro:
      "You practice on the same tools that agencies and in-house teams use every day.",
    groups: [
      {
        label: "Search & SEO",
        items: [
          { name: "Google Search Console", icon: "compass" },
          { name: "SEMrush", icon: "compass" },
          { name: "Google Keyword Planner", icon: "compass" },
          { name: "Ubersuggest", icon: "compass" },
          { name: "AnswerThePublic", icon: "compass" },
        ],
      },
      {
        label: "Ads & analytics",
        items: [
          { name: "Google Ads", icon: "api" },
          { name: "Meta Ads Manager", icon: "api" },
          { name: "Google Analytics 4", icon: "compass" },
          { name: "Google Tag Manager", icon: "api" },
        ],
      },
      {
        label: "Content, email & AI",
        items: [
          { name: "WordPress", icon: "workbench" },
          { name: "Mailchimp", icon: "workbench" },
          { name: "Canva", icon: "workbench" },
          { name: "ChatGPT", icon: "workbench" },
        ],
      },
    ],
  },

  features: [
    "Latest syllabus",
    "Free study material",
    "Live web hosting",
    "100% practicals",
    "Certificate of completion",
    "Working on live projects",
    "Interview preparation",
    "ISO certified facility",
  ],
  // TODO confirm with Netmax: source claims trainers run campaigns and students use real websites and live ad accounts.
  whyChoose: {
    heading: "Why students choose Netmax for the Digital Marketing course",
    subheading:
      "There are many places to learn digital marketing in Chandigarh. Here is what students tell us they like about Netmax.",
    items: [
      {
        icon: "mentor",
        title: "Trainers who do the work",
        text: "Your classes come from people who run campaigns, not people who read from slides.",
      },
      {
        icon: "badge",
        title: "Certification help",
        text: "Get exam-ready for Google Ads, GA4 and Meta Blueprint with practice questions and expert guidance.",
      },
      {
        icon: "calendar",
        title: "Online and classroom",
        text: "Pick what suits you. Students from Mohali and Panchkula join online with the same live sessions.",
      },
      {
        icon: "code",
        title: "100% practical training",
        text: "Every module ends with a task you have to complete.",
      },
      {
        icon: "refresh",
        title: "An updated syllabus",
        text: "GA4, AI tools and AEO/GEO are already part of the course.",
      },
      {
        icon: "wallet",
        title: "Clear fees",
        text: "Call us for the latest fee. Installment options are available. Try a demo first, then decide.",
      },
      {
        icon: "live",
        title: "Live projects",
        text: "You practice on real websites and real ad accounts.",
      },
      {
        icon: "sparkles",
        title: "Placement support",
        text: "Resume, LinkedIn, mock interviews and referrals to companies across the Tricity.",
      },
    ],
  },
  whoIsFor: {
    heading: "Who should join this Digital Marketing course in Chandigarh?",
    subheading:
      "You do not need a marketing background to join. Here is who gets the most out of this course.",
    items: [
      {
        icon: "graduation",
        label: "College students & fresh graduates",
        text: "Add a skill that employers look for before you start applying.",
      },
      {
        icon: "briefcase",
        label: "Job seekers & career switchers",
        text: "Any company that sells online needs a digital marketer. Your old field does not matter.",
      },
      {
        icon: "trending",
        label: "Working professionals",
        text: "Evening and weekend batches let you learn without leaving your job.",
      },
      {
        icon: "target",
        label: "Business owners & entrepreneurs",
        text: "Run your ads, skip agencies. Freelancers can sell more services.",
      },
    ],
    trial: {
      heading: "Want to try before you join?",
      text: "Sit in on 2 free demo classes. Meet the trainer, see how the class runs, then decide.",
    },
  },
  careerAssistance: {
    heading: "Career assistance: your future, our mission",
    items: [
      "100% placement support",
      "Professional resume help",
      "LinkedIn & profile optimisation",
      "Mock interviews",
    ],
    // TODO confirm with Netmax: the source sentence "We help you get ready for one" is cut off; this is the supplied rewording.
    text: "We help you get ready for the job market and connect you with companies that are hiring across Chandigarh, Mohali and Panchkula. We at Netmax Technologies provide job assistance and most of our students have secured jobs in various companies. We have tie-ups with many companies in the Tricity.",
  },
  certification: {
    heading: "Digital Marketing course in Chandigarh with certification",
    benefits: [
      {
        title: "Certify your skills",
        text: "Your Netmax certificate shows the practical skills you built during training. It comes from our ISO certified institute.",
      },
      {
        title: "Stand out from the competition",
        text: "Add it to your resume and LinkedIn. Alongside it, we help you prepare for Google Ads, Google Analytics and Meta Blueprint certifications. Those exams are run by Google and Meta, and recruiters know them.",
      },
      {
        title: "Advance in your career",
        text: "Share your certificates with employers to show you are ready to work.",
      },
    ],
    image: "/courses/digital-marketing-course-chandigarh/certificate.jpg", // TODO confirm with Netmax: placeholder; supply the real certificate image.
  },
  outcomes: {
    heading:
      "Jobs after completing the Digital Marketing course, and what they pay",
    abilities: [],
    roles: [
      { title: "SEO Executive / SEO Analyst", salary: "₹2.5L – ₹5L per year" },
      { title: "Google Ads / PPC Executive", salary: "₹3L – ₹6L per year" },
      { title: "Social Media Manager", salary: "₹2.5L – ₹5L per year" },
      { title: "Content Marketing Executive", salary: "₹2L – ₹4.5L per year" },
      {
        title: "Digital Marketing Manager (2–3 years' experience)",
        salary: "₹6L – ₹12L per year",
      },
      {
        title: "Freelance Digital Marketer",
        salary: "₹30,000 – ₹1,00,000 per month",
      },
    ],
    // TODO confirm with Netmax: salary ranges are Netmax's own and unsourced; request basis/date or label them indicative.
    rolesNote:
      "These are typical ranges for the Tricity. Where you land depends on your skills, your portfolio and how well you do in interviews. Companies in Chandigarh, Mohali and Panchkula hire for these roles through the year, and our placement team shares openings with students.",
  },
  projectsHeading: {
    label: "How we teach",
    heading: "Live projects, not just theory",
    accent: "Live projects",
    // TODO confirm with Netmax: this is a prose version of the source's four-step weekly process; confirm practice websites and live ad-account access.
    intro:
      "Here is how a normal week looks: you learn a topic in class; you apply it the same day on a practice website or a live ad account; your trainer checks your work and tells you what to fix; you repeat until the result is good.",
    closing:
      "By the end, you have projects to show, such as an SEO audit, a Google Ads campaign, a social media calendar and an email sequence. Employers and clients ask to see exactly this.",
  },
  projects: [
    { title: "WordPress website" },
    { title: "SEO audit" },
    { title: "Google Ads campaign" },
    { title: "Social media calendar" },
    { title: "Email sequence" },
  ],
  // TODO confirm with Netmax: source prints a literal "[number]" placeholder; the number is dropped. Ask for the real project count and descriptions.
  showReviews: false, // TODO confirm with Netmax: ask for real student reviews; the source review widget is empty.
  // TODO confirm with Netmax: gallery images are placeholders; the source spells the first event TECON/Ticon; confirm the official name.
  // TODO confirm with Netmax: source repeats Teacher's Day; one entry is kept here unless there are two distinct photos.
  gallery: [
    { src: photo(1), alt: "TiEcon Best Professional Team at Hackathon award" },
    { src: photo(2), alt: "Seminar workspace with students" },
    { src: photo(3), alt: "TiEcon corporate event training session" },
    {
      src: photo(4),
      alt: "Java and Angular batch (6 weeks & 6 months industrial training)",
    },
    { src: photo(5), alt: "Colleagues discussion at a Java training seminar" },
    { src: photo(6), alt: "Teacher's Day celebration at Netmax Technologies" },
    { src: photo(7), alt: "Python training lab group" },
    { src: photo(8), alt: "Tech seminar event" },
    { src: photo(9), alt: "Live conference seminar attendance" },
    { src: photo(10), alt: "Award ceremony with students" },
    {
      src: photo(11),
      alt: "Full stack certification: students receiving completion certificates",
    },
    { src: photo(12), alt: "Data science training lab" },
    { src: photo(13), alt: "Seminar by Jagdeep Singh at Chitkara University" },
    { src: photo(14), alt: "CCNA training lab" },
    { src: photo(15), alt: "Basic computer training program" },
    { src: photo(16), alt: "Data analytics students training" },
    { src: photo(17), alt: "Data science certification completion" },
    { src: photo(18), alt: "Java training certification" },
    {
      src: photo(19),
      alt: "Data analytics and business analytics certificate given to a student",
    },
    { src: photo(20), alt: "Course completion certificate" },
    { src: photo(21), alt: "Industrial training for college students" },
  ],
  faqs: [
    // TODO confirm with Netmax: FAQ categories are editorial assignments; source lists FAQs flat.
    {
      category: "General Information",
      question:
        "Is this digital marketing course in Chandigarh good for beginners?",
      answer:
        "Yes. We start from zero, with what digital marketing is and how a website works. You do not need coding or marketing experience. We have taught engineers, commerce and arts graduates, and homemakers returning to work.",
    },
    {
      category: "General Information",
      question:
        "How is Netmax different from other digital marketing institutes in Chandigarh?",
      answer:
        "We have been teaching since 2001 and run an ISO certified facility. Our rating is 4.8 from 977 ratings. Classes focus on live projects and tools used in real jobs, and the syllabus already includes GA4, AI tools and AEO/GEO.",
    },
    {
      category: "General Information",
      question: "Can I learn online?",
      answer:
        "Yes. Online students join the same live classes and get the same assignments, tools and support. This works well if you live in Mohali, Panchkula or another city.",
    },
    {
      category: "General Information",
      question: "How long is the course?",
      answer:
        "About 4 months at 1.5 hours a day. Weekend batches take a little longer to finish.",
    },
    {
      category: "General Information",
      question: "Can working professionals join?",
      answer:
        "Yes. The evening and weekend batches are made for people who work.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "What topics are covered?",
      answer:
        "SEO, Google Ads, social media marketing, content marketing, email marketing, Google Analytics 4, landing pages, Canva, online reputation management and AI tools for marketing. The curriculum section above lists all 13 modules.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "What practical work will I do?",
      answer:
        "You build a WordPress website, do an SEO audit, run a Google Ads campaign, plan a social media calendar and write an email sequence. You finish with a portfolio to show employers.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "Which certificates will I get?",
      answer:
        "A Netmax Course Completion Certificate. We also help you prepare for the Google Ads, Google Analytics and Meta Blueprint certifications, which are issued by Google and Meta.",
    },
    // TODO confirm with Netmax: the source refers to a "Your trainer" section that does not exist; trainer names/details are not provided.
    {
      category: "Instructors and Support",
      question: "Who will teach me?",
      answer:
        "Working professionals with hands-on experience in SEO, paid ads and social media.",
    },
    {
      category: "Instructors and Support",
      question: "What support do I get during the course?",
      answer:
        "You can ask doubts in class and in the batch group, and get one-to-one help from your trainer when you are stuck.",
    },
    {
      category: "Enrollment and Admission",
      question: "What is the fee?",
      answer:
        "The fee depends on the batch and the mode. Call +91 8699644644 or visit our Sector 34A campus for the latest fee. Installment options and early offers are available.",
    },
    {
      category: "Enrollment and Admission",
      question: "Can I attend a demo class first?",
      answer:
        "Yes. We offer 2 free demo days. There is no payment and no pressure.",
    },
    {
      category: "Enrollment and Admission",
      question: "How do I enroll?",
      answer:
        "Fill the form on this page, call us, or walk in to the Sector 34A campus. After a short chat with our counsellor about your goals, you pick a batch and start.",
    },
    // TODO confirm with Netmax: this FAQ's job titles differ from the outcomes list; reconcile Social Media Executive, Email Marketing Executive and Content Marketer.
    {
      category: "Post-Course Opportunities",
      question: "Which jobs can I apply for after this course?",
      answer:
        "SEO Executive, Google Ads or PPC Executive, Social Media Executive, Content Marketer and Email Marketing Executive. Some students also start freelancing.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you offer placement help?",
      answer:
        "Yes. We help with your resume, LinkedIn profile and mock interviews, and refer students to hiring partners across the Tricity. We cannot promise a specific salary, because that depends on your skills and your interview.",
    },
  ],
  related: [
    "full-stack-web-developer-training-in-chandigarh",
    "python-training-in-chandigarh",
    "php-training-in-chandigarh",
  ],
  downloads: {
    syllabusPdf: "/downloads/digital-marketing-syllabus.pdf",
    // TODO confirm with Netmax: supply an interview-questions PDF or hide the shared button; omit the path so its existing missing-PDF fallback works.
  },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
