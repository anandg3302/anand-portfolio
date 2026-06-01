const data = {
  profile: {
    name: 'Anand G',
    role: 'Computer Science Student | Software Developer | AI/ML Enthusiast',
    location: 'Anantapur, Andhra Pradesh',
    email: 'anandggajula@gmail.com',
    phone: '+91 9391786060',
    linkedin: 'https://linkedin.com/in/anand-g-2525752a6',
    github: 'https://github.com/anandg3302',
    resume: '/resume.pdf'
  },
  summary: {
    introduction: 'I am a passionate Computer Science student with hands-on experience building responsive web applications, AI/ML solutions, and scalable backend systems. I specialize in modern full-stack development, data-driven machine learning pipelines, and user-focused software engineering.',
    objectives: 'I aim to deliver high-impact projects using Java, Python, React, Spring Boot, SQL, and AI frameworks while growing within a collaborative product engineering team. My goal is to create intelligent solutions that solve real problems and improve user experiences.',
    interests: 'I enjoy building intelligent systems, working on data analysis, and designing scalable APIs. I am actively exploring advanced NLP, recommendation systems, and cloud-native backend development.'
  },
  timeline: [
    { year: '2024', title: 'Started AI/ML & Software Internship', description: 'Built RAG-based AI chatbot features and full-stack web applications with a focus on modular architecture and maintainability.' },
    { year: '2025', title: 'Completed Full Stack Development Internship', description: 'Delivered responsive React interfaces and optimized backend services for real-time user experiences.' }
  ],
  skills: {
    languages: [
      { name: 'Java', level: 88 },
      { name: 'Python', level: 92 },
      { name: 'JavaScript', level: 82 },
      { name: 'SQL', level: 80 }
    ],
    web: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'React', level: 84 },
      { name: 'Spring Boot', level: 78 }
    ],
    databases: [
      { name: 'MySQL', level: 82 },
      { name: 'PostgreSQL', level: 76 }
    ],
    ai: [
      { name: 'Machine Learning', level: 84 },
      { name: 'Data Analysis', level: 80 },
      { name: 'OpenCV', level: 72 }
    ],
    tools: [
      { name: 'Git', level: 92 },
      { name: 'GitHub', level: 90 },
      { name: 'VS Code', level: 94 },
      { name: 'Maven', level: 70 }
    ]
  },
  projects: [
    {
      title: 'RAG-Based College Document Assistant',
      category: 'AI/ML',
      description: 'Developed an AI-powered assistant for college document query resolution using retrieval-augmented generation, embeddings, semantic search, and vector database optimization.',
      technologies: ['Python', 'Vector DB', 'NLP'],
      features: ['Document chunking', 'Semantic search', 'Context-aware answers', 'Efficient retrieval pipelines']
    },
    {
      title: 'Offline AI Project Builder',
      category: 'Web Development',
      description: 'Built a tool using Ollama and FastAPI to scaffold project structures, generate boilerplate code, and create documentation from natural prompts with enhanced error handling.',
      technologies: ['Python', 'FastAPI', 'Ollama'],
      features: ['Project scaffolding', 'Automated documentation', 'Interactive prompts', 'Offline AI support']
    },
    {
      title: 'Smart Campus Chatbot',
      category: 'AI/ML',
      description: 'Designed a virtual assistant to answer college-related queries and guide users through academic resources using RAG principles and embedding-based retrieval.',
      technologies: ['Python', 'Speech Recognition', 'OpenCV'],
      features: ['Voice-enabled responses', 'Context-aware search', 'Multimedia support', 'Modular AI workflow']
    }
  ],
  experience: [
    {
      company: 'SmartBridge Educational Services Pvt. Ltd.',
      title: 'Artificial Intelligence and Machine Learning Intern',
      period: 'Jan 2026 - Mar 2026',
      location: 'Virtual – APSCHE & SRIT, JNTUA',
      description: 'Built a RAG-based AI chatbot for college document query resolution using chunking, embeddings, semantic search, and vector databases with robust preprocessing strategies.'
    },
    {
      company: 'SmartBridge Educational Services Pvt. Ltd.',
      title: 'Full Stack Development Intern',
      period: 'May 2025 - Jul 2025',
      location: 'Virtual – APSCHE & SRIT, JNTUA',
      description: 'Created responsive full-stack applications using React, REST APIs, and Firebase with reusable UI components, optimized performance, and modular backend architecture.'
    }
  ],
  education: [
    {
      degree: 'Bachelor of Technology – Computer Science (Artificial Intelligence and Machine Learning)',
      institution: 'Srinivasa Ramanujan Institute of Technology',
      period: '2024 – 2027',
      note: 'Focused on AI, ML, data structures, and scalable application design.'
    },
    {
      degree: 'Diploma – Electronics and Communication Engineering',
      institution: 'Govt Polytechnic College',
      period: '2021 – 2023',
      note: 'Built foundational engineering skills and applied mathematics knowledge.'
    },
    {
      degree: 'School Secondary Certificate',
      institution: 'Jnana Bharathi E.M School',
      period: '2020 – 2021',
      note: 'Completed secondary education with strong academic performance.'
    }
  ],
  certifications: [
    { title: 'Smart India Hackathon – Regional Selection', description: 'Participated in a smart water surface cleaning machine project selection round.', issuer: 'Smart India', year: '2025' },
    { title: 'LinkedIn Project Management Voice Badge', description: 'Earned a badge for project management and communication skills.', issuer: 'LinkedIn', year: '2024' },
    { title: 'LeetCode Problem Solving', description: 'Solved 150+ data structures and algorithms problems with a 79% acceptance rate.', issuer: 'LeetCode', year: '2024' }
  ],
  achievements: [
    { label: 'DSA problems solved', value: 150 },
    { label: 'Hackathon selections', value: 1 },
    { label: 'AI/ML projects', value: 3 },
    { label: 'Production-ready prototypes', value: 2 }
  ],
  codingProfiles: [
    { label: 'GitHub', value: 'github.com/anandg3302', link: 'https://github.com/anandg3302' },
    { label: 'LeetCode', value: 'leetcode.com/u/anand9100', link: 'https://leetcode.com/u/anand9100' },
    { label: 'LinkedIn', value: 'linkedin.com/in/anand-g-2525752a6', link: 'https://linkedin.com/in/anand-g-2525752a6' }
  ],
  contact: {
    email: 'anandggajula@gmail.com',
    phone: '+91 9391786060',
    location: 'Anantapur, Andhra Pradesh'
  },
  chatPersona: {
    title: 'Resume Assistant',
    prompt: 'Ask me about my skills, experience, and project highlights. I will answer using my portfolio details and resume achievements.'
  }
};

export default data;
