import type { Course } from '@/types/course'

const slug = 'ccna-training-chandigarh'
const source = 'https://netmaxtech.com/wp-content/uploads/2025/09/'

export const ccna = {
  slug,
  status: 'published',
  meta: {
    title: 'CCNA Training in Chandigarh | CCNA Certification Course – Netmax',
    description:
      'Join CCNA Training in Chandigarh at Netmax Technologies. Learn networking fundamentals, routing, switching, network security, WAN technologies, and automation with practical training.',
    ogImage: 'https://netmaxtech.com/wp-content/uploads/2026/08/Java-4.png',
    // TODO: source duration conflict: hero 4 months, features 2 months, FAQ 45 days and 3 months.
    // Keep timeRequired unset until the course owner confirms the actual duration.
    // TODO: source advertises 5 modules, while the visible syllabus has six major areas; do not publish a module count.
    // TODO: verify the 4.8 / 868 rating is CCNA-specific before displaying it.
    // TODO: verify the source's 4,700+ candidate-training figure is current.
    // TODO: verify whether 50+ devices and 100% practical training are current, measurable claims; omitted for now.
    // TODO: verify whether APIC-EM path-trace ACL analysis is still taught; excluded from the current topics.
    // TODO: verify 73.5 hours of video, 62 coding exercises and 60 articles; these source resource claims are omitted.
  },
  card: {
    category: 'Cloud & Security',
    title: 'CCNA – Cisco Certified Network Associate',
    durationLabel: 'Duration to be confirmed',
    modulesLabel: 'Networking curriculum',
    modeLabel: 'Online / Offline',
    blurb:
      'Build networking fundamentals across switching, routing, WAN, infrastructure security and network automation.',
    image: 'https://netmaxtech.com/wp-content/uploads/2026/08/Java-4.png',
    imageAlt: 'Networking infrastructure illustration used on the Netmax CCNA source page',
    rating: 0, // No independently verified CCNA-specific rating is available.
  },
  hero: {
    eyebrow: 'Cisco Networking · Routing · Switching · Chandigarh',
    h1: 'CCNA Training in Chandigarh',
    accent: 'CCNA',
    tagline:
      'Master Networking Fundamentals, Routing, Switching and Network Security with Practical CCNA Training.',
    intro:
      'Netmax Technologies offers CCNA training designed to build practical knowledge of networking fundamentals, IP addressing, routing and switching, infrastructure security, WAN technologies, and network automation. The course helps students and professionals develop the networking skills required to prepare for the Cisco Certified Network Associate certification exam.',
    rating: { score: 0, count: 0 }, // Source rating (4.8 / 868) is not verified as CCNA-only.
    demoCta: true,
    syllabusRequest: true,
    floatingChips: ['IPv4 / IPv6', 'VLANs', 'OSPF', 'EIGRP', 'ACLs', 'Network Automation'],
  },
  facts: [
    { icon: 'graduation', value: 'Beginner', label: 'No prior coding experience required' },
    { icon: 'clock', value: '1.5 hours/day', label: 'Class duration' },
    { icon: 'calendar', value: 'Online / Offline', label: 'Choose an available batch format' },
    { icon: 'layers', value: '6 syllabus areas', label: 'Networking curriculum overview' },
  ],
  overview: {
    heading: 'CCNA Certification Training in Chandigarh',
    paragraphs: [
      'Netmax Technologies provides CCNA training with access to a networking laboratory equipped with routers and switches. The training focuses on building a strong understanding of networking concepts through practical exercises and guided instruction.',
      'The source page states that Netmax has trained more than 4,700 candidates and provides placement assistance and mentor support. The candidate figure describes training history; it is not a placement statistic.',
    ],
  },
  whatYouLearn: [
    'Perform basic router configuration.',
    'Implement IPv6 addressing schemes.',
    'Troubleshoot switched networks.',
    'Design networks using subnetting.',
    'Develop critical thinking and problem-solving skills.',
    'Learn network security fundamentals.',
    'Operate LAN and WAN services.',
    'Understand routing protocols used to connect networks.',
  ],
  syllabus: {
    groups: [
      {
        title: 'A · Network Fundamentals',
        modules: [{ title: 'OSI and TCP', topics: [
          'TCP and UDP protocols',
          'Components of an enterprise network',
          'Effects of cloud resources on enterprise network architecture',
          'Collapsed core and three-tier architectures',
          'Network topologies',
          'Cabling types',
          'IPv4 addressing and subnetting',
          'IPv4 address types',
          'Private IPv4 addressing',
          'IPv6 addressing',
          'IPv6 auto-configuration',
        ] }],
      },
      {
        title: 'B · LAN Switching Technologies',
        modules: [{ title: 'Switching Concepts', topics: [
          'Ethernet frame format',
          'Cable-related issues: collisions, errors, duplex and speed',
          'Normal and extended-range VLANs spanning multiple switches',
          'Inter-switch connectivity',
          'Troubleshooting STP protocols',
          'STP optional features',
          'Layer 2 protocols',
          'EtherChannel',
          'Switch stacking and chassis aggregation',
        ] }],
      },
      {
        title: 'C · Routing Technologies',
        modules: [{ title: 'Routing Protocols and Connectivity', topics: [
          'Routing concepts',
          'Components of a routing table',
          'Types of routing protocols',
          'Inter-VLAN routing',
          'Static and dynamic routing',
          'Distance-vector and link-state routing protocols',
          'Interior and exterior routing protocols',
          'IPv4 and IPv6 static routing',
          'Single-area and multi-area OSPFv2 for IPv4',
          'Single-area and multi-area OSPFv3 for IPv6',
          'EIGRP for IPv4',
          'EIGRP for IPv6',
          'RIPv2 for IPv4',
          'Basic Layer 3 end-to-end connectivity',
        ] }],
      },
      {
        title: 'D · WAN Technologies',
        modules: [{ title: 'WAN Topology and Connectivity', topics: [
          'Single-homed branch connectivity using eBGP for IPv4',
          'Managed wireless network design',
          'Wireless router and access point configuration',
          'Basic QoS concepts',
          'DNS lookup operation and troubleshooting',
          'DHCP configuration on a router',
          'Troubleshooting DHCP connectivity issues',
          'Basic HSRP configuration',
          'Inside-source NAT configuration',
          'NTP client/server configuration',
          'Wireless principles: RF, SSID, encryption and non-overlapping channels',
          'Access point configuration using WLAN',
        ] }],
      },
      {
        title: 'E · Infrastructure Security',
        modules: [{ title: 'Infrastructure Security and Management', topics: [
          'Port security configuration',
          'Common access-layer threat mitigation techniques',
          'IPv4 and IPv6 access lists for traffic filtering',
          'ACL verification and troubleshooting',
          'Basic device hardening',
          'Device security using AAA with TACACS+ and RADIUS',
          'Infrastructure management',
          'Monitoring with SNMP and Syslog',
          'Troubleshooting using ICMP echo-based IP SLA',
          'Device management configuration and verification',
          'Initial device configuration and verification',
          'Device maintenance',
          'Cisco IOS troubleshooting tools',
          'Network programmability in enterprise network architecture',
          'Site-to-site and remote-access VPN concepts',
        ] }],
      },
      {
        title: 'F · Automation and Programmability',
        modules: [{ title: 'Network Automation and Programmability', topics: [
          'How automation affects network management',
          'Traditional networking versus controller-based networking',
          'Controller-based and software-defined networking',
          'Overlay, underlay and fabric architectures',
          'Separation of control plane and data plane',
          'Northbound and southbound APIs',
          'Interpreting JSON data',
          'Traditional campus networking versus Cisco DNA Center',
          'REST-based API characteristics',
          'CRUD operations',
          'HTTP methods',
          'Data encoding',
          'Configuration management capabilities',
        ] }],
      },
    ],
  },
  features: [
    'Structured networking curriculum',
    'Router and switch lab access',
    'Online and classroom learning options',
    'Netmax course completion certificate',
  ],
  whyChoose: {
    heading: 'Why Choose Netmax for CCNA Training in Chandigarh',
    items: [
      { icon: 'mentor', title: 'Professional mentors', text: 'Learn from experienced trainers who guide students through networking fundamentals, routing, switching and troubleshooting.' },
      { icon: 'badge', title: 'Certification preparation', text: 'Build the knowledge and practical understanding needed to prepare for the CCNA certification examination. Cisco certification is a separate process.' },
      { icon: 'calendar', title: 'Flexible learning', text: 'Attend online or classroom-based sessions, subject to available batches.' },
      { icon: 'code', title: 'Practical networking training', text: 'Build hands-on understanding using routers, switches and networking laboratory equipment.' },
      { icon: 'refresh', title: 'Structured curriculum', text: 'Progress through network fundamentals, switching, routing, WAN technologies, infrastructure security and programmability.' },
      { icon: 'live', title: 'Student support', text: 'Receive guidance and mentoring throughout the learning process.' },
    ],
  },
  whoIsFor: {
    heading: 'Who Should Join the CCNA Course?',
    subheading: 'No specific academic or work-experience prerequisite is stated. Basic computer and internet knowledge is helpful.',
    items: [
      { icon: 'graduation', label: 'Students and graduates', text: 'Students and graduates from different academic backgrounds who want to develop networking skills.' },
      { icon: 'target', label: 'Aspiring network professionals', text: 'Beginners interested in building a career in computer networking and IT infrastructure.' },
      { icon: 'briefcase', label: 'IT professionals', text: 'Professionals interested in strengthening networking knowledge and progressing toward advanced networking certifications.' },
      { icon: 'trending', label: 'Career changers', text: 'Individuals interested in transitioning into networking and infrastructure-related roles.' },
    ],
    trial: {
      heading: 'Need free trial classes?',
      text: 'Explore CCNA training through the source-advertised 2 days of free demo classes.',
    },
  },
  outcomes: {
    heading: 'Career opportunities after CCNA training',
    abilities: [],
    roles: [
      { title: 'Network Administrator', icon: 'briefcase', text: 'Maintain network access, connectivity and day-to-day LAN/WAN operations.' },
      { title: 'Network Engineer', icon: 'code', text: 'Help design, implement and maintain network infrastructure.' },
      { title: 'Systems Engineer', icon: 'layers', text: 'Support connected systems, servers and core IT infrastructure.' },
      { title: 'Network Consultant', icon: 'target', text: 'Advise on network design, deployment and troubleshooting.' },
      { title: 'IT Support Engineer', icon: 'mentor', text: 'Diagnose device, connectivity and user network issues.' },
      { title: 'Network Support Specialist', icon: 'badge', text: 'Monitor networks and help resolve service incidents.' },
    ],
    rolesNote: 'These are possible career paths related to networking knowledge, not guaranteed job outcomes. Role requirements vary by employer and experience.',
  },
  careerAssistance: {
    heading: 'Career Assistance: Your Future, Our Mission',
    items: [
      'Placement assistance and career guidance',
      'Professional resume help',
      'LinkedIn and profile optimisation',
      'Interview-readiness training',
    ],
    text: 'Netmax advertises resume assistance, interview preparation and placement assistance. Support does not guarantee an interview, job offer or employment outcome.',
  },
  certification: {
    heading: 'CCNA Course in Chandigarh with Certification',
    benefits: [
      { title: 'Netmax course completion certificate', text: 'The source states that students receive an institute-issued Netmax certificate after successfully completing the training programme.' },
      { title: 'Showcase your learning', text: 'Use the Netmax completion certificate to document the training you completed and the networking subjects you studied.' },
      { title: 'Cisco CCNA is a separate credential', text: 'The Netmax course can help you prepare. Completing this training does not automatically award the official Cisco CCNA certification; that requires Cisco’s separate certification process and examination.' },
    ],
    image: 'https://netmaxtech.com/wp-content/uploads/2024/07/netmax-completion-certificate-1024x773.webp',
  },
  lab: {
    heading: 'Learn Networking Through Practical Training',
    description: 'Develop your understanding of computer networking through guided practice with routers, switches and network configuration exercises in a laboratory environment. The image is the CCNA training-lab photograph published on Netmax’s source page.',
    image: 'https://netmaxtech.com/wp-content/uploads/2025/09/ccna-training-lab.jpeg',
    alt: 'CCNA training lab at Netmax Technologies, as shown on the institute source page',
  },
  description: {
    heading: 'CCNA Course Description',
    paragraphs: [
      'CCNA stands for Cisco Certified Network Associate. It is a networking certification provided by Cisco Systems. The certification validates knowledge used to install, configure and troubleshoot networks, including networks built with routers and switches.',
      'The fundamental subjects include IP addressing and subnetting, routing and switching, network security fundamentals, wireless networking, WAN technologies, and network automation and programmability.',
      'The course is intended for undergraduate students and graduates from different academic backgrounds who want to develop a networking career, as well as professionals interested in advanced networking paths such as CCNP or other networking specialisations.',
      'Completing Netmax training provides the institute’s course completion certificate described above. It does not itself grant the official Cisco CCNA certification.',
    ],
  },
  showReviews: false,
  galleryHeading: 'Life at Netmax Technologies',
  gallery: [
    { src: source + 'ccna-training-lab.jpeg', alt: 'CCNA training lab at Netmax Technologies' },
    { src: source + 'seminar-workspace-with-students.jpeg', alt: 'Students attending a seminar at Netmax' },
    { src: source + 'Teacher-day-celebration.jpeg', alt: 'Teacher’s Day celebration at Netmax Technologies' },
    { src: source + 'tech-seminar-event.jpeg', alt: 'Students attending a technology seminar at Netmax' },
    { src: source + 'award-ceremony-students.jpeg', alt: 'Students at a Netmax award ceremony' },
    { src: source + 'TICON-Awards.jpeg', alt: 'Netmax team at the TiECon awards event' },
  ],
  faqs: [
    { category: 'General Information', question: 'What is the duration of the CCNA course?', answer: 'The source page contains inconsistent duration details: 4 months in the hero section, 2 months in the course features section, and 45 days or 3 months in the FAQ. Netmax needs to confirm the current course duration before a definitive duration can be published.' },
    { category: 'General Information', question: 'What are the prerequisites for enrolling in the CCNA course?', answer: 'The source page states that there are no particular prerequisites. A basic understanding of computers and the internet is helpful.' },
    { category: 'General Information', question: 'Is the CCNA course available online and offline?', answer: 'Yes. The source page says students can choose online or in-person classes, subject to available batches.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What topics are covered in the CCNA course?', answer: 'The curriculum covers network fundamentals, LAN switching technologies, routing technologies, WAN technologies, infrastructure security, and automation and programmability.' },
    { category: 'Curriculum and Learning Outcomes', question: 'Will I receive a certificate after completing the course?', answer: 'The source states that students receive an institute-issued Netmax certificate after successful course completion. The official Cisco CCNA certification requires its separate certification process and examination.' },
    { category: 'Curriculum and Learning Outcomes', question: 'What practical experience will I gain?', answer: 'The course describes practical networking training using routers and switches in a networking laboratory.' },
    { category: 'Instructors and Support', question: 'Who are the instructors?', answer: 'The source describes the instructors as experienced professionals. It does not provide individual instructor names or verified qualifications.' },
    { category: 'Instructors and Support', question: 'What support is provided during the course?', answer: 'The source describes mentorship and opportunities to communicate with teachers and other students for guidance.' },
    { category: 'Post-Course Opportunities', question: 'Does Netmax provide career support?', answer: 'The source advertises resume assistance, interview preparation and placement assistance. Employment is not guaranteed.' },
    { category: 'Enrollment and Admission', question: 'How can I enrol in the CCNA course?', answer: 'Submit the website enquiry or registration form, or contact Netmax directly for admission guidance.' },
    { category: 'Enrollment and Admission', question: 'Are scholarships or discounts available?', answer: 'The source states that discounts may occasionally be available. Contact the admissions team for current information.' },
    { category: 'Post-Course Opportunities', question: 'What career opportunities are available after CCNA training?', answer: 'The source identifies Network Administrator, System Engineer and Network Consultant as possible career roles. These are potential paths, not guaranteed outcomes.' },
    { category: 'Post-Course Opportunities', question: 'Does the course guarantee a Cisco CCNA certification?', answer: 'No. Completing the Netmax training course provides the Netmax course completion certificate described on this page. The official Cisco certification is a separate credential requiring the applicable Cisco certification process.' },
  ],
  related: [
    'web-designing-course-chandigarh',
    'full-stack-web-developer-training-in-chandigarh',
    'python-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'data-science-training-in-chandigarh',
    'devops-certification-training-course-in-chandigarh',
    'cyber-security-training-course-in-chandigarh',
    'cloud-computing-training-in-chandigarh',
    'digital-marketing-course-chandigarh',
    'php-training-in-chandigarh',
  ],
  downloads: { fallback: { heading: 'CCNA syllabus PDF is not yet available', description: 'The course team has not supplied an approved downloadable syllabus PDF. Call Netmax for the latest curriculum and batch details.' } }, // TODO: add the approved CCNA syllabus PDF when the course team supplies it.
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
