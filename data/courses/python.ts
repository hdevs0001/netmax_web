import type { Course } from '@/types/course'

// Source: https://netmaxtech.com/python-training-in-chandigarh/ (tidied and restructured; typos fixed).
const slug = 'python-training-in-chandigarh'
/** Syllabus topics are written as one `·`-separated string per module. */
const topics = (list: string) => list.split(' · ')

export const python = {
  slug,
  status: 'published',
  meta: {
    title: 'Python Course in Chandigarh with Django & Projects | Netmax',
    description:
      'Learn Python from basics to Django in 45 days to 4 months. Live projects, certificate and placement help at Netmax, Sector 34A. Join a free demo class.',
    // TODO confirm with Netmax: timeRequired (JSON-LD) is left out until the duration is settled (1–1.5 months vs 45 days to 4 months).
  },
  card: {
    category: 'Development',
    title: 'Python Programming',
    durationLabel: '1–1.5 Months', // TODO confirm with Netmax: the FAQ and meta description say 45 days to 4 months
    modulesLabel: '35+ Modules',
    modeLabel: 'Offline / Online',
    blurb: 'Learn Python from basics to Django with live projects, certification and placement help.',
    image: '/images/course-dev.png', // TODO real image: intended path is /courses/python-training-in-chandigarh/card.jpg (shared dev image until supplied)
    rating: 4.8,
  },
  hero: {
    eyebrow: 'Python · Django · Chandigarh',
    h1: 'Python Training in Chandigarh: Boost Your IT Career',
    accent: 'Python',
    intro: [
      'Looking to master Python programming? Our Python training in Chandigarh at Netmax Technologies offers comprehensive, hands-on learning designed for beginners and professionals alike. From basic syntax to advanced Python libraries, this course equips you with the skills needed for web development, data analysis and automation. Led by industry experts, our program ensures you gain practical experience with real-world projects.',
      'Python is the most in-demand skill in tech right now. At Netmax Technologies, Sector 34A, you learn Python from scratch through live projects. Syntax, libraries, web development, data analysis and automation are all covered hands-on. No slides-only teaching: real code, real output, real skills you can show in interviews.',
    ],
    rating: { score: 4.8, count: 868 }, // TODO confirm with Netmax: the identical 868 figure appears on the Full Stack page; confirm it is real for each course
    rotatingRoles: ['Python Developer', 'Software Developer', 'Django Developer'],
    floatingChips: ['Python', 'Django', 'Tkinter', 'NumPy', 'Pandas', 'MySQL'],
  },
  facts: [
    { icon: 'layers', value: '35+ Modules', label: 'Series · Earn a certification that demonstrates your expertise' },
    { icon: 'graduation', value: 'Beginner level', label: 'No previous experience with coding is required' },
    { icon: 'clock', value: '1–1.5 months', label: '1.5 hours/day class' }, // TODO confirm with Netmax: the FAQ and meta say 45 days to 4 months
    { icon: 'calendar', value: 'Flexible schedule', label: 'Online and offline classes available' },
    { icon: 'star', value: '4.8', label: 'Rated out of 5' },
  ],
  overview: {
    heading: 'Best Python programming institute in Chandigarh: learn, code and build your career',
    paragraphs: [
      'Our Python Training in Chandigarh offers a structured and industry-relevant curriculum designed to equip you with real-world Python programming skills. You will begin with the basics, learn data structures, and advance into web development using the Django framework. By the end of the course, you will have practical experience in front-end and back-end integration, data programming and live projects.',
    ],
  },
  whatYouLearn: [
    'Learn the basics of Python programming',
    'Projects using the Tkinter module',
    'Learn to build GUI applications',
    'Learn to build web applications',
    'Front-end technologies',
    'Deploying websites',
    'SQL database programming',
    'Training on the latest frameworks',
    'AI tools, APIs and integration',
    'Generative AI techniques',
  ],
  includes: [
    '73.5 hours on-demand video', // TODO confirm with Netmax: this block reads like online-course copy
    '62 coding exercises',
    'Certificate of completion',
    '60 articles',
  ],
  // TODO confirm with Netmax: the brief says 36 modules but lists 37 (numbered 1–37); all 37 are kept.
  // TODO confirm with Netmax: the source page has an empty "Strings and Characters" module, so it is omitted here.
  syllabus: {
    groups: [
      {
        title: 'Python fundamentals',
        modules: [
          { title: 'Introduction to Python programming', topics: topics('Overview: what is Python? · Evolution of Python · IDE installation') },
          {
            title: 'Environment setup',
            topics: topics('Install the latest Python interpreter · Installing NumPy, pandas, xlrd, matplotlib · Verify and run your code in Python 3 · Installing an IDE (PyCharm) · Introduction and uses of the PyCharm IDE'),
          },
          { title: 'Syntax', topics: topics('Rules to write the code · Creating your first Python program · Executing programs in the terminal (CLI), IDLE and an IDE (GUI)') },
          {
            title: 'Python variable types',
            topics: topics('Introduction to variables · Declaring and consuming a variable · Data types in Python · Mapping types · Literals: numeric, boolean and string'),
          },
          {
            title: 'Operators in Python',
            // TODO confirm with Netmax: the last topic's source line was garbled
            topics: topics('Introduction to operators · Arithmetic operators · Using the interpreter as a calculator · Relational, logical, boolean and bitwise operators · Assignment operators · Comparison operators · Engineering methods and mathematical functions'),
            reviewNote: 'Source line for the last topic was garbled; confirm with Netmax.',
          },
          {
            title: 'Conditional statements',
            topics: topics('Introduction to conditional statements · Decision control instructions · Conditional expressions · if, if-else, nested if-else · Repetition control'),
          },
          {
            title: 'Control statements',
            topics: topics('Introduction to loops · Repetition and iteration · The for loop · The range function · while, infinite and nested loops · assert, return and pass statements · Assignment on conditional and loop statements'),
          },
          { title: 'String manipulation', topics: topics('Accessing strings · Basic operations · String slices · Functions and methods') },
          {
            title: 'Arrays in Python',
            // TODO confirm with Netmax: the source repeats the String manipulation topics here; confirm the real array topics
            topics: topics('Accessing strings · Basic operations · String slices · Functions and methods'),
            reviewNote: 'Duplicated from String manipulation in the source; confirm the real array topics.',
          },
          {
            title: 'Functions',
            topics: topics('Defining and calling functions · Returning single and multiple values · Formal, actual, positional and keyword arguments · Local and global variables · Generators · Decorators · Structured programming'),
          },
          {
            title: 'Lists & tuples',
            topics: topics('Creating lists using range · Updating list elements · Concatenation and repetition · Aliasing and cloning · Membership · Nested lists · Creating tuples · Nested tuples · Iterating tuple elements with a for loop'),
          },
          {
            title: 'Dictionaries',
            topics: topics('Operations on dictionaries · Using loops with dictionaries · Converting lists and strings into dictionaries with functions'),
          },
        ],
      },
      {
        title: 'Object-oriented & advanced Python',
        modules: [
          {
            title: 'Object-oriented programming',
            topics: topics('The procedure-oriented approach · Encapsulation · Abstraction · Inheritance (constructors, methods and types) · Polymorphism'),
          },
          {
            title: 'Classes and objects',
            topics: topics('Creating a class · Variables and constructors · Instance, class and static methods · Passing members from one class to another · Inner classes'),
          },
          {
            title: 'Exception handling',
            topics: topics('Exceptions · Errors in coding · User-defined exceptions · Grammar of Python · Distinguishing types of exceptions · Rectification'),
          },
          {
            title: 'Modules',
            topics: topics('Defining a module · Importing with import, from and as · Symbol table · User-defined modules · Built-in modules: OS, Random and String · Global and local modules · Packages'),
          },
          {
            title: 'Regular expressions',
            topics: topics('Sequence characters · Quantifiers · Special characters · Retrieving information from an HTML file'),
          },
          {
            title: 'Working with files',
            topics: topics('Types of files · Binary and CSV files · Sorting strings from a CSV sheet · Pickle in Python · Random and sequential access · Zipping and unzipping'),
          },
          { title: 'Data structures in Python', topics: topics('Linked lists · Stacks · Queues · Deques') },
          {
            title: 'Date & time',
            topics: topics('The epoch · Combining date and time · Using timedelta · Comparing and sorting dates and durations · Time assessment · Working with calendars'),
          },
          {
            title: 'Threads',
            topics: topics('Single and multitasking · Thread and process · Concurrent programming and the GIL · Different ways to create threads · Thread synchronisation · Avoiding deadlocks · Daemon threads'),
          },
        ],
      },
      {
        title: 'GUI & databases',
        modules: [
          {
            title: 'GUI using a Python library (Tkinter)',
            topics: topics("Overview of graphical user interfaces · Introduction to Tkinter, Python's built-in GUI library · Installation and setup · Basic concepts: the main window (Tk class), widgets and events, running the application loop"),
          },
          {
            title: 'Database connectivity in Python',
            topics: topics('Advantages of databases over files · Types of databases used with Python · Installing MySQL'),
          },
        ],
      },
      {
        title: 'Web development with Django',
        modules: [
          {
            title: 'Web development with Python',
            topics: topics('Introduction and overview of web development · Introduction to Django · Django architecture'),
          },
          { title: 'Create an app/module', topics: topics('Why we create an app/module · Working with models.py · Working with views.py') },
          {
            title: 'Introduction to Django programming',
            // TODO confirm with Netmax: overlaps the "Web development with Python" module above
            topics: topics('Overview of web development · Introduction to Django · Django architecture · Django installation · Web project life cycle · Python environment setup'),
            reviewNote: 'Overlaps the "Web development with Python" module; confirm with Netmax.',
          },
          {
            title: 'Working with templates',
            topics: topics('Making an HTML page · Creating a function for a template · Making a URL for a template · HTTP request and response · render, redirect and HttpResponse'),
          },
          {
            title: 'Database connectivity in Django',
            topics: topics('Mapping the database configuration · CRUD architecture in Django · Creating your first model in models.py · makemigrations and migrate'),
          },
          {
            title: 'Form validations',
            topics: topics('Working with forms.py · The CSRF token · Form validation · Server-side and client-side validation'),
          },
          { title: 'URL mapping', topics: topics('The URL mapping concept · Working with different URLs and files') },
          { title: 'Authentication and authorisation', topics: topics('Making your own authentication · Using Django authentication') },
          { title: 'Sessions and cookies in Django', topics: topics('Understanding sessions · Using sessions in a project') },
          { title: 'File uploading', topics: topics('Upload files · Upload images') },
          {
            title: 'Password encryption and validation',
            topics: topics('make_password() · check_password() · Server-side and client-side password validation'),
          },
          {
            title: 'Social media login',
            topics: topics('Install the relevant library · Map it in settings.py · Make migrations and migrate · Create functions for social login · Add social-login data to your database'),
          },
          {
            title: 'Payment gateway integration',
            topics: topics('Install the relevant library · Map it in settings.py · Make migrations and migrate · Create functions for payment gateway integration · Add payment-gateway data to your database'),
          },
          {
            title: 'Capstone project creation',
            topics: topics('Basic Django commands · Understanding the project architecture · settings.py, urls.py and manage.py · Creating and mapping static files and folders (templates, assets, media) · The project running process'),
          },
        ],
      },
    ],
  },
  tools: {
    intro: 'Python tools and technologies including Django, Tkinter, NumPy, Pandas, Matplotlib, Jupyter and MySQL.',
    groups: [
      {
        label: 'Language & IDE',
        items: [
          { name: 'Python', icon: 'python' },
          { name: 'PyCharm', icon: 'pycharm' },
          { name: 'Jupyter', icon: 'jupyter' },
        ],
      },
      {
        label: 'Data & numerics',
        items: [
          { name: 'NumPy', icon: 'numpy' },
          { name: 'Pandas', icon: 'pandas' },
          { name: 'Matplotlib', icon: 'matplotlib' },
        ],
      },
      {
        label: 'GUI & web',
        items: [
          { name: 'Tkinter', icon: 'tkinter' },
          { name: 'Django', icon: 'django' },
          { name: 'Flask', icon: 'flask' }, // TODO confirm with Netmax: Flask is mentioned in a subtitle but has no syllabus module
        ],
      },
      { label: 'Databases', items: [{ name: 'MySQL', icon: 'mysql' }] },
    ],
  },
  features: [
    'Latest syllabus',
    'Free study material',
    'Live web hosting',
    '100% practicals',
    'Certificate of completion',
    'Working on live projects',
    'Interview preparation',
    'ISO certified facility',
  ],
  projectsHeading: {
    heading: 'Advanced Python training in Chandigarh with real-world projects',
    label: 'Web development projects',
    accent: 'real-world projects',
  },
  // The source gives project names only: no descriptions or stacks are invented.
  projects: [
    { title: 'Real-time chat application' },
    { title: 'E-commerce website' },
    { title: 'Weather app' },
    { title: 'Currency converter' },
    { title: 'Password generator' },
    { title: 'Expense tracker app' },
    { title: 'Stock market data analysis' },
  ],
  // TODO confirm with Netmax: the whyChoose cards below are rewritten for Python (the source cards were copy-pasted from the Business Analytics course)
  whyChoose: {
    heading: 'Why choose our Python training in Chandigarh: benefits',
    subheading: 'Gain expertise in Python scripting, web development with Django and Flask, and data science with expert guidance.',
    items: [
      { icon: 'mentor', title: 'Professional mentors', text: 'Learn Python from mentors who build real applications with Django, Tkinter and data libraries.' },
      { icon: 'award', title: 'Prepare for certification', text: 'Mock tests, guided practice and expert support to earn your Netmax certificate.' },
      { icon: 'calendar', title: 'Flexible learning, online / offline', text: 'Batches from early morning to late evening for students and working professionals.' },
      { icon: 'code', title: '100% practical training', text: 'Write real code and build working projects, not slides-only teaching.' },
      { icon: 'refresh', title: 'Latest curriculum', text: 'Python basics to Django, plus GUI, databases and data libraries in one structured path.' },
      { icon: 'wallet', title: 'Affordable fees', text: 'Start Python training with practical modules at affordable fees.' },
      { icon: 'live', title: 'Live expert session', text: 'Join live sessions to clear doubts and see real coding workflows.' },
      { icon: 'sparkles', title: 'AI-driven learning', text: 'Use modern AI tools and Generative AI techniques to learn and practise faster.' },
    ],
  },
  // TODO confirm with Netmax: whoIsFor text is rewritten for Python (the source text was Data Science copy)
  whoIsFor: {
    heading: 'Who is this program for?',
    items: [
      { icon: 'graduation', label: 'Education', text: 'Students and graduates from any educational stream.' },
      { icon: 'briefcase', label: 'Work experience', text: 'No coding experience needed; working professionals from IT and non-IT backgrounds are welcome.' },
      { icon: 'trending', label: 'Career stage', text: 'Beginners and early-career professionals aiming for software, web or data roles.' },
      { icon: 'target', label: 'Aspirations', text: 'Anyone who wants to build skills in Python, web development, data analysis and automation.' },
    ],
    trial: { heading: 'Need free trial classes?', text: 'Call us on +91 8699644644 and take your 2 days free demo classes.' },
  },
  outcomes: {
    heading: 'Career opportunities after Python training',
    abilities: [],
    roles: ['Python Developer', 'Software Developer', 'Software Engineer'], // TODO confirm with Netmax: the source says "Engineer"
  },
  careerAssistance: {
    heading: 'Placement assistance for Python students in Chandigarh',
    items: [],
    text: 'We at Netmax Technologies provide job assistance and most of our students have secured jobs in various companies. We have tie-ups with many companies in the Tricity.',
  },
  certification: {
    heading: 'Python certification in Chandigarh',
    benefits: [
      { title: 'Certify your skills', text: "Netmax's industry-oriented certificate validates the practical skills you gain during training." },
      { title: 'Stand out from the competition', text: 'Add your Netmax certificate to your resume and LinkedIn profile to stay ahead.' },
      { title: 'Advance in your career', text: 'Share your certification with employers to highlight your capabilities and job-ready proficiency.' },
    ],
    image: `/courses/${slug}/certificate.svg`, // TODO real certificate image (placeholder SVG, same approach as Full Stack)
  },
  usedBy: {
    heading: 'Major organisations using Python for development',
    // TODO real logos: plain wordmark chips for now, no third-party logos are bundled
    names: ['Facebook', 'Intel', 'NASA', 'Pinterest'],
  },
  // TODO webinar video: the source has a "Career Growth with Python Training (Webinar)" heading with no video.
  // TODO confirm with Netmax: the Basics / Intermediate split below is a best reading of the source page.
  interviewQuestions: [
    {
      level: 'Basics',
      question: 'How is Python different from other programming languages like C and C++?',
      answer: "The major difference is that Python is dynamically typed: you don't declare a variable's data type in advance. Python is also an interpreted language.",
      code: 'a = 12\nb = 12.5\nc = "hello"',
    },
    {
      level: 'Basics',
      question: 'What are the basic data collections in Python?',
      answer: 'There are four: lists, tuples, sets and dictionaries.',
    },
    {
      level: 'Basics',
      question: 'What is the difference between an interpreter and a compiler?',
      answer: 'An interpreter converts and runs the code line by line, first line, then the second, and so on. A compiler translates all the lines of code together.',
    },
    {
      level: 'Basics',
      question: 'What do case-sensitivity and dynamically typed mean?',
      answer: "Case sensitivity means uppercase and lowercase are different: writing PRINT() instead of print() is invalid syntax. Dynamically typed means you don't need to declare the data type of a variable up front.",
      code: 'a = 13\nb = 2.5\nc = "How are you"',
    },
    {
      level: 'Basics',
      question: 'What is conditional (decision-making) logic in Python?',
      answer: 'It divides code into blocks, each with its own condition. The block whose condition is true is executed and the others are not.',
      code: 'if condition:\n    print()\nelse:\n    print()',
    },
    {
      level: 'Basics',
      question: 'Is Python procedural, object-oriented, or both?',
      answer: 'Python is an object-oriented language; in fact, everything in Python is an object. You can create your own functions and apply OOP concepts.',
    },
    {
      level: 'Intermediate',
      question: 'Is there a switch case in Python?',
      // TODO confirm with Netmax: corrected answer (the source says no, which is outdated since Python 3.10)
      answer: 'Python has no classic switch statement, but since Python 3.10 it has `match`/`case` structural pattern matching. In earlier versions you use if-elif chains or dictionaries.',
    },
    {
      level: 'Intermediate',
      question: 'How does Python help in building desktop applications?',
      answer: "Python's built-in tkinter library supports GUI programming. Tk() provides functions for creating widgets such as entries, buttons and labels.",
    },
    {
      level: 'Intermediate',
      question: 'Which framework is used in Python for web development?',
      answer: 'There are several, and Django is one of the most widely used. It helps you build dynamic, responsive, scalable, portable and secure websites.',
    },
    {
      level: 'Intermediate',
      question: 'Why is Python one of the best languages for data analysis and data science?',
      answer: 'Because it provides many ready-made libraries that you install and use, including NumPy, pandas, Matplotlib, seaborn, scikit-learn and TensorFlow.',
    },
    {
      level: 'Intermediate',
      question: 'Explain looping in Python.',
      answer: 'Looping means repeating the same set of statements until the desired result is obtained. The two main loops in Python are the while loop and the for loop.',
    },
    {
      level: 'Intermediate',
      question: 'What is indentation in Python?',
      answer: 'Indentation is leading white space. It is important in Python because it shows whether code is inside a block; wrong indentation causes errors.',
    },
  ],
  faqIntro: [
    'Looking to master Python programming and build a strong career in software development? Netmax Technologies offers comprehensive Python training in Chandigarh, designed for beginners as well as experienced developers who want to upgrade their skills.',
    "Since 2001, Netmax has been a trusted leader in industrial training programs, delivering courses aligned with the latest industry standards. Our Python training is structured to help you gain real-world coding experience and the confidence to succeed in today's competitive tech industry.",
  ],
  faqs: [
    {
      category: 'General Information',
      question: 'What is the duration of the Python course?',
      // TODO confirm with Netmax: the page header says 1–1.5 months
      answer: 'The course is available for both 45 days and 4 months, including 1.5 hours of classroom training and 1.5 hours of practical assignments.',
    },
    {
      category: 'General Information',
      question: 'What are the prerequisites for enrolling in the Python course?',
      answer: 'No programming experience is needed. Basic computer literacy and an interest in technology are enough, and learners from any educational stream, whether students or working professionals, can enrol.',
    },
    {
      category: 'General Information',
      question: 'Is the course available online, or do I need to attend in person?',
      answer: 'Classes are available both in person and online. Choose the format that suits you.',
    },
    {
      category: 'General Information',
      question: 'What is the flexible scheduling for Python training in Chandigarh?',
      answer: 'We run different batches from early morning to late evening to suit professionals too.',
    },
    {
      category: 'Curriculum and Learning Outcomes',
      question: 'What topics are covered in the Python course?',
      // TODO confirm with Netmax: rewritten (the source answer was generic)
      answer: 'From Python basics, OOP, data structures, GUI with Tkinter and database connectivity to web development with Django; see the full syllabus above.',
    },
    {
      category: 'Curriculum and Learning Outcomes',
      question: 'Will I receive a certification upon completing the Python course?',
      answer: 'Yes, you will receive a certification from our institute after completing the course successfully.',
    },
    {
      category: 'Curriculum and Learning Outcomes',
      question: 'What practical experience will I gain during the Python course?',
      // TODO confirm with Netmax: the source mentioned "website strategies and tools"
      answer: 'You will gain practical experience through case studies, real-world projects and assignments.',
    },
    {
      category: 'Instructors and Support',
      question: 'Who are the instructors for the Python training in Chandigarh?',
      answer: 'Our instructors are industry professionals with years of experience who bring practical knowledge and real-world insight to the classroom.',
    },
    {
      category: 'Instructors and Support',
      question: 'What kind of support will I receive during the course?',
      answer: 'You can interact with teachers and other students, including one-to-one mentorship sessions.',
    },
    {
      category: 'Enrollment and Admission',
      question: 'How do I enrol in the Python course?',
      answer: 'Complete the online registration form on our website, or visit our institute to register in person.',
    },
    {
      category: 'Enrollment and Admission',
      question: 'Are there any scholarships or discounts available?',
      answer: 'We occasionally offer discounts. Contact our admissions office to learn more.',
    },
    {
      category: 'Post-Course Opportunities',
      question: 'Do you provide career support?',
      answer: 'Yes: resume building, interview preparation and job placement assistance.',
    },
    {
      category: 'Post-Course Opportunities',
      question: 'What job roles can I expect after completing the Python training?',
      // TODO confirm with Netmax: the source text mistakenly said "web designing"
      answer: 'Roles such as Python Developer, Software Developer and Software Engineer.',
    },
    {
      category: 'Post-Course Opportunities',
      question: 'Does Netmax provide post-training support for Python students in Chandigarh?',
      answer: 'Yes, we offer job placement assistance through our network of industry partners.',
    },
  ],
  // TODO confirm with Netmax: suggested picks. Only slugs that exist and are published are shown.
  related: [
    'full-stack-web-developer-training-in-chandigarh',
    'data-science-training-in-chandigarh',
    'data-analytics-course-in-chandigarh',
    'machine-learning-artificial-intelligence-course-in-chandigarh',
    'generative-ai-course-chandigarh',
    'java-training-in-chandigarh',
  ],
  downloads: {
    syllabusPdf: '/downloads/python-syllabus.pdf', // TODO real PDF (missing placeholder, see public/downloads/README.md)
    interviewQuestionsPdf: '/downloads/python-interview-questions.pdf', // TODO real PDF (missing placeholder)
  },
  contact: { phone: '+918699644644', callLabel: 'Call 8699644644' },
} satisfies Course
