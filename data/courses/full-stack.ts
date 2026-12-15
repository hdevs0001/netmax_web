import type { Course } from "@/types/course";

// Source: https://netmaxtech.com/full-stack-web-developer-training-in-chandigarh/ (tidied and restructured).
const slug = "full-stack-web-developer-training-in-chandigarh";
const photo = (n: number) => `/courses/${slug}/gallery-${n}.svg`;

export const fullStack = {
  slug,
  status: "published",
  meta: {
    title:
      "Full Stack Developer Course in Chandigarh (MERN Stack & React) | Netmax",
    description:
      "Become a full stack developer with Netmax in Chandigarh. Front-end, back-end, databases and deployment with live projects, certification and interview preparation.",
    timeRequired: "P4M2W", // TODO confirm with Netmax (4.5 months vs the 45-day / 4-month / 6-month tracks)
  },
  card: {
    category: "Development",
    title: "Full Stack Development",
    durationLabel: "6 Months", // TODO confirm with Netmax
    modulesLabel: "21 Modules", // TODO confirm with Netmax: the syllabus below lists 9 modules
    modeLabel: "Offline / Online",
    blurb:
      "Are you looking for the best full stack web development training? Our course follows the latest industry standards.",
    image: "/images/course-dev.png",
    rating: 4.8,
  },
  hero: {
    eyebrow: "Full Stack · MERN · Chandigarh",
    h1: "Full Stack Web Developer Training in Chandigarh",
    accent: "Full Stack",
    intro:
      "Want to build real websites and applications from scratch, not just follow along with a tutorial? Netmax Technologies' Full Stack Web Developer Course in Chandigarh takes you from the basics of HTML and CSS all the way to building complete web applications with JavaScript, Node.js and databases. Whether you're starting fresh or moving into full stack development from another IT role, this course is built to get you job-ready.",
    rating: { score: 4.8, count: 868 }, // TODO confirm with Netmax: real rating data (also used in JSON-LD)
    rotatingRoles: [
      "Full Stack Developer",
      "Web Developer",
      "Front-End Developer",
      "Back-End Developer",
      "Software Engineer",
    ],
    floatingChips: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
    ],
  },
  facts: [
    {
      icon: "layers",
      value: "20+ Modules",
      label: "Certification on completion",
    }, // TODO confirm with Netmax module count
    {
      icon: "graduation",
      value: "Beginner level",
      label: "No prior coding experience needed",
    },
    { icon: "clock", value: "4.5 months", label: "1.5 hours/day class" }, // TODO confirm with Netmax: FAQ lists 45-day, 4-month and 6-month tracks
    {
      icon: "calendar",
      value: "Flexible schedule",
      label: "Online and offline classes",
    },
    { icon: "star", value: "4.8", label: "Rated out of 5" },
  ],
  overview: {
    heading:
      "Full Stack Developer Course in Chandigarh: complete training in web development",
    paragraphs: [
      "Choosing the right Full Stack Course in Chandigarh can be confusing with so many institutes claiming the same thing. At Netmax, our Full Stack Web Developer Course in Chandigarh is structured so you actually build things, not just watch someone else code. You'll work on the front end with HTML, CSS and JavaScript, then move into back-end development with Node.js, learn to manage databases, and finish with real, portfolio-ready projects.",
      "This isn't a course you finish and forget. Every module is designed around what companies in Chandigarh's Tricity IT hubs (Sector 34, IT Park Chandigarh, Mohali, Panchkula) are actually hiring for right now.",
    ],
    demand: {
      heading: "Demand for full stack developers",
      paragraphs: [
        "Companies don't want to hire three separate people for front end, back end and database work when one skilled developer can handle all three. That's why full stack developers are consistently in demand: they cut hiring costs, speed up projects, and can move between teams without a learning curve. If you're picking a web development course in Chandigarh with an eye on actual job openings, full stack is one of the safest bets you can make in 2026.",
        "Beyond the technical skills, you'll build the problem-solving and project-thinking ability that separates a developer who can just write code from one who can actually ship a working product.",
      ],
    },
  },
  whatYouLearn: [
    "HTML, CSS, JavaScript and frameworks like React for building user interfaces",
    "Working with SQL and NoSQL databases like MongoDB or MySQL",
    "Using Git and GitHub for code collaboration",
    "Server-side programming using Node.js, Express, or Django",
    "Hosting applications on platforms like AWS, Heroku, or Firebase",
    "Creating and consuming RESTful APIs",
  ],
  // TODO confirm with Netmax: these read like online-course copy.
  includes: [
    "Certification of completion",
    "60 articles",
    "73.5 hours on-demand video",
    "62 coding exercises",
  ],
  // TODO: the marketing copy promises React, Express and MongoDB, but the source syllabus has no modules for them.
  // TODO confirm with Netmax and add those modules here. Do not invent them.
  syllabus: {
    groups: [
      {
        title: "Front-end technologies",
        modules: [
          {
            title: "HTML5 & CSS3",
            topics: [
              "Introduction to web design, UI & UX",
              "HTML elements & attributes",
              "Block & inline elements",
              "HTML forms",
              "Input types & attributes",
              "Introduction to CSS",
              "ID, class & tag selectors",
              "Combinators & display",
              "Typography (em & rem)",
              "Borders & spacing",
              "Flex & float",
              "Positions",
              "Pseudo-classes & pseudo-elements",
              "CSS transformations & animations",
              "Media tags, embeds & fonts",
              "Media queries",
            ],
          },
          {
            title: "JavaScript & DOM",
            topics: [
              "Statements: for loop, while loop, nested loop, for…in, for…of, forEach",
              "Default functions",
              "Parameter functions",
              "Return functions",
              "Arrow functions",
              "Function expressions",
              "IIFE",
              "Callback functions",
              "Callback hell and how to overcome it with asynchronous patterns",
              "Promises",
            ],
          },
          {
            title: "Bootstrap (latest version)",
            topics: [
              "What is Bootstrap?",
              "Downloading & linking Bootstrap",
              "Bootstrap grid",
              "Tables & forms",
              "Navigation",
              "Cards, dropdowns & toggles",
              "Inputs & buttons",
              "Progress bars & spinners",
              "Carousels & modals",
            ],
          },
        ],
      },
      {
        title: "Back-end: Node.js",
        modules: [
          {
            title: "Introduction to Node.js",
            topics: [
              "What is Node.js?",
              "Advantages of Node.js",
              "Traditional web server model",
              "Node.js process model",
              "Installing on Windows",
              "Installing on macOS",
              "Working in the REPL",
              "Node.js console",
            ],
          },
          {
            title: "Node.js architecture",
            topics: [
              "JavaScript event loop",
              "Node.js vs other server-side frameworks",
              "Application areas",
              "Who uses Node.js",
              "Advantages and limitations",
              "JavaScript with Node.js",
              "Writing asynchronous code (blocking vs non-blocking)",
            ],
          },
          {
            title: "Node.js modules",
            topics: [
              "Functions",
              "Buffer",
              "Module",
              "Module types",
              "Core modules",
              "Local modules",
              "Module exports",
            ],
          },
          {
            title: "File system & path module",
            topics: [
              "Introduction to the fs module",
              "fs operations",
              "Create, open, read, write, close, rename, delete files",
              "Manipulating directories",
            ],
          },
        ],
      },
      {
        title: "Python & Django track",
        modules: [
          {
            title: "Python essentials for the back end",
            reviewNote:
              "This content appears pasted from the Python course; confirm it belongs in Full Stack",
            topics: [
              "Classes & objects (creating a class, variables & constructors, instance/class/static methods)",
              "Exception handling (errors in code, user-defined exceptions)",
              "Modules (define, import, symbol table, user-defined modules)",
              "Regular expressions (sequence characters, quantifiers, special characters)",
              "Date & time (combining date & time, timedelta)",
              "Threads (single & multitasking, thread vs process)",
              "Database connectivity (advantages of databases over files, databases used with Python, installing MySQL)",
            ],
          },
          {
            title: "Django",
            reviewNote:
              "This content appears pasted from the Python course; confirm it belongs in Full Stack",
            topics: [
              "Create an app/module (models.py, views.py)",
              "Project database (database configuration, CRUD architecture in Django, first model, make migrations & migrate)",
              "URL mapping",
              "Authentication & authorisation (own authentication, Django authentication)",
              "Sessions & cookies",
              "File uploading (files, images)",
              "Payment gateway integration (PayPal)",
            ],
          },
        ],
      },
    ],
  },
  tools: {
    intro:
      "Fullstack web development tools & technologies including HTML, CSS, JavaScript, React, Node.js, MongoDB and Bootstrap.",
    groups: [
      {
        label: "Front-end",
        items: [
          { name: "HTML5", icon: "html5" },
          { name: "CSS3", icon: "css3" },
          { name: "JavaScript", icon: "javascript" },
          { name: "React", icon: "react" },
          { name: "Bootstrap", icon: "bootstrap" },
        ],
      },
      {
        label: "Back-end",
        items: [
          { name: "Node.js", icon: "node" },
          { name: "Express", icon: "express" },
          { name: "Django", icon: "django" },
        ],
      },
      {
        label: "Databases",
        items: [
          { name: "MongoDB", icon: "mongodb" },
          { name: "MySQL", icon: "mysql" },
        ],
      },
      {
        label: "Dev & hosting",
        items: [
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "REST APIs", icon: "api" },
          { name: "AWS", icon: "aws" },
          { name: "Heroku", icon: "heroku" },
          { name: "Firebase", icon: "firebase" },
        ],
      },
    ],
    highlights: [
      {
        title: "Web application development",
        text: "Build and deploy fully functional web applications.",
      },
      {
        title: "NoSQL databases",
        text: "Learn the fundamentals of NoSQL databases like MongoDB to manage unstructured data efficiently.",
      },
      {
        title: "Project management tools",
        text: "Understand why project management matters, ensuring smooth collaboration and timely delivery.",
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
  // TODO confirm with Netmax: rewritten for web development (the source text was pasted from other courses).
  whyChoose: {
    heading: "Why choose Netmax for web development course in Chandigarh",
    items: [
      {
        icon: "mentor",
        title: "Professional mentors",
        text: "Learn from mentors who build and ship real web applications.",
      },
      {
        icon: "award",
        title: "Prepare for certification",
        text: "Practice, assignments and expert support to earn your Netmax certificate.",
      },
      {
        icon: "calendar",
        title: "Flexible learning, online or offline",
        text: "Flexible timings for students and working learners.",
      },
      {
        icon: "code",
        title: "100% practical training",
        text: "Build real projects with live APIs, databases and deployments.",
      },
      {
        icon: "refresh",
        title: "Latest curriculum",
        text: "Up-to-date HTML, CSS, JavaScript, React and Node.js aligned with current hiring needs.",
      },
      {
        icon: "wallet",
        title: "Affordable fees",
        text: "Job-focused modules at affordable pricing.",
      },
      {
        icon: "live",
        title: "Live expert sessions",
        text: "Join live sessions to clear doubts and see real workflows.",
      },
      {
        icon: "sparkles",
        title: "AI-driven learning",
        text: "Use AI tools responsibly to learn and practise faster.",
      },
    ],
  },
  // TODO confirm with Netmax: rewritten from data-science copy.
  whoIsFor: {
    heading: "Who is this program for?",
    items: [
      {
        icon: "graduation",
        label: "Education",
        text: "Students and graduates from any stream.",
      },
      {
        icon: "briefcase",
        label: "Work experience",
        text: "None needed: freshers are welcome; IT and non-IT professionals can switch careers.",
      },
      {
        icon: "trending",
        label: "Career stage",
        text: "Beginners and early-career professionals who want to become developers.",
      },
      {
        icon: "target",
        label: "Aspirations",
        text: "Anyone who wants to build complete web applications and get hired as a full stack developer.",
      },
    ],
    trial: {
      heading: "Need free trial classes?",
      text: "Call us on +91 8699644644 and take your 2 days free demo classes.",
    },
  },
  outcomes: {
    heading: "What you'll be able to do",
    abilities: [
      {
        title: "Front-end development",
        text: "Build responsive, interactive interfaces using HTML, CSS and JavaScript.",
      },
      {
        title: "Back-end development",
        text: "Write server-side logic and handle business processes, user requests and application data using Node.js.",
      },
      {
        title: "Database management",
        text: "Work with SQL and NoSQL databases (MySQL, MongoDB) to store and retrieve data efficiently.",
      },
      {
        title: "APIs",
        text: "Build and integrate RESTful APIs so your front end and back end talk to each other properly.",
      },
      {
        title: "Real projects",
        text: "Apply everything you learn to hands-on, portfolio-ready web applications.",
      },
    ],
    roles: [
      "Full Stack Developer",
      "Web Developer",
      "Front-End Developer",
      "Back-End Developer",
      "Software Engineer",
    ],
    rolesNote:
      "With hands-on training and live projects behind you, you'll be prepared to handle end-to-end web development work, not just one narrow piece of it. Netmax also provides placement assistance with tie-ups across companies in the Tricity region to help you land your first role faster.",
  },
  careerAssistance: {
    heading: "Career assistance: your future, our mission",
    items: [
      "100% placement support",
      "Professional resume help",
      "LinkedIn & profile optimisation",
      "Interview readiness training",
    ],
  },
  certification: {
    heading: "Web development course in Chandigarh with certification",
    benefits: [
      {
        title: "Certify your skills",
        text: "Netmax's industry-oriented certificate validates the practical skills you gain during training.",
      },
      {
        title: "Stand out from the competition",
        text: "Add your Netmax certificate to your resume and LinkedIn profile to stay ahead.",
      },
      {
        title: "Advance in your career",
        text: "Share your certification with employers to highlight your capabilities and job-ready proficiency.",
      },
    ],
    image: `/courses/${slug}/certificate.svg`, // TODO real certificate image
  },
  description: {
    heading: "Full Stack Developer Course description",
    paragraphs: [
      "Our Full Stack Course in Chandigarh is built for every level, whether you're a complete beginner, a working professional switching careers, or an entrepreneur who wants to understand how web applications are actually built. The curriculum has been refined over the years from direct student feedback and covers the technologies currently used by companies of every size, from local Chandigarh startups to global tech firms.",
      "By the end of the course you'll be comfortable building responsive, secure and scalable web applications: not just following a checklist, but understanding why each piece works the way it does.",
      "You'll learn the latest tools and technologies used at large companies such as Google, IBM, Apple and Netflix.", // TODO confirm with Netmax wording
    ],
  },
  faqs: [
    // TODO confirm with Netmax: these tracks differ from the 4.5-month figure above.
    {
      category: "General Information",
      question:
        "What is the duration of the web development course in Chandigarh?",
      answer:
        "There are three tracks: a 45-day fast-track, a 4-month regular course and a 6-month in-depth course, each with classroom training plus practical assignments. Talk to a counsellor to choose.",
    },
    {
      category: "General Information",
      question: "What are the prerequisites for enrolling?",
      answer:
        "There are no particular requirements. A basic understanding of computers and the internet helps.",
    },
    {
      category: "General Information",
      question:
        "Is the course available online, or do I need to attend in person?",
      answer: "Both. Choose the format that suits you.",
    },
    // TODO confirm with Netmax: rewritten (the original mentioned Python, Java and PHP).
    {
      category: "Curriculum and Learning Outcomes",
      question: "What topics are covered in the full stack course?",
      answer:
        "HTML, CSS, JavaScript, Bootstrap, Node.js and the back-end track, plus databases and deployment. Full details are in the syllabus above.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "Will I receive a certification?",
      answer:
        "Yes, you receive a certificate from Netmax after successful completion.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "What practical experience will I gain?",
      answer:
        "Case studies, real-world projects and assignments with a range of website strategies and tools.",
    },
    {
      category: "Instructors and Support",
      question: "Who are the instructors?",
      answer:
        "Industry professionals with years of experience who bring practical knowledge and real-world insight.",
    },
    {
      category: "Instructors and Support",
      question: "What kind of support will I receive during the course?",
      answer:
        "One-to-one mentorship sessions with teachers and interaction with fellow students.",
    },
    {
      category: "Enrollment and Admission",
      question: "How do I enrol?",
      answer:
        "Complete the online registration form on our website, or visit the institute to register in person.",
    },
    {
      category: "Enrollment and Admission",
      question: "What is the admission process?",
      answer:
        "Complete an application, attend a brief interview and pay the course fee.",
    },
    {
      category: "Enrollment and Admission",
      question: "Are there scholarships or discounts?",
      answer:
        "Discounts are offered occasionally. Contact admissions to learn more.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide career support?",
      answer:
        "Yes: resume building, interview preparation and job-placement assistance.",
    },
    {
      category: "Post-Course Opportunities",
      question: "What job roles can I expect after the course?",
      answer:
        "Web Developer, Software Engineer, Full Stack Developer, ReactJS Developer and Software Developer.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide job placement assistance?",
      answer: "Yes, through our network of industry partners.",
    },
  ],
  gallery: [
    // TODO real photos
    { src: photo(1), alt: "TiEcon Best Professional Team at Hackathon award" },
    { src: photo(2), alt: "TiEcon corporate event training session" },
    {
      src: photo(3),
      alt: "Java and Angular batch (6 weeks & 6 months industrial training)",
    },
    { src: photo(4), alt: "Colleagues discussion at a Java training seminar" },
    { src: photo(5), alt: "Python training lab group" },
    { src: photo(6), alt: "Tech seminar event" },
    { src: photo(7), alt: "Live conference seminar attendance" },
    { src: photo(8), alt: "Data science training lab" },
    { src: photo(9), alt: "Seminar by Jagdeep Singh at Chitkara University" },
  ],
  related: [
    "web-designing-course-chandigarh",
    "digital-marketing-course-chandigarh",
    "python-training-in-chandigarh",
    "data-analytics-course-in-chandigarh",
    "machine-learning-artificial-intelligence-course-in-chandigarh",
    "data-science-training-in-chandigarh",
    "devops-certification-training-course-in-chandigarh",
    "generative-ai-course-chandigarh",
    "cyber-security-training-course-in-chandigarh",
    "cloud-computing-training-in-chandigarh",
    "php-training-in-chandigarh",
    "mern-and-mean-stack-course-in-chandigarh",
  ],
  downloads: {
    syllabusPdf: "/downloads/full-stack-syllabus.pdf",
    interviewQuestionsPdf: "/downloads/full-stack-interview-questions.pdf",
  },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
