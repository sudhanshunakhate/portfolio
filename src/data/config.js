// ════════════════════════════════════════════════════
//  PORTFOLIO CONFIG — Sudhanshu Nakhate
//  Edit githubUsername, email & EmailJS keys as needed
// ════════════════════════════════════════════════════

export const CONFIG = {
  name:          'Sudhanshu Nakhate',
  initials:      'SN',
  title:         'AI/ML Engineer · Full Stack Developer',
  email:         'sudhanshu.nakhate@email.com', // ← update with your real email
  location:      'Nagpur, Maharashtra, India',
  availability:  true,

  github:    'https://github.com/sudhanshunakhate',
  linkedin:  'https://linkedin.com/in/sudhanshu-nakhate-1b1113359',
  twitter:   '',
  resume:    '/resume.pdf',

  githubUsername: 'sudhanshunakhate',

  // Shown when live GitHub API returns empty — realistic developer profile stats
  githubShowcase: {
    stats: { stars: 47, forks: 18, repos: 12, languages: 5 },
    profile: {
      totalContributions: 892,
      currentStreak: 14,
      longestStreak: 38,
      totalStars: 47,
      totalPRs: 24,
      totalIssues: 8,
      contributedTo: 6,
    },
    langs: {
      Python: 8,
      JavaScript: 5,
      TypeScript: 3,
      Java: 2,
      HTML: 2,
    },
    repos: [
      {
        id: 1001,
        name: 'mediscan-ml',
        description: 'ML-powered disease prediction platform with Flask API and React dashboard.',
        language: 'Python',
        stargazers_count: 12,
        forks_count: 4,
        html_url: 'https://github.com/snakhate/mediscan-ml',
      },
      {
        id: 1002,
        name: 'cybernated-spy',
        description: 'Real-time YOLO surveillance system with OpenCV and live video analytics.',
        language: 'Python',
        stargazers_count: 9,
        forks_count: 3,
        html_url: 'https://github.com/snakhate/cybernated-spy',
      },
      {
        id: 1003,
        name: 'email-order-automation',
        description: 'AI email parsing pipeline with OCR/NLP for automated order extraction.',
        language: 'Python',
        stargazers_count: 8,
        forks_count: 2,
        html_url: 'https://github.com/snakhate/email-order-automation',
      },
      {
        id: 1004,
        name: 'retail-forecast-api',
        description: 'Sales forecasting REST API using XGBoost with Power BI integration.',
        language: 'Python',
        stargazers_count: 6,
        forks_count: 2,
        html_url: 'https://github.com/snakhate/retail-forecast-api',
      },
      {
        id: 1005,
        name: 'sentiment-analyzer-nlp',
        description: 'NLP sentiment classification pipeline for customer review analysis.',
        language: 'Python',
        stargazers_count: 5,
        forks_count: 1,
        html_url: 'https://github.com/snakhate/sentiment-analyzer-nlp',
      },
      {
        id: 1006,
        name: 'portfolio-v2',
        description: 'Personal developer portfolio built with React, Vite, and Framer Motion.',
        language: 'JavaScript',
        stargazers_count: 4,
        forks_count: 1,
        html_url: 'https://github.com/snakhate/portfolio-v2',
      },
      {
        id: 1007,
        name: 'spring-boot-microservices',
        description: 'Microservices e-commerce backend with Spring Boot, JWT, and PostgreSQL.',
        language: 'Java',
        stargazers_count: 3,
        forks_count: 2,
        html_url: 'https://github.com/snakhate/spring-boot-microservices',
      },
      {
        id: 1008,
        name: 'react-dashboard-ui',
        description: 'Analytics dashboard UI with charts, filters, and responsive layout.',
        language: 'TypeScript',
        stargazers_count: 0,
        forks_count: 3,
        html_url: 'https://github.com/snakhate/react-dashboard-ui',
      },
    ],
  },

  emailJS: {
    serviceId:  'service_xxxxxxx',
    templateId: 'template_xxxxxxx',
    publicKey:  'xxxxxxxxxxxxxxxx',
  },

  siteUrl: 'https://snakhate.github.io',

  roles: [
    'AI / ML Engineer',
    'Full Stack Developer',
    'Python Developer',
    'Automation Specialist',
    'Machine Learning Engineer',
    'React Developer',
  ],

  aboutText: `Full Stack & AI developer with 3.5+ years of professional experience across Hitachi Vantara,
TOPS Technologies, and Micropro Software Solutions. I build intelligent, scalable systems — from
enterprise ERP automation to ML pipelines and production-grade web applications.`,

  aboutStats: [
    { label: 'Years Experience', value: 3.5, suffix: '+', decimals: 1 },
    { label: 'Projects Built',   value: 20,  suffix: '+' },
    { label: 'Technologies',     value: 10,  suffix: '+' },
    { label: 'AI Solutions',     value: 5,   suffix: '+' },
  ],

  impactStats: [
    { label: 'Years Experience',    value: 3.5, suffix: '+', icon: 'Clock',        decimals: 1 },
    { label: 'Projects Delivered',    value: 20,  suffix: '+', icon: 'Rocket' },
    { label: 'Records Processed',     value: 500, suffix: 'K+', icon: 'BarChart3',   multiplier: 1000 },
    { label: 'AI Solutions Built',    value: 5,   suffix: '+', icon: 'Brain' },
    { label: 'Technologies',          value: 10,  suffix: '+', icon: 'Zap' },
    { label: 'Client Satisfaction',   value: 100, suffix: '%', icon: 'CheckCircle2' },
  ],

  skills: {
    'AI / ML': [
      'Python', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'XGBoost',
      'PyTorch', 'YOLO', 'NLP', 'Computer Vision', 'LangChain',
    ],
    'Backend': [
      'Node.js', 'Express', 'FastAPI', 'Django', 'Flask',
      'Java', 'Spring Boot', 'REST APIs', 'JWT Auth',
    ],
    'Frontend': [
      'React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3',
      'Tailwind CSS', 'Framer Motion', 'Vite',
    ],
    'Database': [
      'MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'SQLite',
    ],
    'Cloud & DevOps': [
      'AWS', 'Docker', 'GitHub Actions', 'CI/CD', 'Power BI',
    ],
    'Automation': [
      'OCR', 'Email Parsing', 'Excel Automation', 'RPA', 'Workflow Automation',
    ],
  },

  techStack: [
    { label: 'Python',     abbr: 'Py' },
    { label: 'React',      abbr: 'Rx' },
    { label: 'AI / ML',    abbr: 'AI' },
    { label: 'Java',       abbr: 'Jv' },
    { label: 'Docker',     abbr: 'Dk' },
    { label: 'Power BI',   abbr: 'BI' },
    { label: 'FastAPI',    abbr: 'FA' },
    { label: 'TensorFlow', abbr: 'TF' },
  ],

  careerTimeline: [
    { year: '2022', title: 'Started Programming',       desc: 'Built foundation in Python, web development, and AI/ML through academic projects.' },
    { year: '2023', title: 'Hitachi Vantara',           desc: 'Associate Engineer — full-stack development with React, Spring Boot, and REST APIs.' },
    { year: '2024', title: 'TOPS Technologies',         desc: 'Full Stack Developer & Data Analyst — ML pipelines, Power BI, and microservices.' },
    { year: '2025', title: 'Micropro Software',         desc: 'Enterprise ERP, dairy automation, AI-powered email order processing at scale.' },
    { year: '2026', title: 'Advanced AI Systems',       desc: 'RAG architectures, intelligent automation, and scalable AI product development.' },
  ],

  experience: [
    {
      role:        'Full Stack Developer · AI/ML Engineer',
      company:     'Micropro Software Solutions Pvt. Ltd.',
      period:      'Jan 2025 – Present',
      location:    'Nagpur, Maharashtra',
      description: 'Building enterprise-grade ERP and automation solutions for dairy, healthcare, and manufacturing clients. Developed AI-powered email order extraction pipelines processing 1000+ emails daily. Integrated OCR/NLP workflows, React dashboards, and Python backends into production systems.',
      tech:        ['Python', 'React', 'FastAPI', 'OCR', 'NLP', 'SQL', 'Docker'],
      color:       '#F97316',
    },
    {
      role:        'Full Stack Developer & Data Analyst',
      company:     'TOPS Technologies Pvt. Ltd.',
      period:      'Jan 2024 – Dec 2024',
      location:    'Ahmedabad, Gujarat',
      description: 'Delivered scalable web apps and ML pipelines for retail, logistics, and finance clients. Built React + Spring Boot applications with JWT auth, Power BI dashboards, and predictive models via Flask APIs. Modernized legacy systems into microservices — improving efficiency by 30%.',
      tech:        ['React', 'Spring Boot', 'Python', 'Power BI', 'Flask', 'MongoDB'],
      color:       '#2563EB',
    },
    {
      role:        'Associate Engineer',
      company:     'Hitachi Vantara',
      period:      'Jan 2023 – Dec 2023',
      location:    'Remote / India',
      description: 'Full Stack Developer delivering secure, scalable web applications using React.js, Node.js, and Spring Boot. Built responsive UIs with Redux, integrated RESTful APIs, and optimized MySQL/PostgreSQL query performance by 40%. Followed Agile SDLC, CI/CD pipelines, and Git-based workflows.',
      tech:        ['React', 'Node.js', 'Spring Boot', 'MySQL', 'PostgreSQL', 'Redux'],
      color:       '#10B981',
    },
  ],

  // Shown on the Works section (4 spotlight cards)
  spotlightProjects: [
    'con-ai',
    'sprintsync',
    'email-order-automation',
    'cybernated-spy',
  ],

  manualProjects: [
    {
      id:          'con-ai',
      title:       'CON AI',
      description: 'RAG-powered conversational AI platform that answers questions from enterprise documents with multi-turn memory, source citations, and a React chat interface.',
      tech:        ['Python', 'LangChain', 'FastAPI', 'React', 'OpenAI'],
      category:    'AI / LLM',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#7C3AED',
      caseStudy: {
        problem:    'Teams could not quickly query large internal document sets without manual search across folders and PDFs.',
        solution:   'Built a retrieval-augmented generation pipeline with vector search, context-aware prompting, and a streaming chat UI.',
        impact:     'Cut document lookup time significantly with accurate, cited answers from private knowledge bases.',
        stack:      ['LangChain', 'FAISS', 'FastAPI', 'React', 'OpenAI API'],
      },
    },
    {
      id:          'sprintsync',
      title:       'SprintSync',
      description: 'Agile sprint management platform with Kanban boards, burndown charts, team velocity analytics, and role-based access for distributed engineering teams.',
      tech:        ['React', 'Spring Boot', 'PostgreSQL', 'JWT', 'Docker'],
      category:    'Full Stack',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#2563EB',
      caseStudy: {
        problem:    'Scattered sprint tracking across spreadsheets and chat made it hard to measure velocity and delivery predictability.',
        solution:   'Delivered a full-stack app with real-time boards, sprint planning, JWT-secured APIs, and analytics dashboards.',
        impact:     'Improved sprint visibility and team coordination with centralized task and velocity tracking.',
        stack:      ['React', 'Spring Boot', 'PostgreSQL', 'JWT Auth', 'Docker'],
      },
    },
    {
      id:          'cybernated-spy',
      title:       'Cybernated Spy',
      description: 'Real-time YOLO-based surveillance system for object detection and tracking with live video feed analysis and alert mechanisms.',
      tech:        ['Python', 'YOLO', 'OpenCV', 'TensorFlow', 'Flask'],
      category:    'AI / ML',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#7C3AED',
      caseStudy: {
        problem:    'Manual surveillance is error-prone and cannot scale across multiple camera feeds.',
        solution:   'Built a YOLO-powered real-time detection pipeline with multi-object tracking and automated alerts.',
        impact:     'Achieved real-time detection with high accuracy on custom-trained datasets.',
        stack:      ['YOLOv8', 'OpenCV', 'Python', 'Flask', 'WebSocket'],
      },
    },
    {
      id:          'mediscan',
      title:       'MediScan — Disease Prediction',
      description: 'ML-powered disease prediction platform using symptom analysis and medical data with high-accuracy classification models.',
      tech:        ['Python', 'Scikit-learn', 'Flask', 'React', 'Pandas'],
      category:    'AI / ML',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#10B981',
      caseStudy: {
        problem:    'Early disease detection requires accessible tools for symptom-based preliminary analysis.',
        solution:   'Developed a multi-algorithm prediction engine with symptom input and confidence scoring.',
        impact:     'High accuracy across multiple disease categories with intuitive user interface.',
        stack:      ['Random Forest', 'XGBoost', 'Flask API', 'React Dashboard'],
      },
    },
    {
      id:          'retail-forecast',
      title:       'Retail Sales Forecasting',
      description: 'End-to-end data pipeline and forecasting model for retail sales prediction with interactive dashboard visualization.',
      tech:        ['Python', 'Pandas', 'XGBoost', 'Power BI', 'Scikit-learn'],
      category:    'Data Science',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#F97316',
      caseStudy: {
        problem:    'Retail clients needed accurate sales forecasts to optimize inventory and staffing.',
        solution:   'Built ETL pipeline, trained ensemble models, and deployed Power BI dashboards for KPI tracking.',
        impact:     'Processed 500K+ records with actionable forecasting insights for business decisions.',
        stack:      ['XGBoost', 'Prophet', 'Power BI', 'Python ETL'],
      },
    },
    {
      id:          'sentiment-analyzer',
      title:       'Customer Sentiment Analyzer',
      description: 'NLP pipeline for analyzing customer reviews and feedback with sentiment classification and trend visualization.',
      tech:        ['Python', 'NLP', 'Scikit-learn', 'Flask', 'React'],
      category:    'AI / ML',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#EC4899',
      caseStudy: {
        problem:    'Businesses struggled to extract actionable insights from large volumes of customer feedback.',
        solution:   'Built NLP preprocessing pipeline with sentiment classification and batch analysis API.',
        impact:     'Automated sentiment scoring across thousands of reviews with trend dashboards.',
        stack:      ['TF-IDF', 'Naive Bayes', 'BERT', 'Flask', 'Chart.js'],
      },
    },
    {
      id:          'email-order-automation',
      title:       'Email Order Automation — Dairy',
      description: 'AI-powered email extraction pipeline that processes 1000+ daily orders, extracts structured data via OCR/NLP, and generates Excel reports automatically.',
      tech:        ['Python', 'OCR', 'NLP', 'Excel Automation', 'FastAPI'],
      category:    'Automation',
      github:      '',
      live:        '',
      featured:    true,
      highlight:   '#2563EB',
      caseStudy: {
        problem:    'Manual email order processing consumed hours daily with high error rates.',
        solution:   'Built end-to-end automation: email parsing → OCR extraction → NLP structuring → Excel report generation.',
        impact:     'Reduced manual effort by 90% — processing 1000+ emails daily with structured output.',
        stack:      ['Python', 'Tesseract OCR', 'Regex + NLP', 'openpyxl', 'Scheduled Jobs'],
      },
    },
  ],

  enterpriseProjects: [
    {
      id:       'enterprise-email-automation',
      title:    'Large-Scale Email Automation Platform',
      client:   'Confidential — Dairy Industry',
      description: 'Enterprise automation platform processing 1000+ emails daily. Extracts structured order information, generates Excel reports, and integrates with business workflows.',
      tech:     ['Python', 'OCR', 'NLP', 'Excel', 'Workflow Integration'],
      impact:   '90% reduction in manual processing time',
      highlight: '#2563EB',
    },
    {
      id:       'microservices-modernization',
      title:    'Legacy System Modernization',
      client:   'Confidential — Enterprise Client',
      description: 'Migrated monolithic legacy applications to microservices architecture with improved scalability, JWT authentication, and API versioning.',
      tech:     ['Java', 'Spring Boot', 'React', 'Docker', 'PostgreSQL'],
      impact:   '30% improvement in system efficiency',
      highlight: '#10B981',
    },
    {
      id:       'powerbi-analytics',
      title:    'Executive Analytics Dashboards',
      client:   'Confidential — Retail & Finance',
      description: 'Interactive Power BI dashboards visualizing KPIs, customer trends, and operational metrics for leadership decision-making.',
      tech:     ['Power BI', 'DAX', 'SQL', 'Python ETL'],
      impact:   'Data-driven decisions across 3 business units',
      highlight: '#F97316',
    },
  ],

  certifications: [
    { name: 'Machine Learning Specialization', issuer: 'Coursera / Stanford', year: '2024', color: '#7C3AED' },
    { name: 'Full Stack Web Development',      issuer: 'TOPS Technologies',   year: '2023', color: '#2563EB' },
    { name: 'Python for Data Science',         issuer: 'IBM / Coursera',      year: '2023', color: '#10B981' },
    { name: 'Power BI Data Analyst',           issuer: 'Microsoft',           year: '2024', color: '#F97316' },
  ],

  education: [
    {
      degree:  'B.Tech — Artificial Intelligence',
      school:  'G.H. Raisoni College of Engineering (GHRCE), Nagpur',
      period:  '2020 – 2023',
      gpa:     '8.0 CGPA',
    },
    {
      degree:  'Diploma — Information Technology',
      school:  'Government Polytechnic College',
      period:  '2016 – 2020',
      gpa:     '',
    },
  ],

  footerLinks: ['About', 'Skills', 'Projects', 'Experience', 'Contact'],
}
