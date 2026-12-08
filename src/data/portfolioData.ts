export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  status?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level: string;
    description: string;
    tag: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  date?: string;
  description: string;
  category: 'Hackathon' | 'Certification' | 'Academic';
  icon: string;
  badgeText: string;
}

export interface Education {
  institution: string;
  degree: string;
  major: string;
  location: string;
  description: string;
  focusAreas: string[];
}

export const PERSONAL_INFO = {
  name: "Ciradeep US",
  headline: "Building Solutions Through Code.",
  titles: [
    "Java Backend Developer",
    "Software Developer",
    "ECE Student"
  ],
  bio: "Electronics and Communication Engineering student at KPR Institute of Engineering and Technology with a strong passion for software engineering, robust Java backend development, and analytical problem-solving. Dedicated to designing efficient algorithms and scalable systems.",
  shortIntro: "Engineering student & Java backend developer focused on building scalable backend services, efficient relational database schemas, and robust software architectures.",
  email: "ciradeepapril@gmail.com",
  github: "https://github.com/Ciradeep",
  linkedin: "https://linkedin.com/in/ciradeep-us-74ba1831a",
  location: "Tamil Nadu, India",
  web3formsKey: "60cc55bd-b97e-496f-b0ae-b0224aef66f7",
  resumePath: `${import.meta.env.BASE_URL}Ciradeep_US_Resume.pdf`
};

export const ABOUT_DETAILS = {
  summary: "I am an Electronics and Communication Engineering undergraduate at KPR Institute of Engineering and Technology with a dedicated focus on software development. My journey is driven by an obsession with writing clean, maintainable backend code, optimizing database interactions, and solving algorithmic challenges.",
  traits: [
    {
      title: "Backend Architecture",
      desc: "Architecting reliable server-side applications using Java, Spring Boot, and JDBC with focus on data integrity and RESTful design."
    },
    {
      title: "Algorithmic Thinking",
      desc: "Solid grasp of Data Structures and Algorithms to deliver optimal time and space complexity solutions."
    },
    {
      title: "Relational Databases",
      desc: "Designing normalized SQL databases, writing complex queries, and ensuring seamless application-to-database communication."
    },
    {
      title: "Engineering Mindset",
      desc: "Leveraging ECE hardware and logical fundamentals to deeply understand compute, concurrency, and low-level system performance."
    }
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Backend & Enterprise Core",
    description: "Core languages and frameworks for server-side architectures",
    iconName: "Server",
    skills: [
      {
        name: "Java",
        level: "Core Strength",
        description: "Object-Oriented Programming, Collections framework, Multithreading, Streams API, and JVM fundamentals",
        tag: "Primary Language"
      },
      {
        name: "Spring Boot",
        level: "Proficient",
        description: "RESTful Web Services, Dependency Injection, Spring MVC, Application Configuration",
        tag: "Framework"
      },
      {
        name: "JDBC",
        level: "Proficient",
        description: "Database connectivity, transaction management, PreparedStatement, ResultSet processing",
        tag: "Data Access"
      }
    ]
  },
  {
    title: "Database & Data Management",
    description: "Relational persistence and querying",
    iconName: "Database",
    skills: [
      {
        name: "SQL",
        level: "Proficient",
        description: "Complex Joins, Subqueries, Indexing, Schema Design, Constraints & Transactions",
        tag: "Relational"
      }
    ]
  },
  {
    title: "Algorithms & Problem Solving",
    description: "Computational foundations and logical thinking",
    iconName: "Binary",
    skills: [
      {
        name: "Data Structures & Algorithms",
        level: "Continuous Practice",
        description: "Arrays, LinkedLists, Trees, Graphs, Sorting, Searching, Dynamic Programming, and Complexity Analysis",
        tag: "CS Foundation"
      },
      {
        name: "Python",
        level: "Intermediate",
        description: "Scripting, rapid prototyping, data processing, and integration with AI/ML workflows",
        tag: "Programming"
      }
    ]
  },
  {
    title: "Frontend & Web Fundamentals",
    description: "Client-side interfaces and responsive presentation",
    iconName: "Layout",
    skills: [
      {
        name: "HTML, CSS & JavaScript",
        level: "Working Knowledge",
        description: "Responsive layouts, DOM manipulation, ES6+ features, modern frontend integration",
        tag: "Web Basics"
      }
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "lantra",
    title: "LANTRA",
    subtitle: "AI-Powered Indic Content Localization Platform",
    category: "AI & Full-Stack Platform",
    description: "An advanced content localization system built to overcome linguistic barriers in regional Indian languages. Employs natural language processing and modern backend services to translate, localize, and deliver context-aware content across Indic languages.",
    highlights: [
      "Engineered an automated localization pipeline supporting regional Indic language processing.",
      "Designed clean modular services with robust API endpoints for seamless text parsing and translation.",
      "Implemented structured data schemas and secure request handling for reliable localization throughput.",
      "Engineered user-friendly interface for content submission, status tracking, and exported results."
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Python",
      "AI / NLP",
      "SQL",
      "RESTful APIs"
    ],
    githubUrl: "https://github.com/Ciradeep",
    featured: true,
    status: "Active Development"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "samsung-hackathon",
    title: "Final Round Shortlist",
    organization: "Samsung Innovation Campus Hackathon",
    category: "Hackathon",
    icon: "Trophy",
    badgeText: "Finalist",
    description: "Successfully evaluated and shortlisted for the grand final round of the prestigious Samsung Innovation Campus Hackathon for developing innovative technology solutions."
  },
  {
    id: "hackerrank-certs",
    title: "HackerRank Certifications",
    organization: "HackerRank",
    category: "Certification",
    icon: "Award",
    badgeText: "Certified",
    description: "Earned verified skill certifications validating competencies in core problem solving, algorithmic challenges, and programming fundamentals."
  }
];

export const EDUCATION_DATA: Education = {
  institution: "KPR Institute of Engineering and Technology",
  degree: "Bachelor of Engineering (B.E.)",
  major: "Electronics and Communication Engineering",
  location: "Coimbatore, Tamil Nadu, India",
  description: "Pursuing rigorous engineering education combining strong electronics systems, digital signal concepts, and computation fundamentals with deep extracurricular immersion in computer science, software design, and Java backend development.",
  focusAreas: [
    "Object-Oriented Programming & Java Systems",
    "Data Structures & Algorithmic Problem Solving",
    "Database Management Systems (DBMS & SQL)",
    "Digital Logic & Microprocessor Architecture",
    "Computer Networks & Communication Protocols"
  ]
};
