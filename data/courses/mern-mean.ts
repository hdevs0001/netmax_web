import type { Course } from "@/types/course";

// Source: https://netmaxtech.com/mern-and-mean-stack-course-in-chandigarh/ (tidied and restructured; typos fixed).
const slug = "mern-and-mean-stack-course-in-chandigarh";
/** Syllabus topics are written as one `·`-separated string per module. */
const topics = (list: string) => list.split(" · ");
const photo = (n: number) => `/courses/${slug}/gallery-${n}.svg`;

// The stack cards are built once and shared by both stacks, so the toggle only ever swaps the third card.
const cards = {
  m: {
    letter: "M",
    name: "MongoDB",
    icon: "mongodb",
    points: [
      "Introduction to NoSQL and MongoDB",
      "MongoDB CRUD operations",
      "Data modelling and schemas",
      "Indexing and performance optimisation",
    ],
  },
  e: {
    letter: "E",
    name: "Express.js",
    icon: "express",
    points: [
      "Building RESTful APIs with Express.js",
      "Middleware and error handling",
      "Authentication and authorisation",
      "Integrating with MongoDB",
    ],
  },
  r: {
    letter: "R",
    name: "React.js",
    icon: "react",
    points: [
      "React fundamentals (components, JSX, state and props)",
      "React hooks and lifecycle methods",
      "React Router for navigation",
      "Redux for state management",
    ],
  },
  a: {
    letter: "A",
    name: "Angular",
    icon: "angular",
    // TODO confirm with Netmax: the source page has no Angular curriculum at all. These are the only two Angular
    // lines the source gives (under "What you'll learn"). Get the real Angular topics from Netmax; do NOT invent them.
    points: [
      "Understand the architecture of an Angular application",
      "Create single-page applications with a JavaScript framework",
    ],
  },
  n: {
    letter: "N",
    name: "Node.js",
    icon: "node",
    points: [
      "Node.js runtime and event loop",
      "Asynchronous programming with callbacks and promises",
      "Building backend services with Node.js",
      "Integrating with Express.js and MongoDB",
    ],
  },
} satisfies Record<
  string,
  NonNullable<Course["stackBreakdown"]>["stacks"][number]["cards"][number]
>;

