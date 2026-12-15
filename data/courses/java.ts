import type { Course } from "@/types/course";

const slug = "java-training-in-chandigarh";

export const java = {
  slug,
  status: "published",
  meta: {
    title: "Java Training in Chandigarh | Core & Advanced Java | Netmax",
    description:
      "Learn Core and Advanced Java with hands-on coding, projects and interview practice. Beginner-friendly Java training in Chandigarh at Netmax. Book a demo.",
  },
  card: {
    category: "Development",
    title: "Java Training",
    durationLabel: "4 Months", // TODO confirm with Netmax: the FAQ says 45 days to 3 months.
    modulesLabel: "15 Modules", // TODO confirm with Netmax: the syllabus below has 16 modules.
    modeLabel: "Offline / Online",
    blurb:
      "Learn Core and Advanced Java, from OOP and multithreading to Servlets and JSP, with hands-on coding and interview practice.",
    image: "/courses/java-training-in-chandigarh/card.jpg", // TODO confirm with Netmax: replace placeholder with the real course image.
    rating: 4.8,
  },
  hero: {
    eyebrow: "Core Java · Advanced Java · Chandigarh",
    h1: "Java Training in Chandigarh",
    accent: "Java",
    intro: [
      "Looking to master one of the most versatile and in-demand programming languages? Netmax Technologies offers comprehensive Java Training in Chandigarh to help you build strong coding skills and develop applications across platforms. Our expert-led course is designed for beginners as well as professionals, focusing on core and advanced Java concepts.",
      "Join our Java Training Course and start your journey towards a rewarding career in Java development!",
    ],
    rating: { score: 4.8, count: 868 },
    // TODO confirm with Netmax: the source names only these two roles; keep the two-role list unless Netmax supplies more.
    rotatingRoles: ["Java Developer", "Software Engineer"],
    floatingChips: ["Java", "Spring", "Hibernate", "MySQL", "Eclipse", "Git"],
  },
  facts: [
    {
      icon: "layers",
      value: "15 modules series",
      label: "Earn a certification that demonstrates your expertise",
    }, // TODO confirm with Netmax: 16 modules are listed below.
    {
      icon: "graduation",
      value: "Beginner level",
      label: "No previous experience with coding is required",
    },
    { icon: "clock", value: "4 months", label: "1.5 hours/day class" }, // TODO confirm with Netmax: the FAQ says 45 days to 3 months.
    {
      icon: "calendar",
      value: "Flexible schedule",
      label: "Online and offline classes available",
    },
    { icon: "star", value: "4.8", label: "Rated out of 5" },
  ],
  overview: {
    heading: "Master Java Course in Chandigarh",
    paragraphs: [
      "The Java Training Course offered by Netmax Technologies in Chandigarh covers all important aspects of the language, from basics to advanced. Practical exercises and coding sessions help students practise and understand what they are learning and develop robust, working applications suited to real-world environments. The course is designed for students who want to learn how to program in Java and are ready to take up a Java developer role in any national or international company.",
    ],
    demand: {
      heading: "Benefits of learning Java",
      paragraphs: [
        "Used to create many dynamic applications.",
        "A fast-growing and highly secure programming language.",
        "Strong community support, as one of the most important programming languages in the world.",
        "Globally in demand and used all over the world.",
        // TODO confirm with Netmax before launch: these third-party salary figures are date-sensitive and should be rechecked.
        "According to Glassdoor, the average salary for a Java Developer in India is ₹7,36,651 per year, with average additional cash compensation of ₹95,851 (range ₹51,437 – ₹1,85,436).",
      ],
      sourceUrl:
        "https://www.glassdoor.co.in/Salaries/java-developer-salary-SRCH_KO0,14.htm",
    },
  },
  whatYouLearn: [
    "MySQL database",
    "Java Collections Framework",
    "Developing graphical user interfaces",
    "Spring Framework",
    "Building web applications with the Spring Framework",
    "Developing with the MVC pattern",
    "OOP and its implementation in Java",
  ],
  includes: [],
  // TODO confirm with Netmax: the source promises MySQL, Spring Framework, Spring web applications and Hibernate
  // (in What you'll learn, the course description and tools list), but the supplied syllabus has no modules for them.
  // Do not invent modules; confirm the syllabus coverage before launch.
  syllabus: {
    groups: [
      {
        title: "Core Java",
        modules: [
          {
            title: "Java basics",
            topics: [
              "How to install and set the path",
              "A simple Java program",
              "Compiling and executing a Java program",
              "Phases of a Java program",
              "Analysis of a Java program",
              "Understanding syntax and semantic errors",
              "Runtime exceptions",
            ],
          },
          {
            title: "Classes & objects",
            topics: [
              "Constructors, overloading",
              "Encapsulation, abstraction",
              "Inheritance, polymorphism",
              "Packages",
            ],
          },
          {
            title: "Multithreading",
            topics: [
              "Creating a thread by inheriting from the Thread class",
              "run() and start() methods",
              "Constructors of the Thread class",
              "Various methods of the Thread class",
              "Runnable interface implementation",
              "Thread groups",
              "Thread states and priorities",
              "Synchronization: method and block",
              "Class-level and object-level locks",
              "Deadlock and its prevention",
              "Inter-thread synchronization",
              "Life cycle of a thread",
              "Deprecated methods: stop(), suspend()",
              // TODO confirm with Netmax: the source list ends with a trailing comma, so a topic may be cut off.
            ],
          },
          {
            title: "Exception handling",
            topics: [
              "Introduction to exceptions",
              "Effects of exceptions",
              "Exception-handling mechanism",
              "try, catch, finally blocks",
              "Rules of exception handling",
              "Exception class hierarchy, checked and unchecked exceptions",
              "throw and throws keywords",
              "Custom exception classes",
              "Chained exceptions",
              "Resource handling and multiple exception classes",
            ],
          },
          {
            title: "Collection framework",
            topics: [
              "Collection Framework (Java data structures)",
              "Generics (templates)",
              "What is generics",
              "Creating user-defined generic classes",
            ],
          },
          {
            title: "I/O",
            topics: [
              "Streams and file handling",
              "MP3 file handling",
              "Virus and Trojan software",
              "Printer device interaction",
              // TODO confirm with Netmax: the last two topics look unusual for a Java I/O module.
            ],
          },
        ],
      },
      {
        title: "Advanced language features",
        modules: [
          {
            title: "Lambda expressions",
            topics: [
              "Introduction",
              "Lambda expression fundamentals",
              "Functional interfaces",
              "Block lambda expressions",
              "Generic functional interfaces",
              "Passing lambda expressions as arguments",
              "Lambda expressions and exceptions",
              "Lambda expressions and variable capture",
            ],
          },
          {
            title: "Design patterns",
            topics: [
              "Singleton",
              "DAO",
              "DTO",
              "MVC",
              "Front Controller",
              "Factory Method",
            ],
          },
          {
            title: "Interface",
            topics: [
              "Topics to be confirmed by Netmax.",
              // TODO confirm with Netmax: the source shows only a stray "S" under this heading; no topics were supplied.
            ],
          },
          {
            title: "Inner classes",
            topics: [
              "Regular (normal) inner class",
              "Method inner class",
              "Static inner class",
              "Anonymous inner class",
            ],
          },
          {
            title: "Enumeration",
            topics: ["Enumeration fundamentals", "Autoboxing", "Annotations"],
          },
        ],
      },
      {
        title: "GUI: AWT & Swing",
        modules: [
          {
            title: "GUI in Java",
            topics: ["GUI basics", "Abstract Window Toolkit (AWT)"],
          },
          {
            title: "Swing",
            topics: [
              "Swing basics",
              "Swing vs AWT",
              "Creating GUI applications",
            ],
          },
          {
            title: "Swing components",
            topics: [
              "Forms, panels and layouts",
              "Menus, menu bars, tabbed panes, dialog boxes, tables, progress bar, slider, Swing containers",
            ],
          },
        ],
      },
      {
        title: "Web: Servlets & JSP",
        modules: [
          {
            title: "Servlets",
            topics: [
              "ServletRequest and its methods",
              "Registration example with a database",
              "Servlet collaboration: RequestDispatcher, sendRedirect",
              "ServletConfig, its methods and an example",
              "ServletContext, its methods and an example",
            ],
          },
          {
            title: "Java Server Pages (JSP)",
            topics: [
              "JSP life cycle",
              "JSP architecture",
              "JSP conversion to a servlet",
              "Directives and declarations",
              "Scriptlets and expressions",
              "Developing dynamic web pages",
              "Using HTML with JSP pages",
              "Mixing scriptlets and HTML",
              "Transactions using JSP",
              "Cookies and session management",
              "JSTL tags",
              "JSTL JDBC connectivity in JSP",
            ],
          },
        ],
      },
    ],
  },
  tools: {
    intro:
      "Java tools and technologies including MySQL, Eclipse, Git, Hibernate, Spring and Java frameworks.",
    // TODO confirm with Netmax: these tool groups are an editorial grouping of the source tools sentence.
    groups: [
      {
        label: "Languages & frameworks",
        items: [
          { name: "Java", icon: "api" },
          { name: "Spring", icon: "api" },
          { name: "Hibernate", icon: "api" },
        ],
      },
      {
        label: "Database",
        items: [{ name: "MySQL", icon: "mysql" }],
      },
      {
        label: "Dev tools",
        items: [
          { name: "Eclipse", icon: "api" },
          { name: "Git", icon: "git" },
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
  // TODO confirm with Netmax: the source cards were copied from Business Analytics; these Java versions are rewritten.
  whyChoose: {
    heading: "Why join Netmax for the Java course",
    subheading:
      "Netmax provides the best Java training in Chandigarh, delivered by expert faculty.",
    items: [
      {
        icon: "mentor",
        title: "Professional Mentors",
        text: "Learn Java from mentors who build and ship real applications.",
      },
      {
        icon: "award",
        title: "Prepare for Certification",
        text: "Practice, assignments and expert support to earn your Netmax certificate.",
      },
      {
        icon: "calendar",
        title: "Flexible learning, online / offline",
        text: "Flexible batch options for students and working learners.",
      },
      {
        icon: "code",
        title: "100% practical training",
        text: "Write real Java code, from OOP basics to Servlets and JSP, hands-on.",
      },
      {
        icon: "refresh",
        title: "Latest curriculum",
        text: "Core and Advanced Java aligned with current hiring needs.",
      },
      {
        icon: "wallet",
        title: "Affordable fees",
        text: "Job-focused modules at affordable pricing.",
      },
      {
        icon: "live",
        title: "Live expert session",
        text: "Join live sessions to clear doubts and see real Java workflows.",
      },
      {
        icon: "sparkles",
        title: "AI-driven learning",
        text: "Use AI tools responsibly to learn and practise faster.",
      },
    ],
  },
  // TODO confirm with Netmax: the source audience copy was from Data Science and has been rewritten for Java beginners.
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
        text: "No coding experience needed; working professionals from IT and non-IT backgrounds are welcome.",
      },
      {
        icon: "trending",
        label: "Career stage",
        text: "Beginners and early-career professionals who want to become Java developers.",
      },
      {
        icon: "target",
        label: "Aspirations",
        text: "Anyone who wants to build a career in Java and software development.",
      },
    ],
    trial: {
      heading: "Need free trial classes?",
      text: "Call us on +91 8699644644 and take your 2 days free demo classes.",
    },
  },
  careerAssistance: {
    heading: "Career assistance: your future, our mission",
    items: [
      "100% placement support",
      "Professional resume help",
      "LinkedIn & profile optimisation",
      "Interview readiness training",
    ],
    text: "We at Netmax Technologies provide job assistance and most of our students have secured jobs in various companies. We have tie-ups with many companies in the Tricity.",
    // TODO confirm with Netmax: request the partner-company logos mentioned by the source; do not invent company names.
  },
  certification: {
    heading: "Certification after Java course completion",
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
    image: "/courses/java-training-in-chandigarh/certificate.jpg", // TODO confirm with Netmax: replace placeholder with the real certificate image.
  },
  outcomes: {
    heading: "Career opportunities after the Java course",
    roles: ["Java Developer", "Software Engineer"],
  },
  // TODO ask Netmax for real student reviews: the source page's review widget is empty, so no course-specific reviews are included.
  // TODO confirm with Netmax: source spells the event TECON/Ticon; verify whether TiEcon is the official name.
  gallery: [
    {
      src: "/courses/java-training-in-chandigarh/gallery-1.jpg",
      alt: "TiEcon Best Professional Team at Hackathon award",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-2.jpg",
      alt: "Seminar workspace with students",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-3.jpg",
      alt: "TiEcon corporate event training session",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-4.jpg",
      alt: "Java and Angular batch (6 weeks & 6 months industrial training)",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-5.jpg",
      alt: "Colleagues discussion at a Java training seminar",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-6.jpg",
      alt: "Teacher's Day celebration at Netmax Technologies",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-7.jpg",
      alt: "Python training lab group",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-8.jpg",
      alt: "Tech seminar event",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-9.jpg",
      alt: "Live conference seminar attendance",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-10.jpg",
      alt: "Award ceremony with students",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-11.jpg",
      alt: "Full stack certification: students receiving completion certificates",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-12.jpg",
      alt: "Data science training lab",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-13.jpg",
      alt: "Seminar by Jagdeep Singh at Chitkara University",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-14.jpg",
      alt: "CCNA training lab",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-15.jpg",
      alt: "Basic computer training program",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-16.jpg",
      alt: "Data analytics students training",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-17.jpg",
      alt: "Data science certification completion",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-18.jpg",
      alt: "Java training certification",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-19.jpg",
      alt: "Data analytics and business analytics certificate given to a student",
    },
    {
      src: "/courses/java-training-in-chandigarh/gallery-20.jpg",
      alt: "Industrial training for college students",
    },
  ],
  description: {
    heading: "Java Course Description",
    paragraphs: [
      "Java is a high-level, general-purpose programming language widely used in the development of websites, apps, games and back-end software.",
      "This course begins with the basics, including syntax, commands and the principles of object-oriented programming, then covers Java programming techniques, exception handling and other core concepts so you can program independently. It later moves on to advanced Java programming, including Java APIs and libraries and the Spring and Hibernate frameworks, which are essential for modern backend development.",
      // TODO confirm with Netmax: the description promises Spring, Hibernate and MySQL, but the supplied syllabus has no modules for them.
    ],
  },
  faqs: [
    // TODO confirm with Netmax: this FAQ says 45 days and 3 months, while the course header says 4 months.
    {
      category: "General Information",
      question: "What is the duration of the Java course?",
      answer:
        "The course is available for both 45 days and 3 months, including 1.5 hours of classroom training and 1.5 hours of practical assignments.",
    },
    {
      category: "General Information",
      question: "What are the prerequisites for enrolling in the Java course?",
      answer:
        "There are no particular requirements, though a basic understanding of computers and the internet is helpful.",
    },
    {
      category: "General Information",
      question:
        "Is the course available online, or do I need to attend in person?",
      answer:
        "Classes are available both in person and online. Choose the format that suits you.",
    },
    // TODO confirm with Netmax: this answer was rewritten from the source's generic "details can be found on our website" response; confirm Spring, Hibernate and MySQL coverage.
    {
      category: "Curriculum and Learning Outcomes",
      question: "What topics are covered in the Java course?",
      answer:
        "Java basics, classes and objects, multithreading, exception handling, the collections framework, I/O, lambda expressions, design patterns, inner classes, enumeration, GUI development with AWT and Swing, and Servlets and JSP; see the full syllabus above.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "Will I receive a certification upon completing the course?",
      answer:
        "Yes, you will receive a certification from our institute after completing the course successfully.",
    },
    // TODO confirm with Netmax: the source mentioned "a range of website strategies and tools"; confirm this rewritten Java-specific answer.
    {
      category: "Curriculum and Learning Outcomes",
      question: "What practical experience will I gain during the course?",
      answer:
        "You will gain practical experience through case studies, real-world projects and assignments.",
    },
    {
      category: "Instructors and Support",
      question: "Who are the instructors for the course?",
      answer:
        "Our instructors are industry professionals with years of experience who bring practical knowledge and real-world insight to the classroom.",
    },
    {
      category: "Instructors and Support",
      question: "What kind of support will I receive during the course?",
      answer:
        "You can interact with teachers and other students, including one-to-one mentorship sessions.",
    },
    {
      category: "Enrollment and Admission",
      question: "How do I enrol in the Java course?",
      answer:
        "Complete the online registration form on our website, or visit our institute to register in person.",
    },
    {
      category: "Enrollment and Admission",
      question: "What is the admission process?",
      answer:
        "Complete an application, attend a brief interview and pay the course fee.",
    },
    {
      category: "Enrollment and Admission",
      question: "Are there any scholarships or discounts available?",
      answer:
        "Yes, we occasionally offer discounts. Contact our admissions office to learn more.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide career support?",
      answer:
        "Yes: resume building, interview preparation and job placement assistance.",
    },
    {
      category: "Post-Course Opportunities",
      question:
        "What kind of job roles can I expect after completing the course?",
      answer: "Roles such as Java Developer and Software Engineer.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide job placement assistance?",
      answer:
        "Yes, we offer job placement assistance through our network of industry partners.",
    },
  ],
  related: [
    "web-designing-course-chandigarh",
    "full-stack-web-developer-training-in-chandigarh",
    "python-training-in-chandigarh",
    "data-analytics-course-in-chandigarh",
    "machine-learning-artificial-intelligence-course-in-chandigarh",
    "data-science-training-in-chandigarh",
    "devops-certification-training-course-in-chandigarh",
    "generative-ai-course-chandigarh",
    "cyber-security-training-course-in-chandigarh",
    "cloud-computing-training-course-in-chandigarh",
    "digital-marketing-course-in-chandigarh",
    "php-training-in-chandigarh",
  ],
  downloads: {
    syllabusPdf: "/downloads/java-syllabus.pdf",
    interviewQuestionsPdf: "/downloads/java-interview-questions.pdf",
  },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
