import type { Course } from '@/types/course'

const slug = 'cyber-security-training-course-in-chandigarh'
const source = 'https://netmaxtech.com/wp-content/uploads/2026/08/'

const mod = (title: string, topics: string[], reviewNote?: string) => ({
  title,
  topics,
  ...(reviewNote ? { reviewNote } : {}),
})

/**
 * Source: https://netmaxtech.com/cyber-security-training-course-in-chandigarh/
 * Editorial cleanup preserves the source subject areas while removing unrelated or unsafe claims.
 *
 * CONTENT OWNER TODOs before launch:
 * - Resolve conflicting duration claims (5.5 months, 6 months, 45 days and 3 months).
 * - Confirm the 50+ module count and the stated 1.5 hours/day class duration.
 * - Confirm whether the extensive AWS curriculum belongs to this Cyber Security programme.
 * - Confirm tools/platforms, lab activities, live expert sessions, downloadable resources and practical-training claims.
 * - Review the malformed learning outcomes (default installations, buffer overflows, design/application flaws,
 *   default passwords, JumpCloud, SecureLink and Immersive Labs).
 * - Confirm whether the named reconnaissance/subdomain tools remain current teaching resources.
 * - Confirm current availability of online/offline batches, two-day demo, mentoring and career assistance.
 * - Confirm whether the Netmax completion certificate image is the approved current template.
 * - Source rating 4.8 / 868 is not confirmed as Cyber Security-specific and is intentionally not shown.
 * - Source claims about ISO certification, 24+ years, affordable fees, 100% practical training and 100% job
 *   assistance are intentionally not presented as verified facts.
 */
