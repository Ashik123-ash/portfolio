import salesProjectImage from '../assets/project-sales.svg';
import intrusionProjectImage from '../assets/project-intrusion.svg';
import sentimentProjectImage from '../assets/project-sentiment.svg';
import assistantProjectImage from '../assets/project-assistant.svg';

/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — EDIT EVERYTHING FROM THIS FILE
 *  No component changes are needed to update your details.
 * ─────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Mahammad Ashik',
  firstName: 'Ashik',
  initials: 'MA',
  title: 'AI & Data Science Engineer | Aspiring Data Engineer',
  shortTitle: 'AI & Data Science Engineer · Aspiring Data Engineer',
  location: 'Mangalore, Karnataka, India',
  email: 'asshikk22111@gmail.com',
  phone: '+91 9019444097',
  phoneHref: 'tel:+919019444097',
  whatsapp: 'https://wa.me/919019444097',
  linkedin: 'https://www.linkedin.com/in/mahammadashik313',

  // Add your GitHub profile URL here, e.g. 'https://github.com/your-username'.
  // While empty, GitHub icons are hidden automatically (no dead links).
  github: '',

  // Add a square photo to /public (e.g. /profile.jpg) and set this to '/profile.jpg'.
  // Leave empty to show an elegant monogram placeholder.
  profileImage: '',

  resumePath: '/ashik_resume.pdf',

  headline: 'Transforming Data into Meaningful Insights.',
  subtitle: 'AI & Data Science Engineer | Aspiring Data Engineer.',
  intro:
    'I am an aspiring AI and Data Science professional interested in Data Engineering, Python Development, Data Analytics, Artificial Intelligence and Machine Learning. I enjoy solving problems, working with data and developing practical technology solutions.',
  availability: 'Open to Data Engineering & Python opportunities',
  objective:
    'I am an aspiring AI and Data Science professional interested in Data Engineering, Python Development, Data Analytics, Artificial Intelligence and Machine Learning. I enjoy solving problems, working with data and developing practical technology solutions.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const about = {
  paragraphs: [
    'I am Mahammad Ashik, a Bachelor of Engineering graduate in Artificial Intelligence and Data Science from Bearys Institute of Technology with a CGPA of 8.4/10. I am passionate about technology, data engineering, Python development, artificial intelligence, and solving real-world problems through technology. I have practical exposure to data science projects and continuously work on improving my technical skills.',
    'My approach is simple: understand the problem first, then use the right tools to build something clear, reliable and genuinely useful. I enjoy the process of taking messy data and shaping it into insights that support better decisions.',
  ],
  interests: [
    'Data Engineering',
    'Python Development',
    'Machine Learning',
    'Data Analytics',
    'Natural Language Processing',
    'Data Visualization',
  ],
  goals: [
    'Grow into a professional Data Engineer',
    'Build reliable, well-structured data pipelines',
    'Apply AI and analytics to real business problems',
    'Keep learning modern data tools and practices',
  ],
  strengths: [
    'Analytical thinking',
    'Problem solving',
    'Attention to detail',
    'Continuous learning',
    'Team collaboration',
    'Clear communication',
  ],
  education: {
    degree: 'Bachelor of Engineering (BE)',
    specialization: 'Artificial Intelligence and Data Science',
    institution: 'Bearys Institute of Technology',
    cgpa: '8.4 / 10',
    status: 'Completed',
    location: 'Mangalore, Karnataka',
  },
};

