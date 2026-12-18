import type { Course } from "@/types/course";

const slug = "agentic-ai-course-in-chandigarh";

/**
 * Source: https://netmaxtech.com/agentic-ai-course-in-chandigarh/
 * CONTENT OWNER REVIEW REQUIRED:
 * - Source page conflicts on duration (45 days / 6 months), module count (4 / 10), rating (4.8 / 4.6),
 *   practical percentage (90% / 100%), project count (4 / 10+) and beginner/intermediate level.
 * - The four framework modules are retained as the syllabus; the "10 Modules Series" claim is not.
 * - Three mini-projects plus one capstone are described in the hero and syllabus; FAQ's "10+ projects" is omitted.
 * - Source FAQ names ChatGPT, Gemini, LLaMA, LangChain and Groq API, while the syllabus focuses on
 *   LangGraph, CrewAI, AutoGen and n8n. Only the syllabus tools are presented as core tools.
 * - Source images are generic or placeholders. Replace them with approved Agentic AI-specific assets.
 * - Confirm all claims marked TODO before publishing.
 */
export const agenticAI = {
  slug,
  status: "published",
  meta: {
    title: "Agentic AI Course in Chandigarh | Build AI Agents | Netmax",
    description: "Learn to build AI agents with LangGraph, CrewAI, AutoGen and n8n. Join Agentic AI training in Chandigarh at Netmax Technologies.",
    timeRequired: "P45D", // TODO: source FAQ also says 6 months.
    ogImage: "/images/course-ai.png", // TODO: confirm approved course-specific Open Graph image.
  },
  card: {
    category: "AI & Data",
    title: "Agentic AI",
    durationLabel: "45 Days", // TODO: source also says 6 months.
    modulesLabel: "4 Modules", // TODO: source hero says "10 Modules Series".
    modeLabel: "Online / Offline",
    blurb: "Build AI agents with LangGraph, CrewAI, AutoGen and n8n through guided labs and projects.",
    image: "/images/course-ai.png", // TODO: replace with approved Agentic AI course artwork.
    imageAlt: "Agentic AI training at Netmax Technologies",
    rating: 4.8, // TODO: source also displays 4.6; confirm course-specific rating.
  },
  hero: {
    eyebrow: "LangGraph · CrewAI · AutoGen · n8n",
    h1: "Agentic AI Course in Chandigarh",
    accent: "Agentic AI",
    tagline: "Classroom and online training · Sector 34A, Chandigarh · Practical labs",
    intro: [
      "Learn to build AI agents: systems that can plan tasks, choose tools, use information and complete multi-step workflows. The course introduces the frameworks and patterns used to build single-agent and multi-agent applications.",
      "Training is offered by Netmax Technologies in Chandigarh, with online and classroom formats. The source page describes a 45-day programme, three mini projects and a capstone project. Confirm the current schedule and batch availability with the admissions team.",
    ],
    rating: { score: 4.8, count: 876, courseSpecific: false }, // TODO: source also states 4.6; 876 is not confirmed as course-specific.
    rotatingRoles: ["AI Automation Engineer", "Agentic AI Developer", "AI Solutions Engineer", "Workflow Engineer"], // TODO: confirm advertised role names.
    floatingChips: ["LangGraph", "CrewAI", "AutoGen", "n8n", "Python"],
  },
  facts: [
    { icon: "layers", value: "4 Modules", label: "Frameworks and agent workflow concepts" }, // TODO: source hero says 10 modules.
    { icon: "graduation", value: "Beginner-friendly", label: "No prior coding experience required" }, // TODO: source also labels course Intermediate.
    { icon: "clock", value: "45 days", label: "Source-listed course duration" }, // TODO: source FAQ also says 6 months.
    { icon: "calendar", value: "Flexible schedule", label: "Online and classroom formats; confirm batch timings" },
  ],
  overview: {
    heading: "Agentic AI training benefits",
    paragraphs: [
      "Agentic AI systems connect language models to tools, memory and workflows so they can work through multi-step tasks. Learning how to design, evaluate and monitor these systems can help learners understand a growing area of applied AI.",
      "The course introduces agent frameworks and workflow automation through guided learning and labs. Specific industry demand, placement outcomes and salary results are not guaranteed by course completion.",
    ],
  },
  whatYouLearn: [
    "Understand agents, tools, memory, planning and reflection",
    "Build ReAct agents and Agentic RAG workflows",
    "Create stateful, multi-step workflows with LangGraph",
    "Assemble role-based multi-agent teams with CrewAI",
    "Build collaborative coding and debugging agents with AutoGen",
    "Create visual AI workflows in n8n",
    "Use human-in-the-loop checkpoints, guardrails and output validation",
    "Add evaluation, tracing, error handling and observability",
    "Compare agent frameworks and choose suitable patterns",
    "Combine code-based agents and visual workflow automation",
  ],
  learnHeading: "What you will learn",
  includesHeading: "What you get",
  includes: [
    "Guided training in agent concepts and frameworks",
    "Practical labs based on the published syllabus",
    "Exposure to LangGraph, CrewAI, AutoGen and n8n",
    "Three mini-projects and a capstone project, subject to confirmation",
    "Netmax course completion certificate after successful completion",
  ],
  syllabusHeading: "Agentic AI course syllabus",
  syllabus: {
    groups: [{
      title: "Agentic AI",
      modules: [
        {
          title: "Foundations of Agentic AI, Agentic RAG and LangGraph",
          topics: [
            "Difference between Agentic AI, Generative AI and traditional RAG",
            "Core agent components: reasoning, tools, memory, planning and reflection",
            "ReAct (Reasoning + Acting) pattern",
            "Plan-and-Execute reasoning pattern",
            "Agentic RAG concepts and architecture",
            "LangGraph stateful graphs: nodes, edges, checkpoints and persistence",
            "Conditional routing and cycles",
            "Human-in-the-loop design",
            "Memory and state management",
            "Multi-step agent workflows with tool integration",
            "Lab: build a ReAct agent with custom tools",
            "Lab: convert basic RAG into Agentic RAG",
            "Lab: create a research agent with a planning-reflection loop in LangGraph",
          ],
        },
        {
          title: "CrewAI: role-based multi-agent teams",
          topics: [
            "Agents: role, goal and backstory",
            "Tasks: defining inputs, outputs and dependencies",
            "Crews: assembling agents into a working team",
            "Sequential process: agents run one after another",
            "Hierarchical process: a manager agent delegates tasks",
            "Tool integration within CrewAI agents",
            "Short-term and long-term memory",
            "Delegation and collaboration between agents",
            "Structured team-like workflows",
            "CrewAI vs LangGraph: comparison and use cases",
            "Lab: Content Creation Crew (Researcher → Writer → Critic)",
            "Lab: Data Science Automation Crew (Data Collector → Analyst → Report Generator)",
            "Lab: add human-in-the-loop checkpoints and callbacks",
          ],
        },
        {
          title: "AutoGen and n8n: visual workflows with integrations",
          topics: [
            "AutoGen: AssistantAgent, UserProxyAgent and GroupChat",
            "Two-agent chat and dynamic group chat patterns",
            "Manager-based collaboration",
            "Tool use and code execution agents",
            "Human proxy: when and how to use it",
            "n8n: AI Agent nodes, memory and tool calling",
            "Visual workflow builder and integrations",
            "Conditional logic and sub-workflows",
            "Building AI agents with a no-code or low-code interface",
            "Hybrid approach: n8n orchestrating code-based agents",
            "Lab: AutoGen coding and debugging team (Planner + Coder + Tester)",
            "Lab: n8n visual agent for email automation or data ingestion",
            "Lab: integrate n8n with LangGraph or CrewAI through API calls",
          ],
        },
        {
          title: "Hybrid architectures: LangGraph, CrewAI, AutoGen and n8n",
          topics: [
            "Hybrid systems combining LangGraph, CrewAI, AutoGen and n8n",
            "Self-reflection loops",
            "Supervisor and worker hierarchy",
            "Multi-modal agents",
            "Guardrails and output validation",
            "Error handling and retry strategies",
            "Cost optimisation: model routing and caching",
            "Evaluation and observability",
            "Agent evaluation metrics",
            "Tracing and debugging agent loops",
            "Framework comparison and best use cases",
            "Lab: hybrid agent system (n8n front end + CrewAI core + LangGraph reasoning)",
            "Lab: add observability, tracing and guardrails to a live agent",
          ],
        },
      ],
    }],
  },
  projectsHeading: {
    heading: "What you build: three mini projects and a capstone",
    intro: "The source hero describes three mini projects and one capstone project. Confirm the current project brief and delivery plan with Netmax.",
  },
  projects: [
    { title: "Personal Research Assistant Agent", text: "An agent with persistent memory and custom tool use.", stack: ["LangGraph"] },
    { title: "Multi-Agent Market Research Report Generator", text: "A collaborative research and reporting workflow.", stack: ["CrewAI"] },
    { title: "Conversational Problem-Solving Agent", text: "A hybrid workflow using conversational agents and visual automation.", stack: ["AutoGen", "n8n"] },
    { title: "Capstone project (choose one)", text: "Options listed by the source include data science automation, business process automation, a conversational multi-agent research system, or a custom agentic solution.", stack: ["LangGraph", "CrewAI", "AutoGen", "n8n"] },
  ], // TODO: source FAQ says "10+ projects"; confirm the project count and capstone options.
  outcomes: {
    heading: "Career directions after Agentic AI training",
    roles: [
      "AI Automation Engineer",
      "Agentic AI Developer",
      "AI Solutions Engineer",
      "Workflow Engineer",
    ],
  }, // TODO: roles are possible directions, not guaranteed jobs or placements.
  whyChoose: {
    heading: "Why choose Netmax for Agentic AI training in Chandigarh",
    subheading: "Explore agent frameworks and workflow automation through guided learning.",
    items: [
      { icon: "mentor", title: "Trainer guidance", text: "The source describes trainer support during practical sessions. Confirm current instructor details and mentoring arrangements." },
      { icon: "award", title: "Course completion certificate", text: "A Netmax course completion certificate is described for learners who successfully complete the programme." },
      { icon: "calendar", title: "Online and classroom formats", text: "The source advertises online and classroom learning. Confirm current batch availability and timings." },
      { icon: "code", title: "Practical labs", text: "Explore agent workflows through guided labs and exercises listed in the course syllabus." },
      { icon: "sparkles", title: "Agent frameworks", text: "Study LangGraph, CrewAI, AutoGen and n8n." },
      { icon: "wallet", title: "Fee information", text: "Contact Netmax for current fees and payment options. No specific discount or instalment offer is promised here." },
      { icon: "refresh", title: "Setup support", text: "The source describes help with tool setup and API keys. Confirm the support available in the current batch." },
      { icon: "briefcase", title: "Career guidance", text: "The source advertises resume, LinkedIn and interview guidance. Career assistance does not guarantee employment." },
    ],
  },
  whoIsFor: {
    heading: "Who can join this Agentic AI course?",
    subheading: "The source describes the course as suitable for students, freshers, working professionals and learners interested in AI automation. Confirm prerequisites and the advertised beginner/intermediate level with Netmax.",
    items: [
      { icon: "graduation", label: "School and college students", text: "Learners exploring AI and automation concepts." },
      { icon: "briefcase", label: "Working professionals", text: "Professionals interested in applying agent workflows to business tasks." },
      { icon: "code", label: "IT and non-IT learners", text: "Learners from different backgrounds who want an introduction to agent frameworks." },
      { icon: "trending", label: "Data analysts and engineers", text: "People interested in connecting data workflows with AI agents." },
    ],
    trial: {
      heading: "Want to try before you join?",
      text: "The source advertises two free demo days. Confirm availability with Netmax at +91 8699644644.",
    },
  },
  careerAssistance: {
    heading: "Career assistance programme",
    items: ["LinkedIn profile guidance", "Mock interview preparation", "Resume building sessions", "Job assistance"],
    text: "The source advertises career guidance and placement assistance. These services do not guarantee an interview, job offer or employment.",
  },
  certification: {
    heading: "Agentic AI course certification",
    benefits: [
      { title: "Document your learning", text: "Receive a Netmax course completion certificate after successful completion, as described on the source page." },
      { title: "Add it to your profile", text: "You can include the certificate in your resume and LinkedIn profile as evidence of course completion." },
      { title: "Continue developing your skills", text: "Use the learning as a foundation for further practice. The certificate is not an external vendor certification." },
    ],
    image: "/placeholder.svg", // TODO: replace with approved Agentic AI certificate artwork.
  },
  galleryHeading: "Life at Netmax",
  gallery: [
    { src: "/images/award-tiecon.png", alt: "Netmax event and recognition" },
    { src: "/images/award-toi.png", alt: "Netmax training and corporate event" },
    { src: "/images/lab.png", alt: "Training laboratory at Netmax" },
    { src: "/images/live-projects.png", alt: "Student training and project activity" },
  ], // TODO: replace generic gallery assets with approved Agentic AI class photographs.
  description: {
    heading: "What is Agentic AI, and how is it different from Generative AI?",
    paragraphs: [
      "Generative AI creates content such as text, images and code in response to prompts. Agentic AI adds planning and action: an agent can choose tools, use memory, follow a sequence of steps and work toward a goal with appropriate human oversight.",
      "Agentic systems can combine a language model with tools, data sources, workflow logic and validation. Frameworks such as LangGraph, CrewAI and AutoGen help developers structure agent behaviour, while n8n provides a visual way to connect workflows and services.",
      "The course page describes classroom training at Netmax Technologies in Sector 34A, Chandigarh, and an online learning option. Confirm the current schedule, duration, syllabus and batch availability with the admissions team.",
    ],
  },
  faqs: [
    { category: "General Information", question: "What is Agentic AI and why is it useful?", answer: "Agentic AI systems can plan tasks, select tools, use data and work through multi-step processes with human oversight. The course introduces how these systems are designed and applied to automation workflows." },
    { category: "General Information", question: "How is Agentic AI different from Generative AI or prompt engineering?", answer: "Generative AI produces content in response to prompts. Prompt engineering focuses on structuring instructions for a model. Agentic AI connects models to tools, memory and workflow logic so they can take steps toward a goal." },
    { category: "General Information", question: "How long is the Agentic AI course?", answer: "The source page gives conflicting duration information: 45 days in the hero and 6 months in an FAQ. Please contact Netmax to confirm the current course duration and batch schedule." },
    { category: "General Information", question: "What are the prerequisites, and do I need coding knowledge?", answer: "The source says there are no particular requirements and that prior coding experience is not required, while another part labels the course Intermediate. Confirm the current entry level with Netmax before enrolling." },
    { category: "General Information", question: "Is classroom training available?", answer: "The source advertises classroom training at the Sector 34A campus in Chandigarh as well as online learning. Confirm current batch availability and timings." },
    { category: "General Information", question: "Who should join this course?", answer: "The source describes the course as suitable for students, freshers, working professionals and business owners interested in AI and automation." },
    { category: "Curriculum and Learning Outcomes", question: "What tools are covered in the Agentic AI course?", answer: "The four syllabus modules focus on LangGraph, CrewAI, AutoGen and n8n. The source FAQ also names ChatGPT, Gemini, LLaMA, LangChain and Groq API, but these are not listed in the four-module syllabus; ask Netmax which tools are included in the current batch." },
    { category: "Curriculum and Learning Outcomes", question: "Will I receive a certificate after completing the course?", answer: "The source states that learners receive a Netmax course completion certificate after successfully completing the programme. It is an institute-issued certificate, not an external vendor certification." },
    { category: "Curriculum and Learning Outcomes", question: "What practical experience will I gain during the course?", answer: "The syllabus lists guided labs covering ReAct agents, Agentic RAG, multi-agent teams, n8n workflows, hybrid architectures, guardrails and observability. Confirm the current lab delivery plan with Netmax." },
    { category: "Curriculum and Learning Outcomes", question: "How many projects are included?", answer: "The source hero and syllabus describe three mini projects and one capstone project, while an FAQ says more than 10 projects. Confirm the exact number and project briefs with Netmax." },
    { category: "Curriculum and Learning Outcomes", question: "What skills will I have after completing the course?", answer: "You will have studied agent planning, tool use, memory, multi-step workflows, multi-agent collaboration, workflow automation, guardrails, evaluation and tracing. Your proficiency will depend on practice and project work." },
    { category: "Curriculum and Learning Outcomes", question: "Are there practical exercises after every module?", answer: "The source lists hands-on labs throughout the syllabus. It gives conflicting practical-training percentages, so no percentage is promised here. Ask Netmax for the current class and lab schedule." },
    { category: "Instructors and Support", question: "Who are the instructors for the course?", answer: "The source describes instructors as working professionals, but does not provide verified instructor names or individual credentials for this course. Contact Netmax for current faculty details." },
    { category: "Instructors and Support", question: "What support will I receive during the course?", answer: "The source describes trainer guidance and doubt-clearing support. Confirm the format and availability of individual mentoring for your batch." },
    { category: "Instructors and Support", question: "Can I get help setting up tools on my laptop?", answer: "The source says trainers can help with tool installation and API-key setup. Confirm which tools and setup support are included in the current batch." },
    { category: "Instructors and Support", question: "Do I get support for my projects?", answer: "The source describes trainer guidance for practical work. Ask the course team how project reviews and capstone mentoring are organised." },
    { category: "Instructors and Support", question: "Are weekend batches available?", answer: "The source mentions weekend batches and doubt-clearing support. Confirm current weekend schedules with Netmax." },
    { category: "Enrollment and Admission", question: "How do I enroll in the Agentic AI course?", answer: "Contact Netmax through the website enquiry form or call the admissions team to confirm the current course details and available batches." },
    { category: "Enrollment and Admission", question: "What is the admission process?", answer: "The source describes an application, a short interview, registration and fee payment. Confirm the current admission steps with the admissions team." },
    { category: "Enrollment and Admission", question: "Are scholarships or discounts available?", answer: "The source mentions occasional discounts. Contact Netmax for current offers; no scholarship or discount is guaranteed." },
    { category: "Enrollment and Admission", question: "Are demo sessions available?", answer: "The source advertises two free demo days. Contact Netmax at +91 8699644644 to confirm availability and schedule." },
    { category: "Enrollment and Admission", question: "Can I switch batches if my timing changes?", answer: "The source describes batch changes subject to seat availability and approval. Confirm the current batch-change policy with the admissions team." },
    { category: "Enrollment and Admission", question: "Do you provide EMI or flexible payment options?", answer: "The source mentions instalment options. Contact Netmax to confirm current payment methods and eligibility." },
    { category: "Post-Course Opportunities", question: "What kind of job roles can I explore after completing the course?", answer: "Possible directions include AI automation, workflow engineering, agent development and AI support. These are career areas to explore, not guaranteed job outcomes." },
    { category: "Post-Course Opportunities", question: "Do you provide job placement assistance?", answer: "The source advertises job assistance and placement support. Assistance does not guarantee an interview, job offer or employment." },
    { category: "Post-Course Opportunities", question: "Do you help with internships?", answer: "The source mentions career guidance. Contact Netmax to confirm whether internship-search support is included in the current programme." },
    { category: "Post-Course Opportunities", question: "Will I get help with interviews?", answer: "The source lists resume, LinkedIn and mock-interview support. Confirm the current career-assistance services with Netmax." },
    { category: "Post-Course Opportunities", question: "Is the course useful for freelancers and business owners?", answer: "Agent workflow skills may help freelancers and business owners prototype automations and internal tools. Business results, client demand and income are not guaranteed." },
  ],
  faqHeading: "Agentic AI course: frequently asked questions",
  showReviews: false, // TODO: source review widget is empty; add only verified student reviews.
  showPlacementLogos: false,
  related: [
    "generative-ai-course-chandigarh",
    "prompt-engineering-course-chandigarh",
    "machine-learning-artificial-intelligence-course-in-chandigarh",
    "data-science-training-in-chandigarh",
    "python-training-in-chandigarh",
    "data-analytics-course-in-chandigarh",
  ],
  downloads: {
    syllabusPdf: "/downloads/agentic-ai-syllabus.pdf",
    interviewQuestionsPdf: "/downloads/agentic-ai-interview-questions.pdf",
  },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
