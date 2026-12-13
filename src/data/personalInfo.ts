/**
 * Single source of truth for personal details.
 * Everything here comes from the previous portfolio and the resume in /public.
 */
export const PERSONAL_INFO = {
  name: 'Ciradeep US',
  firstName: 'Ciradeep',
  role: 'Backend Developer',
  titles: ['Java Backend Developer', 'Python & FastAPI Developer', 'Applied AI / LLM Builder', 'ECE Undergraduate'],
  headline: 'Building Solutions Through Code.',
  intro:
    'ECE undergraduate with a strong software focus — building Python and Java backends with REST APIs and MySQL, and developing AI projects using RAG and LLM evaluation.',
  bio:
    'Electronics and Communication Engineering student at KPR Institute of Engineering and Technology with a strong passion for software engineering, robust backend development, and analytical problem-solving. Dedicated to designing efficient algorithms and scalable systems.',
  availability: 'Open to software developer internships, backend roles and technical collaborations.',
  email: 'ciradeepapril@gmail.com',
  location: 'Tamil Nadu, India',
  /** Public Web3Forms access key (designed to be used client-side). */
  web3formsKey: '60cc55bd-b97e-496f-b0ae-b0224aef66f7',
  resume: {
    path: `${import.meta.env.BASE_URL}Ciradeep_US_Resume.pdf`,
    fileName: 'Ciradeep_US_Resume.pdf',
  },
} as const;

export const ABOUT = {
  summary:
    'I am an Electronics and Communication Engineering undergraduate at KPR Institute of Engineering and Technology with a dedicated focus on software development. My journey is driven by writing clean, maintainable backend code, optimizing database interactions, and solving algorithmic challenges.',
  goal:
    'My goal is to grow as a software engineer working on reliable backend systems, APIs and LLM-powered applications — starting with an SDE internship where I can ship real features.',
  traits: [
    {
      title: 'Backend Architecture',
      desc: 'Building server-side applications with Java, Spring Boot, JDBC, FastAPI and Node.js, with a focus on data integrity and RESTful design.',
      icon: 'Server',
    },
    {
      title: 'Applied AI & LLMs',
      desc: 'Retrieval-augmented generation, prompt design and evaluation pipelines that keep model output grounded and safe.',
      icon: 'Sparkles',
    },
    {
      title: 'Algorithmic Thinking',
      desc: 'Solid grasp of Data Structures and Algorithms to deliver solutions with optimal time and space complexity.',
      icon: 'Binary',
    },
    {
      title: 'Engineering Mindset',
      desc: 'Leveraging ECE hardware and logic fundamentals to understand compute, concurrency and low-level system performance.',
      icon: 'Cpu',
    },
  ],
} as const;

export const EDUCATION = {
  institution: 'KPR Institute of Engineering and Technology',
  degree: 'Bachelor of Engineering (B.E.)',
  major: 'Electronics and Communication Engineering',
  location: 'Coimbatore, Tamil Nadu',
  cgpa: '8.095 / 10',
  description:
    'Combining electronics systems, digital signal concepts and computation fundamentals with deep extracurricular immersion in computer science, software design and backend development.',
  focusAreas: [
    'Object-Oriented Programming & Java Systems',
    'Data Structures & Algorithmic Problem Solving',
    'Database Management Systems (DBMS & SQL)',
    'Digital Logic & Microprocessor Architecture',
    'Computer Networks & Communication Protocols',
  ],
} as const;

export const EXPERIENCE = [
  {
    role: 'Embedded Systems and IoT Intern',
    company: 'TechUC Automation',
    location: 'Coimbatore',
    date: 'June 4–19, 2026',
  },
] as const;
