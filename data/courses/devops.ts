import type { Course } from "@/types/course";

const slug = "devops-certification-training-course-in-chandigarh";
const gallery = (n: number) => `/courses/${slug}/gallery-${n}.svg`;

const mod = (title: string, ...topics: string[]) => ({ title, topics });

export const devops = {
  slug,
  status: "published",
  meta: {
    title: "DevOps Certification Training in Chandigarh | Netmax",
    description:
      "Join DevOps certification training in Chandigarh, Sector 34A. Learn Git, Jenkins, Docker, Kubernetes, CI/CD pipelines, AWS and Terraform through practical training, with placement support.",
    // TODO confirm with Netmax: the hero says six months, while the FAQ lists 45-day and three-month options. timeRequired is omitted until confirmed.
  },
  card: {
    // TODO confirm the Network/Cloud category label; the current CourseCategory type uses "Cloud & Security".
    category: "Cloud & Security",
    title: "DevOps Certification Training",
    durationLabel: "6 Months", // TODO confirm duration: FAQ also lists 45 days and three months.
    modulesLabel: "35+ Modules",
    modeLabel: "Online / Offline",
    blurb:
      "Build practical DevOps skills through hands-on training in Git, Jenkins, Docker, Kubernetes, Ansible, Terraform, AWS and CI/CD pipelines.",
    image: "/images/course-cloud.png", // TODO replace with a DevOps-specific course-card image when supplied.
    rating: 4.8, // The CourseSummary card stores the score; the source count is displayed in hero.rating.
  },
  hero: {
    eyebrow: "DEVOPS · CI/CD · DOCKER · KUBERNETES · AWS",
    h1: "DevOps Certification Training Course in Chandigarh",
    accent: "DevOps",
    intro:
      "At Netmax Technologies, we teach DevOps the way it is used in real working environments. Learn Git, Jenkins, Docker, Kubernetes, Ansible, Terraform and AWS through hands-on labs and practical deployment exercises.",
    rating: { score: 4.8, count: 868 }, // TODO confirm with Netmax: source page displays 4.8 (868 ratings).
    rotatingRoles: [
      "DevOps Engineer",
      "Cloud Engineer",
      "Systems Architect",
      "Automation Engineer",
    ],
    floatingChips: [
      "Git",
      "Jenkins",
      "Docker",
      "Kubernetes",
      "Ansible",
      "Terraform",
    ],
  },
  facts: [
    { icon: "layers", value: "35+ Modules", label: "Series" },
    {
      icon: "graduation",
      value: "Beginner Level",
      label: "No previous coding experience required",
    },
    { icon: "clock", value: "6 Months", label: "1.5 hours/day class" }, // TODO confirm the duration conflict with the FAQ's 45-day and three-month batches.
    {
      icon: "calendar",
      value: "Flexible Schedule",
      label: "Online and offline classes",
    },
  ],
  overview: {
    heading: "Key Features of Our DevOps Course",
    paragraphs: [
      "Our DevOps Certification Training Course in Chandigarh is designed to equip learners with the essential skills and knowledge required to excel in DevOps. The programme covers continuous integration, continuous deployment, infrastructure as code and containerisation.",
      "With hands-on training using Git, Jenkins, Docker, Ansible, Terraform and Kubernetes, learners develop an understanding of how to streamline software delivery and improve collaboration between development and operations teams.",
      "Experienced instructors guide learners through practical exercises and projects to build real-world skills.",
    ],
  },
  whatYouLearn: [
    "Understand DevOps culture, responsibilities and the software delivery lifecycle.",
    "Use Git and GitHub for version control, branching, collaboration and rollback.",
    "Build continuous integration workflows and pipelines with Jenkins.",
    "Work with Linux, Bash scripting, networking and web servers such as Apache and Nginx.",
    "Build and run Docker images and containers, then orchestrate workloads with Kubernetes.",
    "Automate infrastructure configuration with Ansible and provision infrastructure with Terraform.",
    "Learn AWS infrastructure and services used in DevOps, including EC2, S3, IAM and EKS.",
    "Explore monitoring, logging, CI/CD workflows, GitOps and an end-to-end capstone project.",
  ],
  syllabus: {
    // TODO confirm the official module count and final syllabus grouping with Netmax. The page advertises 35+ modules; the supplied syllabus contains 40 numbered headings when nested sections are counted this way.
    groups: [
      {
        title: "DevOps Foundations & Cloud Computing",
        modules: [
          mod(
            "DevOps Introduction",
            "What is DevOps?",
            "Understanding DevOps and its responsibilities",
            "DevOps problems and solutions",
            "Understanding infrastructure layouts and their challenges",
            "What is Continuous Integration?",
            "What is Continuous Delivery?",
          ),
          mod(
            "Cloud Computing in DevOps Training",
            "AWS Certification Tracks",
            "Global Infrastructure of AWS",
            "Data Centres",
            "Setting Up Your AWS Subscription",
            "Free Usage Tier",
            "Billing and Management Portals",
          ),
          mod(
            "Types of Cloud",
            "Public",
            "Private",
            "Hybrid",
            "Community Cloud",
          ),
          mod(
            "Public Cloud",
            "Infrastructure as a Service (IaaS)",
            "Platform as a Service (PaaS)",
            "Software as a Service (SaaS)",
            "Security Services",
            "Machine Learning Services",
          ),
          mod(
            "Private Cloud",
            "Single-Tenant Environment",
            "Virtualised Resources",
          ),
          mod(
            "Community Cloud",
            "Shared Infrastructure",
            "Self-Service Portal",
          ),
          mod(
            "Hybrid Cloud",
            "Combined Private and Public",
            "DevOps Tooling",
            "Cloud Security",
            "Disaster Recovery",
            "Storage Services",
          ),
          mod(
            "AWS Services and Categories",
            "Amazon VPC",
            "Security Groups",
            "Amazon EC2",
            "EBS",
          ),
          mod(
            "Elastic Compute Cloud (EC2)",
            "EC2 Essentials",
            "EC2 Purchasing Options",
            "Creating EC2 Instances",
            "EC2 AMIs and Virtualisation",
            "Public, Private and Elastic IP Addresses",
            "EC2 Instance Types",
            "On-Demand and Dedicated Instances",
            "HPC and Placement Groups",
            "EC2 Bootstrapping",
            "User Data and Metadata",
            "EC2 Storage Options",
          ),
        ],
      },
      {
        title: "AWS Infrastructure, Networking & Monitoring",
        modules: [
          mod(
            "Amazon S3 and CloudFront",
            "Storage and Archive",
            "Amazon S3 Features",
            "S3 Permissions",
            "S3 Storage Classes",
            "Object Versioning",
            "S3 Lifecycle Policies",
            "Amazon Glacier and Storage Gateway",
            "Configuring Amazon S3",
            "Amazon CloudFront",
            "EBS and EFS",
          ),
          mod(
            "Amazon VPC",
            "VPC Introduction",
            "NAT Instances",
            "NAT Gateways",
            "VPC Endpoints",
            "VPC Elements and Characteristics",
            "VPC Peering",
            "VPN",
            "Direct Connect",
            "VPC Configuration",
          ),
          mod(
            "Load Balancers",
            "Classic Load Balancer Characteristics and Scenarios",
            "Application Load Balancer Characteristics",
            "Creating and Configuring Classic Load Balancers",
            "Application Load Balancer Architecture",
          ),
          mod(
            "Auto Scaling",
            "Auto Scaling Features",
            "Configuring Auto Scaling",
          ),
          mod(
            "AWS RDS",
            "RDS Characteristics",
            "Multi-AZ Failover",
            "Configuring RDS",
          ),
          mod(
            "Amazon DynamoDB and Redshift",
            "DynamoDB Characteristics",
            "ElastiCache",
            "DynamoDB Features",
            "Redshift",
          ),
          mod(
            "Amazon Route 53",
            "Route 53 Characteristics",
            "DNS Records",
            "Routing Policies",
            "Configuring Hosted Zones and Policies",
          ),
          mod(
            "AWS Monitoring",
            "CloudTrail vs CloudWatch",
            "Configuring CloudWatch",
            "Trusted Advisor",
            "Configuring CloudTrail",
          ),
          mod(
            "AWS Security",
            "Introduction to AWS Security",
            "AWS Shared Responsibility Model",
            "Security Methods and Connectivity",
            "Identity and Access Management",
          ),
        ],
      },
      {
        title: "DevOps Principles, Linux, Git & Jenkins",
        modules: [
          mod(
            "DevOps Principles and Practices",
            "DevOps Roles and Responsibilities",
            "DevOps Problems and Solutions",
            "Infrastructure Layouts and Challenges",
            "Yum Installation",
            "Apt-get Installation",
            "Dpkg Installation",
            "RPM Installation",
          ),
          mod(
            "Web Servers",
            "Apache",
            "HTTP and HTTPS Protocols",
            "Nginx",
            "Reverse Proxy for Static Content",
            "Linux Firewall",
            "IP Tables",
          ),
          mod(
            "Version Control with Git",
            "Introduction",
            "Git Workflow",
            "Git Clone",
            "Git Show",
            "Versioning",
            "Branches",
            "Rollback",
            "Git SSH Login",
            "Git Commands",
          ),
          mod(
            "Linux",
            "Introduction to Linux",
            "Commands and File System",
            "mkdir, cp, mv and touch",
            "Vim Editor",
            "File Types",
            "Redirections",
            "Users and Groups",
            "File Permissions",
            "Sudo",
            "Package Management",
            "Services",
            "Archiving",
            "Ubuntu Commands",
            "Linux Commands",
          ),
          // TODO confirm the source's abbreviated "ISO" networking topic.
          mod(
            "Networking Basics",
            "ISO",
            "Networking Fundamentals",
            "Networks and IP",
            "Protocols and Ports",
            "Networking Commands",
          ),
          // TODO confirm the incomplete source topic "CI for" and whether "Jenkins Master 7 Slave" means master/agent architecture.
          mod(
            "Jenkins",
            "Introduction",
            "Installation",
            "Freestyle vs Pipeline as Code",
            "Installing Tools in Jenkins",
            "First Job",
            "First Job Build",
            "Plugins and Versioning",
            "Continuous Integration Pipeline Flow",
            "Steps for CI Pipeline",
            "Jenkins, Nexus and SonarQube Setup",
            "Plugins for CI",
            "Code Integration Pipelines",
            "Code Analysis",
            "Quality Gates",
            "Software Repositories Introduction (Nexus)",
            "Nexus PAAC Demo",
            "Slack Notifications",
            "Docker Introduction",
            "Docker PAAC",
            "Docker CI/CD",
            "AWS ECS Setup",
            "Cleanup",
            "Build Triggers",
            "Jenkins Master and Slave",
          ),
        ],
      },
      {
        title: "Automation, Containerisation & Infrastructure",
        modules: [
          // The source places Ansible topics under a Monitoring and Logging heading. The topics are retained and grouped here without inventing monitoring products or commands.
          mod(
            "Monitoring, Logging and Ansible",
            "Introduction to Monitoring and Logging",
            "Setting Up Ansible and Infrastructure",
            "Inventory and Ping Module",
            "YAML and JSON",
            "Ad Hoc Commands",
            "Find, Use and Troubleshoot Modules",
            "Ansible Configuration",
            "Variables and Debug",
            "Group and Host Variables",
            "Fact Variables",
            "Decision Making",
            "Loops",
            "File, Copy and Template Modules",
            "Handlers",
            "Roles",
            "Ansible for AWS",
            "VProfile Code",
          ),
          mod(
            "Ansible",
            "Introduction to Ansible",
            "Setting Up Ansible",
            "Ansible Use Cases",
            "Ansible Integration with Jenkins",
          ),
          // TODO confirm the truncated source topics "Web Imag" and "Docker Fil"; only the understandable "Web Image" and Dockerfile concepts are retained.
          mod(
            "Containerisation",
            "Introduction",
            "Overview of Base Images",
            "Docker Hub Setup",
            "Docker Setup",
            "Docker Engine",
            "Docker Hub and Dockerfile Reference",
            "Application Image Dockerfile",
            "Database Image Dockerfile",
            "Web Image",
            "Dockerfile",
            "Docker Compose",
            "Build and Run",
            "Containerisation Microservices Project",
            "Build and Run Microservices Application",
          ),
          mod(
            "Maven",
            "JDK 11 or Latest",
            "Maven 3 or Latest",
            "MySQL 5.6 or Latest",
            "Chocolatey for Windows",
            "Homebrew for Mac",
          ),
          mod(
            "Vagrant and Linux Servers",
            "Vagrant VMs",
            "Vagrant IP, RAM and CPU",
            "Vagrant Synced Directories",
            "Provisioning",
            "Website Setup",
            "WordPress Setup",
            "Automating Website Setup",
            "Automating WordPress Setup",
            "Multi-VM Vagrant File",
          ),
          mod(
            "Variables, JSON and YAML",
            "Introduction",
            "Variables and Python Data Structures",
            "JSON",
            "YAML",
          ),
          // TODO confirm the original nested Bash scripting headings and the incomplete "ChatGPT variable" entry.
          mod(
            "Bash Scripting in DevOps",
            "Bash Scripting",
            "Introduction",
            "VM Setup",
            "First Script",
            "Sample Script",
            "Command-Line Arguments",
            "System Variables",
            "Command Substitution",
            "Exporting Variables",
            "User Input",
            "Decision Making — Part 1",
            "Decision Making — Part 2",
            "Scripting for Monitoring",
            "Loops",
            "While Loop",
            "Remote Commands",
            "Execution",
            "SSH Key Exchange",
            "Final Script Exercises — Part 1",
            "Final Script Exercises — Part 2",
          ),
        ],
      },
      {
        title: "Projects, Kubernetes, Terraform & CI/CD",
        modules: [
          mod(
            "VProfile Project Setup — Manual and Automated",
            "Welcome to the Project",
            "Introduction",
            "VM Setup",
            "Database, Cache and Queue Setup",
            "Application Setup",
            "Nginx Setup",
            "Validation",
            "Automated Code",
            "Automated Execution",
            "VProfile Project",
          ),
          mod(
            "Docker",
            "Introduction",
            "Docker Setup",
            "Docker Commands and Concepts",
            "Docker Logs",
            "Docker Volumes",
            "Building Images",
            "Entrypoint and CMD",
            "Docker Compose",
            "Multi-Stage Dockerfile",
          ),
          mod(
            "Kubernetes",
            "Introduction",
            "Minikube Setup",
            "Kops and Kubernetes Setup",
            "Objects and Documentation",
            "Kube Config",
            "Namespace",
            "Pods",
            "Logging Levels",
            "Services",
            "Replica Sets",
            "Deployments",
            "Commands and Arguments",
            "Volumes",
            "ConfigMaps",
            "Secrets",
            "Ingress",
            "kubectl CLI",
            "Lens",
            "VProfile Pods",
            "NodePort",
            "Load Balancer",
            "Replica Controller",
          ),
          mod(
            "Application Deployment on Kubernetes Cluster",
            "Introduction",
            "Spinning Up Kubernetes Cluster",
            "Volume Prerequisites for Database Pods",
            "Source Code Overview",
            "Kubernetes Secrets for Passwords",
            "Database Deployment Definition",
            "Database Service Definition",
            "Memcached Deployment and Service",
            "RabbitMQ Deployment and Service",
            "Tomcat Deployment, Service and Init Containers",
            "Provisioning Stacks on Kubernetes Cluster",
            "Website URL and Wrap-Up",
          ),
          mod(
            "Terraform",
            "Introduction",
            "Variables",
            "Provisioners",
            "Outputs",
            "Backend",
            "AWS Elastic Kubernetes Services",
          ),
          mod(
            "GitOps Project",
            "GitOps Introduction",
            "Project Architecture",
            "Project GitHub Repository",
            "GitHub Secrets",
            "Terraform Code",
            "Staging Workflow of Terraform Code",
            "Main Workflow",
            "Workflow for VProfile Code",
            "Docker Build and Publish",
            "Deploy to EKS",
            "Cleanup",
          ),
          mod(
            "CI/CD for Docker and Kubernetes Using Jenkins",
            "CI/CD Introduction",
            "Jenkins, Sonar and Docker Integrations",
            "Plugins",
            "Kubernetes Cluster and Helm",
            "Helm Charts and Git Repository Setup",
          ),
          mod(
            "CloudFormation",
            "Introduction",
            "Examples",
            "Intrinsic Functions",
            "Change Sets",
            "Mappings and Pseudo Parameters",
            "Parameters",
            "Outputs",
            "Init",
          ),
          mod(
            "DevOps Capstone Project",
            "Real-World DevOps Project",
            "Implementing CI/CD Pipelines",
            "Managing Infrastructure and Deployments",
            "Presenting the Final Project",
          ),
        ],
      },
    ],
  },
  tools: {
    heading: "Mastering DevOps Tools",
    intro:
      "Practise with the tools named in the DevOps course description and syllabus.",
    groups: [
      {
        label: "Version control and CI/CD",
        items: [
          { name: "Git", icon: "git" },
          { name: "GitHub", icon: "github" },
          { name: "Jenkins", icon: "api" },
        ],
      },
      {
        label: "Containers and orchestration",
        items: [
          { name: "Docker", icon: "api" },
          { name: "Kubernetes", icon: "api" },
        ],
      },
      {
        label: "Automation and cloud",
        items: [
          { name: "Ansible", icon: "api" },
          { name: "Terraform", icon: "api" },
          { name: "AWS", icon: "aws" },
        ],
      },
      {
        label: "Build and monitoring",
        items: [
          { name: "Maven", icon: "api" },
          { name: "Nagios", icon: "api" },
        ],
      },
    ],
    highlights: [
      {
        title: "Continuous delivery",
        text: "Explore CI/CD pipelines and automated software delivery workflows.",
      },
      {
        title: "Infrastructure automation",
        text: "Use Ansible and Terraform concepts to automate configuration and infrastructure provisioning.",
      },
      {
        title: "Container platforms",
        text: "Build container images and work with Kubernetes deployment concepts.",
      },
    ],
    // TODO confirm Nagios coverage in the official syllabus. It appears in the source's additional course description but not in the detailed syllabus.
    // TODO inspect and add the six named source image assets if Netmax supplies them; they were not found in this repository.
  },
  features: [
    "Latest Syllabus",
    "Free Study Material",
    "Live Web Hosting",
    "100% Practicals",
    "Certificate of Completion",
    "Working on Live Projects",
    "Interview Preparation",
    "ISO Certified Facility",
  ],
  // TODO confirm that Live Web Hosting is specifically included in the DevOps programme.
  // TODO confirm the rewritten DevOps-specific Why Choose content with Netmax; the source cards contain copied Agentic AI and Data Science text.
  whyChoose: {
    heading: "Why Choose Netmax for DevOps Course in Chandigarh",
    items: [
      {
        icon: "mentor",
        title: "Professional Mentors",
        text: "Learn from instructors with practical industry experience.",
      },
      {
        icon: "award",
        title: "Certification Preparation",
        text: "Develop the knowledge and practical skills required for DevOps certification preparation.",
      },
      {
        icon: "calendar",
        title: "Flexible Learning",
        text: "Choose from online and offline training options.",
      },
      {
        icon: "code",
        title: "Practical Training",
        text: "Work with Git, Jenkins, Docker, Kubernetes and cloud infrastructure.",
      },
      {
        icon: "refresh",
        title: "Latest Curriculum",
        text: "Learn CI/CD, containerisation and infrastructure automation.",
      },
      {
        icon: "wallet",
        title: "Affordable Fees",
        text: "Contact admissions for current fee information.",
      },
      {
        icon: "live",
        title: "Live Expert Support",
        text: "Get guidance from instructors and one-to-one mentorship.",
      },
      {
        icon: "sparkles",
        title: "Industry-Relevant Learning",
        text: "Work with tools and workflows used in software development and deployment.",
      },
    ],
  },
  whoIsFor: {
    heading: "Who Is This Programme For?",
    subheading:
      "Whether you are a fresher, developer or system administrator, build practical skills through hands-on DevOps training.",
    items: [
      {
        icon: "graduation",
        label: "Freshers",
        text: "Learners who want to enter DevOps and understand software deployment workflows.",
      },
      {
        icon: "code",
        label: "Developers",
        text: "Developers who want to learn CI/CD, containerisation and automated deployment.",
      },
      {
        icon: "briefcase",
        label: "System Administrators",
        text: "IT professionals who want to develop automation and cloud infrastructure skills.",
      },
      {
        icon: "trending",
        label: "Working Professionals",
        text: "Learners looking to expand their skills in DevOps tools and practices.",
      },
    ],
    trial: {
      heading: "Take Free Demo Classes",
      text: "Learn risk-free and confidently with Netmax. Take free demo classes before enrolling. Call +91 8699644644 or email mail@netmaxtech.com. Visit SCO-112, 1st Floor, Sector 34A, Chandigarh.",
    },
    // TODO confirm eligibility and whether all four audience categories are accepted for every batch.
  },
  outcomes: {
    heading: "What Are the Career Options After Completion of DevOps Course?",
    abilities: [
      {
        title: "DevOps Engineer",
        text: "Manage and automate the deployment and scaling of applications.",
      },
      {
        title: "Cloud Engineer",
        text: "Work with AWS, Azure or Google Cloud to integrate DevOps practices.",
      },
      {
        title: "Systems Architect",
        text: "Design and implement infrastructure solutions that support DevOps practices.",
      },
      {
        title: "Automation Engineer",
        text: "Create and manage automated processes for software testing, deployment and monitoring.",
      },
    ],
    roles: [
      "DevOps Engineer",
      "Cloud Engineer",
      "Systems Architect",
      "Automation Engineer",
    ],
  },
  careerAssistance: {
    heading: "Career Assistance: Your Future, Our Mission",
    items: [
      "Placement support and job-search assistance",
      "Professional resume help",
      "LinkedIn and profile optimisation",
      "Interview readiness training",
    ],
    text: "Career assistance is intended to support your job search; it is not a guarantee of employment.",
    // TODO confirm the wording and scope of the source's "100% Placement Support" claim. Do not present placement as guaranteed.
  },
  certification: {
    heading: "DevOps Certification Training in Chandigarh",
    benefits: [
      {
        title: "Certify Your Skills",
        text: "The Netmax industry-oriented certificate validates the practical skills gained during training.",
      },
      {
        title: "Stand Out from the Competition",
        text: "Add your Netmax certificate to your resume and LinkedIn profile.",
      },
      {
        title: "Advance in Your Career",
        text: "Share your certificate with employers to demonstrate your capabilities and practical knowledge.",
      },
    ],
    image:
      "/courses/full-stack-web-developer-training-in-chandigarh/certificate.svg",
    // TODO request the DevOps-specific certificate image. The current image is the shared generic "certificate image to be supplied" placeholder, not a third-party certification.
  },
  description: {
    heading: "DevOps Course Description",
    paragraphs: [
      "DevOps has emerged as a game-changer, bridging the gap between development and operations to streamline software delivery. At Netmax Technologies, our comprehensive DevOps course equips learners with the skills and mindset to thrive in this rapidly evolving field.",
      "DevOps practices help teams release software faster, adapt to changing requirements and improve collaboration. The course description highlights automation, continuous integration, cloud management, Infrastructure as Code, Policy as Code and security practices.",
      "What You'll Actually Get Out of This Course: learn how Apache and Nginx fit into real deployments and how they can be configured for production environments.",
      "Monitoring, Logging and Ansible: explore monitoring and logging fundamentals, troubleshooting and Ansible playbooks for infrastructure automation. The source also lists Git, Jenkins, Docker, Kubernetes, Ansible, Terraform, Nagios, Maven and AWS as tools used in hands-on labs.",
      "What's Actually in the Curriculum: DevOps culture and responsibilities; Git and GitHub version control; Jenkins and CI pipelines; Docker containerisation; Kubernetes orchestration; Ansible automation; Terraform infrastructure provisioning; AWS fundamentals; monitoring and logging; and an end-to-end capstone project.",
      "The additional course description names EC2, S3 and IAM as AWS fundamentals for deployment. The six organisations shown on this page are examples cited for DevOps adoption, not confirmed Netmax hiring or placement partners.",
    ],
  },
  usedBy: {
    heading: "Major Organisations Implement DevOps",
    names: ["IBM", "Deloitte", "Apple", "Amazon", "Accenture", "Cognizant"],
  },
  faqs: [
    {
      category: "General Information",
      question: "What is the duration of the DevOps Course?",
      answer:
        "The source FAQ lists 45-day and three-month options, with 1.5 hours of classroom training and 1.5 hours of practical assignments. The course hero separately displays six months. Contact Netmax to confirm the current batch options.",
    },
    {
      category: "General Information",
      question:
        "What are the prerequisites for enrolling in the DevOps course?",
      answer:
        "There are no particular requirements. However, a basic understanding of computers and the internet is helpful.",
    },
    {
      category: "General Information",
      question:
        "Is the course available online, or do I need to attend classes in person?",
      answer:
        "Classes are available both in person and online. Choose the format that best meets your needs.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "What topics are covered in the DevOps course training?",
      answer:
        "The course covers DevOps fundamentals, version control, Linux, cloud computing, CI/CD, Jenkins, Docker, Kubernetes, Ansible, Terraform and infrastructure automation. Refer to the syllabus for the detailed curriculum.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question:
        "Will I receive a certification upon completing the DevOps course?",
      answer:
        "Yes. Netmax states that learners receive an institute certificate after successfully completing the course. This is a Netmax certificate, not an AWS, Kubernetes or other third-party certification.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question:
        "What practical experience will I gain during the DevOps course?",
      answer:
        "The course includes practical exercises using Git, Jenkins and Docker, along with hands-on work across the wider DevOps curriculum.",
    },
    {
      category: "Instructors and Support",
      question: "Who are the instructors for the course?",
      answer:
        "The source describes the trainers as professionals in the field with practical experience and industry knowledge.",
    },
    {
      category: "Instructors and Support",
      question: "What kind of support will I receive during the course?",
      answer:
        "Students can communicate with teachers and fellow students through one-to-one mentorship sessions.",
    },
    {
      category: "Enrollment and Admission",
      question: "How do I enrol in the DevOps course?",
      answer:
        "Complete the online registration form or visit the Netmax institute to complete the registration process.",
    },
    {
      category: "Enrollment and Admission",
      question: "What is the admission process?",
      answer:
        "The source describes completing an application, attending a brief interview and paying the course fee.",
    }, // TODO confirm whether the interview is mandatory.
    {
      category: "Enrollment and Admission",
      question: "Are there any scholarships or discounts available?",
      answer:
        "Netmax occasionally offers discounts. Contact the admissions office for current details.",
    },
    {
      category: "Post-Course Opportunities",
      question:
        "What are the career opportunities after completing DevOps certification?",
      answer:
        "Potential roles include DevOps Engineer, Cloud Engineer, Systems Architect and Automation Engineer.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide career support?",
      answer:
        "Yes. Career support includes resume building, interview preparation and job placement assistance.",
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide job placement assistance?",
      answer:
        "The source states that placement assistance is available through its industry partner network. Contact Netmax for current details; placement assistance is not a job guarantee.",
    },
  ],
  showReviews: false, // TODO ask Netmax for genuine DevOps student reviews; the source review widget is empty.
  galleryHeading: "Gallery",
  gallery: [
    {
      src: gallery(1),
      alt: "Placeholder for Netmax Teachers' Day celebration photo",
    },
    {
      src: gallery(2),
      alt: "Placeholder for industrial training for college students",
    },
    {
      src: gallery(3),
      alt: "Placeholder for placement drive at Netmax Technologies",
    },
    { src: gallery(4), alt: "Placeholder for Java training certification" },
    {
      src: gallery(5),
      alt: "Placeholder for Netmax training activities across technical subjects",
    },
    { src: gallery(6), alt: "Placeholder for Python training lab group" },
    { src: gallery(7), alt: "Placeholder for student question session" },
  ],
  // TODO replace the gallery placeholders with the seven source photographs and request actual DevOps classroom/project photographs; none of the six named source tool images were found in the repository.
  related: [
    "web-designing-course-chandigarh",
    "full-stack-web-developer-training-in-chandigarh",
    "python-training-in-chandigarh",
    "data-analytics-course-in-chandigarh",
    "machine-learning-artificial-intelligence-course-in-chandigarh",
    "data-science-training-in-chandigarh",
    "cyber-security-training-course-in-chandigarh",
    "cloud-computing-training-in-chandigarh",
    "digital-marketing-course-chandigarh",
    "php-training-in-chandigarh",
  ],
  downloads: {}, // TODO request the latest official DevOps syllabus PDF; do not wire a missing brochure or syllabus file.
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
