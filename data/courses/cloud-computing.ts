import type { Course } from '@/types/course'

// Source: https://netmaxtech.com/cloud-computing-training-in-chandigarh/ (tidied and restructured).
const slug = 'cloud-computing-training-in-chandigarh'
const photo = (n: number) => `/courses/mern-and-mean-stack-course-in-chandigarh/gallery-${n}.svg`
const topics = (list: string) => list.split(' · ')

export const cloudComputing = {
  slug,
  status: 'published',
  meta: {
    title: 'Cloud Computing Course in Chandigarh | AWS Labs | Netmax',
    description:
      'Cloud Computing Training in Chandigarh at Netmax, Sector 34A. Learn AWS, Microsoft Azure and Google Cloud through practical cloud training. Online and offline classes available.',
    // TODO confirm with Netmax: the source mentions AWS, Azure and Google Cloud in its description, but detailed syllabus content is supplied only for AWS, Azure and OpenStack.
    // The source duration conflicts (4 months in the hero; 45 days and 3 months in the FAQ), so timeRequired is intentionally omitted from JSON-LD.
  },
  card: {
    category: 'Cloud & Security', // TODO confirm with Netmax: the existing category union has no separate Network/Cloud value.
    title: 'Cloud Computing',
    durationLabel: '4 months* (confirm)',
    modulesLabel: '15+ Modules Series', // TODO confirm with Netmax: the source hero says 15+ modules, while the supplied AWS and Azure/OpenStack curriculum contains 27 modules.
    modeLabel: 'Online / Offline',
    blurb:
      'A practical multi-platform cloud computing programme covering AWS, Microsoft Azure, Google Cloud and cloud infrastructure fundamentals.',
    image: '/images/course-cloud.png', // TODO confirm with Netmax: replace the shared cloud card image if a Cloud Computing-specific image is available.
    rating: 4.8,
    // TODO confirm with Netmax: the source hero displays 4.8 from 868 ratings; the existing course-card type has no rating-count field.
  },
  hero: {
    eyebrow: 'CLOUD COMPUTING · AWS · AZURE · GOOGLE CLOUD',
    h1: 'Cloud Computing Training in Chandigarh',
    accent: 'Cloud Computing',
    intro:
      'If you are looking for Cloud Computing Training in Chandigarh, Netmax Technologies offers a comprehensive programme designed to build essential cloud computing skills. Cloud computing has become a core skill for today’s IT professionals, and the course focuses on practical, industry-relevant learning across cloud infrastructure, virtualisation, cloud services and cloud security.',
    rating: { score: 4.8, count: 868 }, // TODO confirm with Netmax: verify that the 868 rating count belongs to this course.
    rotatingRoles: ['Cloud Engineer', 'Cloud Administrator', 'Cloud Support Associate', 'Cloud Security Analyst'],
    floatingChips: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Virtualisation', 'Cloud Storage', 'Cloud Security'],
  },
  facts: [
    { icon: 'layers', value: '15+ Modules Series', label: 'Earn a certificate that demonstrates your learning' },
    { icon: 'graduation', value: 'Beginner level', label: 'No previous coding experience required' },
    { icon: 'clock', value: '4 months', label: '1.5 hours/day classroom training' }, // TODO confirm with Netmax: the FAQ also lists 45 days and 3 months; it mentions 1.5 hours of practical assignments per day.
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes available' },
  ],
  overview: {
    heading: 'Best Cloud Computing Course in Chandigarh',
    paragraphs: [
      'Our Cloud Computing Course in Chandigarh is designed to provide you with the essential skills and knowledge needed to excel in the rapidly growing field of cloud computing.',
      'This course covers a wide range of topics, including cloud infrastructure, virtualisation, cloud services and cloud security, preparing you for a career in this dynamic industry. Our programme covers key platforms such as AWS, Microsoft Azure and Google Cloud, with practical learning to help you understand real-world cloud infrastructure, services and architecture.',
    ],
    demand: {
      heading: 'What are the benefits of Cloud Computing Training?',
      paragraphs: [
        'Speed & Flexibility: Cloud computing helps businesses launch applications faster and scale when required. Learners explore how AWS, Azure and Google Cloud support business operations.',
        'Job-Ready Practical Skills: Hands-on learning covers cloud automation, virtual servers, storage, networking and serverless services.',
        'Git for Cloud Projects: Understand how Git supports version control, collaboration, cloud configurations, branching and merging, including its relationship with Terraform and CloudFormation.',
        'Security & Compliance: Learn about identity and access management (IAM), encryption, access management and policy automation used to protect cloud environments.',
      ],
    },
  },
  whatYouLearn: [
    'Configuring network and security services (VPC)',
    'Implementing data storage solutions such as S3',
    'Deploying and managing cloud infrastructure services',
    'Architecting solutions using AWS best practices',
    'Setting up highly available databases such as RDS',
    'Securing and optimising workloads on AWS',
    'Deploying websites',
    'Building containerised applications using ECS', // TODO confirm with Netmax: ECS is named in the learning outcomes but does not appear in the supplied AWS syllabus.
  ],
  syllabus: {
    // TODO confirm with Netmax: the source presents the AWS and Azure curricula as largely flat sections; these tabs are an editorial grouping for the existing syllabus component.
    // TODO confirm with Netmax: confirm the Azure grouping and whether OpenStack is intended as a separate platform module or a private-cloud subsection.
    // TODO confirm with Netmax: confirm whether Classic Load Balancer and NAT instances in the source syllabus are still part of the current curriculum.
    groups: [
      {
        title: 'AWS · Cloud foundations',
        modules: [
          {
            title: 'AWS Cloud Overview',
            topics: topics('AWS certification tracks · Global infrastructure of AWS · Data centres · Setting up your AWS subscription · Free Usage Tier · Billing and management portals'),
          },
          {
            title: 'Types of Cloud',
            topics: topics('Public · Private · Hybrid · Community cloud'),
          },
          {
            title: 'Public Cloud',
            topics: topics('Infrastructure as a Service (IaaS) · Platform as a Service (PaaS) · Software as a Service (SaaS) · Security services · Machine learning services'),
          },
          {
            title: 'Private Cloud',
            topics: topics('Single-tenant environment · Virtualised resources'),
          },
          {
            title: 'Community Cloud',
            topics: topics('Shared infrastructure · Self-service portal'),
          },
          {
            title: 'Hybrid Cloud',
            topics: topics('Combined private and public · DevOps tooling · Cloud security · Disaster recovery · Storage services'),
          },
        ],
      },
      {
        title: 'AWS · Compute, storage & networking',
        modules: [
          {
            title: 'Services and Categories',
            topics: topics('Introduction to VPC · Amazon VPC · Security groups · Amazon EC2 · EBS'),
          },
          {
            title: 'Understanding and Using Elastic Compute Cloud (EC2)',
            topics: topics('EC2 essentials · EC2 purchasing options · Creating EC2 instances · EC2 AMIs and virtualisation · Public, private and Elastic IP addresses · EC2 instance types: on-demand and dedicated instances · HPC and placement groups · EC2 bootstrapping, user data and metadata · EC2 storage options'),
          },
          {
            title: 'Configuring Amazon S3 and CloudFront',
            topics: topics('Storage and archive · Amazon S3 features · S3 permissions · S3 storage classes · Object versioning · S3 lifecycle policies · Amazon Glacier and Storage Gateway · Configuring Amazon S3 · Amazon CloudFront · Elastic Block Store (EBS) and Elastic File System (EFS)'),
          },
          {
            title: 'Understanding and Configuring Amazon VPC',
            topics: topics('VPC introduction · NAT instances, gateways and VPC endpoints · VPC elements and characteristics · VPC peering, VPN and Direct Connect · VPC configuration'),
          },
        ],
      },
      {
        title: 'AWS · Scaling & databases',
        modules: [
          {
            title: 'Configuring Load Balancers',
            topics: topics('Introduction to load balancing · Classic Load Balancer characteristics and scenarios · Application Load Balancer characteristics · Creating and configuring the Classic Load Balancer · Application Load Balancer architectural diagram'),
          },
          {
            title: 'Configuring Auto Scaling',
            topics: topics('Auto Scaling features · Configuring Auto Scaling'),
          },
          {
            title: 'AWS Relational Database Services (RDS)',
            topics: topics('RDS characteristics · Multi-AZ failover · Configuring RDS'),
          },
          {
            title: 'Amazon DynamoDB and Redshift',
            topics: topics('Amazon DynamoDB characteristics · ElastiCache · Amazon DynamoDB features and Redshift'),
          },
        ],
      },
      {
        title: 'AWS · DNS, monitoring & security',
        modules: [
          {
            title: 'Understanding Amazon Route 53',
            topics: topics('Route 53 characteristics · DNS records · Routing policies · Configuring hosted zones and policies'),
          },
          {
            title: 'AWS Monitoring',
            topics: topics('CloudTrail vs CloudWatch · Configuring CloudWatch · Trusted Advisor · Configuring CloudTrail'),
          },
          {
            title: 'AWS Security',
            topics: topics('Introduction to AWS security · AWS Shared Responsibility Model · Security methods and connectivity · Identity and Access Management'),
          },
        ],
      },
      {
        title: 'Microsoft Azure & OpenStack',
        modules: [
          {
            title: 'Introduction to Azure',
            topics: topics('Different service models: SaaS, PaaS and IaaS · Azure regions and data centres · Microsoft Azure portal · Introduction to Azure services · Windows Azure subscription · Setting up a trial subscription · Supported operating system images · Virtual machine instances · Azure VM types and pricing · Types of provisioning · Disks and images'),
          },
          {
            title: 'Virtual Machines',
            topics: topics('Virtual machine management, automation and scripting · Cloud service and resource model deployment · Setting up a VM in an availability set using a load-balanced endpoint · VM availability using availability sets · Azure virtual network: VNet-to-VNet, point-to-site and site-to-site, ExpressRoute · Creating virtual networks in Azure · Azure subnets and IP ranges · Endpoints · Load-balancing endpoints · Network ACLs and Network Security Groups · Private and public IP configuration · Introduction to Azure Traffic Manager · Available options in Azure Traffic Manager · Deploying Traffic Manager'),
          },
          {
            title: 'Storage',
            topics: topics('Overview of Microsoft Azure Storage · Storage account · Storage account replication techniques · Protocols and consistency model · Types of Azure storage accounts · Blob, Table, Queue and File storage services'),
          },
          {
            title: 'Azure SQL Database',
            topics: topics('Database as a Service · Difference between SQL Server and Azure SQL · Advantages and benefits of SQL Database · Scaling SQL Database · Backup and performance options · Security in Azure · SQL pricing model · Azure SQL Data Warehouse'),
          },
          {
            title: 'Backups',
            topics: topics('Configuring backups · Data Protection Manager · Azure Site Recovery and disaster recovery · On-premises migration using Recovery Services'),
          },
          {
            title: 'Serverless Computing',
            topics: topics('Serverless computing · Functions · Logic Apps'),
          },
          {
            title: 'Public Cloud',
            topics: topics('Storage capabilities · Virtual machines · Pay-per-service model · Resource sharing'),
          },
          {
            title: 'Hybrid Cloud',
            topics: topics('Deployment of web applications · Security · Sharing data between users'),
          },
          {
            title: 'Private Cloud',
            topics: topics('Storage'),
          },
          {
            title: 'OpenStack',
            topics: topics('Getting to know OpenStack · Horizon Dashboard and OpenStackClient CLI · Keystone – identity management · Glance – image management · Nova – compute service · Neutron – networking'),
          },
        ],
      },
    ],
  },
  features: [
    'Latest syllabus',
    'Free study material',
    'Live web hosting', // TODO confirm with Netmax: verify this feature is included in the current Cloud Computing programme.
    '100% practicals',
    'Certificate of completion',
    'Working on live projects', // TODO confirm with Netmax: verify the current live-project component and its scope.
    'Interview preparation',
    'ISO certified facility',
  ],
  // TODO confirm with Netmax: the source's Why Choose cards contain copied Agentic AI/Data Science text; this replacement is based on other Cloud Computing page claims.
  whyChoose: {
    heading: 'Why Choose Netmax for Cloud Computing Course in Chandigarh',
    subheading: 'Build practical cloud knowledge across leading platforms with flexible learning and support from experienced trainers.',
    items: [
      { icon: 'mentor', title: 'Professional Mentors', text: 'Learn from professionals with industry experience and practical knowledge.' },
      { icon: 'award', title: 'Certification Preparation', text: 'Get preparation support for cloud certification pathways mentioned in the programme.' },
      { icon: 'calendar', title: 'Flexible Learning', text: 'Choose between online and offline learning options.' },
      { icon: 'code', title: 'Practical Training', text: 'Develop hands-on understanding of cloud infrastructure and services.' },
      { icon: 'refresh', title: 'Multi-Platform Curriculum', text: 'Explore AWS, Microsoft Azure and Google Cloud; the detailed syllabus also includes OpenStack.' },
      { icon: 'wallet', title: 'Affordable Fees', text: 'Contact admissions for current course fee and available discounts.' },
      { icon: 'live', title: 'Live Expert Support', text: 'Communicate with trainers and access one-to-one mentorship support.' },
      { icon: 'briefcase', title: 'Career Support', text: 'Get help with resume building, interview preparation and placement assistance.' },
    ],
  },
  whoIsFor: {
    heading: 'Who Is This Programme For?',
    subheading: 'The programme is described for beginners, students and working professionals interested in cloud infrastructure and services.',
    items: [
      { icon: 'graduation', label: 'Engineering and College Students', text: 'B.Tech and MCA students interested in industrial training and cloud computing.' },
      { icon: 'code', label: 'Beginners', text: 'Learners with a basic understanding of computers and the internet.' },
      { icon: 'briefcase', label: 'Working Professionals', text: 'Professionals looking to develop cloud skills or move towards cloud-related roles.' },
      { icon: 'target', label: 'Career Switchers', text: 'Learners interested in exploring cloud infrastructure and administration.' },
    ],
    trial: {
      heading: 'Need Free Trial Classes?',
      text: 'Call us on +91 8699644644 and take your 2 days free demo classes.',
    },
    // TODO confirm with Netmax: confirm eligible educational qualifications and whether all four audience categories are accepted.
  },
  outcomes: {
    heading: 'What Are the Career Options After Completion of Cloud Computing Course?',
    abilities: [
      { title: 'Cloud Engineer', text: 'Manage cloud servers, storage and networks across platforms such as AWS, Azure or Google Cloud. Typical responsibilities include setting up virtual machines, managing backups and keeping systems running smoothly.' },
      { title: 'Cloud Administrator', text: 'Manage user accounts, monitor cloud resources and help keep cloud systems secure, updated and organised.' },
      { title: 'Cloud Support Associate', text: 'Help clients and internal teams troubleshoot technical issues related to cloud platforms and services.' },
      { title: 'Systems Architect (Cloud)', text: 'Design cloud infrastructure, select services for applications and plan for security and reliable operation.' },
      { title: 'Automation Engineer (Cloud Tools)', text: 'Create automated workflows for backups, deployments, monitoring and alerts to reduce manual operational work.' },
      { title: 'Cloud Security Analyst', text: 'Help protect data, monitor threats and apply security controls such as IAM and encryption policies.' },
    ],
    roles: ['Cloud Engineer', 'Cloud Administrator', 'Cloud Support Associate', 'Systems Architect (Cloud)', 'Automation Engineer (Cloud Tools)', 'Cloud Security Analyst'],
  },
  careerAssistance: {
    heading: 'Career Assistance: Your Future, Our Mission',
    text: 'The source describes career support through resume building, interview preparation, job placement assistance and industry connections in the Tricity. This is assistance, not a guarantee of employment.',
    items: ['Resume building', 'Interview preparation', 'Job placement assistance', 'Industry connections in the Tricity'],
    // TODO confirm with Netmax: confirm the exact placement-support wording and whether any placement percentage is officially guaranteed.
  },
  certification: {
    heading: 'Cloud Computing Course in Chandigarh with Certification',
    benefits: [
      { title: 'Certify Your Skills', text: 'The Netmax industry-oriented certificate validates the practical skills gained during training.' },
      { title: 'Stand Out from the Competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile.' },
      { title: 'Advance in Your Career', text: 'Share your Netmax course-completion certificate with employers to highlight the skills you developed.' },
    ],
    // TODO confirm with Netmax: supply the actual Cloud Computing course-completion certificate image. No certificate image is currently assigned.
  },
  description: {
    heading: 'Cloud Computing Course Description',
    paragraphs: [
      'Cloud computing has become an important part of how organisations build and operate technology. Netmax’s Cloud Computing Course in Chandigarh introduces learners to cloud platforms and the infrastructure used by businesses, from Chandigarh startups to larger organisations in the Tricity.',
      'The source describes coverage of AWS, Microsoft Azure and Google Cloud Platform. Topics include virtual machines, storage, identity and access management (IAM), security and the deployment of applications. The detailed curriculum supplied on the page covers AWS, Microsoft Azure and OpenStack; it does not provide a separate Google Cloud module list.',
      'The programme description also refers to application deployment and CI/CD pipelines, with practical learning intended to connect cloud concepts to real operational tasks.',
      'The source says trainers have production-environment experience and have handled live cloud migrations. It also describes projects and portfolio development as part of the learning experience.',
      'The page mentions preparation for AWS Cloud Practitioner, Azure Fundamentals and Google Associate Cloud Engineer certification pathways. These are external certification exams; the Netmax certificate described on this page is an institute course-completion certificate. Netmax is located in Sector 34A, Chandigarh, near the wider Tricity technology ecosystem.',
    ],
    // TODO confirm with Netmax: verify production trainer experience, live cloud migrations, project/portfolio scope and the current delivery of CI/CD content.
    // TODO confirm with Netmax: supply approved project examples before rendering a named projects section; the source does not name specific projects.
    // TODO confirm with Netmax: verify whether AWS Cloud Practitioner, Azure Fundamentals and Google Associate Cloud Engineer preparation are all currently included.
  },
  gallery: [
    { src: photo(1), alt: 'TECON Awards – Best Professional Team at Hackathon' },
    { src: photo(2), alt: 'Seminar workspace with students' },
    { src: photo(3), alt: 'Ticon corporate event training session' },
    { src: photo(4), alt: 'Java training and Angular batch' },
    { src: photo(5), alt: 'Colleagues discussing during a seminar' },
    { src: photo(6), alt: "Teacher's Day celebration at Netmax Technologies" },
    { src: photo(7), alt: 'Python training lab group' },
    { src: photo(8), alt: 'Tech seminar event' },
    { src: photo(9), alt: 'Live conference seminar attendance' },
    { src: photo(10), alt: 'Award ceremony students' },
    { src: photo(11), alt: 'Full Stack certification students receiving completion certificates' },
    { src: photo(12), alt: 'Data Science training lab' },
    { src: photo(13), alt: 'Seminar by Jagdeep Singh at Chitkara University' },
    { src: photo(14), alt: 'CCNA training lab' },
    { src: photo(15), alt: 'Basic computer training programme' },
    { src: photo(16), alt: 'Data Analytics students training' },
    { src: photo(17), alt: 'Data Science certification completion' },
    { src: photo(18), alt: 'Java training certification' },
    { src: photo(19), alt: "Teachers' Day celebration" },
    // TODO confirm with Netmax: the source lists 20 gallery images, but only 19 matching shared gallery SVG assets exist in the repository.
    // TODO confirm with Netmax: replace these general campus/event placeholders with current Cloud Computing and AWS/Azure classroom photos, and confirm the TECON/Ticon event names.
  ],
  showReviews: false, // TODO ask Netmax for genuine Cloud Computing student reviews; the source review widget is empty.
  faqs: [
    {
      category: 'General Information',
      question: 'What is the duration of the cloud computing course?',
      answer: 'The source lists 45 days and 3 months, while the hero displays four months. It also describes 1.5 hours of classroom training and 1.5 hours of practical assignments each day.',
    },
    {
      category: 'General Information',
      question: 'What are the prerequisites for enrolling in the Cloud Computing course?',
      answer: 'There are no particular requirements. However, having a basic understanding of computers and the internet is helpful.',
    },
    {
      category: 'General Information',
      question: 'Is the course available online, or do I need to attend classes in person?',
      answer: 'Classes are available both in person and online.',
    },
    {
      category: 'Curriculum and Learning Outcomes',
      question: 'What topics are covered in the Cloud Computing course?',
      answer: 'The programme covers cloud computing fundamentals, AWS, Microsoft Azure, cloud infrastructure, storage, networking, security and related cloud services. Refer to the syllabus for the detailed curriculum.',
    },
    {
      category: 'Curriculum and Learning Outcomes',
      question: 'Will I receive a certification upon completing the course?',
      answer: 'Yes. The source says students receive a certificate from Netmax after successfully completing the course. This is an institute course-completion certificate, not an AWS, Microsoft Azure or Google-issued certification.',
    },
    {
      category: 'Curriculum and Learning Outcomes',
      question: 'What practical experience will I gain during the course?',
      answer: 'The source describes practical experience through case studies, projects and assignments covering cloud computing services and tools.',
    },
    {
      category: 'Instructors and Support',
      question: 'Who are the instructors for the course?',
      answer: 'The source describes trainers as professionals in the field with years of experience and practical industry knowledge.',
    },
    {
      category: 'Instructors and Support',
      question: 'What kind of support will I receive during the course?',
      answer: 'Students can communicate with teachers and other students through one-to-one mentorship sessions.',
    },
    {
      category: 'Enrollment and Admission',
      question: 'How do I enrol in the Cloud Computing course?',
      answer: 'Complete the online registration form on the website or visit the Netmax institute to complete registration.',
    },
    {
      category: 'Enrollment and Admission',
      question: 'What is the admission process?',
      answer: 'The source describes an application, a short interview and payment of the course fee.',
    },
    // TODO confirm with Netmax: confirm whether the short interview in the admission process is mandatory.
    {
      category: 'Enrollment and Admission',
      question: 'Are there any scholarships or discounts available?',
      answer: 'Netmax occasionally offers discounts. Contact the admissions office for current details.',
    },
    {
      category: 'Post-Course Opportunities',
      question: 'Do you provide career support?',
      answer: 'Yes. The source describes career support including resume building, interview preparation and job placement assistance.',
    },
    {
      category: 'Post-Course Opportunities',
      question: 'What kind of job roles can I expect after completing the course?',
      answer: 'Potential career paths include Cloud Engineer, Cloud Administrator, Cloud Support Associate, Systems Architect (Cloud), Automation Engineer (Cloud Tools) and Cloud Security Analyst.',
    },
    {
      category: 'Post-Course Opportunities',
      question: 'Do you provide job placement assistance?',
      answer: 'Yes. The source states that placement assistance is available through its industry partner network. It does not identify partner organisations or guarantee a job.',
    },
  ],
  related: [
    'java-training-in-chandigarh',
    'six-weeks-cloud-computing-industrial-training-chandigarh',
    // TODO confirm with Netmax: other source-related courses (CCNA, DevOps, Cyber Security and Linux) are not currently registered as published courses, so they are omitted.
  ],
  downloads: {
    // TODO confirm with Netmax: add the real Cloud Computing syllabus PDF when supplied; do not point to a placeholder file.
    // TODO confirm with Netmax: add a genuine interview-questions PDF if one exists; otherwise the shared LeadCard correctly hides that button.
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
