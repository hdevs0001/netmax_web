import type { Course } from "@/types/course";

// Source: https://netmaxtech.com/six-weeks-cloud-computing-industrial-training-chandigarh/ (tidied and restructured).
const slug = "six-weeks-cloud-computing-industrial-training-chandigarh";
const photo = (n: number) =>
  `/courses/mern-and-mean-stack-course-in-chandigarh/gallery-${n}.svg`;
const topics = (list: string) => list.split(" · ");

export const awsCloud6Weeks = {
  slug,
  status: "published",
  meta: {
    title: "AWS Cloud 6 Weeks Industrial Training in Chandigarh | Netmax",
    description:
      "Six-week AWS cloud training in Chandigarh (Sector 34A): EC2, S3, VPC and IAM labs plus a certificate. Free 2-day demo class. Call 8699644644.",
    timeRequired: "P6W",
    // TODO confirm with Netmax: the source og:description says "for engineering students" and "Seats are limited"; the scarcity claim is omitted until confirmed.
  },
  card: {
    category: "Cloud & Security", // TODO confirm with Netmax: this is the closest existing category for the source's Network/Cloud grouping.
    title: "AWS Cloud Computing",
    durationLabel: "6 Weeks", // TODO confirm with Netmax: the source also says 4 months and 3 months.
    modulesLabel: "17 Modules",
    modeLabel: "Offline / Online",
    blurb:
      "Six weeks of hands-on AWS training covering EC2, S3, VPC, RDS and security, with a certificate and placement support.",
    image: "/images/course-cloud.png", // TODO confirm with Netmax: replace the shared cloud card image with an AWS-specific card image.
    rating: 4.8,
  },
  hero: {
    eyebrow: "AWS · EC2 · S3 · VPC · IAM",
    tagline:
      "20+ years legacy · ISO certified · Sector 34A campus · 100% practical training", // TODO confirm with Netmax: "20+" follows the source's since-2001 claim and the other course pages.
    h1: "Six Weeks Cloud Computing Industrial Training in Chandigarh",
    accent: "Cloud Computing",
    intro:
      "Begin your journey with our six-week cloud computing training programme in Chandigarh, covering essential AWS concepts. Gain hands-on skills to deploy and manage cloud applications while preparing for certification.",
    rating: { score: 4.8, count: 256 },
    rotatingRoles: [
      "AWS Engineer",
      "AWS Cloud Architect",
      "Cloud Developer",
      "Systems Administrator",
    ],
    floatingChips: [
      "Amazon EC2",
      "Amazon S3",
      "Amazon VPC",
      "Amazon RDS",
      "Route 53",
      "CloudWatch",
    ],
  },
  facts: [
    {
      icon: "layers",
      value: "17 Modules series",
      label: "Earn a certification that demonstrates your expertise",
    },
    {
      icon: "graduation",
      value: "Beginner level",
      label: "No prior coding experience required",
    },
    {
      icon: "clock",
      value: "6 weeks (about 45 days)",
      label:
        "1.5 hours of classroom training plus 1.5 hours of practical work a day",
    }, // TODO confirm with Netmax: the source hero says 4 months and the FAQ says 45 days or 3 months.
    {
      icon: "calendar",
      value: "Flexible schedule",
      label: "Online and offline classes available",
    },
    { icon: "star", value: "4.8", label: "Rated out of 5" },
  ],
  overview: {
    heading: "Master cloud computing",
    paragraphs: [
      "Our six-week AWS cloud computing training in Chandigarh gives you hands-on practice with core AWS services such as EC2, RDS, Lambda and load balancing. The course is designed to give learners real-world experience in managing, deploying and scaling cloud infrastructure with industry tools.", // TODO confirm with Netmax: the source sentence is cut off after "using industry"; Lambda is named here but is not in the 17 syllabus modules.
      "The programme helps students and working professionals build the skills to design, architect and maintain high-performance applications. As part of the training, we also prepare candidates for the AWS Certified Solutions Architect – Associate exam, so they are ready to attempt the certification and take the next step in a cloud career.", // TODO confirm with Netmax: the source says candidates will be "fully ready to clear" the exam; this outcome claim is softened. The exam is run by AWS, not Netmax.
    ],
  },
  whatYouLearn: [
    "Configuring network and security services (VPC)",
    "Implementing data storage solutions like S3",
    "Deploying and managing cloud infrastructure services",
    "Architecting solutions using AWS best practices",
    "Setting up highly available databases like RDS",
    "Securing and optimising workloads on AWS",
    "Deploying websites",
    "Building containerised applications using ECS", // TODO confirm with Netmax: ECS is not in the syllabus modules.
  ],
  // TODO confirm with Netmax: the source overview also mentions Lambda and the learning outcomes mention ECS; neither appears in the 17 syllabus modules.
  syllabus: {
    // TODO confirm with Netmax: the source presents one flat list. These four groups are an editorial grouping; cloud-type headings remain separate modules to preserve the 17-module count. "Amazon EC2" was duplicated in module 7 and is kept once; the stray "Introduction to Amazon S3" sub-heading under Route 53 is omitted. Classic Load Balancer and NAT instances remain in the source syllabus; confirm they are current.
    groups: [
      {
        title: "Cloud foundations",
        modules: [
          {
            title: "AWS cloud overview",
            topics: topics(
              "AWS certification tracks · Global infrastructure of AWS · Data centres · Setting up your AWS subscription · Free Usage Tier · Billing and management portals",
            ),
          },
          {
            title: "Types of cloud",
            topics: topics("Public · Private · Hybrid · Community cloud"),
          },
          {
            title: "Public cloud",
            topics: topics(
              "Public cloud introduction · Infrastructure as a Service (IaaS) · Platform as a Service (PaaS) · Software as a Service (SaaS) · Security services · Machine learning services",
            ),
          },
          {
            title: "Private cloud",
            topics: topics("Single-tenant environment · Virtualised resources"),
          },
          {
            title: "Community cloud",
            topics: topics("Shared infrastructure · Self-service portal"),
          },
          {
            title: "Hybrid cloud",
            topics: topics(
              "Combined private and public · DevOps tooling · Cloud security · Disaster recovery · Storage services",
            ),
          },
        ],
      },
      {
        title: "Compute, storage & networking",
        modules: [
          {
            title: "Services and categories",
            topics: topics(
              "Introduction to VPC · Amazon VPC · Security groups · Amazon EC2 · EBS",
            ),
          },
          {
            title: "Elastic Compute Cloud (EC2)",
            topics: topics(
              "EC2 essentials · EC2 purchasing options · Creating EC2 instances · EC2 AMIs and virtualisation · Public, private and Elastic IP addresses · EC2 instance types: on-demand and dedicated instances · HPC and placement groups · EC2 bootstrapping, user data and metadata · EC2 storage options",
            ),
          },
          {
            title: "Amazon S3 and CloudFront",
            topics: topics(
              "Storage and archive · Amazon S3 features · S3 permissions · S3 storage classes · Object versioning · S3 lifecycle policies · Amazon Glacier and Storage Gateway · Configuring Amazon S3 · Amazon CloudFront · Elastic Block Store (EBS) and Elastic File System (EFS)",
            ),
          },
          {
            title: "Amazon Virtual Private Cloud (VPC)",
            topics: topics(
              "VPC introduction · NAT instances, gateways and VPC endpoints · VPC elements and characteristics · VPC peering, VPN and Direct Connect · VPC configuration",
            ),
          },
        ],
      },
      {
        title: "Scaling & databases",
        modules: [
          {
            title: "Load balancers",
            topics: topics(
              "Introduction to load balancing · Classic LB characteristics and scenarios · Application LB characteristics · Creating and configuring the Classic LB · Application LB architectural diagram",
            ),
          },
          {
            title: "Auto Scaling",
            topics: topics("Auto Scaling features · Configuring Auto Scaling"),
          },
          {
            title: "Amazon RDS",
            topics: topics(
              "RDS characteristics · Multi-AZ failover · Configuring RDS",
            ),
          },
          {
            title: "Amazon DynamoDB and Redshift",
            topics: topics(
              "DynamoDB characteristics · ElastiCache · DynamoDB features and Redshift",
            ),
          },
        ],
      },
      {
        title: "DNS, monitoring & security",
        modules: [
          {
            title: "Amazon Route 53",
            topics: topics(
              "Route 53 characteristics · DNS records · Routing policies · Configuring hosted zones and policies",
            ),
          },
          {
            title: "AWS monitoring",
            topics: topics(
              "CloudTrail vs CloudWatch · Configuring CloudWatch · Trusted Advisor · Configuring CloudTrail",
            ),
          },
          {
            title: "AWS security",
            topics: topics(
              "Introduction to AWS security · The AWS shared responsibility model · Security methods and connectivity · Identity and Access Management",
            ),
          },
        ],
      },
    ],
  },
  features: [
    "Latest syllabus",
    "Free study material",
    "Live web hosting", // TODO confirm with Netmax: copied from the shared feature list; confirm it applies to this AWS course.
    "100% practicals",
    "Certificate of completion",
    "Working on live projects", // TODO confirm with Netmax: copied from the shared feature list; confirm it applies to this AWS course.
    "Interview preparation",
    "ISO certified facility",
  ],
  // TODO confirm with Netmax: the source cards are template text about Agentic AI and data science; this entire replacement block is rewritten from claims elsewhere on the page and needs approval.
  whyChoose: {
    heading: "Why choose Netmax for the cloud computing course in Chandigarh",
    subheading:
      "Here is what you get with the Netmax AWS cloud computing course.",
    items: [
      {
        icon: "mentor",
        title: "Professional trainers",
        text: "Learn from trainers who are working professionals with years of experience in the field.",
      },
      {
        icon: "award",
        title: "Exam preparation",
        text: "We help you prepare for the AWS Certified Solutions Architect – Associate exam. The exam itself is run by AWS.",
      },
      {
        icon: "calendar",
        title: "Online and classroom",
        text: "Pick the format that suits you: in-person or online classes.",
      },
      {
        icon: "code",
        title: "100% practical training",
        text: "Practise on AWS with hands-on labs covering EC2, S3, VPC and IAM.",
      },
      {
        icon: "refresh",
        title: "A 17-module AWS syllabus",
        text: "From cloud basics and EC2 to VPC, databases, monitoring and security.",
      },
      {
        icon: "wallet",
        title: "Clear fees",
        text: "Call us for the latest fee. We occasionally offer discounts, and you can try a demo first.",
      },
      {
        icon: "live",
        title: "One-to-one support",
        text: "Talk to your teachers and fellow students in one-to-one mentorship sessions.",
      },
      {
        icon: "sparkles",
        title: "Career support",
        text: "Resume building, interview preparation and placement assistance through our network of industry partners.",
      },
    ],
  },
  // TODO confirm with Netmax: the source cards are copied from the Data Science page and contradict the beginner/no-coding claims; confirm these replacement eligibility descriptions.
  whoIsFor: {
    heading: "Who is this programme for?",
    subheading:
      "You do not need coding experience to join. Here is who gets the most out of this course.",
    items: [
      {
        icon: "graduation",
        label: "Engineering and college students",
        text: "Do your six-week industrial training on AWS and add a cloud skill to your resume.",
      }, // TODO confirm with Netmax: the og:description says engineering students; confirm eligible degrees and years.
      {
        icon: "briefcase",
        label: "Working professionals",
        text: "The programme is open to working professionals who want to build cloud skills. Online classes are available.",
      },
      {
        icon: "trending",
        label: "Beginners",
        text: "No previous coding experience is required.",
      },
    ],
    trial: {
      heading: "Want to try before you join?",
      text: "Take 2 free demo days. Call +91 8699644644.",
    },
  },
  careerAssistance: {
    heading: "Career assistance: your future, our mission",
    items: [
      "100% placement support", // TODO confirm with Netmax: this wording can read as a guarantee.
      "Professional resume help",
      "LinkedIn & profile optimisation",
      "Interview readiness training",
    ],
    text: "At Netmax Technologies we offer dedicated job assistance, and most of our students have secured jobs in reputed companies. We also have tie-ups with many companies in the Tricity.",
  },
  certification: {
    heading: "Cloud computing training in Chandigarh with certification",
    benefits: [
      {
        title: "Certify your skills",
        text: "Your Netmax industry-oriented certificate validates the practical skills you gained during training.",
      },
      {
        title: "Stand out from the competition",
        text: "Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition. We also help you prepare for the AWS Certified Solutions Architect – Associate exam, which is run by AWS, not by Netmax.",
      },
      {
        title: "Advance in your career",
        text: "Share your certificate with employers to highlight your capabilities and job-ready skills.",
      },
    ],
    image:
      "/courses/full-stack-web-developer-training-in-chandigarh/certificate.svg", // TODO confirm with Netmax: shared certificate placeholder; supply an AWS course certificate image.
  },
  description: {
    heading: "What is cloud computing?",
    paragraphs: [
      "AWS provides a broad set of cloud-based products, including computing power, storage options and networking capabilities, which let organisations build and scale applications efficiently. It also lets businesses avoid the upfront cost and complexity of owning and maintaining physical servers, and offers flexible, scalable solutions that can be tailored to specific needs.",
    ],
    // TODO confirm with Netmax: the source's separate Key Benefits paragraph names Azure and Google Cloud and makes unsupported job/salary claims, so it is omitted.
  },
  // TODO confirm with Netmax: the source gallery images are generic Netmax event/training placeholders, not AWS-specific. Ask for AWS class photos; also confirm whether the first event name is TiEcon/TECON/Ticon.
  gallery: [
    { src: photo(1), alt: "TiEcon Best Professional Team at Hackathon award" },
    { src: photo(2), alt: "Seminar workspace with students" },
    { src: photo(3), alt: "TiEcon corporate event training session" },
    {
      src: photo(4),
      alt: "Java and Angular batch (6 weeks & 6 months industrial training)",
    },
    { src: photo(6), alt: "Teacher's Day celebration at Netmax Technologies" },
    { src: photo(7), alt: "Python training lab group (6-week training)" },
    { src: photo(8), alt: "Tech seminar event" },
    {
      src: photo(11),
      alt: "Full stack certification: students receiving completion certificates",
    },
    { src: photo(13), alt: "Seminar by Jagdeep Singh at Chitkara University" },
    { src: photo(17), alt: "Data science certification completion" },
  ],
  // TODO confirm with Netmax: the source page's review widget is empty; ask for real student reviews.
  showReviews: false,
  faqs: [
    // TODO confirm with Netmax: source lists five category tabs and flat questions; category assignments below are editorial.
    {
      category: "General Information",
      question: "What is the duration of the AWS cloud computing course?",
      answer:
        "The course is available as a 45-day (six-week) batch and as a 3-month batch. Each day includes 1.5 hours of classroom training and 1.5 hours of practical assignments.", // TODO confirm with Netmax: source hero fact says 4 months; confirm the actual batch lengths.
    },
    {
      category: "General Information",
      question:
        "Is the course available online, or do I need to attend classes in person?",
      answer:
        "We provide classes both in person and online. You can choose the format that suits you best.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "Will I receive a certificate after completing the course?",
      answer:
        "Yes. You receive a certificate from our institute after you complete the course successfully. We also help you prepare for the AWS Certified Solutions Architect – Associate exam, which is run by AWS.",
    },
    {
      category: "Curriculum and Learning Outcomes",
      question: "What practical experience will I gain during the course?",
      answer:
        "You gain hands-on experience with AWS services through labs, case studies and assignments.", // TODO confirm with Netmax: source answer refers to website strategies and tools; real-world projects are not repeated until confirmed.
    },
    {
      category: "Instructors and Support",
      question: "Who are the instructors for the course?",
      answer:
        "Our trainers are working professionals with years of experience in the field. They bring practical knowledge and real-world insights to the classroom.",
    },
    {
      category: "Instructors and Support",
      question: "What kind of support will I receive during the course?",
      answer:
        "You can talk to your teachers and fellow students in one-to-one mentorship sessions.",
    },
    {
      category: "Enrollment and Admission",
      question: "How do I enroll in the AWS course?",
      answer:
        "Complete the online registration form on our website, or visit our Sector 34A campus to register in person.",
    },
    {
      category: "Enrollment and Admission",
      question: "What is the admission process?",
      answer:
        "You complete an application, attend a short interview and pay the course fee.", // TODO confirm with Netmax: confirm the interview step; other course pages describe a counsellor chat.
    },
    {
      category: "Enrollment and Admission",
      question: "Are there any scholarships or discounts available?",
      answer:
        "We occasionally offer discounts. To learn more, please contact our admissions office.", // TODO confirm with Netmax: source says "Yes" without naming a scholarship; only discounts are stated.
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide career support?",
      answer:
        "Yes. We help with resume building, interview preparation and job placement assistance.",
    },
    {
      category: "Post-Course Opportunities",
      question:
        "What kind of job roles can I expect after completing the course?",
      answer:
        "After the course you can pursue roles such as AWS Engineer, Software Architect, Systems Administrator, AWS Cloud Architect, Cloud Developer and Systems Engineer.", // TODO confirm with Netmax: source's web-designing reference is corrected; confirm Software Architect is appropriate for a six-week course.
    },
    {
      category: "Post-Course Opportunities",
      question: "Do you provide job placement assistance?",
      answer:
        "Yes. We offer job placement assistance through our network of industry partners.",
    },
  ],
  // Only related courses already registered and published in this Next.js course registry are listed.
  // TODO confirm with Netmax: the other source-related links are not registered as published Next.js courses, so they are omitted; confirm any editorial additions.
  related: [
    "web-designing-course-chandigarh",
    "java-training-in-chandigarh",
    "full-stack-web-developer-training-in-chandigarh",
  ],
  downloads: {
    // TODO confirm with Netmax: wire the syllabus PDF only after the real file is supplied; without a path, the shared LeadCard uses its WhatsApp/call fallback.
    // TODO confirm with Netmax: supply an interview-questions PDF or keep the Interview Questions button hidden. The shared LeadCard only renders it when a real path is provided.
  },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" },
} satisfies Course;
