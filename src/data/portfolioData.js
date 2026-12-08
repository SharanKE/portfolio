export const STATIONS = [
  {
    id: 'hero',
    label: '01 · Overview',
    shortLabel: 'Overview',
    camPos: [0.3, 0.35, 6.2],
    lookAt: [1.15, 0, 0],
    mobileCamPos: [0, 0.85, 7.2],
    mobileLookAt: [0, -0.25, 0],
  },
  {
    id: 'about',
    label: '02 · About',
    shortLabel: 'About',
    camPos: [-0.25, -5.55, 5.2],
    lookAt: [-1.05, -5.8, -1.0],
    mobileCamPos: [0, -5.1, 6.6],
    mobileLookAt: [0, -5.85, -1.0],
  },
  {
    id: 'skills',
    label: '03 · Skills',
    shortLabel: 'Skills',
    camPos: [0.35, -11.2, 5.8],
    lookAt: [1.2, -11.6, -0.5],
    mobileCamPos: [0, -10.8, 7.0],
    mobileLookAt: [0, -11.6, -0.5],
  },
  {
    id: 'projects',
    label: '04 · Projects',
    shortLabel: 'Projects',
    camPos: [-0.35, -17.05, 5.9],
    lookAt: [-1.15, -17.6, -0.8],
    mobileCamPos: [0, -16.5, 7.1],
    mobileLookAt: [0, -17.6, -0.8],
  },
  {
    id: 'experience',
    label: '05 · Education',
    shortLabel: 'Education',
    camPos: [0.35, -23.1, 5.6],
    lookAt: [1.15, -23.4, -0.6],
    mobileCamPos: [0, -22.6, 6.8],
    mobileLookAt: [0, -23.4, -0.6],
  },
  {
    id: 'contact',
    label: '06 · Contact',
    shortLabel: 'Contact',
    camPos: [-0.25, -28.9, 5.4],
    lookAt: [-1.05, -29.2, -0.5],
    mobileCamPos: [0, -28.4, 6.6],
    mobileLookAt: [0, -29.2, -0.5],
  },
];

