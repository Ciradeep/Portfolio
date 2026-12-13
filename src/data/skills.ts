/**
 * Skills listed on the resume / previous site. No percentages: only the
 * qualitative levels that were already written on the old site are shown.
 */
export interface Skill {
  name: string;
  /** Short monogram shown on the skill card. */
  glyph: string;
  note?: string;
  level?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: Skill[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Languages I build with every day',
    icon: 'Code2',
    skills: [
      { name: 'Java', glyph: 'Jv', level: 'Core Strength', note: 'OOP, Collections, Multithreading, Streams API, JVM fundamentals' },
      { name: 'Python', glyph: 'Py', note: 'Backends, scripting, data processing and AI/ML workflows' },
      { name: 'JavaScript', glyph: 'JS', note: 'ES6+, DOM, Node.js runtime' },
      { name: 'SQL', glyph: 'SQL', level: 'Proficient', note: 'Joins, subqueries, indexing, schema design, transactions' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    description: 'Server-side frameworks and protocols',
    icon: 'Server',
    skills: [
      { name: 'Spring Boot', glyph: 'SB', level: 'Proficient', note: 'REST services, dependency injection, Spring MVC' },
      { name: 'FastAPI', glyph: 'FA', note: 'Async Python APIs (LANTRA)' },
      { name: 'Node.js', glyph: 'N', note: 'Real-time servers (Exam Guardian)' },
      { name: 'Express.js', glyph: 'Ex' },
      { name: 'REST APIs', glyph: '{ }', note: 'Resource design, validation, error handling' },
      { name: 'JDBC', glyph: 'DB', level: 'Proficient', note: 'PreparedStatement, ResultSet, transactions' },
      { name: 'WebSocket', glyph: '⇄', note: 'Socket.IO event streaming' },
    ],
  },
  {
    id: 'database',
    title: 'Databases',
    description: 'Persistence and data modelling',
    icon: 'Database',
    skills: [
      { name: 'MySQL', glyph: 'My', note: 'Relational schema design and querying' },
      { name: 'Firebase', glyph: 'Fb', note: 'Authentication and realtime data' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & NLP',
    description: 'Applied AI and LLM fundamentals',
    icon: 'Sparkles',
    skills: [
      { name: 'RAG', glyph: 'RAG', note: 'Retrieval-augmented generation pipelines' },
      { name: 'Gemini API', glyph: 'Gm' },
      { name: 'LLM Prompt Design', glyph: '›_' },
      { name: 'TF-IDF Retrieval', glyph: 'tf' },
      { name: 'scikit-learn', glyph: 'sk' },
      { name: 'NLP', glyph: 'Aa' },
      { name: 'MediaPipe', glyph: 'MP', note: 'Face tracking for proctoring' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Daily workflow',
    icon: 'Wrench',
    skills: [
      { name: 'Git', glyph: 'Git' },
      { name: 'GitHub', glyph: 'GH' },
      { name: 'IntelliJ IDEA', glyph: 'IJ' },
      { name: 'Pytest', glyph: 'Pt' },
    ],
  },
  {
    id: 'concepts',
    title: 'Foundations',
    description: 'Computer-science fundamentals',
    icon: 'Binary',
    skills: [
      { name: 'Data Structures & Algorithms', glyph: 'DSA', level: 'Continuous Practice', note: 'Arrays, trees, graphs, DP, complexity analysis' },
      { name: 'Object-Oriented Programming', glyph: 'OOP' },
      { name: 'HTML, CSS & JavaScript', glyph: '</>', level: 'Working Knowledge', note: 'Responsive layouts, DOM, ES6+' },
    ],
  },
];

/** Technologies that float in the 3D hero scene. */
export const HERO_TECH = [
  { label: 'Java', glyph: 'Jv' },
  { label: 'Spring Boot', glyph: 'SB' },
  { label: 'React', glyph: '⚛' },
  { label: 'JavaScript', glyph: 'JS' },
  { label: 'Python', glyph: 'Py' },
  { label: 'SQL', glyph: 'SQL' },
  { label: 'GitHub', glyph: 'GH' },
  { label: 'Code', glyph: '</>' },
] as const;
