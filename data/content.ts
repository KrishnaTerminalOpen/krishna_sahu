/**
 * PORTFOLIO CONTENT SOURCE OF TRUTH (REFINED & EDITORIAL)
 * Minimal, restrained copy inspired by modern editorial research portfolios.
 */
import { PROJECTS } from './projects';

export interface ProjectItem {
  id: string;
  number?: string;
  title: string;
  category: 'Machine Learning' | 'Data Science' | 'Data Analytics' | 'Web Development';
  metric: string;
  year: string;
  summary: string;
  tech: string[];
  architecture?: string; // e.g. "Edge Camera → YOLOv8 + TensorRT → FastAPI"
  problem?: string;
  approach?: string;
  results?: string;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'ML/AI' | 'Analytics' | 'Web & Cloud';
  context: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  summary: string;
  highlight: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  date: string;
  credentialUrl: string;
  credentialId?: string;
  topics?: string[];
}

export const PORTFOLIO_CONTENT = {
  // Personal identity
  personal: {
    name: "Krishna Sahu",
    shortName: "Krishna",
    role: "Full-Stack Web Developer & AI/ML in progress",
    tagline: "I build full-stack web apps that solve real problems, and now I'm growing into AI and data science.",
    location: "Bengaluru, India",
    statusText: "Open to engineering roles & collaborations",
    timezone: "Asia/Kolkata",
    email: "krishnasahu.dev@gmail.com",
    socials: {
      github: "https://github.com/KrishnaTerminalOpen",
      linkedin: "https://www.linkedin.com/in/krishna-sahu-832119229/",
      twitter: "https://x.com/krishnasahu",
    },
    resumePath: "/resume.pdf",
  },

  // Hero Section
  hero: {
    eyebrow: "00 / PORTFOLIO",
    intro:
      "Data Science & AI/ML engineer building practical, reliable machine learning products and modern data systems. Focused on reproducible pipelines, deterministic evaluation, and fast interfaces.",
  },

  // 01 / About Section (Crisp, punchy, human)
  about: {
    sectionNumber: "01",
    sectionTitle: "About",
    lead:
      "As a Full-Stack Web Developer & AI/ML in progress, I build web apps that solve real problems. I'm now growing into AI and data science, aiming to bring machine learning into software people can actually use.",
    stats: [
      { value: 3, label: "Years building", suffix: "+" },
      { value: 14, label: "Projects deployed", suffix: "+" },
      { value: 98, label: "Best precision", suffix: "%" },
    ],
    pillars: [
      {
        number: "01",
        title: "Full-Stack Web",
        description: "Responsive Next.js frontends and clean REST APIs, built with attention to usability and performance.",
      },
      {
        number: "02",
        title: "Data & Databases",
        description: "Strong SQL foundations and structured data handling, which I'm extending into analytics and data science.",
      },
      {
        number: "03",
        title: "Learning AI/ML",
        description: "Building up machine learning skills with Python and PyTorch, with the goal of shipping models inside real applications.",
      },
    ],
  },

  // 02 / Skills Matrix (Clean, curated)
  skills: {
    sectionNumber: "02",
    sectionTitle: "Skills",
    description: "Technologies deployed across production systems, models, and data pipelines.",
    categories: ["All", "Languages", "ML/AI", "Analytics", "Web & Cloud"] as const,
    items: [
      { name: "Python", category: "Languages", context: "Primary language for models, ETL, and microservices" },
      { name: "SQL (Postgres)", category: "Languages", context: "Analytical window functions, CTEs, and schema design" },
      { name: "TypeScript", category: "Languages", context: "Type-safe Next.js frontends and API contracts" },
      { name: "C++", category: "Languages", context: "Algorithm optimization and performance foundations" },
      { name: "PyTorch", category: "ML/AI", context: "Custom neural backbones and fine-tuning pipelines" },
      { name: "Scikit-learn", category: "ML/AI", context: "Ensemble trees, cross-validation, and feature scaling" },
      { name: "XGBoost", category: "ML/AI", context: "Tabular churn prediction with SHAP explainability" },
      { name: "YOLOv8 / OpenCV", category: "ML/AI", context: "Real-time edge defect detection pipelines" },
      { name: "Hugging Face", category: "ML/AI", context: "Fine-tuning domain-specific transformer models" },
      { name: "Pandas & NumPy", category: "Analytics", context: "Vectorized wrangling and numerical profiling" },
      { name: "Tableau", category: "Analytics", context: "Executive retention tracking and cohort dashboards" },
      { name: "Statistical Modeling", category: "Analytics", context: "Hypothesis testing and survival analysis" },
      { name: "Next.js", category: "Web & Cloud", context: "App router, SSR, and reactive client dashboards" },
      { name: "FastAPI", category: "Web & Cloud", context: "High-throughput asynchronous ML inference APIs" },
      { name: "Docker", category: "Web & Cloud", context: "Containerized reproducible inference environments" },
      { name: "Git & GitHub", category: "Web & Cloud", context: "CI/CD automated testing and version control" },
    ] as SkillItem[],
  },

  // 03 / Works
  projects: {
    sectionNumber: "03",
    sectionTitle: "Works",
    description: "Selected machine learning systems and analytical products with verified quantitative impact.",
    categories: [
      "All",
      "Machine Learning",
      "Data Science",
      "Data Analytics",
      "Web Development",
    ] as const,
    sampleProjects: PROJECTS.map((project) => ({
      id: project.id,
      number: project.number,
      title: project.title,
      category: project.category,
      metric: project.metric,
      year: project.year,
      summary: project.description,
      tech: project.tech,
      problem: project.problem,
      approach: project.methodology,
      results: project.results,
      imageUrl: project.image,
      githubUrl: project.repoUrl,
      liveUrl: project.liveUrl,
    })) as ProjectItem[],
  },

  // 04 / Experience (Tight & punchy)
  experience: {
    sectionNumber: "04",
    sectionTitle: "Experience",
    items: [
      {
        role: "Machine Learning Intern",
        organization: "Applied AI Research Labs",
        location: "Bengaluru",
        period: "2024 — Present",
        type: "Internship",
        summary: "Transformer embedding pipelines and automated model testing.",
        highlight: "Improved semantic search retrieval precision by 27% and containerized inference on Docker.",
      },
      {
        role: "Data Science Fellow",
        organization: "Cognitive Data Initiative",
        location: "Remote",
        period: "2023 — 2024",
        type: "Fellowship",
        summary: "Predictive inventory forecasting across 2.4M transaction records.",
        highlight: "Achieved 91.5% demand forecast accuracy and led technical Python/EDA workshops.",
      },
      {
        role: "Undergraduate ML Researcher",
        organization: "Center for Pattern Recognition",
        location: "Bengaluru",
        period: "2023",
        type: "Research",
        summary: "Parameter-efficient LoRA fine-tuning and INT8 edge quantization.",
        highlight: "Benchmarked low-latency inference on edge hardware with reproducibility packages.",
      },
    ] as ExperienceItem[],
  },

  // 05 / Certifications (Professional Credential Ledger)
  certifications: {
    sectionNumber: "05",
    sectionTitle: "Certifications",
    heading: "Verified Technical Credentials",
    description: "Industry-standard certifications demonstrating verified competencies in machine learning, cloud architecture, and data engineering.",
    categories: ["All", "Machine Learning", "Cloud & ML", "Data Analytics"] as const,
    items: [
      {
        title: "Deep Learning Specialization",
        issuer: "DeepLearning.AI",
        category: "Machine Learning",
        date: "2024",
        credentialId: "DLAI-DL-9824",
        topics: ["Neural Networks", "CNN Architectures", "Sequence Models & Transformers", "Optimization"],
        credentialUrl: "https://coursera.org/verify/specialization",
      },
      {
        title: "Google Cloud Machine Learning Engineer",
        issuer: "Google Cloud",
        category: "Cloud & ML",
        date: "2024",
        credentialId: "GCP-MLE-7102",
        topics: ["Vertex AI", "TensorFlow on Cloud", "Feature Engineering", "Model Serving & Pipelines"],
        credentialUrl: "https://cloud.google.com/certification",
      },
      {
        title: "AWS Certified Machine Learning - Specialty",
        issuer: "Amazon Web Services",
        category: "Cloud & ML",
        date: "2023",
        credentialId: "AWS-MLS-4918",
        topics: ["Amazon SageMaker", "Data Pipeline Engineering", "ML Model Deployment", "Security & Compliance"],
        credentialUrl: "https://aws.amazon.com/certification",
      },
      {
        title: "Data Analysis with Python",
        issuer: "freeCodeCamp",
        category: "Data Analytics",
        date: "2023",
        credentialId: "FCC-DAP-3305",
        topics: ["NumPy & Pandas", "Exploratory Data Analysis", "Statistical Profiling", "Matplotlib & Seaborn"],
        credentialUrl: "https://freecodecamp.org/certification",
      },
    ] as CertificationItem[],
  },

  // 06 / Resume (Minimal summary)
  resume: {
    sectionNumber: "06",
    sectionTitle: "Resume",
    institution: "Manipal Institute of Technology (MIT), Manipal",
    degree: "Master of Computer Applications (MCA)",
    period: "2026 – 2028",
    grade: "Ongoing · B.Sc. IT CGPA 8.9 / 10",
    downloadLabel: "Download Resume (PDF)",
  },

  // 06 / Contact (Clean & direct)
  contact: {
    sectionNumber: "06",
    sectionTitle: "Contact",
    prompt: "Hiring, building something, or have a question? Email gets the quickest reply.",
  },

  // Footer
  footer: {
    copyrightName: "Krishna Sahu",
    setIn: "Set in Fraunces, Inter & JetBrains Mono",
  },

  // AI Assistant Widget
  assistant: {
    name: "Aura",
    title: "Portfolio Assistant",
    greeting: "Hi, I'm Aura. Ask me anything about Krishna's machine learning projects, skills, or availability.",
    suggestedQuestions: [
      "What ML projects has Krishna built?",
      "Is Krishna open to internships?",
      "What is Krishna's technical stack?",
    ],
    fallbackMessage: "I don't have that specific detail in my notes, but feel free to email Krishna directly at krishnasahu.dev@gmail.com!",
  },
};