export const PROFILE = {
  name: 'Sharan K E',
  brand: 'sharan.dev',
  roleHeadline: 'Software Developer & Full-Stack Engineer',
  roles: [
    'Software Developer & Full-Stack Engineer',
    'Architect of VetAI 360 (IoT + AI Platform)',
    'React · Node.js · Python Flask Developer',
    'B.E. Computer Science Undergraduate (2027)',
  ],
  location: 'Karnataka, India',
  email: 'sharanke252@gmail.com',
  phoneDisplay: '+91 63630 80581',
  phoneHref: 'tel:+916363080581',
  githubUrl: 'https://github.com/SharanKE',
  linkedinUrl: 'https://www.linkedin.com/in/sharan-k-e-086068296/',
  vetaiRepoUrl: 'https://github.com/SharanKE/VetAI360',
  college: 'PES Institute of Technology and Management, Shivamogga',
  stats: [
    { value: '3', label: 'Shipped Projects' },
    { value: '4-Tier', label: 'AI + IoT Architecture' },
    { value: '2027', label: 'B.E. CSE Graduation' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & Spatial UI',
    tag: 'client/',
    color: '#6344f5',
    items: [
      { name: 'React 18', detail: 'SPA / Hooks' },
      { name: 'Three.js & R3F', detail: '3D WebGL' },
      { name: 'JavaScript (ES6+)', detail: 'Async / DOM' },
      { name: 'Tailwind CSS', detail: 'Design Systems' },
      { name: 'HTML5 & CSS3', detail: 'Grid / Semantics' },
      { name: 'Recharts & Leaflet', detail: 'Charts / GIS' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Real-Time',
    tag: 'server/',
    color: '#0ea5e9',
    items: [
      { name: 'Node.js', detail: 'Runtime' },
      { name: 'Express.js', detail: 'REST Gateway' },
      { name: 'Socket.IO', detail: 'WebSockets' },
      { name: 'Python Flask', detail: 'ML Microservices' },
      { name: 'PHP', detail: 'Server Scripting' },
      { name: 'JWT & OAuth2', detail: 'RBAC Auth' },
    ],
  },
  {
    id: 'ai',
    title: 'Applied AI, ML & Cloud',
    tag: 'ml-service/',
    color: '#10b981',
    items: [
      { name: 'Python', detail: 'ML & Pipelines' },
      { name: 'Scikit-learn', detail: 'Random Forest' },
      { name: 'TensorFlow / Keras', detail: 'CNN Vision' },
      { name: 'Gemini Vision API', detail: 'Multimodal AI' },
      { name: 'AWS Academy', detail: 'GenAI Foundations' },
    ],
  },
  {
    id: 'infra',
    title: 'Databases & CS Core',
    tag: 'infra/',
    color: '#f59e0b',
    items: [
      { name: 'MongoDB & Mongoose', detail: 'NoSQL' },
      { name: 'MySQL & SQLite', detail: 'Relational' },
      { name: 'Docker Compose', detail: 'Containers' },
      { name: 'Git & GitHub', detail: 'Version Control' },
      { name: 'C Programming', detail: 'Systems' },
      { name: 'DSA', detail: 'Core Algorithms' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'vetai360',
    badge: 'Flagship · Phase-II Capstone',
    eyebrow: '4-Tier Cyber-Physical AI & IoT Platform',
    title: 'VetAI 360 — Smart Veterinary Healthcare System',
    summary:
      'An integrated platform bridging rural livestock farmers and veterinarians with continuous IoT vitals streaming, dual-stage AI disease screening, GIS clinic navigation, and encrypted WebRTC telemedicine.',
    highlights: [
      'Real-time livestock biometric telemetry (temperature, heart rate, rumination, activity) streamed via Socket.IO with threshold alerting and Recharts visualizations.',
      'Python Flask ML microservice hosting a RandomForest symptom predictor and dual-stage CNN lesion classifier with a non-animal gatekeeper filter and Gemini Vision failover.',
      'Role-based Farmer/Vet/Admin portals, Google Maps & Leaflet clinic routing, automated vaccination cron reminders, and Jitsi/WebRTC video consultations.',
    ],
    tags: [
      'React 18',
      'Node.js & Express',
      'Socket.IO',
      'Python Flask',
      'TensorFlow / Scikit-learn',
      'SQLite & MongoDB',
      'Docker',
    ],
    repoUrl: 'https://github.com/SharanKE/VetAI360',
    hasModal: true,
    tiers: [
      {
        title: '01. Presentation & Edge UX',
        color: '#6344f5',
        bullets: [
          'React 18 + Vite + Tailwind CSS dashboards for Farmer, Vet, and Admin roles.',
          'Recharts live biometric graphs alongside Leaflet / Google Maps clinic locator.',
          'Jitsi Meet / WebRTC consultation rooms with persisted live chat.',
        ],
      },
      {
        title: '02. API Gateway & Real-Time',
        color: '#0ea5e9',
        bullets: [
          'Node.js & Express REST API with JWT RBAC and Google OAuth2 sign-in.',
          'Socket.IO streaming for simulated / ESP32 collar telemetry & alerts.',
          'Automated daily vaccination due/overdue tracking via node-cron.',
        ],
      },
      {
        title: '03. Dual-Stage AI / ML Service',
        color: '#10b981',
        bullets: [
          'Scikit-learn RandomForest symptom classifier trained across livestock profiles.',
          'Gatekeeper filter rejecting non-animal images prior to CNN lesion screening.',
          'Google Gemini Vision failover and deterministic rule-matrix fallback.',
        ],
      },
      {
        title: '04. Hybrid Storage & Deploy',
        color: '#f59e0b',
        bullets: [
          'Zero-setup embedded SQLite for offline-friendly local demos.',
          'MongoDB Atlas + Mongoose cloud switch via environment config.',
          'Docker Compose multi-service orchestration & Render deployment setup.',
        ],
      },
    ],
  },
  {
    id: 'pharmaflow',
    badge: 'Full-Stack Web App',
    eyebrow: 'Healthcare & Inventory Operations',
    title: 'Pharma Flow',
    summary:
      'A role-based pharmacy management application built to streamline medicine inventory control, customer billing, supplier procurement, and proactive expiry monitoring.',
    highlights: [
      'Tracks batch-level medicine inventory with automated low-stock and near-expiry alerts to minimize wastage.',
      'Combines structured customer billing with supplier order management backed by MongoDB.',
    ],
    tags: ['React.js', 'HTML5', 'CSS3', 'MongoDB'],
    repoUrl: null,
    hasModal: false,
  },
  {
    id: 'qr-attendance',
    badge: 'Web Automation',
    eyebrow: 'Campus Utility System',
    title: 'QR Code-Based Attendance System',
    summary:
      'A lightweight QR-driven attendance web system enabling instant browser-based scanning, validation, and automated relational record keeping.',
    highlights: [
      'Instant camera QR scanning verifies student tokens and prevents duplicate roll-call submissions.',
      'Stores timestamped session logs in MySQL for clean auditing and attendance reporting.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    repoUrl: null,
    hasModal: false,
  },
];

export const EDUCATION = [
  {
    tag: 'B.E.',
    period: '2023 — 2027 · CGPA: 6.5',
    title: 'Computer Science & Engineering',
    org: 'PES Institute of Technology and Management, Shivamogga',
    note: 'Core coursework in Data Structures, Algorithms, DBMS, Operating Systems, and Software Engineering; Phase-II Capstone: VetAI 360.',
  },
  {
    tag: 'PUC',
    period: 'Score: 80%',
    title: 'Pre-University Course',
    org: 'SRS PU College, Chitradurga',
    note: null,
  },
  {
    tag: 'SSLC',
    period: 'Score: 91%',
    title: 'High School',
    org: 'Kuvempu English Medium School, Challakere',
    note: null,
  },
];

export const CERTIFICATIONS = [
  {
    issuer: 'AWS Academy Graduate',
    year: '2025',
    title: 'Generative AI Foundations',
    note: 'Foundation models, prompt design, LLM application patterns, and responsible AI fundamentals.',
  },
  {
    issuer: 'Forage Virtual Experience',
    year: 'Nov 2025',
    title: 'Cybersecurity Analyst Job Simulation',
    note: 'Hands-on IAM review, threat evaluation, and security incident analysis workflows.',
  },
  {
    issuer: 'PESITM Workshop',
    year: '2024',
    title: 'Git for Software Version Control',
    note: 'Branching strategies, merge conflict resolution, and collaborative repository maintenance.',
  },
];
