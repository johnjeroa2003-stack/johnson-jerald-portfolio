/**
 * Johnson Jerald A — Data Analyst Portfolio.
 * All profile, education, skills, projects and achievements
 * are maintained in this central portfolio data file.
 */

export const profile = {
  fullName: "Johnson Jerald A",
  name: "Johnson Jerald",
  first: "Johnson",
  email: "johnjeroa2003@gmail.com",
  location: "Thanjavur, Tamil Nadu",
  timezone: "Asia/Kolkata",
  links: {
    linkedin: "https://www.linkedin.com/in/johnsonjerald",
    github: "https://github.com/johnjeroa2003-stack",
  },
  resume: "/assets/Johnson_Jerald_Resume.pdf",

  portrait: {
    src: "/assets/johnson-transparent.png",
    srcSet: "/assets/johnson-transparent.png 1x",
    width: 1037,
    height: 1517,
    alt: "Full-body portrait of Johnson Jerald",
  },

  roles: [
    "Data Analyst",
    "Python Developer",
    "Business Intelligence Enthusiast",
    "Problem Solver",
  ],
  availability: "Open to opportunities",
  interests: ["Data Analytics", "Business Intelligence", "Machine Learning"],
};

export const stats = [
  {
    value: 253,
    decimals: 0,
    suffix: "+",
    label: "Coding challenges completed",
  },
  { value: 6, decimals: 0, suffix: "+", label: "Data Science projects" },
  { value: 2, decimals: 0, suffix: "", label: "Learning milestones" },
  { value: 1, decimals: 0, suffix: "", label: "Professional training program" },
];

export const education = [
  {
    school: "Bachelor of Arts",
    place: "Tamil Nadu, India",
    degree: "BA, English Literature",
    period: "Completed",
    score: "",
  },
  {
    school: "GUVI",
    place: "Online",
    degree: "Master Data Science Program — GUVI",
    period: "Completed November 2025",
    score: "",
  },
];

export type SkillCategory = {
  id: string;
  index: string;
  title: string;
  blurb: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    index: "01",
    title: "Programming & Query Languages",
    blurb: "Using Python and SQL to explore, process and analyze data.",
    skills: ["Python", "SQL", "MySQL"],
  },
  {
    id: "analytics",
    index: "02",
    title: "Data Analytics",
    blurb: "Transforming raw datasets into meaningful insights.",
    skills: ["Pandas", "NumPy", "Data Cleaning", "EDA", "Statistics"],
  },
  {
    id: "visualization",
    index: "03",
    title: "Data Visualization",
    blurb: "Presenting analytical findings through interactive dashboards.",
    skills: ["Power BI", "Matplotlib", "Seaborn", "Data Visualization"],
  },
  {
    id: "machine-learning",
    index: "04",
    title: "Machine Learning & AI",
    blurb: "Building predictive models and intelligent applications.",
    skills: ["Machine Learning", "Deep Learning", "NLP", "Scikit-learn"],
  },
  {
    id: "development",
    index: "05",
    title: "Application Development",
    blurb: "Developing interactive data applications using Python.",
    skills: ["Streamlit", "Python", "Transformers"],
  },
  {
    id: "tools",
    index: "06",
    title: "Tools & Platforms",
    blurb: "Working with development tools and project platforms.",
    skills: ["Jupyter Notebook", "VS Code", "Git", "GitHub"],
  },
];

export const fundamentals = [
  "DSA",
  "Operating Systems",
  "Computer Networks",
  "DBMS",
  "OOP",
  "Collections",
  "Multithreading",
];

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  motif: "scan" | "flow" | "tenants";
};

