import type { Course } from '@/types/course'

const slug = 'linux-training-in-chandigarh'
const terminalImage = `/courses/${slug}/linux-terminal.svg`

/**
 * Source: https://netmaxtech.com/linux-training-in-chandigarh/
 *
 * CONTENT-OWNER TODOs:
 * - Obtain the official 23-module syllabus; the source advertises 23 modules but does not list them.
 * - Confirm the actual course duration. Source references conflict: 4 months, 6 weeks, 45 days and 3 months.
 * - Confirm whether the 6-week RHCE text describes a separate pathway.
 * - Verify current availability/validity of RH131, RH133, RH253 and the RHCSA-preparation title reference before marketing them as current offerings.
 * - Verify current Red Hat exam requirements with Red Hat before publishing exam duration or format.
 * - Confirm free study material, live hosting relevance, practical delivery, live projects, interview prep and ISO facility claims.
 * - Confirm trainer details, career role examples, placement assistance eligibility and current demo/batch availability.
 * - Source rating (4.8 / 868) is displayed with attribution explicitly unverified; do not attribute it to Linux learners.
 */
export const linux: Course = {
  slug,
  status: 'published',
  meta: {
    title: 'Linux Training in Chandigarh | Linux System Administration Course – Netmax',
    description:
      'Join Linux Training in Chandigarh at Netmax Technologies. Learn Linux fundamentals, basic commands, file and user management, server administration, troubleshooting, and Red Hat Enterprise Linux concepts.',
    ogImage: terminalImage,
  },
  card: {
    category: 'Cloud & Security',
    title: 'Linux Training and System Administration',
    durationLabel: 'Duration to be confirmed',
    modulesLabel: '23 advertised modules',
    modeLabel: 'Online / Offline',
    blurb:
      'Build a foundation in Linux fundamentals, commands, file and user management, server environments and system administration.',
    image: terminalImage,
    imageAlt: 'Illustration of a Linux terminal and server environment',
    rating: 0,
  },
  hero: {
    eyebrow: 'Linux · System Administration · Chandigarh',
    tagline: 'Master Linux Fundamentals and System Administration Through Practical Training.',
    h1: 'Linux Training in Chandigarh',
    intro: [
      'Netmax Technologies offers Linux training designed to help students and IT professionals build a strong foundation in Linux and understand how Linux-based systems are used in real-world IT environments.',
      'The training introduces learners to Linux commands, file and user management, server administration, and troubleshooting common system issues.',
      'The course is suitable for beginners as well as IT professionals who want to strengthen their Linux knowledge and become more confident working with Linux-based systems.',
    ],
    rating: { score: 4.8, count: 868, courseSpecific: false },
    demoCta: true,
    syllabusRequest: true,
  },
  facts: [
    { icon: 'layers', value: '23 modules', label: 'Advertised by the source; official module list pending' },
    { icon: 'graduation', value: 'Beginner', label: 'Previous coding experience is not required' },
    { icon: 'clock', value: 'To be confirmed', label: 'Duration differs across source sections' },
    { icon: 'clock', value: '1.5 hours/day', label: 'Class duration stated on the source page' },
    { icon: 'calendar', value: 'Flexible', label: 'Schedule; online and offline modes stated' },
  ],
  overview: {
    heading: 'Master Linux with Netmax in Chandigarh',
    paragraphs: [
      'Linux is an open-source operating system widely used across enterprise IT environments, servers, infrastructure, and cloud platforms. Linux training helps learners understand how operating systems manage hardware and software resources and how administrators work with Linux-based systems.',
      'Netmax’s Linux training is designed to help learners progress from basic Linux commands to system administration concepts. Students are introduced to practical tasks such as managing files and users, working with servers, and troubleshooting common system issues.',
    ],
  },
  learnHeading: "What You'll Learn in Our Linux Training",
  syllabusHeading: 'Linux Course Curriculum',
  featuresHeading: 'Linux Training Course Features',
  faqHeading: 'Frequently Asked Questions About Linux Training in Chandigarh',
  whatYouLearn: [
    'Linux fundamentals and the role of Linux in computer systems and IT infrastructure',
    'Basic Linux commands used to interact with Linux systems',
    'File management in Linux environments',
    'User management as part of system administration',
    'An introductory understanding of Linux-based server environments',
    'Linux system administration and maintenance concepts',
    'Troubleshooting common Linux system issues',
    'The Red Hat Enterprise Linux context described by the source page',
  ],
  lab: {
    heading: 'Learn Linux Through Practical Training',
    description:
      'The source describes learning that moves beyond reading commands from a book. Learners build an understanding of how Linux is used in real-world IT environments, including file and user management, server administration, troubleshooting and the Red Hat Enterprise Linux context. The illustration is conceptual, not a photograph of a Netmax lab.',
    image: terminalImage,
    alt: 'Conceptual illustration of a Linux terminal connected to server infrastructure',
  },
  syllabus: {
    groups: [
      {
        title: 'Linux Fundamentals',
        modules: [
          {
            title: 'Confirmed introductory learning scope',
            reviewNote: 'These are source-supported learning areas, not the missing official 23-module lesson list.',
            topics: [
              'Introduction to Linux',
              'Linux as an open-source operating system',
              'Role of Linux in computer systems',
              'Basic Linux commands',
              'Managing files',
              'Managing users',
              'Working with Linux-based systems',
              'Basic troubleshooting concepts',
            ],
          },
        ],
      },
      {
        title: 'Linux System Administration',
        modules: [
          {
            title: 'System administration learning areas',
            reviewNote: 'The source does not provide a complete lesson-by-lesson administration syllabus.',
            topics: [
              'Managing files and users',
              'Working with servers',
              'Understanding Linux administration',
              'Troubleshooting common system issues',
              'Developing confidence with Linux-based systems',
            ],
          },
        ],
      },
      {
        title: 'Red Hat Enterprise Linux',
        modules: [
          {
            title: 'Red Hat Enterprise Linux ecosystem overview',
            reviewNote: 'These are source-described ecosystem characteristics, not confirmed Netmax practical modules.',
            topics: [
              'Applications: the source describes thousands of certified Independent Software Vendor applications in the Red Hat ecosystem.',
              'Deployment: standalone servers, virtual servers, cloud computing and software appliances.',
              'Hardware: support across a range of platforms from major hardware vendors.',
            ],
          },
        ],
      },
      {
        title: 'External Red Hat learning-path references',
        modules: [
          {
            title: 'RHCE overview',
            reviewNote: 'External Red Hat certification context only. Verify current Red Hat exam requirements; Netmax does not award RHCE.',
            topics: [
              'The source describes RHCE as a performance-based practical assessment on live systems.',
              'Configuring networking services.',
              'Configuring server security.',
              'Administration of servers running a Red Hat operating system.',
            ],
          },
          {
            title: 'RH131 and RH133 references',
            reviewNote: 'Historical/source-referenced Red Hat course codes; confirm current status and whether Netmax offers these before publication.',
            topics: [
              'The source positions these references around technician-level Linux system-administration responsibilities.',
              'Managing a Linux workstation and connecting it to a corporate network.',
              'Configuring client-side network services.',
              'Networking fundamentals and internetworking with TCP/IP.',
            ],
          },
          {
            title: 'RHCSA preparation reference',
            reviewNote: 'RHCSA appears in the source page title, but the body does not define an RHCSA syllabus. Confirm whether this pathway is included and verify current Red Hat alignment before publishing.',
            topics: [
              'The source page title references RHCSA preparation; the institute must confirm the actual scope and current availability.',
            ],
          },
          {
            title: 'RH253 reference',
            reviewNote: 'Historical/source-referenced course code; verify current validity. The source mentions RH133 or equivalent skills as a prerequisite.',
            topics: [
              'Configuring and administering a Red Hat Linux server.',
              'Administering key enterprise network services.',
              'Server security and networking services.',
              'Source-stated prerequisite: RH133 or equivalent skills.',
            ],
          },
        ],
      },
    ],
  },
  features: [
    'Latest syllabus (current revision to be confirmed)',
    'Free study material (current availability to be confirmed)',
    'Practical training (delivery details to be confirmed)',
    'Live projects (Linux relevance and availability to be confirmed)',
    'Live web hosting (relevance to Linux training to be confirmed)',
    'Institute-issued course completion certificate',
    'Interview preparation (current availability to be confirmed)',
    'ISO-certified facility (current documentation to be confirmed)',
  ],
  whyChoose: {
    heading: 'Why Choose Netmax for Linux Training in Chandigarh?',
    items: [
      {
        icon: 'mentor',
        title: 'Professional mentors',
        text: 'Learn with guidance from trainers who help students understand Linux concepts and system-administration practices.',
      },
      {
        icon: 'code',
        title: 'System administration learning',
        text: 'Build foundational knowledge of Linux administration, file management, user management, server environments and troubleshooting.',
      },
      {
        icon: 'calendar',
        title: 'Flexible learning – online and offline',
        text: 'The source describes online and classroom-based options; confirm current batch availability with the institute.',
      },
      {
        icon: 'live',
        title: 'Practical training',
        text: 'The source promotes practical learning. Confirm the specific practical format and activities with the course team.',
      },
      {
        icon: 'award',
        title: 'Course completion certificate',
        text: 'Successful course completion is described as leading to a Netmax institute-issued certificate, not a Red Hat credential.',
      },
    ],
  },
  whoIsFor: {
    heading: 'Who Should Join the Linux Training Course?',
    subheading:
      'The general Linux course is described as beginner-friendly; no previous coding experience is required. Some advanced Red Hat administration material referenced on the source page assumes networking fundamentals and TCP/IP knowledge. The RH253 reference names RH133 or equivalent skills as a prerequisite.',
    items: [
      { icon: 'graduation', label: 'Beginners', text: 'People who want to learn Linux from the fundamentals and build confidence using Linux-based systems.' },
      { icon: 'layers', label: 'Students and graduates', text: 'Students interested in operating systems, servers and IT infrastructure.' },
      { icon: 'briefcase', label: 'Aspiring system administrators', text: 'Learners interested in developing foundational Linux system-administration skills.' },
      { icon: 'trending', label: 'IT professionals', text: 'Professionals who want to strengthen their Linux knowledge and confidence working with Linux systems.' },
      { icon: 'target', label: 'Career changers', text: 'Individuals interested in learning Linux as a foundation for further IT infrastructure training.' },
    ],
    trial: {
      heading: 'Need free trial classes?',
      text: 'The source advertises two days of free demo classes. Call +91 8699644644 to ask about current availability.',
    },
  },
  outcomes: {
    heading: 'Career Opportunities After Linux Training',
    roles: [
      { title: 'Linux System Administrator', text: 'Suggested role label for course-team review.', icon: 'briefcase' },
      { title: 'Linux Server Administrator', text: 'Suggested role label for course-team review.', icon: 'briefcase' },
      { title: 'Linux Support Engineer', text: 'Suggested role label for course-team review.', icon: 'briefcase' },
      { title: 'System Support Professional', text: 'Suggested role label for course-team review.', icon: 'briefcase' },
    ],
    rolesNote:
      'These are illustrative role labels for institute approval, not confirmed placement outcomes or guaranteed job eligibility.',
  },
  careerAssistance: {
    heading: 'Career Assistance: Your Future, Our Mission',
    items: [
      'Placement assistance for eligible learners; employment is not guaranteed.',
      'Professional resume help.',
      'LinkedIn and professional profile optimization.',
      'Interview readiness training.',
    ],
    text: 'The source advertises career assistance. Confirm current eligibility, process and availability with the admissions team.',
  },
  certification: {
    heading: 'Linux Training Course in Chandigarh with Certification',
    benefits: [
      {
        title: 'Certify your skills',
        text: 'The source says students receive the Netmax institute-issued course completion certificate after successfully completing the training.',
      },
      {
        title: 'Stand out from the competition',
        text: 'Learners can include their Netmax course completion certificate in their resume and LinkedIn profile.',
      },
      {
        title: 'Advance your career',
        text: 'The certificate is evidence of completing the Netmax training program; it is not an RHCSA, RHCE or other Red Hat certification.',
      },
    ],
  },
  description: {
    heading: 'Why Learn Linux?',
    paragraphs: [
      'Linux is an open-source operating system used in software and corporate computing environments. It provides the layer between applications and the computer hardware on which they run.',
      'When software makes a request, the operating system helps manage that request and communicate with the computer’s hardware. Understanding this role helps learners see how operating systems support everyday computing and IT infrastructure.',
      'Linux knowledge is relevant to enterprise IT and server environments. System administrators use operating-system knowledge to manage, maintain and troubleshoot Linux-based systems.',
      'The source’s Red Hat Enterprise Linux overview references standalone servers, virtual servers, cloud-computing environments and software appliances as deployment contexts.',
    ],
  },
  faqs: [
    {
      category: 'Course duration and eligibility',
      question: 'What is the duration of the Linux course?',
      answer:
        'The source page displays different durations: 4 months in the hero section, 6 weeks in the Red Hat/RHCE overview, and 45 days or 3 months in the FAQ. These may refer to different course or training contexts. The actual Linux course duration must be confirmed by the institute before one definitive duration is published.',
    },
    {
      category: 'Course duration and eligibility',
      question: 'What are the prerequisites for enrolling in the Linux course?',
      answer:
        'The source says no specific requirements are needed for the general course, and basic computer and internet knowledge is helpful. Some Red Hat administration pathways referenced on the page assume networking fundamentals and TCP/IP knowledge; the RH253 reference mentions RH133 or equivalent skills.',
    },
    {
      category: 'Course delivery and curriculum',
      question: 'Is the course available online or in person?',
      answer:
        'The source states that students can choose online or in-person classes, subject to current batch availability.',
    },
    {
      category: 'Course delivery and curriculum',
      question: 'What topics are covered in the Linux course?',
      answer:
        'The source describes Linux fundamentals, basic commands, file and user management, server work, troubleshooting and system-administration concepts. It also discusses Red Hat Enterprise Linux and selected Red Hat system-administration learning-path references. Ask the institute for the confirmed syllabus; the advertised 23-module list is not published on the source page.',
    },
    {
      category: 'Course delivery and curriculum',
      question: 'What practical experience will I gain during the course?',
      answer:
        'The source describes practical learning involving file and user management, working with servers and troubleshooting common Linux system issues. Confirm the exact practical format and activities with the course team.',
    },
    {
      category: 'Course delivery and curriculum',
      question: 'Who are the instructors?',
      answer:
        'The source describes instructors as professionals with practical knowledge and real-world insights. Contact Netmax for current trainer names, experience and credentials.',
    },
    {
      category: 'Course delivery and curriculum',
      question: 'What kind of support will I receive during the course?',
      answer:
        'The source says students can communicate with teachers and other students through one-to-one mentorship sessions. Confirm the current mentoring format with the institute.',
    },
    {
      category: 'Certification and career support',
      question: 'Will I receive a certification upon completing the course?',
      answer:
        'The source says students receive an institute-issued Netmax course completion certificate after successfully completing the training. This is separate from official Red Hat certifications, which have their own requirements and assessments.',
    },
    {
      category: 'Certification and career support',
      question: 'Do you provide career support?',
      answer:
        'The source advertises resume assistance, interview preparation and placement assistance. This is support, not a guarantee of employment.',
    },
    {
      category: 'Admission and fees',
      question: 'How do I enroll in the Linux course?',
      answer:
        'Students can submit the website enquiry form or contact Netmax for admission guidance.',
    },
    {
      category: 'Admission and fees',
      question: 'What is the admission process?',
      answer:
        'The source describes an application, a brief interview and payment of the course fee. Confirm with admissions whether these steps apply to every Linux batch before treating them as mandatory.',
    },
    {
      category: 'Admission and fees',
      question: 'Are any scholarships or discounts available?',
      answer:
        'The source says discounts may occasionally be available. Contact the admissions team for current offers; no specific discount is promised here.',
    },
    {
      category: 'Certification and career support',
      question: 'What job roles can I pursue after completing the course?',
      answer:
        'The source describes Linux-related work generally as managing, maintaining and troubleshooting Linux-based systems and networks. Specific role examples should be confirmed by the course team; the course does not guarantee a particular role or salary.',
    },
    {
      category: 'Certification and career support',
      question: 'Do you provide placement assistance?',
      answer:
        'The source states that placement assistance is available through its industry network. This is assistance rather than a job or placement guarantee.',
    },
  ],
  faqIntro: [
    'Course details below reflect the published Linux source page. The advertised 23-module syllabus and exact course duration still require confirmation from the institute.',
    'Netmax’s course completion certificate is an institute credential. Red Hat certifications are external credentials with separate official requirements and assessments.',
  ],
  galleryHeading: 'Life at Netmax Technologies',
  gallery: [
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/TICON-Awards.jpeg', alt: 'Netmax team receiving recognition at a professional event' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/seminar-workspace-with-students.jpeg', alt: 'Students attending a general technology seminar at Netmax' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/Ticon-corporate-event-training-session.jpeg', alt: 'Netmax professional event and technology community coverage' },
    { src: 'https://netmaxtech.com/wp-content/uploads/2025/09/java-class.jpeg', alt: 'Students attending a Java training class at Netmax; shown as general institute life, not Linux training' },
  ],
  showReviews: false,
  related: [
    'ccna-training-chandigarh',
    'python-training-in-chandigarh',
    'six-weeks-cloud-computing-industrial-training-chandigarh',
    'devops-certification-training-course-in-chandigarh',
    'cyber-security-training-course-in-chandigarh',
    'cloud-computing-training-in-chandigarh',
  ],
  downloads: {
    fallback: {
      heading: 'Request the Linux course syllabus',
      description:
        'The source advertises 23 modules, but the full module list has not been published. Request the confirmed syllabus from the Netmax team.',
    },
  },
  contact: {
    phone: '+918699644644',
    callLabel: 'Call Netmax',
  },
}
