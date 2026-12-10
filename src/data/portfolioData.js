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
    'React · TypeScript · Node.js · Flask Developer',
    'B.E. Computer Engineering Undergraduate (2027)',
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
    { value: '2027', label: 'B.E. CE Graduation' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & Spatial UI',
    tag: 'client/',
    color: '#6344f5',
    items: [
      { name: 'React & TypeScript', detail: 'SPA / Hooks' },
      { name: 'Three.js & R3F', detail: '3D WebGL' },
      { name: 'JavaScript (ES6+)', detail: 'Async / DOM' },
      { name: 'Tailwind CSS', detail: 'Design Systems' },
      { name: 'HTML5 & CSS3', detail: 'Grid / PWA' },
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
    badge: 'Full-Stack & Offline PWA',
    eyebrow: 'Clinic & Dispensary Inventory Platform',
    title: 'PharmaFlow — Medicine Inventory & Expiry Tracker',
    summary:
      'A full-stack medicine inventory and clinic dispensary platform built to eliminate stockouts and expired medicine wastage through real-time stock thresholds, expiry countdowns, supplier import pipelines, and offline PWA support.',
    highlights: [
      'Real-time stock & expiry engine with color-coded alerts (In-Stock, Low, Critical, Expired), exact expiry countdowns, live search/filtering, and CSV inventory exports.',
      'Secured Node.js + Express REST API (/api/auth, /api/medicines, /api/medicines/stats) using JWT stateless sessions, bcryptjs hashing, and express-validator.',
      'MongoDB + Mongoose schemas with compound indexes (user + name, user + expiry), XLSX supplier bulk import scripts, and auto-generated procurement reorder lists.',
    ],
    tags: [
      'Node.js & Express',
      'MongoDB & Mongoose',
      'JWT & bcrypt',
      'HTML5 / CSS3 / JS',
      'Offline PWA',
      'XLSX Import',
      'Docker',
    ],
    repoUrl: 'https://github.com/SharanKE/pharma',
    hasModal: true,
    tiers: [
      {
        title: '01. Client Dashboard & Offline PWA',
        color: '#6344f5',
        bullets: [
          'Multi-page web client (register, login, live inventory dashboard) with responsive layout.',
          'Color-coded stock status indicators, exact days-to-expiry countdowns, and search/filter controls.',
          'Offline-capable Progressive Web App (PWA) workflow plus 1-click CSV export.',
        ],
      },
      {
        title: '02. Express REST API & Security',
        color: '#0ea5e9',
        bullets: [
          'Modular Express routes for authentication (/api/auth/*) and medicines (/api/medicines/*).',
          'Stateless JWT bearer authentication paired with bcryptjs password salting & hashing.',
          'Strict server-side request validation via express-validator and configured CORS isolation.',
        ],
      },
      {
        title: '03. MongoDB Schema & Indexing',
        color: '#10b981',
        bullets: [
          'Mongoose models for Users (clinic metadata & roles) and Medicines (batch, unit, threshold, supplier).',
          'Compound indexes on (user + name) and (user + expiry) for fast lookup and expiry queries.',
          'Automated seed script (seed.js) populating sample clinics and 15 multi-status medicine batches.',
        ],
      },
      {
        title: '04. Supplier Alerts & Deployment',
        color: '#f59e0b',
        bullets: [
          'Excel (.xlsx) supplier ingestion pipeline via scripts/importSuppliers.js.',
          'Dedicated supplierAlertService generating automatic procurement reorder lists for critical/expired stock.',
          'Docker Compose MongoDB setup plus optional in-memory demo mode for zero-setup previews.',
        ],
      },
    ],
  },
  {
    id: 'qr-attendance',
    badge: 'Role-Based React + TypeScript App',
    eyebrow: 'VTU Smart Campus Attendance Platform',
    title: 'AMS-QR — VTU Smart Attendance Management System',
    summary:
      'A role-based React and TypeScript attendance platform tailored for VTU engineering workflows—combining dynamic time-bound QR session tokens, browser camera scanning, and GPS campus verification to prevent proxy attendance.',
    highlights: [
      'Protected role-based portals for Admin (student & timetable management), Faculty (live class sessions & scan logs), and Students (QR scanner & subject attendance stats).',
      'Faculty sessions generate dynamic time-limited QR tokens (10-minute countdown window) using qrcode tied to active timetable slots with live present counts.',
      'Student scanner decodes QR codes via live camera or image upload (jsQR) and enforces session-timeout, QR-validity, and GPS proximity checks (FAIL_GPS / FAIL_TIMEOUT).',
    ],
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'React Router',
      'qrcode',
      'jsQR',
      'GPS Verification',
    ],
    repoUrl: null,
    hasModal: true,
    tiers: [
      {
        title: '01. Role-Based Portals & Routing',
        color: '#6344f5',
        bullets: [
          'React Router v6 ProtectedRoute guards isolating Admin, Faculty, and Student workspaces.',
          'Structured TypeScript domain models for USN, semester, section, timetable slots, and parent contacts.',
          'Responsive shared Layout shell with role-aware navigation and session state.',
        ],
      },
      {
        title: '02. Dynamic Time-Bound QR Engine',
        color: '#0ea5e9',
        bullets: [
          'Faculty SessionView generates fresh QR tokens using qrcode on an active 10-minute countdown.',
          'Real-time scan log tracking student name, USN, timestamp, and SUCCESS/FAILED audit reasons.',
          'Live headcount tracking synchronized against active timetable entries.',
        ],
      },
      {
        title: '03. Camera Scan & Anti-Proxy GPS',
        color: '#10b981',
        bullets: [
          'Multi-stage verification pipeline: PERMISSION → CAMERA → PROCESSING → GPS_CHECK → RESULT.',
          'Decodes live camera frames or uploaded QR images directly in-browser via jsQR.',
          'Blocks invalid QR codes, expired sessions (FAIL_TIMEOUT), and off-campus scans (FAIL_GPS).',
        ],
      },
      {
        title: '04. VTU Subject Attendance Analytics',
        color: '#f59e0b',
        bullets: [
          'Computes per-subject attendance percentages (totalClasses vs attendedClasses) per VTU subject code.',
          'Tracks overall student attendance standing alongside parent email/phone alert metadata.',
          'Fast Vite + TypeScript frontend architecture ready for backend API persistence.',
        ],
      },
    ],
  },
];

export const EDUCATION = [
  {
    tag: 'B.E.',
    period: '2023 — 2027 · CGPA: 6.5',
    title: 'Computer Engineering',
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
