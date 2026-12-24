export const productsPage = {
  metadata: {
    title: 'Industrial Automation & IoT Solutions | Netmax',
    description: 'AI-powered Industrial Automation & IIoT solutions including Poka-Yoke, Pick-to-Light, Digital SOP & Quality Gate systems for smart factories.',
    // TODO confirm with Netmax: copied from the live page; rehost before the old WordPress site is retired
    image: 'https://netmaxtech.com/wp-content/uploads/2024/03/clients1.jpg',
  },
  hero: {
    eyebrow: '✦ IoT and Industrial Automation Since 2001',
    title: 'IoT solutions for industrial automation: Industry 4.0.',
    intro: 'Netmax Technologies, an Industrial IoT provider in India, delivers AI-powered industrial automation and IoT systems that help manufacturers move to smart, connected factories.',
    supporting: 'We focus on factory automation and Industry 4.0 integration: intelligent systems that boost productivity, quality and efficiency across shop floors.',
    // TODO confirm with Netmax: ISO certificate and scope before adding an ISO claim
    pills: ['Since 2001', 'Industry 4.0 ready', 'Software-first IIoT'],
  },
  trust: {
    title: 'Where Netmax works.',
    // TODO confirm with Netmax: permission to name these organisations; the source gives no case studies or logos
    intro: 'Netmax serves industrial hubs across India (Noida, Chandigarh, Gurugram) and has worked with organisations including Tech Mahindra, Escorts and Swaraj, enabling smart factory systems and real-time production monitoring. CNH is a partner in Holland.',
    more: 'We integrate with existing equipment and ERP/MES platforms to streamline data flow and decision-making. From government R&D labs (CSIO, TBRL) to global OEMs, customers rely on Netmax to modernise production lines with digital poka-yoke and pick-to-light solutions.',
    names: ['Tech Mahindra', 'Escorts', 'Swaraj', 'CNH', 'CSIO', 'TBRL (DRDO)'],
    // TODO confirm with Netmax: the source lists these three as industrial hubs, not explicitly as offices
    stats: [{text:'Since 2001', value:0, label:'IoT and industrial automation'}, {text:'', value:3, label:'offices: Noida, Chandigarh, Gurugram'}],
  },
  insights: {
    title: 'IoT transforming Industries 4.0.',
    intro: 'See how IoT and Industry 4.0 are reshaping manufacturing through our curated video playlist: case studies and expert talks showing how sensor networks, cloud analytics and AI-driven automation improve efficiency, quality and sustainability.',
    industries: ['Automotive and OEM manufacturing', 'Heavy engineering and fabrication units', 'Electronics and precision manufacturing', 'FMCG and packaging industries', 'Energy-intensive manufacturing plants', 'R&D and government research organisations'],
    // TODO ask Netmax for a real demo video: add playlist titles here
    videos: [] as string[],
    videoId: '' as string,
  },
  // TODO ask Netmax for real product photos for all six products
  offerings: {
    title: 'Learn more about IoT industrial automation solutions.',
    intro: "Netmax's industrial IoT applications solve critical manufacturing challenges.",
    items: [
      { title: 'Digital Pick-to-Light – Pick Blinking Item System', description: 'LED-guided indicators highlight the exact bin or item to pick during assembly or kitting. When an order is triggered, the correct location blinks automatically, guiding operators visually and eliminating selection errors. Fewer picking mistakes, better assembly accuracy, faster lines.', chips: ['LED-guided', 'Guided picking', 'Faster line speed'], status: 'Bin A12 · Ready to pick' },
      { title: 'Digital SOP – OGS (Operator Guidance System)', description: 'Real-time, task-based instructions to operators on tablets or industrial displays. Guides each step and confirms completion before moving ahead, for consistent process compliance, less dependence on supervisors and paperless manufacturing.', chips: ['Step-by-step', 'Compliance', 'Paperless'], status: 'Step 03 · In progress' },
      { title: 'Digital Quality Gate – IIoT Cloud-Based System', description: 'An intelligent checkpoint between manufacturing stages. Inspection results are captured automatically and uploaded to a cloud IIoT platform. Only components that meet defined quality parameters proceed, giving error-free handoffs, full audit traceability and compliance with modern quality standards.', chips: ['Auto capture', 'Cloud IIoT', 'Audit trail'], status: 'Quality gate · PASS' },
      { title: 'Digital Poka-Yoke System', description: 'An IoT-based system connecting multiple sensors and devices to a centralised platform for real-time monitoring and control. Every operation is validated digitally and deviations are flagged instantly on dashboards, with traceability, analytics and remote visibility, and helps catch deviations as they happen.', chips: ['Real-time', 'Traceability', 'Deviation alerts'], status: 'Sensors · Connected' },
      { title: 'Kit Call System with RFID', description: 'RFID-based material replenishment that detects kit usage in real time. When inventory hits a preset threshold it triggers a replenishment signal automatically. Uninterrupted production flow, no stockouts, better material handling across assembly lines.', chips: ['RFID', 'Auto-replenish', 'No stockouts'], status: 'Replenishment · Requested' },
      { title: 'Air Leak Tester App', description: 'IoT-enabled sensors detect compressed-air leaks in real time. Leak data, test results and timestamps are logged to a digital dashboard for quick identification and resolution, reducing energy loss and operating costs, speeding decisions and improving plant safety.', chips: ['Live detection', 'Digital logs', 'Lower energy cost'], status: 'Air leak test · 0.02 bar' },
    ],
  },
  demo: { title: 'See our automation systems in action.', intro: "Watch live demos and walkthroughs of how Netmax's AI-driven sensors and vision systems work together on the factory floor: production monitoring, vision inspection and predictive analytics running in real time.", videoId: '' as string }, // TODO ask Netmax for a real demo video
  engineering: { title: 'Product design and development.', intro: 'Netmax has delivered engineering projects for government R&D labs and industry.', projects: ['Bullet Velocity Measurement (CSIO) and Shadowgraphy for TBRL (DRDO).', 'IIoT sensors, smart energy meters, CNC/PLC digitisation and machine-learning-based sensors.'], chips: ['Industry 4.0', 'Computer Vision', 'Smart City Solutions', 'IIoT Sensors', 'Smart Energy Meters', 'CNC/PLC Digitisation', 'ML Sensors'] },
  features: { title: 'Features of IoT automation in industry.', items: [
    {title:'Real-Time Factory Visibility', text:'IIoT dashboards display live KPIs and alerts from the shop floor. Edge computing and on-site analytics let factories analyse data the moment it’s collected, essential for timely quality control and decisions.'},
    {title:'Scalable Multi-Line Integration', text:'Built to scale. Standardised IIoT frameworks make it easy to roll out identical setups across multiple lines and plants, with consistency and fast deployment.'},
    {title:'Cloud & IIoT Connected Devices', text:'All equipment connects securely to an industrial cloud platform. Standard IIoT protocols (MQTT, OPC UA, etc.) integrate devices and legacy machines for seamless data exchange.'},
    {title:'Mobile Monitoring Support', text:'Responsive web and mobile apps let supervisors monitor operations from anywhere, with live dashboards and remote controls.'},
    {title:'Smart Dashboards & Alerts', text:'Customisable dashboards show OEE, yield and cycle time at a glance. Tiered alerts (email/SMS/app) notify managers of anomalies or downtime in real time.'},
    {title:'Paperless Digital SOPs', text:'Interactive digital work instructions replace paper forms. Operators follow guided workflows on tablets, ensuring compliance and fewer errors in critical processes.'},
  ]},
  awards: {
    title: 'Award-winning innovation.', intro: 'Awarded by The Times of India for the best innovative project idea. Our director, Mr Jagdeep Singh, developed an AI-based smart camera for parking and traffic lights.',
    items: [
      {title:'Times of India Innovation Awards', points:['Best Innovative Project Idea', 'A product developed and delivered at Senworx Labs', 'ML & AI-based camera system for security, traffic control and surveillance']},
      {title:'Best Professional Team at Hackathon (TiEcon 2018)', points:['Best Innovative Team, Professional category', 'Cash award and memento presented by Mr Manpreet Singh Badal, Finance Minister of Punjab', 'Hi-tech image-recognition system for blacklisted vehicles using camera feeds']},
    ],
  },
  benefits: {title:'IoT automation cloud solutions: key benefits.', items:['Increased operational efficiency', 'Smart IoT manufacturing enablement', 'Reduced operational and energy costs', 'Enhanced process optimisation', 'Real-time data collection', 'Faster, data-driven decision-making', 'Reduced machine downtime', 'Improved product quality and consistency', 'Centralised monitoring across plants']},
  process: {title:'Our consultation approach.', intro:'From your challenge to a connected solution, we work with you at every step.', steps:[{title:'Understand',text:'Tell us about your factory, process, and the challenges you want to solve.'},{title:'Design',text:'Explore the right combination of AI, IIoT, and cloud technology for your needs.'},{title:'Implement',text:'Bring the solution to the factory floor and connect your workflows.'},{title:'Improve',text:'Use real-time visibility to identify opportunities for improvement.'}]},
  faq: {title:'Questions? Let’s talk automation.',items:[
    {question:'What is the first step to working with Netmax?',answer:'The first step is a technical consultation, where we understand your process challenges, assess existing infrastructure, identify quick-win automation opportunities and propose a pilot roadmap. No pressure. No generic pitch. Just clarity, in a human-friendly environment.'},
    {question:'What kind of industries can use Netmax’s IoT automation?',answer:'Netmax solutions serve a wide range of manufacturing sectors, from heavy industries (automotive, steel, mining) to precision manufacturing (electronics, pharmaceuticals). Any plant that needs real-time production monitoring, quality control or factory automation can benefit.'},
    {question:'Are you a hardware automation company or a software IoT partner?',answer:'We are a software-first IoT automation partner. Our core expertise is IIoT platforms, cloud systems, AI/ML models and data analytics. We integrate with existing PLCs, sensors, cameras and machines rather than replacing them.'},
    {question:'Can your solutions work across multiple plants and locations?',answer:'Yes. Our architecture is multi-plant and multi-line ready. A single cloud dashboard can monitor operations across factories, cities or regions with standardised KPIs and role-based access.'},
    {question:'What kind of data do your systems capture?',answer:'Netmax Technologies captures machine status and cycle data, production counts and quality metrics, vision inspection results, operator inputs and SOP confirmations, and environmental and process parameters. All data is structured for real-time and historical analysis.'},
    // TODO confirm with Netmax: AI/ML capabilities
    {question:'How does AI and machine learning fit into your solutions?',answer:'AI and ML are used for pattern detection in production data, predictive maintenance models, quality trend analysis and anomaly detection before failures occur. This helps teams move from reactive to predictive decision-making.'},
    // TODO confirm with Netmax: edge latency
    {question:'Is real-time visibility truly live or delayed?',answer:'Our systems support edge computing, meaning data is processed near the machine first, then synced to the cloud. This ensures low-latency alerts and immediate visibility for critical events.'},
    // TODO confirm with Netmax: remote access security
    {question:'Can managers access dashboards remotely?',answer:'Yes. Our platforms support web and mobile access, allowing supervisors and leadership to monitor KPIs, alerts and reports from anywhere without compromising security.'},
    {question:'How customisable are your dashboards?',answer:'Dashboards are fully customisable: OEE, yield, downtime and cycle time; line-level, plant-level and enterprise views; and role-specific layouts for operators, managers and leadership. No generic dashboards. Everything aligns with business goals.'},
    {question:'Do you support paperless operations and digital SOPs?',answer:'Yes. We implement digital SOPs, operator guidance systems and electronic checklists, reducing paperwork and improving compliance and traceability.'},
    {question:'Do you provide post-deployment support and optimisation?',answer:'Yes. We support system monitoring, model tuning, dashboard optimisation and continuous improvement based on new data. Automation is not one-time; it evolves with operations.'},
    {question:'Can I see a product demo?',answer:'Call our automation team to discuss a demonstration and the right solution for your requirements.'},
    {question:'How do I discuss a solution for my factory?',answer:'Call our automation team at +91 8699 644 644 to discuss your process and requirements.'},
  ]},
  contact: {title:'Let’s build a smarter factory.',description:'Tell us about your challenges and explore how intelligent automation can help.',note:'Online enquiries are currently unavailable. Please call our automation team instead.'},
} as const
