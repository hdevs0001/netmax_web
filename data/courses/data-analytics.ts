import type { Course } from "@/types/course";

const slug = "data-analytics-course-in-chandigarh";
const photo = (n: number) => `/courses/${slug}/gallery-${n}.jpg`;

// Source: https://netmaxtech.com/data-analytics-course-in-chandigarh/
// TODO confirm with Netmax: source duration, module count, rating, project lists and marketing claims conflict.
export const dataAnalytics = {
  slug,
  status: "published",
  meta: {
    title: "Data Analytics Courses in Chandigarh | Python, SQL | Netmax",
    description: "Learn Excel, SQL, Python and dashboards for data analyst roles. Data analytics course in Chandigarh with live projects and placement support at Netmax.",
    timeRequired: "P4M2W", // TODO confirm with Netmax: FAQ says 45 days or 3 months; another page says 6 months.
    ogImage: `/courses/${slug}/og.jpg`, // TODO confirm with Netmax: replace placeholder with approved image.
  },
  card: {
    category: "AI & Data",
    title: "Data Analytics",
    durationLabel: "4.5 Months", // TODO confirm with Netmax: FAQ says 45 days or 3 months; another page says 6 months.
    modulesLabel: "11 Modules", // TODO confirm with Netmax: editorial count; source hero says 25+ and another page says 15.
    modeLabel: "Offline / Online",
    blurb: "Learn Excel, SQL, Python, Tableau and Power BI to build dashboards and work toward data analyst roles, with live projects and placement support.",
    image: `/courses/${slug}/card.jpg`, // TODO confirm with Netmax: replace placeholder with approved card image.
    imageAlt: "Data Analytics course at Netmax Technologies",
    rating: 4.8,
  },
  hero: {
    eyebrow: "Python · SQL · Tableau · Power BI · Excel",
    h1: "Data Analytics Course in Chandigarh",
    accent: "Data Analytics",
    tagline: "20+ years legacy · ISO certified · Sector 34A campus · 100% practical training", // TODO confirm with Netmax: 20+ years follows site's since-2001 claim.
    intro: [
      "Master the skills to turn data into actionable insights. Learn data visualisation and statistical analysis, and build live dashboards.",
      "Netmax Technologies offers a comprehensive Data Analytics course in Chandigarh designed to equip students with the skills and knowledge required to excel in data analytics. Our programme includes Python, MySQL, Tableau, Power BI and Advanced Excel.",
    ],
    rating: { score: 4.8, count: 868, courseSpecific: false }, // TODO confirm with Netmax: same count appears on Industrial Training; not verified as course-specific.
    rotatingRoles: ["Data Analyst", "Business Analyst", "Power BI Developer", "Power BI Data Analyst"], // TODO confirm with Netmax: FAQ names only Data Analysts.
    floatingChips: ["Python", "MySQL", "Tableau", "Power BI", "Excel", "Pandas"],
  },
  facts: [
    { icon: "layers", value: "11 modules", label: "Certification on completion" }, // TODO confirm with Netmax: source hero says 25+ modules.
    { icon: "graduation", value: "Beginner level", label: "No coding experience required" },
    { icon: "clock", value: "4.5 months", label: "1.5 hours/day class" }, // TODO confirm with Netmax: FAQ says 45 days or 3 months.
    { icon: "calendar", value: "Flexible schedule", label: "Online and offline classes available" },
    { icon: "star", value: "4.8", label: "Rated out of 5" },
  ],
  overview: {
    heading: "Industry-demand data analytics skills",
    paragraphs: ["Data analysts turn raw data into reports and dashboards that businesses can act on. To be job-ready, you need the tools that carry data from a database to a dashboard. The course combines Python programming, SQL databases, statistical analysis, visualisation in Tableau and Power BI, and Advanced Excel."], // TODO confirm with Netmax: adapted from source programme list and server-to-dashboard description.
  },
  whatYouLearn: [
    "Data collection, validation and integration methods", // TODO confirm with Netmax: partly supported by data sources, APIs and joins.
    "Data visualisation", "Data cleaning and preprocessing", "Predictive modelling: forecasting future trends",
    "Database management with SQL (MySQL)", "Business intelligence tools", "Analytical frameworks and dashboards",
    "Machine learning algorithms: regression and classification",
  ], // TODO confirm with Netmax: AI copilots, NoSQL and real-time streaming omitted because absent from syllabus.
  includesHeading: "This course includes",
  includes: [
    "73.5 hours on-demand video", // TODO confirm with Netmax: Udemy-style copy conflicts with live classes; remove if not applicable.
    "62 coding exercises", // TODO confirm with Netmax: Udemy-style copy conflicts with live classes; remove if not applicable.
    "Certificate of completion", // TODO confirm with Netmax: confirm included in live programme.
    "60 articles", // TODO confirm with Netmax: Udemy-style copy conflicts with live classes; remove if not applicable.
  ],
  description: {
    heading: "What is data analytics?",
    paragraphs: ["Data analytics is the process of analysing raw data to extract meaningful insights, trends and patterns that help in decision-making. A data analytics course equips you to work with large datasets, perform statistical analysis and use specialised tools for data visualisation and reporting."],
  },
  syllabusHeading: "Data Analytics course syllabus",
  // TODO confirm with Netmax: source syllabus is unnumbered. Eleven modules and four groups are editorial structuring. Repeated sub-headings are merged and prefixed. Seaborn has no details; Descriptive Analysis lists machine-learning topics; Excel Customizing entry is garbled; Power BI mixes career/licensing and technical topics.
  syllabus: { groups: [
    { title: "Programming & databases", modules: [
      { title: "Core basics of Python", topics: ["Installing and setting up Python and the PyCharm IDE","Variable types and input","Basic operators","Decision making","Loops, date and time","Numbers and strings","Lists, tuples and dictionaries","Built-in functions and user-defined functions","Built-in modules","File I/O","Managing directories","Exception handling","Python slicing"] },
      { title: "OOP in Python", topics: ["Classes and self","Class constructor (__init__) and destructor","Inheritance, its types and polymorphism"] },
      { title: "SQL for data analytics", topics: ["MySQL introduction","Installing the MySQL connector for Python","CRUD (create, update, read, delete)","Basic functions","All types of joins","Wildcards","Triggers","Stored procedures","Views","Indexes and constraints"] },
      { title: "Introduction to machine learning", topics: ["Regression strategies","Classification strategies"] },
      { title: "API using Python", topics: ["Basics","Best architecture","REST and Python"] },
    ]},
    { title: "Data libraries & analysis", modules: [
      { title: "Libraries for data analytics (NumPy, Pandas, Matplotlib, Seaborn)", topics: ["NumPy: array creation methods","NumPy: multi-dimensional arrays","NumPy: linear algebra","NumPy: array filtering and update methods","Pandas: DataFrame and Series","Pandas: grouping and merging","Pandas: data formatting","Pandas: Excel file handling functions","Matplotlib: line plot, scatter plot and bar graph","Matplotlib: histogram","Matplotlib: heatmaps","Matplotlib: violin plot and box plot","Seaborn"] },
      { title: "Types of data analytics: descriptive", topics: ["Data visualisation: data sampling","Data visualisation: statistical distribution analysis","Data visualisation: data cleaning","Data visualisation: handling large data sets","Data visualisation: clustering","Descriptive analysis: machine learning algorithms","Descriptive analysis: regression","Descriptive analysis: classification","Descriptive analysis: model evaluation","Descriptive analysis: encoding","Descriptive analysis: dimensionality reduction"] },
    ]},
    { title: "Visualisation: Tableau & Power BI", modules: [
      { title: "Data visualisation with Tableau", topics: [
        "Introduction to data visualisation and the power of Tableau","What data visualisation is","Comparison and benefits against reading raw numbers","Real usage examples from various business domains","Connecting to a data source","Tableau data types and data preparation","Installing Tableau Desktop","Architecture of Tableau","Interface of Tableau (layout, toolbars, data pane, analytics pane)","Connecting to Excel files, PDFs and cubes","Managing metadata and extracts","Data preparation and dealing with null values","Data joins (inner, left, right, outer) and union","Cross-database joining","Data blending, data and refresh extraction, incremental extraction","How to build an extract","Sets: marks, highlighting, sort and group, working with sets","Creating and editing sets, IN/OUT, set hierarchies","Constant sets, computed sets, bins","Filters: creating parameters and using them in calculations","Parameters with filters","Column selection parameters","Chart selection parameters","Parameters in the filter session","Parameters in calculated fields","Parameters in reference lines","Charts: dual-axis graphs, histograms (single and dual axes)","Charts: box plot, Pareto chart, motion chart, funnel chart","Charts: waterfall chart, tree map, heat map, market basket analysis","Charts: Show Me chart types (text table, highlighted table, pie chart, bar chart, line chart)","Charts: bubble chart, bullet chart, scatter chart","Charts: maps","Hands-on lab and assignment"
      ]},
      { title: "Data visualisation with Power BI", topics: [
        "Power BI job roles in real time (data analyst, business analyst, Power BI developer, Power BI for data scientists)","Comparing MSBI and Power BI","Comparing Tableau and Power BI","Types of reports in the real world: interactive and paginated, analytical and mobile reports","Data source types in Power BI","Power BI licensing plans","Lab plan","Dev and prod environments","Basics of charts: stacked and clustered charts","Line, area and bar charts","100% stacked bar and column charts","Map visuals: tree, filled, bubble","Cards, funnel, table, matrix","Scatter chart: play axis, labels","Series clusters and selections","Waterfall chart and ArcGIS maps","DAX: connection with CSV","DAX: AVERAGEX and AVERAGE","DAX: KEEPFILTERS and CALCULATE","DAX: COUNTROWS, RELATED, DIVIDE","DAX: PARALLELPERIOD, DATEADD","DAX: CALCULATE and PREVIOUSMONTH","DAX: USERELATIONSHIP and variables","DAX: TOTALYTD, TOTALQTD","DAX: conditions and IF..ELSE","DAX: SELECTEDVALUE, FORMAT","DAX: SUM and DATEDIFF examples","DAX: TODAY, DATE, DAY","Getting data from MySQL into Power BI","Azure and cloud computing concepts with Power BI"
      ]},
    ]},
    { title: "Excel & pivot tables", modules: [
      { title: "Advanced Excel", topics: [
        "Overview of the screen, navigation and basic spreadsheet concepts","Selection techniques","Shortcut keys","Date, IF, DATEADD, MONTH, WEEKDAY", // TODO confirm with Netmax: source Customizing Excel entry is garbled.
        "Formatting dates","Custom and special formats","Formatting cells: number formats, fonts, alignment, borders","Basic conditional formatting","SUMIF, SUMIFS, COUNTIF, COUNTIFS","AVERAGEIF, AVERAGEIFS","Nested IF and IF-ELSE statements","AND, OR, NOT","Paste formulas and paste formats","Data validation","Transpose tables","Filtering on text, numbers and colours","Sorting options","Advanced filters on 15–20 different criteria","Goal Seek analysis","Prediction analysis","Data tables (PMT function)","Solver tool","VLOOKUP and HLOOKUP","INDEX and MATCH","Creating a smooth user interface using lookups","Nested VLOOKUP","Reverse lookup using CHOOSE","Worksheet linking using INDIRECT","VLOOKUP with a helper column"
      ]},
      { title: "Pivot tables and array formulas", topics: ["Creating simple pivot tables","Basic and advanced value field settings","Classic pivot table","Choosing fields","Filtering pivot tables","Modifying pivot table data","Grouping by numbers and dates","Calculated fields and calculated items","Array formulas: what they are and how they are used","Basic array examples (Ctrl+Shift+Enter)","Arrays with IF, LEN and MID","Arrays with lookup functions","Advanced use of array formulas"] },
    ]},
  ]},
  projectsHeading: { heading: "Projects you build" },
  projects: [
    { title: "Stock Price Prediction" },{ title: "Flipkart Reviews Sentiment Analysis" },
    { title: "Cryptocurrency Price Prediction for the next 30 days" },{ title: "Apple Stock Price Prediction" },
    { title: "Insurance Prediction" },{ title: "Worldwide Billionaires Analysis" },
    { title: "Unemployment Analysis" },{ title: "Car Price Prediction Model" },
  ], // TODO confirm with Netmax: source description lists five different projects; confirm current list and depth.
  tools: { heading: "Tools covered in the Data Analytics course", groups: [
    { label: "Core tools", items: [{name:"Python",icon:"python"},{name:"MySQL",icon:"mysql"},{name:"Tableau",icon:"api"},{name:"Power BI",icon:"api"},{name:"Advanced Excel",icon:"api"}] },
    { label: "Python libraries", items: [{name:"NumPy",icon:"numpy"},{name:"Pandas",icon:"pandas"},{name:"Matplotlib",icon:"matplotlib"},{name:"Seaborn",icon:"matplotlib"}] },
  ]}, // TODO confirm with Netmax: editorial grouping; neutral icons used for Tableau, Power BI, Excel and Seaborn.
  features: ["Latest syllabus","Free study material","Live web hosting","100% practicals","Certificate of completion","Working on live projects","Interview preparation","ISO certified facility"], // TODO confirm with Netmax: Live web hosting may not apply.
  whyChoose: {
    heading: "Why choose Netmax for the Data Analytics course in Chandigarh",
    subheading: "Here is what you get with the Netmax Data Analytics course.",
    items: [
      {icon:"mentor",title:"Professional trainers",text:"Learn from trainers who are working professionals with years of experience in the field."},
      {icon:"award",title:"Certificate of completion",text:"Receive a Netmax certificate after you complete the course successfully."},
      {icon:"calendar",title:"Online and classroom",text:"Pick the format that suits you: in-person or online classes."},
      {icon:"code",title:"100% practical training",text:"Practise on your own screen: every topic comes with hands-on work and projects."},
      {icon:"refresh",title:"Industry tools",text:"Work with Python, SQL, Tableau, Power BI and Advanced Excel."},
      {icon:"wallet",title:"Clear fees",text:"Call us for the latest fee. We occasionally offer discounts, and you can try a free demo first."},
      {icon:"live",title:"One-to-one support",text:"Talk to your teachers and fellow students in one-to-one mentorship sessions."},
      {icon:"briefcase",title:"Career support",text:"Resume help, LinkedIn and profile optimisation, interview readiness training and placement support."},
    ],
  }, // TODO confirm with Netmax: rewritten because source block contains Agentic AI template copy.
  whoIsFor: { heading: "", items: [], trial: { heading: "", text: "" } }, // Shared Audience component skips empty items; no audience section exists in source.
  careerAssistance: {
    heading: "Career assistance: your future, our mission",
    items: ["100% placement support","Professional resume help","LinkedIn & profile optimisation","Interview readiness training"],
    text: "After completing the Data Analytics course, Netmax offers dedicated placement support. We have tie-ups with many companies in the Tricity.",
  }, // TODO confirm with Netmax: verify 100% wording; it must not imply a guaranteed job.
  certification: {
    heading: "Data Analytics certification",
    benefits: [
      {title:"Certify your skills",text:"Your Netmax industry-oriented certificate validates the practical skills you gained during training."},
      {title:"Stand out from the competition",text:"Add your Netmax certificate to your resume and LinkedIn profile to stay ahead of the competition."},
      {title:"Advance in your career",text:"Share your certificate with employers to highlight your capabilities and job-ready skills."},
    ],
    image: `/courses/${slug}/certificate.jpg`, // TODO confirm with Netmax: replace placeholder with approved certificate image.
  },
  outcomes: {
    heading: "Jobs after completing the Data Analytics course, and what they pay",
    roles: [{title:"Data Analyst",salary:"₹7,19,226 per year (average)"}], // TODO confirm with Netmax: verify current Glassdoor data; drop salary if not verifiable.
    rolesNote: "This average comes from Glassdoor, based on 9 salaries submitted anonymously by Data Analysts in Chandigarh. It is a market figure, not what Netmax graduates earn. Where you land depends on your skills, your portfolio and how well you do in interviews.",
  }, // TODO confirm with Netmax: additional cash-compensation range omitted due to ambiguity.
  galleryHeading: "Life at Netmax",
  gallery: [
    {src:photo(1),alt:"TiEcon Best Professional Team at Hackathon award"},
    {src:photo(2),alt:"Seminar workspace with students"},
    {src:photo(3),alt:"TiEcon corporate event training session"},
    {src:photo(4),alt:"Java and Angular batch (6 weeks and 6 months industrial training)"},
    {src:photo(5),alt:"Teacher’s Day celebration at Netmax Technologies"},
    {src:photo(6),alt:"Python training lab group (6-week training)"},
    {src:photo(7),alt:"Tech seminar event"},
    {src:photo(8),alt:"Live conference seminar attendance"},
    {src:photo(9),alt:"Data science training lab"},
    {src:photo(10),alt:"Basic computer training programme"},
    {src:photo(11),alt:"Data science certification completion"},
    {src:photo(12),alt:"Java training certification"},
  ], // TODO confirm with Netmax: replace generic photos with Data Analytics class images; confirm TiEcon spelling.
  faqs: [
    {category:"General Information",question:"What is the duration of the Data Analytics course?",answer:"The course is available as a 45-day batch and as a 3-month batch, with 1.5 hours of classroom training and 1.5 hours of practical assignments each day."}, // TODO confirm with Netmax: conflicts with 4.5-month hero and 6-month listing elsewhere.
    {category:"General Information",question:"What are the prerequisites for enrolling in the Data Analytics course?",answer:"There are no particular requirements. A basic understanding of computers and the internet is helpful."},
    {category:"General Information",question:"Is the course available online, or do I need to attend classes in person?",answer:"We provide classes both in person and online. You can choose the format that suits you best."},
    {category:"Curriculum and Learning Outcomes",question:"What topics are covered in the Data Analytics course?",answer:"The course covers Python, SQL (MySQL), an introduction to machine learning, APIs, NumPy, Pandas and Matplotlib, Tableau, Power BI with DAX, Advanced Excel and pivot tables. The syllabus section above lists every topic."}, // TODO confirm with Netmax: answer written from syllabus.
    {category:"Curriculum and Learning Outcomes",question:"Will I receive a certificate after completing the course?",answer:"Yes. You receive a certificate from our institute after you complete the course successfully."},
    {category:"Curriculum and Learning Outcomes",question:"What practical experience will I gain during the course?",answer:"You gain hands-on experience with data tools through case studies, projects and assignments."}, // TODO confirm with Netmax: source wording corrected from web-design boilerplate.
    {category:"Instructors and Support",question:"Who are the instructors for the course?",answer:"Our trainers are working professionals with years of experience in the field. They bring practical knowledge and real-world insights to the classroom."},
    {category:"Instructors and Support",question:"What kind of support will I receive during the course?",answer:"You can talk to your teachers and fellow students in one-to-one mentorship sessions."},
    {category:"Enrollment and Admission",question:"How do I enrol in the Data Analytics course?",answer:"Complete the online registration form on our website, or visit our Sector 34A campus to register in person."},
    {category:"Enrollment and Admission",question:"What is the admission process?",answer:"You complete an application, attend a short interview and pay the course fee."}, // TODO confirm with Netmax: verify interview step.
    {category:"Enrollment and Admission",question:"Are there any scholarships or discounts available?",answer:"We occasionally offer discounts. To learn more, please contact our admissions office."}, // TODO confirm with Netmax: source mentions discounts but no named scholarship.
    {category:"Post-Course Opportunities",question:"Do you provide career support?",answer:"Yes. We help with resume building, interview preparation and job placement assistance."},
    {category:"Post-Course Opportunities",question:"What kind of job roles can I expect after completing the course?",answer:"After the course you can pursue roles such as Data Analyst."}, // TODO confirm with Netmax: Power BI module also names Business Analyst and Power BI Developer.
    {category:"Post-Course Opportunities",question:"Do you provide job placement assistance?",answer:"Yes. We offer job placement assistance through our network of industry partners."},
  ],
  faqHeading: "Data Analytics course: frequently asked questions",
  showReviews: false, // TODO ask Netmax for real student reviews; source widget is empty.
  showPlacementLogos: false,
  related: ["php-training-in-chandigarh","machine-learning-artificial-intelligence-course-in-chandigarh","python-training-in-chandigarh","devops-certification-training-course-in-chandigarh","full-stack-web-developer-training-in-chandigarh","cyber-security-training-course-in-chandigarh","data-science-training-in-chandigarh","business-analytics-course-in-chandigarh","mysql-training-chandigarh"], // TODO confirm with Netmax: last three are editorial fill; unpublished courses are automatically hidden.
  downloads: { syllabusPdf: "/downloads/data-analytics-syllabus.pdf", interviewQuestionsPdf: "/downloads/data-analytics-interview-questions.pdf" },
  contact: { phone: "+918699644644", callLabel: "Call 8699644644" }, // TODO confirm with Netmax: source advisor number conflicts with shared site number.
} satisfies Course;