export const projects: Project[] = [
  {
    id: "medical-chatbot",
    index: "01",
    title: "Multilingual Medical Support Chatbot",
    year: "2025",
    kind: "AI · NLP · Healthcare",
    summary:
      "An AI-powered multilingual medical support chatbot that helps users communicate health-related queries in their preferred language using language detection, translation and an LLM.",
    stack: ["Python", "Streamlit", "Transformers", "NLP", "Deep Translator"],
    contribution: [
      "Developed an interactive medical support chatbot using Streamlit and the FLAN-T5-small language model.",
      "Integrated language detection and translation to support multilingual communication and improve accessibility.",
    ],
    features: [
      "Multilingual conversations",
      "Automatic language detection",
      "Text translation",
      "AI-powered responses",
    ],
    metrics: [],
    github:
      "https://github.com/johnjeroa2003-stack/multilingual-medical-chatbot",
    live: "https://huggingface.co/spaces/Jerojohn/multilingual-medical-chatbot",
    motif: "scan",
  },
  {
    id: "ai-echo",
    index: "02",
    title: "AI Echo – Your Smartest Conversational Partner",
    year: "2025",
    kind: "Machine Learning · NLP · Sentiment Analysis",
    summary:
      "An AI-powered application that analyzes ChatGPT user reviews and classifies feedback into Positive, Neutral and Negative sentiment categories.",
    stack: [
      "Python",
      "Pandas",
      "NLTK",
      "TF-IDF",
      "Logistic Regression",
      "Naive Bayes",
      "Streamlit",
    ],
    contribution: [
      "Processed and cleaned customer reviews using NLTK and transformed text into numerical features using TF-IDF.",
      "Implemented Logistic Regression and Naive Bayes classifiers for sentiment prediction.",
      "Achieved 1.0 accuracy on the 100-row test dataset.",
    ],
    features: [
      "Text preprocessing",
      "Sentiment classification",
      "Interactive Streamlit interface",
      "Positive, Neutral and Negative analysis",
    ],
    metrics: [
      { value: "1.0", label: "Test accuracy" },
      { value: "3", label: "Sentiment categories" },
    ],
    github: "https://github.com/johnjeroa2003-stack/AI_Echo_Project",
    motif: "flow",
  },
  {
    id: "disease-prediction",
    index: "03",
    title: "Multiple Disease Prediction",
    year: "2025",
    kind: "Machine Learning · Healthcare",
    summary:
      "A machine learning application that predicts Parkinson’s disease, kidney disease and liver disease using trained classification models.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    contribution: [
      "Developed machine learning classification models for three disease prediction tasks.",
      "Applied StandardScaler and Logistic Regression with balanced class weights.",
      "Built an interactive Streamlit application for predictions.",
    ],
    features: [
      "Parkinson’s disease prediction",
      "Kidney disease prediction",
      "Liver disease prediction",
      "Interactive prediction interface",
    ],
    metrics: [
      { value: "87.18%", label: "Parkinson model accuracy" },
      { value: "98.75%", label: "Kidney model accuracy" },
      { value: "76.07%", label: "Liver model accuracy" },
    ],
    github: "https://github.com/johnjeroa2003-stack/multi_disease_project",
    motif: "tenants",
  },
  {
    id: "agri-data-explorer",
    index: "04",
    title: "Agri-Data Explorer",
    year: "2025",
    kind: "Data Analytics · EDA · Agriculture",
    summary:
      "An exploratory data analysis project focused on understanding Indian agriculture through dataset exploration, data cleaning and visualization.",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    contribution: [
      "Explored agricultural datasets to understand patterns and trends.",
      "Performed data cleaning and exploratory data analysis.",
      "Used visualizations to communicate findings from agricultural data.",
    ],
    features: [
      "Data exploration",
      "Data cleaning",
      "Exploratory analysis",
      "Data visualization",
    ],
    metrics: [],
    github: "https://github.com/johnjeroa2003-stack/AgriDataExplorer",
    motif: "scan",
  },
  {
    id: "securecheck",
    index: "05",
    title: "SecureCheck: A Python-SQL Digital Ledger for Police Post Logs",
    year: "2025",
    kind: "Python · SQL · Database",
    summary:
      "A Python and SQL-based digital ledger project designed to manage police post log records.",
    stack: ["Python", "SQL", "Database Management"],
    contribution: [
      "Developed a digital ledger application using Python and SQL.",
      "Worked on structured storage and management of police post log records.",
    ],
    features: [
      "Digital record management",
      "SQL database integration",
      "Structured police post logs",
    ],
    metrics: [],
    github: "https://github.com/johnjeroa2003-stack/Project_1",
    motif: "flow",
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  place?: string;
  kind: string;
  points: string[];
};

export const timeline: TimelineItem[] = [
  {
    period: "Completed November 2025",
    title: "Master Data Science Program",
    org: "GUVI",
    place: "Online",
    kind: "Training",
    points: [
      "Successfully completed the Master Data Science Program — GUVI.",
      "Developed practical skills in Python, SQL, Machine Learning, Deep Learning and Power BI.",
      "Completed multiple projects involving data analytics, machine learning and AI applications.",
    ],
  },
  {
    period: "Completed",
    title: "Bachelor of Arts — English Literature",
    org: "Undergraduate Education",
    place: "Tamil Nadu, India",
    kind: "Education",
    points: [
      "Developed communication, analytical thinking and critical reading skills.",
      "Built a foundation in written communication, interpretation and analytical reasoning.",
    ],
  },
];

export type Recognition = {
  title: string;
  org: string;
  detail: string;
  kind: string;
  link?: string;
};

export const recognitions: Recognition[] = [
  {
    title: "253+ Coding Challenges",
    org: "Coding Practice",
    kind: "Achievement",
    detail: "Consistent practice in programming and problem-solving.",
  },
  {
    title: "Final Project Score — 8/10",
    org: "GUVI",
    kind: "Academic Achievement",
    detail: "Successfully completed the Data Science final project evaluation.",
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  {
    issuer: "GUVI",
    name: "Master Data Science Program — GUVI",
    link: "https://v2.zenclass.in/certificateDownload/Sq8hm8gppEWFEWi8?download=true",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Which projects use a given skill — used by the Expertise section. */
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase().replace(/\.js$/, "");
  return projects
    .filter((p) =>
      p.stack.some(
        (t) =>
          t.toLowerCase().replace(/\.js$/, "") === s ||
          (s === "llms" && t === "LLM") ||
          (s === "rest apis" && t === "REST API") ||
          (s === "docker" && t.startsWith("Docker")),
      ),
    )
    .map((p) => p.title);
}
