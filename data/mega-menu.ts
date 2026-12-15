export type MegaItem = { title: string; desc: string; href?: string };
export type MegaColumn = { heading: string; items: MegaItem[] };

export const megaColumns: MegaColumn[] = [
  {
    heading: "Software / AI",
    items: [
      {
        title: "Machine Learning",
        desc: "Build predictive models end to end.",
      },
      { title: "Data Science", desc: "20 projects across 120 days." },
      { title: "Generative AI", desc: "LLM apps, RAG and fine-tuning." },
      {
        title: "AI Prompt Engineering",
        desc: "Get reliable output from models.",
      },
      { title: "Agentic AI", desc: "Design tool-using AI agents." },
      { title: "Data Analytics", desc: "Python, SQL and BI dashboards." },
      { title: "Business Analytics", desc: "Turn numbers into decisions." },
      { title: "Data Structure", desc: "Core problem solving for interviews." },
      { title: "MySQL", desc: "Design and query relational data." },
      { title: "C & C++", desc: "Programming fundamentals that last." },
      {
        title: "6 Weeks & 6 Months Industrial Training",
        desc: "Summer and semester programs.",
      },
    ],
  },
  {
    heading: "Web",
    items: [
      {
        title: "Python",
        desc: "From syntax to real automation.",
        href: "/courses/python-training-in-chandigarh",
      },
      {
        title: "MERN & MEAN",
        desc: "JavaScript stacks, front to back.",
        href: "/courses/mern-and-mean-stack-course-in-chandigarh",
      },
      {
        title: "Full Stack",
        desc: "Ship complete web products.",
        href: "/courses/full-stack-web-developer-training-in-chandigarh",
      },
      {
        title: "Java",
        desc: "Core, advanced and Spring basics.",
        href: "/courses/java-training-in-chandigarh",
      },
      {
        title: "PHP Web Development",
        desc: "Dynamic sites and CMS builds.",
        href: "/courses/php-training-in-chandigarh",
      },
      {
        title: "Digital Marketing",
        desc: "SEO, ads, social and analytics.",
        href: "/courses/digital-marketing-course-chandigarh",
      },
      {
        title: "Web Designing",
        desc: "HTML, CSS and responsive UI.",
        href: "/courses/web-designing-course-chandigarh",
      },
    ],
  },
  {
    heading: "Network / Cloud",
    items: [
      {
        title: "Amazon Web Services",
        desc: "Core AWS with certification prep.",
        href: "/courses/six-weeks-cloud-computing-industrial-training-chandigarh",
      },
      {
        title: "Cloud Computing",
        desc: "AWS, Azure, Google Cloud and cloud infrastructure fundamentals.",
        href: "/courses/cloud-computing-training-in-chandigarh",
      },
      {
        title: "DevOps",
        desc: "CI/CD, Docker and Kubernetes.",
        href: "/courses/devops-certification-training-course-in-chandigarh",
      },
      { title: "CCNA", desc: "Routing, switching and networks." },
      {
        title: "Amazon Web Services",
        desc: "Core AWS with certification prep.",
        href: "/courses/six-weeks-cloud-computing-industrial-training-chandigarh",
      },
      {
        title: "Cloud Computing",
        desc: "AWS, Azure, Google Cloud and cloud infrastructure fundamentals.",
        href: "/courses/cloud-computing-training-in-chandigarh",
      },
      {
        title: "DevOps",
        desc: "CI/CD, Docker and Kubernetes.",
        href: "/courses/devops-certification-training-course-in-chandigarh",
      },
      {
        title: "CCNA",
        desc: "Routing, switching and networks.",
        href: "/courses/ccna-training-chandigarh",
      },
      { title: "Cybersecurity", desc: "Ethical hacking and defence." },
      { title: "Linux", desc: "Administration and shell scripting." },
    ],
  },
];