export const skillGroups = [
  {
    id: 'programming',
    title: 'Programming & Web',
    icon: 'code',
    description: 'Writing clean Python, querying data and building the web basics.',
    accent: 'from-blue-500/20 to-cyan-400/10',
    skills: [
      { name: 'Python', level: 'Intermediate' },
      { name: 'SQL', level: 'Intermediate' },
      { name: 'HTML', level: 'Intermediate' },
      { name: 'CSS', level: 'Intermediate' },
      { name: 'Data Structures & Algorithms', level: 'Beginner' },
    ],
  },
  {
    id: 'data',
    title: 'Data Analysis & BI',
    icon: 'chart',
    description: 'Exploring, cleaning and visualising real datasets.',
    accent: 'from-violet-500/20 to-fuchsia-400/10',
    skills: [
      { name: 'Pandas', level: 'Intermediate' },
      { name: 'NumPy', level: 'Intermediate' },
      { name: 'Excel', level: 'Intermediate' },
      { name: 'Power BI', level: 'Beginner' },
      { name: 'Data Cleaning', level: 'Intermediate' },
      { name: 'Data Visualization', level: 'Intermediate' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'brain',
    description: 'Applying models to practical prediction and NLP problems.',
    accent: 'from-indigo-500/20 to-blue-400/10',
    skills: [
      { name: 'Machine Learning', level: 'Intermediate' },
      { name: 'Artificial Intelligence', level: 'Intermediate' },
      { name: 'Linear Regression', level: 'Intermediate' },
      { name: 'Random Forest', level: 'Beginner' },
      { name: 'CNN', level: 'Beginner' },
      { name: 'Natural Language Processing', level: 'Intermediate' },
    ],
  },
];

export const projects = [
  {
    id: 'sales-prediction',
    title: 'AI-Based Sales Prediction System',
    category: 'Machine Learning',
    image: salesProjectImage,
    imageAlt: 'Abstract sales analytics dashboard with a rising forecast chart',
    description:
      'An AI-based system that predicts future sales using historical sales information, product prices, discounts, and seasonal factors.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Linear Regression'],
    features: [
      'Sales forecasting',
      'Historical data analysis',
      'Future sales prediction',
      'Interactive dashboard',
      'Sales reporting',
    ],
    // Replace with real URLs when available. Buttons show a clear notice while empty.
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'intrusion-detection',
    title: 'Campus Intrusion Detection System',
    category: 'Deep Learning · Security',
    image: intrusionProjectImage,
    imageAlt: 'Abstract network of nodes protected by a glowing shield',
    description:
      'A machine learning and deep learning-based project designed to identify suspicious network activities and potential security threats.',
    tech: ['Python', 'Random Forest', 'CNN', 'Machine Learning', 'Deep Learning'],
    features: [
      'Network traffic analysis',
      'Suspicious activity detection',
      'Classification of network activity',
      'Security monitoring',
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'sentiment-analysis',
    title: 'Movie Review Sentiment Analysis',
    category: 'Natural Language Processing',
    image: sentimentProjectImage,
    imageAlt: 'Abstract review card and sentiment meter illustration',
    description:
      'A Natural Language Processing project that analyzes movie reviews and classifies them into positive and negative sentiments.',
    tech: ['Python', 'NLP', 'Machine Learning'],
    features: [
      'Text preprocessing',
      'Sentiment classification',
      'Positive and negative review analysis',
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'google-assistant',
    title: 'Google Assistant Project',
    category: 'Python · Voice Assistant',
    image: assistantProjectImage,
    imageAlt: 'Glowing voice orb with audio waveform and voice command prompts',
    description:
      'A basic voice-based assistant built with Python that responds to spoken commands and performs simple assistant tasks.',
    tech: ['Python', 'Voice Recognition', 'Automation'],
    features: [
      'Voice-based interaction',
      'Python-powered command handling',
      'Basic personal assistant tasks',
    ],
    liveUrl: '',
    githubUrl: '',
  },
];

export const experience = [
  {
    company: 'Inventeron Technology',
    role: 'Data Science Intern',
    type: 'Internship',
    // Add dates here only when you can confirm them, e.g. 'Jan 2025 – Apr 2025'.
    duration: '',
    location: 'Bangalore, India',
    description:
      'Worked on data science concepts and practical project development. Gained exposure to Python, data analysis and machine learning through hands-on internship work.',
    focus: ['Data Science', 'Python', 'Data Analysis', 'Machine Learning'],
  },
];

export const education = [
  {
    degree: 'Bachelor of Engineering (BE)',
    specialization: 'Artificial Intelligence and Data Science',
    institution: 'Bearys Institute of Technology',
    cgpa: '8.4 / 10',
    status: 'Completed',
    location: 'Mangalore, Karnataka, India',
  },
];

export const contact = {
  heading: 'Let’s build something meaningful.',
  subheading:
    'I’m open to entry-level data engineering, Python development and data analytics opportunities. Whether you have a role, a project or a question — my inbox is always open.',
  methods: [
    { id: 'phone', label: 'Phone', value: '+91 9019444097', href: 'tel:+919019444097', icon: 'phone' },
    { id: 'email', label: 'Email', value: 'asshikk22111@gmail.com', href: 'mailto:asshikk22111@gmail.com', icon: 'mail' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/mahammadashik313',
      href: 'https://www.linkedin.com/in/mahammadashik313',
      icon: 'linkedin',
    },
    { id: 'location', label: 'Location', value: 'Mangalore, Karnataka, India', href: '', icon: 'pin' },
  ],
};