export const cyberSecurity = {
  slug,
  status: 'published',
  meta: {
    title: 'Cyber Security Training in Chandigarh | Ethical Hacking Course – Netmax',
    description:
      'Join Cyber Security Training in Chandigarh at Netmax Technologies. Learn networking, Linux, ethical hacking fundamentals, vulnerability assessment, web security, and cloud security through practical training.',
    ogImage: `${source}cyber-security-Course-in-Chandigarh.png`,
    // No timeRequired: the source page gives conflicting durations. Confirm before adding Course JSON-LD duration.
  },
  card: {
    category: 'Cloud & Security',
    title: 'Cyber Security and Ethical Hacking Training',
    durationLabel: 'Duration to be confirmed',
    modulesLabel: 'Module count to be confirmed',
    modeLabel: 'Online / Offline',
    blurb:
      'Build foundational knowledge of networking, Linux, cloud security, ethical hacking concepts and web application security.',
    image: `${source}cyber-security-Course-in-Chandigarh.png`,
    imageAlt: 'Cybersecurity illustration with a digital shield and security workstations',
    rating: 0,
  },
  hero: {
    eyebrow: 'Cyber Security · Ethical Hacking · Chandigarh',
    h1: 'Cyber Security Training Course in Chandigarh',
    accent: 'Cyber Security',
    tagline:
      'Learn Cyber Security, Ethical Hacking, Network Security and Vulnerability Assessment Through Practical Training.',
    intro:
      'Netmax Technologies offers Cyber Security training designed to help students and professionals understand how cyber threats affect systems, networks, and applications. The course introduces networking fundamentals, Linux administration, cybersecurity principles, ethical hacking concepts, vulnerability assessment, web application security, and cloud security. Students learn through guided practical exercises and controlled lab environments using tools and platforms mentioned in the course curriculum, including Kali Linux, Nmap, Wireshark, Metasploit, and Burp Suite.',
    rating: { score: 0, count: 0 },
    demoCta: true,
    syllabusRequest: true,
    floatingChips: ['Kali Linux', 'Nmap', 'Wireshark', 'Metasploit', 'Burp Suite', 'AWS Security'],
  },
  facts: [
    { icon: 'graduation', value: 'Beginner level', label: 'No previous coding experience required' },
    { icon: 'clock', value: 'To be confirmed', label: 'Source duration varies: 5.5 months, 6 months, 45 days or 3 months' },
    { icon: 'clock', value: '1.5 hours/day*', label: 'Source hero figure; reconcile with FAQ practical-hour schedule' },
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline formats; confirm batch availability' },
    { icon: 'layers', value: 'Module count pending', label: 'Source advertises 50+ modules; confirm the final syllabus count' },
  ],
  overview: {
    heading: "Master Cyber Security with Netmax's Course in Chandigarh",
    paragraphs: [
      'Cybersecurity is an important part of protecting modern digital systems, applications, networks, and organizational data. Netmax’s Cyber Security course introduces students to network security, ethical hacking concepts, vulnerability assessment, Linux, and incident-response fundamentals.',
      'The training is intended for beginners as well as IT professionals who want to develop cybersecurity knowledge through practical learning. The source syllabus references Kali Linux, Nmap, Wireshark and Metasploit; any practical use of security tools must remain within isolated labs, intentionally vulnerable systems, or assets owned by the learner or explicitly authorized for testing.',
    ],
  },
  whatYouLearn: [
    'Understand computer networks, network models, IP addressing and packet flow.',
    'Work with Linux systems, permissions, user management and essential command-line tools.',
    'Understand network security fundamentals, wireless security and common network weaknesses.',
    'Learn ethical hacking concepts, security assessment and vulnerability-management principles.',
    'Explore reconnaissance and network discovery using authorized lab systems and domains.',
    'Analyze network traffic and protocols using Wireshark in a controlled environment.',
    'Understand web application security and common vulnerability classes, including XSS, SQL injection and IDOR.',
    'Learn security-testing concepts using appropriate tools against intentionally vulnerable lab targets.',
    'Understand cloud infrastructure, AWS identity, network controls and cloud-security fundamentals.',
    'Develop foundational security-monitoring, log-analysis and incident-response knowledge.',
  ],
  includes: [
    'Beginner-friendly course structure; no prior coding experience required',
    'Guided exercises in isolated and authorized lab environments (confirm delivery details)',
    'Online and classroom learning formats, subject to batch availability',
    'Netmax institute-issued course completion certificate, subject to successful completion',
  ],
  lab: {
    heading: 'Hands-On Cyber Security Labs and Practical Training',
    description:
      'The source syllabus describes Linux, networking, AWS, Kali Linux, reconnaissance and web-application security exercises. Practical activities shown here are learning areas, not a guarantee of specific lab hours or deliverables. Every exercise must use isolated training environments, intentionally vulnerable targets, or systems for which explicit testing permission has been granted. Confirm the current lab plan with the course team.',
    image: `${source}2283-whatiscybersecurity.jpgL_.jpg`,
    alt: 'Cybersecurity shield illustration representing network, device and infrastructure protection',
  },
  syllabus: {
    groups: [
      {
        title: 'A · Networking',
        modules: [
          mod('Introduction to Computer Networking', [
            'What is computer networking?',
            'Types of networks: LAN, WAN, MAN and PAN',
            'Network topologies: Bus, Star, Ring, Mesh and Hybrid',
            'Client-server and peer-to-peer models',
            'Importance of networking in cybersecurity',
          ]),
          mod('Network Models', [
            'OSI model and its seven layers',
            'Physical, Data Link, Network, Transport, Session, Presentation and Application layer functions',
            'Practical examples of the OSI layers',
            'TCP/IP model and its layers',
            'Mapping between OSI and TCP/IP models',
            'IP addressing and packet flow',
          ]),
          mod('IP Addressing and Subnetting', [
            'IPv4 addressing and classes A, B, C, D and E',
            'Public and private IP addresses',
            'Subnetting basics and calculations',
            'CIDR (Classless Inter-Domain Routing)',
            'Supernetting',
            'Practical subnet-design exercises',
          ]),
          mod('Networking Devices', [
            'Switches and routers: functionality and differences',
            'Access points, gateways and modems',
            'Packet-filtering devices',
            'Network taps',
          ]),
          mod('Routing and Switching', [
            'VLANs and trunking',
            'Spanning Tree Protocol (STP) fundamentals',
            'Static and dynamic routing',
            'Routing protocols: RIP, OSPF, EIGRP and BGP',
            'Default gateways and routing tables',
            'Path selection',
          ]),
          mod('Protocols and Communication', [
            'Network communication concepts and common protocols',
            'How systems exchange data across network layers',
            'Source-page Facebook/Instagram advertising, LinkedIn marketing, content calendars and social ROI are unrelated marketing content and are intentionally excluded.',
          ], 'Source-page contamination removed: the original section contained social-media advertising and marketing topics rather than networking protocols.'),
          mod('Wireless Networking', [
            'Wi-Fi standards: 802.11 a/b/g/n/ac/ax',
            'Wireless security protocols: WEP, WPA, WPA2 and WPA3',
            'WEP is included only as a historical/insecure protocol for comparison, not as a recommended configuration.',
          ]),
        ],
      },
      {
        title: 'B · Linux Administration & Security',
        modules: [
          mod('Introduction to Linux', [
            'History of Linux and open-source software',
            'Differences between Windows and Linux',
            'Linux distributions: Ubuntu, CentOS, Kali Linux, Parrot OS and Amazon Linux',
            'Linux kernel and its role',
            'Linux file-system hierarchy: /, /bin, /etc, /usr, /home, /var, /tmp and /opt',
            'Linux boot process: BIOS, bootloader, kernel and Init/Systemd',
          ]),
          mod('User and Group Management', [
            'Creating and managing users',
            'Creating and managing groups',
            'User switching with su and sudo',
            'Configuring sudo privileges',
            'Authentication-log analysis',
            'Security-event monitoring',
            'Monitoring open ports and network connections',
          ]),
          mod('Bash Scripting and Automation', [
            'Introduction to shell scripting',
            'Variables, operators and arrays',
            'Input and output',
            'Conditional statements',
            'Loops',
            'Bash functions',
            'Automation-script concepts',
            'Source-listed practice examples: user creation, backup automation and log monitoring scripts.',
          ]),
          mod('Linux Security and Hardening', [
            'Password policies and account security',
            'File integrity monitoring using AIDE',
            'Disabling direct root login and using sudo appropriately',
            'Firewall configuration and iptables concepts',
            'Brute-force prevention concepts using Fail2Ban',
            'SELinux and AppArmor',
            'Linux Audit Framework and auditd',
          ]),
          mod('Advanced Linux for Cyber Security', [
            'Apache, Nginx, MySQL and PHP services on Linux',
            'SSH hardening and key-based authentication',
            'Chroot environments and isolation',
            'Container basics using Docker',
            'Linux in authorized penetration-testing environments',
            'Linux forensics: log analysis, recovery concepts and timeline analysis',
          ]),
        ],
      },
      {
        title: 'C · Cloud Computing & AWS Security',
        modules: [
          mod('Introduction to Cloud and AWS', [
            'Cloud computing concepts: IaaS, PaaS and SaaS',
            'Scalability, elasticity and cost considerations',
            'AWS global infrastructure: Regions, Availability Zones and Edge Locations',
            'AWS shared responsibility model',
            'AWS Free Tier overview',
            'Creating an AWS training account',
          ], 'CONTENT OWNER REVIEW: the source page contains a very large AWS syllabus. Confirm whether this full AWS programme is genuinely included in Cyber Security training or was copied from the standalone AWS course.'),
          mod('AWS Identity and Access Management', [
            'IAM users, groups, roles and policies',
            'Multi-factor authentication (MFA)',
            'Access keys and secure AWS CLI authentication',
            'IAM security best practices',
            'Creating users and groups',
            'Assigning permissions and policies',
          ]),
          mod('AWS Compute Services', [
            'Amazon EC2, instance types and families',
            'Launching and connecting to Linux and Windows instances',
            'Security groups, key pairs and Elastic IP addresses',
            'EBS storage, instance stores and snapshots',
            'Auto Scaling and Elastic Load Balancing',
            'Amazon Lightsail',
            'AWS Lambda: functions and event-driven execution',
            'Source-listed introductory exercises: EC2 launch, web-server setup and Lambda deployment',
          ]),
          mod('AWS Storage Services', [
            'Amazon S3 buckets, objects and permissions',
            'S3 versioning and lifecycle policies',
            'Glacier archival',
            'Static website hosting on S3',
            'Amazon EBS volumes and snapshots',
            'Amazon EFS shared file systems',
            'AWS Storage Gateway and backup solutions',
          ]),
          mod('AWS Databases', [
            'Amazon RDS: MySQL, PostgreSQL, Oracle, SQL Server and Aurora',
            'Database backups, Multi-AZ deployment and read replicas',
            'Amazon DynamoDB',
            'Amazon Redshift',
            'Amazon ElastiCache with Redis and Memcached',
          ]),
          mod('AWS Networking and Content Delivery', [
            'Amazon VPC and public/private subnets',
            'Route tables, Internet gateways and NAT gateways',
            'Network ACLs and security groups',
            'Elastic IPs and PrivateLink',
            'Amazon Route 53',
            'Amazon CloudFront',
            'Application Load Balancers, Network Load Balancers and Gateway Load Balancers',
          ]),
          mod('AWS Security and Compliance', [
            'Shared responsibility model',
            'Identity federation and single sign-on concepts',
            'Active Directory integration',
            'AWS KMS and encryption',
            'AWS WAF and AWS Shield',
            'Amazon GuardDuty, Inspector and Security Hub',
          ]),
          mod('AWS Monitoring and Management', [
            'Amazon CloudWatch metrics, alarms and log monitoring',
            'AWS CloudTrail and API-call tracking',
            'AWS Config and compliance management',
            'AWS Trusted Advisor',
            'AWS Systems Manager, automation and patching concepts',
          ]),
          mod('AWS DevOps and Automation', [
            'AWS CLI and SDKs',
            'Python Boto3, Node.js and Java SDK references',
            'AWS CloudFormation',
            'AWS Elastic Beanstalk',
            'AWS CodeCommit, CodeBuild, CodeDeploy and CodePipeline',
            'Jenkins and GitHub integration',
          ]),
          mod('Advanced AWS Services', [
            'Amazon ECS and EKS',
            'Docker and Kubernetes concepts',
            'AWS Fargate',
            'Amazon API Gateway',
            'Amazon SNS and SQS',
            'AWS Step Functions',
            'CloudFront and WAF for secure web delivery',
          ]),
          mod('AWS for Cyber Security and Ethical Hacking', [
            'Hardening AWS EC2 and VPC',
            'AWS incident-response concepts',
            'Cloud penetration-testing fundamentals, legal scope and authorization',
            'Logging and monitoring for security incidents',
            'S3 bucket security and misconfiguration prevention',
          ]),
          mod('AWS Projects and Labs — Source Topics Pending Confirmation', [
            'Deploying a multi-tier web application on AWS',
            'Hosting a website using EC2, RDS, S3 and CloudFront',
            'Implementing high availability with Auto Scaling and Load Balancers',
            'Securing AWS infrastructure with IAM, WAF, GuardDuty and CloudTrail',
            'Creating a CI/CD pipeline using CodePipeline and Elastic Beanstalk',
            'Designing a cloud architecture for a startup',
          ], 'CONTENT OWNER REVIEW: these are source-provided project topics, not guaranteed Cyber Security course deliverables. Confirm inclusion before promoting them as course projects.'),
        ],
      },
      {
        title: 'D · Cyber Security Foundations & Kali Linux',
        modules: [
          mod('Introduction to Cyber Security', [
            'What is cybersecurity?',
            'Basic cybersecurity terminology',
            'Introduction to ethical hacking',
            'Attack surfaces and security weaknesses',
            'Security awareness and responsible testing',
          ]),
          mod('Linux Setup and Introduction', [
            'Introduction to Kali Linux',
            'User management',
            'Kali Linux overview and installation',
            'Exploring a newly installed Kali environment',
            'Assignments (confirm format and availability)',
          ]),
          mod('Kali Linux Practical — Beginner Phase', [
            'What is Kali Linux?',
            'Unix and Linux fundamentals',
            'Why Kali Linux is used in security testing',
            'Kali Linux downloads and installation types',
            'Oracle VirtualBox and virtual-machine creation',
            'Kali Linux terminal basics and command-line usage',
            'File permissions and terminal shortcuts',
            'Source mentions “300+ commands”; retain only if the course team confirms an actual resource or teaching commitment.',
          ]),
          mod('Privacy and Network Concepts', [
            'Anonymity and privacy concepts',
            'Proxy theory and controlled demonstrations',
            'VPN concepts',
            'TOR concepts',
            'Proxychains concepts',
            'IP-address and MAC-address concepts',
            'MAC address modification and Macchanger in isolated labs',
            'These technologies do not guarantee anonymity or make activity untraceable.',
          ]),
          mod('Footprinting and DNS Enumeration', [
            'Footprinting concepts',
            'DNS enumeration and DNS tools',
            'DNS tracing',
            'Network-discovery concepts',
            'Nmap fundamentals',
            'Brute-force concepts and defensive protections, discussed only in controlled isolated labs',
            'Use authorized lab domains and systems for every practical demonstration.',
          ]),
        ],
      },
      {
        title: 'E · Ethical Hacking & Vulnerability Assessment',
        modules: [
          mod('Advanced Practical Phase — Controlled Security Assessment', [
            'Exploit-research concepts',
            'Website footprinting',
            'Vulnerability analysis',
            'Controlled security testing and security auditing',
            'Database security assessment',
            'Password security assessment',
            'Plain-text and hashed-password concepts',
            'Hash generation and identification',
            'Custom word-list concepts',
            'Offline password-security testing',
            'Password-protected archive security concepts',
            'Honeypot fundamentals',
            'All password-auditing and exploit-research exercises are restricted to isolated lab systems and intentionally vulnerable targets.',
          ]),
          mod('Tools Referenced in the Source Syllabus', [
            'Red Hawk, Crunch, THC Hydra and Medusa',
            'Metasploit, Fern and Ettercap',
            'BeEF and Wireshark',
            'Tool inclusion and current relevance must be confirmed by the course team; descriptions remain conceptual and lab-scoped.',
          ]),
          mod('Network Traffic Analysis and Wireless Security', [
            'Network-sniffing concepts',
            'Wireshark fundamentals and traffic analysis',
            'Spoofing concepts',
            'Ettercap demonstrations in an isolated lab',
            'WPA and WPA2 security concepts',
            'Wireless security assessment',
            'Honeypot fundamentals',
          ]),
          mod('Browser and Application Security', [
            'Browser exploitation concepts and browser security',
            'BeEF as a security-testing platform',
            'Buffer-overflow concepts',
            'Security testing and vulnerability analysis',
            'Public course descriptions do not provide operational exploitation instructions.',
          ]),
        ],
      },
      {
        title: 'F · Enumeration & Network Reconnaissance',
        modules: [
          mod('Introduction to Enumeration', [
            'WHOIS enumeration',
            'Search-engine-based reconnaissance concepts',
            'Technology identification',
            'Web enumeration',
            '“Google Dorking” is the corrected spelling of the source typo “Google Droking”; confirm that it is part of the current syllabus.',
          ]),
          mod('Web Enumeration', [
            'Shodan',
            'Security headers',
            'DNS reconnaissance',
            'Nessus setup',
            'Port and CVE scanning with Nessus',
            'URL collection and analysis',
            'Web-technology identification',
          ]),
          mod('Subdomain Enumeration', [
            'Source-code review and download concepts',
            'Subdomain enumeration',
            'Subdomain takeover awareness',
            'Subjack, Sub404 and HostileSubBruteForce are named in the source; confirm current relevance and intended use before teaching them.',
          ]),
          mod('Port Scanning and Service Enumeration', [
            'Nmap fundamentals and port-scanning concepts',
            'SMB enumeration',
            'SSH service enumeration',
            'SMTP service enumeration',
            'HTTP and HTTPS enumeration',
            'FTP security assessment',
            'Web-server enumeration',
            'MySQL service security assessment',
            'All practical tests must target explicitly authorized lab systems.',
          ]),
        ],
      },
      {
        title: 'G · Web Application Security',
        modules: [
          mod('Web Hacking and Testing Fundamentals', [
            'Burp Suite setup',
            'HTTP request and response inspection',
            'Web application security assessment',
            'Firewall-detection concepts',
          ]),
          mod('Cross-Site Scripting (XSS)', [
            'XSS overview',
            'Stored XSS concepts',
            'Reflected XSS',
            'DOM-based XSS',
            'Request and response analysis with Burp Suite',
            'XSS automation concepts',
          ]),
          mod('SQL Injection', [
            'Error-based SQL injection concepts',
            'Blind SQL injection concepts',
            'SQL injection testing in approved environments',
            'Burp Suite and SQLmap as source-referenced tools',
          ]),
          mod('Other Web Vulnerabilities', [
            'NoSQL injection concepts',
            'HTML injection',
            'Command injection',
            'Insecure file uploads and file-upload validation',
            'IDOR (Insecure Direct Object Reference)',
            'XXE (XML External Entity) vulnerabilities',
          ]),
          mod('TryHackMe and OWASP Labs', [
            'XSS practice labs',
            'IDOR practice labs',
            'OWASP Top 10 – 2021, Part 1',
            'OWASP Top 10 – 2021, Part 2',
            'OWASP Top 10 – 2021, Part 3',
            'Use intentionally vulnerable systems and controlled lab exercises.',
          ]),
        ],
      },
      {
        title: 'H · Active Directory & Additional Topics',
        modules: [
          mod('Active Directory', [
            'Active Directory overview',
            'Physical Active Directory concepts',
            'Logical Active Directory concepts',
          ]),
          mod('Additional Topics — Content Review', [
            'Step-by-step VPN setup guide (include only after confirming the current syllabus and learning objective).',
            'The source phrase “How to Access Hidden Internet” is intentionally excluded from public lesson content pending clarification of a legitimate learning objective.',
          ], 'CONTENT OWNER REVIEW: clarify the intended VPN lesson. The vague “hidden internet” item is not published as a procedural lesson.'),
        ],
      },
    ],
  },
  tools: {
    heading: 'Cyber Security Tools and Platforms',
    intro:
      'The source syllabus names the following tools. Their availability and actual use in current teaching should be confirmed. Practical testing is limited to owned, explicitly authorized or intentionally vulnerable lab systems.',
    groups: [
      { label: 'Linux and security environments', items: [{ name: 'Kali Linux', icon: 'api' }, { name: 'Parrot OS', icon: 'api' }] },
      { label: 'Networking and traffic analysis', items: [{ name: 'Nmap', icon: 'api' }, { name: 'Wireshark', icon: 'api' }] },
      { label: 'Web and vulnerability assessment', items: [{ name: 'Burp Suite', icon: 'api' }, { name: 'Nessus', icon: 'api' }, { name: 'Metasploit', icon: 'api' }] },
      { label: 'Cloud security', items: [{ name: 'AWS IAM', icon: 'aws' }, { name: 'AWS CloudTrail', icon: 'aws' }, { name: 'AWS GuardDuty', icon: 'aws' }] },
    ],
    highlights: [
      { title: 'Authorized testing only', text: 'Use isolated labs, intentionally vulnerable systems, owned assets or targets covered by explicit written permission.' },
      { title: 'Foundational learning', text: 'Build understanding of networks, Linux, security controls, vulnerability classes and defensive monitoring.' },
      { title: 'Content confirmation', text: 'Tool names in the source syllabus are not a guarantee that every product is included in each current batch.' },
    ],
  },
  features: [
    'Downloadable learning resources (confirm current availability)',
    'Netmax institute-issued course completion certificate after successful completion',
    'Online and offline learning formats, subject to available batches',
    'Flexible scheduling; confirm current batch timings',
    'Course duration pending confirmation — source page contains conflicting claims',
    'Practical components and lab availability to be confirmed with the course team',
  ],
  whyChoose: {
    heading: 'Why Join Netmax for Cyber Security Course in Chandigarh?',
    subheading: 'Build a foundation in cybersecurity through guided learning, networking and Linux fundamentals, and controlled security-testing concepts.',
    items: [
      { icon: 'mentor', title: 'Professional Mentors', text: 'Learn from instructors who guide students through cybersecurity concepts, network security, Linux and practical exercises. Instructor names and individual credentials are not published without confirmation.' },
      { icon: 'award', title: 'Prepare for Certification', text: 'Develop foundational knowledge relevant to external learning pathways such as CEH, CompTIA Security+ and CISSP. These are separate credentials with their own eligibility and examination processes.' },
      { icon: 'calendar', title: 'Flexible Learning', text: 'The source advertises online and classroom formats. Confirm available batches and delivery options with the admissions team.' },
      { icon: 'target', title: 'Practical Training', text: 'Explore networking, Linux and cybersecurity tools through controlled lab environments and explicitly authorized exercises.' },
      { icon: 'layers', title: 'Cyber Security Curriculum', text: 'Explore networking, Linux, cloud and AWS security, ethical hacking fundamentals, vulnerability assessment, web application security and incident-response concepts.' },
      { icon: 'wallet', title: 'Course Fee Information', text: 'Contact Netmax for current course fees and any available offers. No price or comparative affordability claim is published here.' },
    ],
  },
  whoIsFor: {
    heading: 'Who Should Join the Cyber Security Course?',
    subheading: 'The source FAQ states that there are no particular prerequisites. A basic understanding of computers and the internet is helpful; prior coding experience is not required.',
    items: [
      { icon: 'graduation', label: 'Students and Graduates', text: 'Students and graduates who want to learn about cybersecurity, networking and IT infrastructure.' },
      { icon: 'target', label: 'Aspiring Cybersecurity Professionals', text: 'Beginners interested in ethical hacking concepts, network defense, vulnerability assessment and security operations.' },
      { icon: 'briefcase', label: 'IT Professionals', text: 'Professionals who want to build additional knowledge in Linux, network security and cybersecurity.' },
      { icon: 'refresh', label: 'Career Changers', text: 'Individuals who want to understand cybersecurity fundamentals before exploring a transition into an IT security role.' },
    ],
    trial: {
      heading: 'Need Free Trial Classes?',
      text: 'The source advertises two days of free demo classes. Confirm availability and scheduling with the Netmax team at +91 8699644644.',
    },
  },
  outcomes: {
    heading: 'Career Opportunities After Completing the Cyber Security Course',
    abilities: [
      { title: 'Build foundational security knowledge', text: 'Understand network security, Linux administration, cybersecurity terminology and responsible testing practices.' },
      { title: 'Explore assessment concepts', text: 'Learn how reconnaissance, vulnerability assessment, web security and traffic analysis fit into authorized security reviews.' },
      { title: 'Understand defensive operations', text: 'Develop introductory familiarity with security monitoring, log analysis, cloud controls and incident-response concepts.' },
    ],
    roles: [
      { title: 'Cybersecurity Analyst', text: 'Support security monitoring, alert triage and basic incident analysis.', icon: 'target' },
      { title: 'Ethical Hacker / Penetration Tester', text: 'Assess systems under an agreed scope and with explicit authorization.', icon: 'badge' },
      { title: 'Security Consultant', text: 'Help organizations understand security controls, risks and improvement options.', icon: 'briefcase' },
      { title: 'Network Security Engineer', text: 'Work with network infrastructure, access controls and defensive security practices.', icon: 'code' },
      { title: 'Security Architect', text: 'An advanced career direction focused on designing security into systems and infrastructure.', icon: 'layers' },
      { title: 'Chief Information Security Officer (CISO)', text: 'A senior leadership path responsible for organizational security strategy and governance.', icon: 'award' },
    ],
    rolesNote: 'These are possible career directions, not guaranteed jobs immediately after course completion. Roles such as Security Architect and CISO generally require substantial additional experience and professional development.',
  },
  careerAssistance: {
    heading: 'Career Assistance Program',
    text: 'The source advertises career guidance and placement assistance. Availability and scope should be confirmed with Netmax. Assistance does not guarantee an interview, job offer or employment.',
    items: [
      'Resume preparation and review',
      'LinkedIn profile guidance',
      'Mock interviews and interview preparation',
      'Placement assistance and job-search guidance',
    ],
  },
  certification: {
    heading: 'Cyber Security Course Certification',
    benefits: [
      { title: 'Certify Your Skills', text: 'The source states that learners receive a Netmax institute-issued course completion certificate after successfully completing the training.' },
      { title: 'Stand Out from the Competition', text: 'You can add your Netmax course completion certificate to your resume and LinkedIn profile as evidence of completing the training programme.' },
      { title: 'Advance Your Career', text: 'Use the certificate to document your learning. External certifications such as CEH, CompTIA Security+ and CISSP require separate registration, eligibility and examination.' },
    ],
    image: 'https://netmaxtech.com/wp-content/uploads/2024/07/netmax-completion-certificate-1024x773.webp',
  },
  description: {
    heading: 'The Importance and Benefits of Learning Cybersecurity',
    paragraphs: [
      'Cybersecurity helps protect personal, financial and organizational information. Security controls, monitoring and incident-response practices support the confidentiality, integrity and availability of digital systems.',
      'Organizations across IT, healthcare, banking, government and other sectors depend on secure networks, applications and infrastructure. Security assessment and awareness help identify weaknesses, reduce risk and support reliable operations.',
      'Cybersecurity knowledge is relevant across industries and can support further learning in IT security and infrastructure. The field requires continuous learning as systems, software and threats evolve.',
      'Possible professional development pathways include Certified Ethical Hacker (CEH), CompTIA Security+ and CISSP. These are external certifications and are not awarded automatically through the Netmax course.',
      'The course can introduce learners to building and maintaining more secure systems, understanding privacy and data protection, and exploring security monitoring and assessment. No salary, hiring or employment outcome is guaranteed.',
      'Cybersecurity is relevant to startups, large organizations, banking, healthcare and government. Common industry activities include protecting sensitive information, securing networks and infrastructure, monitoring threats, responding to incidents, assessing application and cloud security, and managing organizational security awareness and risk.',
    ],
  },
  faqs: [
    { category: 'Course information', question: 'What is the duration of the Cyber Security course?', answer: 'The source page contains conflicting duration information: 5.5 months in the hero, 6 months in the features section, and 45 days or 3 months in the FAQ. Netmax should confirm the current course schedule before a definitive duration is published. Please contact the admissions team for the latest batch details.' },
    { category: 'Course information', question: 'What are the prerequisites for enrolling in the Cyber Security course?', answer: 'The source states that no particular prerequisites are required. A basic understanding of computers and the internet is helpful. Previous coding experience is not required according to the source hero.' },
    { category: 'Course information', question: 'Is the Cyber Security course available online and offline?', answer: 'The source says that students can attend online or in-person classes, subject to available batches. Contact Netmax to confirm current delivery options and schedules.' },
    { category: 'Curriculum and learning', question: 'What topics are covered in the Cyber Security course?', answer: 'The source curriculum includes networking, Linux, cloud computing and AWS, cybersecurity fundamentals, Kali Linux, ethical hacking concepts, network reconnaissance, vulnerability assessment, web application security and Active Directory. The exact modules and AWS coverage should be confirmed with the course team.' },
    { category: 'Curriculum and learning', question: 'What practical experience will I gain during the course?', answer: 'The source lists exposure to Linux, networking, AWS, Kali Linux, Nmap, Wireshark and web-security tools. Specific practical activities depend on the confirmed course plan. Security testing must take place only in isolated labs, intentionally vulnerable systems or explicitly authorized environments.' },
    { category: 'Certification and support', question: 'Will I receive a certificate after completing the course?', answer: 'The source states that students receive an institute-issued Netmax course completion certificate after successfully completing the training. External certifications such as CEH, CompTIA Security+ and CISSP require separate certification processes and are not awarded by completing this course.' },
    { category: 'Certification and support', question: 'Who are the instructors?', answer: 'The source describes instructors as professionals with experience in the field, but does not provide verified instructor names or individual qualifications for this page. Contact Netmax for current faculty information.' },
    { category: 'Certification and support', question: 'What kind of support will I receive during the course?', answer: 'The source describes teacher interaction and one-to-one mentoring sessions. Confirm the current availability and format of individual support with the course team.' },
    { category: 'Career support', question: 'Do you provide career support?', answer: 'The source advertises resume building, interview preparation, LinkedIn profile guidance and placement assistance. These are support services, not a guarantee of an interview, job offer or placement.' },
    { category: 'Enrollment', question: 'How do I enroll in the Cyber Security course?', answer: 'Complete the website enquiry form or contact the Netmax team for admission guidance, available batches and current course details.' },
    { category: 'Enrollment', question: 'What is the admission process?', answer: 'The source describes an application, a brief interview and payment of the course fee. Confirm with the admissions team whether all three steps apply to the current Cyber Security batch.' },
    { category: 'Enrollment', question: 'Are scholarships or discounts available?', answer: 'The source says that discounts may occasionally be available. Contact the admissions office for current offers; no specific discount is promised here.' },
    { category: 'Career support', question: 'What career roles can I pursue after completing the course?', answer: 'Possible directions include cybersecurity analyst, ethical hacking and penetration-testing roles, security consulting and network security. More advanced roles such as Security Architect and CISO typically require significant additional experience. These are possible pathways, not guaranteed placements.' },
    { category: 'Career support', question: 'Do you provide job placement assistance?', answer: 'The source states that placement assistance is available through its industry network. Assistance does not guarantee employment, a job offer or a placement percentage.' },
  ],
  faqIntro: [
    'Have questions about Cyber Security training in Chandigarh? Review the information below and contact Netmax to confirm current batch details, course duration and the final syllabus.',
  ],
  galleryHeading: 'Life at Netmax Technologies',
  gallery: [
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/seminar-workspace-with-students.jpeg', alt: 'Students attending a seminar at Netmax Technologies' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/ccna-training-lab.jpeg', alt: 'CCNA networking training laboratory at Netmax Technologies; not represented as a Cyber Security lab' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/tech-seminar-event.jpeg', alt: 'Technology seminar at Netmax Technologies' },
  ],
  projectsHeading: {
    heading: 'Hands-On Cyber Security Labs and Practical Training',
    label: 'Practical learning',
    accent: 'Labs',
    intro: 'The source page lists the following practical areas. Confirm which activities are part of the current batch before presenting them as guaranteed deliverables. All testing is limited to isolated labs, intentionally vulnerable targets or systems with explicit authorization.',
    closing: 'No fixed number of projects, assignments or lab hours is promised. Ask the course team for the current practical plan.',
  },
  projects: [
    { title: 'Linux Security Labs', text: 'Source-listed areas include file permissions and ownership, Bash scripting concepts, Linux firewall configuration, SSH security, log analysis and secure web-server deployment. Confirm the current lab plan.' },
    { title: 'Networking Security Labs', text: 'Source-listed learning areas include IP addressing and subnetting, network discovery, traffic analysis, wireless-security concepts and network-service enumeration. Practical tests must use authorized lab systems.' },
    { title: 'Web Security Labs', text: 'Source-listed areas include web-application assessment, request/response analysis, XSS, SQL-injection awareness, IDOR and OWASP Top 10 laboratory exercises on intentionally vulnerable systems.' },
    { title: 'AWS Security Labs', text: 'Source-listed areas include IAM configuration, EC2 hardening, VPC security, GuardDuty and CloudTrail concepts, and secure S3 configuration. Confirm whether AWS labs are part of this course.' },
  ],
  showReviews: false,
  related: [
    'ccna-training-chandigarh',
    'python-training-in-chandigarh',
    'six-weeks-cloud-computing-industrial-training-chandigarh',
    'devops-certification-training-course-in-chandigarh',
    'cloud-computing-training-in-chandigarh',
  ],
  downloads: {},
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