export const mernMean = {
  slug,
  status: "published",
  meta: {
    title: "MERN & MEAN Stack Course in Chandigarh | Netmax Technologies",
    description:
      "Build full web apps with MongoDB, Express, React, Angular and Node.js. MERN and MEAN stack course in Chandigarh with live projects and interview prep.",
    // TODO confirm with Netmax: timeRequired (JSON-LD) is left out until the duration is settled (6 months in the header vs 45 days to 3 months in the FAQ).
  },
  card: {
    category: "Development",
    title: "MERN & MEAN Stack",
    durationLabel: "6 Months", // TODO confirm with Netmax: the FAQ says 45 days to 3 months
    modulesLabel: "65+ Modules", // TODO confirm with Netmax: only about 45 modules are listed in the syllabus
    modeLabel: "Offline / Online",
    blurb:
      "Build full web apps with MongoDB, Express, React, Angular and Node.js, with live projects and interview prep.",
    image: "/images/course-dev.png", // TODO real image: intended path is /courses/mern-and-mean-stack-course-in-chandigarh/card.jpg (shared dev image until supplied)
    rating: 4.8,
  },
  hero: {
    eyebrow: "MERN · MEAN · Full Stack · Chandigarh",
    h1: "MERN & MEAN Stack Course in Chandigarh",
    accent: "MERN & MEAN",
    intro: [
      "The MERN and MEAN Stack Course in Chandigarh at Netmax Technologies offers aspiring developers the opportunity to learn full-stack development. Our course covers both the MERN stack (MongoDB, Express.js, React, Node.js) and the MEAN stack (MongoDB, Express.js, Angular, Node.js), giving you the skills to build dynamic, scalable web applications.",
      "Whether you're a student or a working professional, our hands-on training helps you build real projects, not just learn theory. You'll be guided by experienced trainers focused on practical, job-ready skills. By the end, you'll have a solid portfolio and the confidence to crack interviews with real work to show.",
    ],
    rating: { score: 4.8, count: 244 },
    rotatingRoles: [
      "Full Stack Developer",
      "MERN Stack Developer",
      "MEAN Stack Developer",
      "Front-End Developer",
      "Back-End Developer",
    ],
    floatingChips: [
      "MongoDB",
      "Express",
      "React",
      "Angular",
      "Node.js",
      "Redux",
    ],
  },
  facts: [
    {
      icon: "layers",
      value: "65+ Modules",
      label: "Series · Earn a certification that demonstrates your expertise",
    }, // TODO confirm with Netmax: only about 45 modules are listed
    {
      icon: "graduation",
      value: "Beginner level",
      label: "No previous experience with coding is required",
    },
    { icon: "clock", value: "6 months", label: "1.5 hours/day class" }, // TODO confirm with Netmax: the FAQ says 45 days to 3 months
    {
      icon: "calendar",
      value: "Flexible schedule",
      label: "Online and offline classes available",
    },
    { icon: "star", value: "4.8", label: "Rated out of 5" },
  ],
  overview: {
    heading:
      "Gateway to mastering the MERN & MEAN stack with Netmax Technologies",
    paragraphs: [
      "Our industry-experienced mentors equip you with cutting-edge skills in MongoDB, Express.js, React.js and Node.js, the pillars of the MERN stack. With our best MERN stack course in Chandigarh, you'll gain proficiency in full-stack web development, leveraging the power of JavaScript across the entire application stack.",
    ],
  },
  whatYouLearn: [
    "Learn to deploy and develop highly responsive websites",
    "API integration",
    "Expertise in AngularJS, Express.js, Node.js and MongoDB",
    "Create single-page applications with a JavaScript framework",
    "Build Node.js applications",
    "Understand the architecture of an Angular application",
  ],
  includes: [
    "73.5 hours on-demand video", // TODO confirm with Netmax: this and the next lines read like online-course copy
    "62 coding exercises",
    "Certificate of completion",
    "60 articles",
  ],
  stackBreakdown: {
    heading: "MERN and MEAN course details",
    intro:
      "The MERN stack consists of MongoDB, Express.js, React and Node.js, while the MEAN stack includes Angular instead of React. Both stacks are widely used for building fast, efficient and scalable web applications. By enrolling in our MERN and MEAN Stack Course in Chandigarh, you'll learn how to use these technologies to create dynamic applications from scratch.",
    stacks: [
      {
        id: "mern",
        label: "MERN",
        tagline: "MongoDB · Express · React · Node.js",
        cards: [cards.m, cards.e, cards.r, cards.n],
      },
      {
        id: "mean",
        label: "MEAN",
        tagline: "MongoDB · Express · Angular · Node.js",
        cards: [cards.m, cards.e, cards.a, cards.n],
      },
    ],
  },
  // TODO confirm with Netmax: the source syllabus has NO Angular module even though the course is "MERN & MEAN".
  // Do not invent Angular modules: add a group or modules here once Netmax supplies the real Angular curriculum.
  syllabus: {
    groups: [
      {
        title: "Front-end foundations",
        // TODO confirm with Netmax: the source lists two stray topics, "Introduction to Node.js" and "Node.js Runtime", under HTML5.
        // They duplicate module 19 below, so they are omitted here.
        modules: [
          {
            title: "HTML5 elements",
            topics: topics(
              "Structure of an HTML document (DOCTYPE, html, head, body) · Semantic elements (header, section, article, footer, nav, aside) · Inline vs block-level elements · Forms in detail: input types (text, number, email, date, file), validation attributes (required, pattern, minlength, maxlength), action and method attributes (GET, POST) · Multimedia: embedding audio, video and iframes · Using canvas and SVG for graphics",
            ),
          },
          {
            title: "CSS3 selectors & properties",
            topics: topics(
              "Tag, class and ID selectors · Attribute selectors and combinators · Colours (HEX, RGB, HSL)",
            ),
          },
          {
            title: "Box model",
            topics: topics(
              "Margin, border, padding, content · box-sizing: border-box vs content-box",
            ),
          },
          {
            title: "Layout techniques",
            topics: topics(
              "Flexbox (justify-content, align-items, flex-wrap) · CSS Grid (rows, columns, areas) · Positioning (relative, absolute, fixed, sticky)",
            ),
          },
          {
            title: "Typography",
            topics: topics(
              "Google Fonts and custom fonts · Responsive units (em, rem, %, vh, vw)",
            ),
          },
          {
            title: "Advanced CSS",
            topics: topics(
              "Transitions and animations · Transformations (rotate, scale, skew, translate) · Pseudo-classes (:hover, :focus, :nth-child) · Pseudo-elements (::before, ::after)",
            ),
          },
          {
            title: "Responsive design",
            topics: topics(
              "Media queries for different devices · Mobile-first design principles · CSS frameworks (Bootstrap, Tailwind intro)",
            ),
          },
          {
            title: "JavaScript core concepts",
            topics: topics(
              "Variables (var, let, const) · Data types (string, number, boolean, undefined, null, symbol, object) · Type conversion and coercion · Operators (arithmetic, logical, comparison, ternary)",
            ),
          },
          {
            title: "Control structures",
            topics: topics(
              "Conditional statements (if, else, switch) · Loops (for, while, for…of, for…in)",
            ),
          },
          {
            title: "Functions",
            topics: topics(
              "Function declarations and expressions · Arrow functions · Default parameters and rest/spread operator",
            ),
          },
          {
            title: "Objects & arrays",
            topics: topics(
              "Creating and manipulating objects · Array methods: map, filter, reduce, forEach, find, some, every · Destructuring objects and arrays",
            ),
          },
          {
            title: "DOM manipulation",
            topics: topics(
              "Selecting elements (getElementById, querySelector) · Changing content and attributes · Event handling (onclick, addEventListener) · Form validation using JavaScript",
            ),
          },
          {
            title: "ES6 features",
            topics: topics(
              "Template literals · Classes and inheritance · Modules (import/export) · Promises and async/await",
            ),
          },
          {
            title: "Introduction to Bootstrap",
            topics: topics(
              "Installing Bootstrap via CDN and npm · The grid system (12 columns) · Containers, rows, columns",
            ),
          },
          {
            title: "Bootstrap components",
            topics: topics(
              "Navbar, cards, dropdowns · Buttons, alerts, badges · Forms with validation classes · Modals, carousels, progress bars",
            ),
          },
        ],
      },
      {
        title: "Back-end: Node.js & Express",
        modules: [
          {
            title: "Introduction to server-side JavaScript",
            topics: topics(
              "What is server-side JavaScript? · Client-side vs server-side JS · Evolution of server-side programming (CGI, PHP, ASP, JSP → Node.js) · Why JavaScript for the backend? · Benefits of a single language across front end and back end (full stack JS)",
            ),
          },
          {
            title: "JavaScript core for the backend",
            topics: topics(
              "ES6+ features (let, const, arrow functions, classes, async/await) · Modules (import/export, CommonJS vs ES modules) · Closures, prototypes and the this keyword · Asynchronous programming: callbacks, promises, async/await · Event-driven programming",
            ),
          },
          {
            title: "Environment setup",
            topics: topics(
              "Installing Node.js and npm · Using nvm for version management · Initialising projects with npm init · Project structure (controllers, models, routes, middlewares)",
            ),
          },
          {
            title: "Introduction to Node.js",
            topics: topics(
              "Node.js architecture (V8 engine + libuv) · Non-blocking I/O and the event-driven model · Node.js process model vs the traditional server model · Where Node.js is used (APIs, real-time apps, microservices)",
            ),
          },
          {
            title: "Node.js core modules",
            topics: topics(
              "File system (fs): create, read, write, delete files · Path module: resolve, normalise, join paths · OS module: CPU, memory, network info · Events and EventEmitter · Buffers · Streams: readable, writable, duplex, transform",
            ),
          },
          {
            title: "Package management with npm",
            topics: topics(
              "Installing global and local packages · Understanding package.json and package-lock.json · Semantic versioning (^, ~, exact versions) · Creating and publishing Node.js packages",
            ),
          },
          {
            title: "Building web servers",
            topics: topics(
              "HTTP module: creating a basic server · Handling requests (GET, POST, PUT, DELETE) · Sending response codes and headers",
            ),
          },
          {
            title: "Express.js framework",
            topics: topics(
              "Introduction to Express · Setting up an Express project · Middleware (built-in, custom, error-handling) · Routing: basic and advanced · Template engines (EJS, Handlebars, Pug) · Handling forms, file uploads and cookies · Authentication with sessions and JWT",
            ),
          },
        ],
      },
      {
        title: "Databases: MySQL & MongoDB",
        modules: [
          {
            title: "Introduction to MySQL",
            topics: topics(
              "What is a relational database? · Installing MySQL server and client tools · MySQL Workbench basics",
            ),
          },
          {
            title: "SQL basics",
            topics: topics(
              "Databases, tables, records · Data types in MySQL · CRUD operations · Filtering with WHERE, ORDER BY, LIMIT",
            ),
          },
          {
            title: "Advanced SQL",
            topics: topics(
              "Aggregate functions (COUNT, SUM, AVG, MIN, MAX) · Joins (INNER, LEFT, RIGHT, FULL OUTER) · Subqueries and nested queries · Views and indexes · Transactions · Stored procedures and triggers",
            ),
          },
          {
            title: "Connecting MySQL with Node.js",
            topics: topics(
              "Installing mysql2 or Sequelize · Connecting a Node.js app to MySQL · Writing queries from Node.js · Using an ORM (Sequelize/Prisma)",
            ),
          },
          {
            title: "Introduction to NoSQL",
            topics: topics(
              "SQL vs NoSQL databases · Advantages of MongoDB (flexibility, scalability, JSON storage) · MongoDB data model: database → collection → document",
            ),
          },
          {
            title: "MongoDB basics",
            topics: topics(
              "Installing MongoDB and MongoDB Compass · CRUD operations in the Mongo shell · MongoDB data types · Query operators ($gt, $lt, $in, $or) · Embedded documents and arrays",
            ),
          },
          {
            title: "Indexing & aggregation",
            topics: topics(
              "Importance of indexes for query performance · Index types (single field, compound, text, geospatial) · Aggregation pipeline (match, group, project, sort, limit)",
            ),
          },
          {
            title: "Mongoose ODM with Node.js",
            topics: topics(
              "Installing and connecting Mongoose · Defining schemas and models · CRUD operations with Mongoose · Validation and middleware in schemas · Relationships (embedding vs referencing) · Using populate() for joins · Transactions with Mongoose",
            ),
          },
          {
            title: "REST API with MongoDB",
            topics: topics(
              "Building CRUD APIs with Express + Mongoose · Error handling and validation · Testing APIs with Postman",
            ),
          },
        ],
      },
      {
        title: "React & state management",
        modules: [
          {
            title: "What is React? Why React?",
            topics: topics(
              "History of React (Facebook/Meta) · Traditional DOM manipulation (jQuery/vanilla JS) vs React · Advantages: component-based architecture, reusability, performance · Industry use cases: e-commerce, dashboards, social media apps",
            ),
          },
          {
            title: "Understanding SPAs",
            topics: topics(
              "MPA vs SPA · Page reload vs dynamic updates · Routing in SPAs vs traditional apps",
            ),
          },
          {
            title: "Virtual DOM & React DOM",
            topics: topics(
              "What is the Virtual DOM? · Diffing and reconciliation · How React updates the UI efficiently · React Fiber architecture (brief intro)",
            ),
          },
          {
            title: "React environment setup",
            topics: topics(
              "Installing Node and npm (why Node is needed, nvm) · Using Create React App: `npx create-react-app`, the generated folder structure (public/, src/), index.js and App.js · Recommended structure (components/, pages/, assets/, hooks/, redux/) · Naming conventions (PascalCase components, camelCase functions)",
            ),
            reviewNote:
              "Create React App is no longer maintained. TODO confirm with Netmax whether the course teaches Vite or a framework instead.",
          },
          {
            title: "JSX & components",
            topics: topics(
              "Writing HTML inside JavaScript · Embedding expressions in JSX · JSX attributes and styling (className, inline styles) · Fragment shorthand · Functional vs class components · Hooks replacing class lifecycle methods · Best practice: prefer functional components",
            ),
          },
          {
            title: "Props & state",
            topics: topics(
              "Passing props from parent to child · PropTypes validation and default props · Read-only nature of props · Declaring state with useState · Updating state and re-rendering · State vs props",
            ),
          },
          {
            title: "Events & lifecycle",
            topics: topics(
              "Handling clicks, form inputs and keyboard events · Passing arguments to event handlers · Synthetic events · Lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount) and their useEffect equivalents",
            ),
          },
          {
            title: "Advanced React concepts",
            topics: topics(
              "Conditional rendering (if, ternary, &&, fallback UI while loading) · Lists and keys (rendering with .map(), unique keys, dynamic updates) · Forms (controlled vs uncontrolled components, submissions, validation using state) · Refs (useRef, accessing DOM nodes, forwarding refs)",
            ),
          },
          {
            title: "React Router",
            topics: topics(
              "Installing react-router-dom and configuring BrowserRouter · Route and Link components · Dynamic routing (/user/:id, useParams) · Nested routes · Redirects and protected routes (Navigate, authentication-based routes)",
            ),
          },
          {
            title: "Introduction to Redux",
            topics: topics(
              "Why Redux (the prop-drilling problem) · Core concepts: actions, reducers, store · Setting up Redux in a project",
            ),
          },
          {
            title: "Actions, reducers & store",
            topics: topics(
              "Defining actions and action creators · Writing reducers · Creating a store with createStore · Connecting with Provider · Accessing state with useSelector · Dispatching with useDispatch",
            ),
            reviewNote:
              "createStore is deprecated in favour of Redux Toolkit's configureStore. TODO confirm with Netmax which one the course teaches.",
          },
          {
            title: "Middleware & async operations",
            topics: topics(
              "What is middleware in Redux? · redux-thunk for API calls · Example: fetching data from an API and updating the store",
            ),
          },
          {
            title: "Redux-Saga",
            topics: topics(
              "What is Redux-Saga and why use it? · Setting up sagas · Saga helpers: takeEvery, takeLatest, put, call · Implementing CRUD with Redux-Saga",
            ),
          },
        ],
      },
    ],
  },
  tools: {
    intro:
      "MEAN and MERN stack tools and technologies including MongoDB, Express, Angular, React and Node.js.",
    groups: [
      {
        label: "Front-end",
        items: [
          { name: "HTML5", icon: "html5" },
          { name: "CSS3", icon: "css3" },
          { name: "JavaScript", icon: "javascript" },
          { name: "Bootstrap", icon: "bootstrap" },
          { name: "Tailwind CSS", icon: "tailwind" },
          { name: "React", icon: "react" },
          { name: "Redux", icon: "redux" },
          { name: "Angular", icon: "angular" },
        ],
      },
      {
        label: "Back-end",
        items: [
          { name: "Node.js", icon: "node" },
          { name: "Express", icon: "express" },
          { name: "npm", icon: "npm" },
        ],
      },
      {
        label: "Databases",
        items: [
          { name: "MongoDB", icon: "mongodb" },
          { name: "Mongoose", icon: "mongoose" },
          { name: "MySQL", icon: "mysql" },
        ],
      },
      {
        label: "Dev tools",
        items: [
          { name: "Postman", icon: "postman" },
          { name: "MongoDB Compass", icon: "compass" }, // no brand icon: neutral lucide fallback
          { name: "MySQL Workbench", icon: "workbench" }, // no brand icon: neutral lucide fallback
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
  projectsHeading: {
    heading: "Hands-on assignments & projects",
    label: "Build",
    accent: "projects",
  },
  // TODO confirm with Netmax: the source lists no MERN/MEAN capstone project. These are the assignments inside the modules; ask Netmax for a capstone.
  projects: [
    {
      title: "Clone the homepage of a popular website (e.g. Netflix or Amazon)",
      stack: ["HTML5", "CSS3"],
    },
    {
      title: "Create a responsive landing page with animations",
      stack: ["CSS3"],
    },
    { title: "Create a calculator using JavaScript", stack: ["JavaScript"] },
    {
      title: "Build a To-Do list app with add/remove tasks",
      stack: ["JavaScript"],
    },
    {
      title: "Create a responsive e-commerce homepage using Bootstrap",
      stack: ["Bootstrap"],
    },
    {
      title: "Build a restaurant website with Bootstrap components",
      stack: ["Bootstrap"],
    },
  ],
  // TODO confirm with Netmax: the source cards were copy-pasted from the Agentic AI course, so these are rewritten versions.
  whyChoose: {
    heading: "Why choose Netmax for the MERN & MEAN course in Chandigarh",
    items: [
      {
        icon: "mentor",
        title: "Professional mentors",
        text: "Learn MERN and MEAN from mentors who build and ship real web applications.",
      },
      {
        icon: "award",
        title: "Prepare for certification",
        text: "Practice, assignments and expert support to earn your Netmax certificate.",
      },
      {
        icon: "calendar",
        title: "Flexible learning, online / offline",
        text: "Flexible timing options for students and working learners.",
      },
      {
        icon: "code",
        title: "100% practical training",
        text: "Build real APIs, databases and single-page applications hands-on.",
      },
      {
        icon: "refresh",
        title: "Latest curriculum",
        text: "MongoDB, Express, React and Node.js, plus MySQL and Redux, aligned with current hiring needs.",
      },
      {
        icon: "wallet",
        title: "Affordable fees",
        text: "Job-focused modules at affordable pricing.",
      },
      {
        icon: "live",
        title: "Live expert session",
        text: "Join live sessions to clear doubts and see real full-stack workflows.",
      },
      {
        icon: "sparkles",
        title: "AI-driven learning",
        text: "Use AI tools responsibly to learn and practise faster.",
      },
    ],
  },
  // TODO confirm with Netmax: the source text was Data Science copy, so this is rewritten.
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
        text: "Beginners and early-career professionals who want to become full-stack developers.",
      },
      {
        icon: "target",
        label: "Aspirations",
        text: "Anyone who wants to build complete web applications with the MERN and MEAN stacks and land a developer role.",
      },
    ],
    trial: {
      heading: "Still confused? Want to know more?",
      text: "Call us on +91 8699644644 and take your 2 days free demo classes.",
    },
  },
  outcomes: {
    heading: "Benefits and career opportunities",
    abilities: [
      {
        title: "A competitive edge in the job market",
        text: "By mastering both stacks you gain a competitive edge. Full-stack developers are in high demand, and learning both React and Angular increases your versatility as a developer.",
      },
    ],
    roles: [
      "Full Stack Developer",
      "Front-End Developer",
      "Back-End Developer",
    ],
    rolesNote:
      "Companies are looking for professionals skilled in the MERN and MEAN stacks to develop dynamic web applications.",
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
  },
  certification: {
    heading: "MERN & MEAN course in Chandigarh with certification",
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
    image: `/courses/${slug}/certificate.svg`, // TODO real certificate image (placeholder SVG, same approach as Full Stack and Python)
  },
  gallery: [
    // TODO real photos (placeholder SVGs, same approach as Full Stack)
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
    { src: photo(19), alt: "Industrial training for college students" },
  ],
  faqs: [
    {
      category: "General Information",
      question: "What is the duration of the MERN and MEAN course?",
      answer:
        "The course is available for both 45 days and 3 months, including 1.5 hours of classroom training and 1.5 hours of practical assignments.", // TODO confirm with Netmax: the header says 6 months
    },
    {
      category: "General Information",
      question: "What are the prerequisites for enrolling?",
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
    {
      category: "Curriculum and Learning Outcomes",
      question: "What topics are covered in the MERN and MEAN course?",
      // TODO confirm with Netmax: rewritten, the source answer was generic. Also confirm Angular coverage.
      answer:
        "Front-end foundations (HTML5, CSS3, JavaScript, Bootstrap), Node.js and Express, MySQL and MongoDB, and React with Redux; see the full syllabus above.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "Will I receive a certification upon completing the course?",
      answer:
        "Yes, you will receive a certification from our institute after completing the course successfully.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "What practical experience will I gain during the course?",
      answer:
        "You will gain practical experience through case studies, real-world projects and assignments.", // TODO confirm with Netmax: the source also mentioned "website strategies and tools"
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
      question: "How do I enrol in the MERN and MEAN course?",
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
        "We occasionally offer discounts. Contact our admissions office to learn more.",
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
      // TODO confirm with Netmax: rewritten, the source text described data analysis, BI and AI roles (copy-paste error).
      answer:
        "Roles such as Full Stack Developer, Front-End Developer and Back-End Developer.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide job placement assistance?",
      answer:
        "Yes, we offer job placement assistance through our network of industry partners.",
    },
  ],
  // Shown only if they exist and are published. TODO confirm with Netmax: taken from the source's "Explore our popular courses".
  related: [
    "angularjs-training-in-chandigarh",
    "digital-marketing-course-chandigarh",
    "php-training-in-chandigarh",
    "java-training-in-chandigarh",
    "full-stack-web-developer-training-in-chandigarh",
    "web-designing-course-chandigarh",
  ],
  // TODO confirm with Netmax: these PDFs do not exist yet; see public/downloads/README.md.
  downloads: {
    syllabusPdf: "/downloads/mern-mean-syllabus.pdf",
    interviewQuestionsPdf: "/downloads/mern-mean-interview-questions.pdf",
  },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
