export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  /** Only set when a real deployment exists. */
  liveUrl?: string;
  status?: string;
  featured: boolean;
  /** Short mono label shown on the cover art. */
  glyph: string;
}

/**
 * Projects from the resume, linked to their public repositories on GitHub.
 * No live demo links are listed because none were found.
 */
export const PROJECTS: Project[] = [
  {
    id: 'lantra',
    title: 'LANTRA',
    subtitle: 'AI-Powered Indic Content Localization Platform',
    category: 'AI · NLP · Backend',
    description:
      'A platform that translates and culturally adapts digital content into 10 Indian languages, with FastAPI services for translation, batch localization, language detection and audio generation.',
    highlights: [
      'Built a platform to translate and culturally adapt digital content into 10 Indian languages.',
      'Developed FastAPI endpoints for translation, batch localization, language detection and audio generation.',
      'Implemented Hinglish normalization, transliteration and text-to-speech.',
      'Integrated IndicTrans2 with a Google Translate fallback and online/offline speech processing.',
    ],
    technologies: ['Python', 'FastAPI', 'NLP', 'IndicTrans2', 'Text-to-Speech'],
    githubUrl: 'https://github.com/Ciradeep/Lantra',
    featured: true,
    glyph: 'अ → A',
  },
  {
    id: 'email-ai',
    title: 'AI Email Response System',
    subtitle: 'RAG-Powered Suggested Replies for Customer Support',
    category: 'Applied AI · RAG',
    description:
      'A customer-support email assistant that uses retrieval-augmented generation to produce context-aware suggested replies, with an evaluation layer that penalizes unsafe or unsupported answers.',
    highlights: [
      'Built a customer-support email assistant using RAG to generate context-aware suggested replies.',
      'Used TF-IDF and cosine similarity to retrieve relevant historical email-response pairs.',
      'Integrated Gemini with prompts designed to reduce unsupported facts and unauthorized commitments.',
      'Designed an 8-dimension response evaluation system with safety penalties and human-review flags; ran automated tests against held-out data.',
    ],
    technologies: ['Python', 'RAG', 'Gemini API', 'TF-IDF', 'scikit-learn', 'Pytest'],
    githubUrl: 'https://github.com/Ciradeep/email-ai-response-system',
    featured: true,
    glyph: 'RAG',
  },
  {
    id: 'exam-guardian',
    title: 'Exam Guardian',
    subtitle: 'AI-Powered Online Proctoring System',
    category: 'Real-time · Computer Vision',
    description:
      'A real-time proctoring platform that uses face tracking to monitor gaze, head movement and multiple faces, streaming monitoring events to admin dashboards.',
    highlights: [
      'Built a real-time proctoring platform using face tracking to monitor gaze, head movement and multiple faces.',
      'Streamed monitoring events through Socket.IO with heuristic risk scoring for tab switching, face absence, multiple faces and voice activity.',
      'Added Firebase authentication, admin/student dashboards, mobile camera synchronization and exam reports.',
    ],
    technologies: ['Node.js', 'Socket.IO', 'MediaPipe', 'Firebase', 'JavaScript'],
    githubUrl: 'https://github.com/Ciradeep/proctorx-ai',
    featured: true,
    glyph: '◉ live',
  },
  {
    id: 'routewise',
    title: 'RouteWise',
    subtitle: 'Bus Arrival Prediction',
    category: 'Backend · Java',
    description:
      'A public-transport project that estimates bus arrival times using Java backend APIs and prediction algorithms.',
    highlights: ['Developing a public-transport project to estimate bus arrival times using Java backend APIs and prediction algorithms.'],
    technologies: ['Java', 'Backend APIs'],
    githubUrl: 'https://github.com/Ciradeep/RouteWise',
    status: 'In Development',
    featured: false,
    glyph: 'ETA',
  },
  {
    id: 'smart-home',
    title: 'Smart Home Control Panel',
    subtitle: 'Arduino UNO Home Automation Prototype',
    category: 'Embedded · IoT',
    description:
      'A home automation prototype built with Arduino, simulating a secure entry system, temperature monitoring, fan control and an alert system.',
    highlights: [
      'Password-protected entry using the Serial Monitor as keypad input.',
      'Fan speed control from a potentiometer, mapped to PWM output.',
      'LM35 temperature monitoring with blue / green / red LED status indicators.',
      'Buzzer alert on overheating or a wrong password. Built and simulated in Tinkercad.',
    ],
    technologies: ['Arduino UNO', 'LM35 Sensor', 'PWM', 'Tinkercad'],
    githubUrl: 'https://github.com/Ciradeep/Smart_Home_Control_Panel',
    featured: false,
    glyph: 'IoT',
  },
];

export const getProject = (id: string) => PROJECTS.find((p) => p.id === id);
