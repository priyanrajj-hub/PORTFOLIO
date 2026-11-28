// Categorized Skills with proficiency levels
// Categories: Programming Languages, Machine Learning & Data, Embedded & Hardware, Web & Backend, DevOps & Practices, Computer Science

export interface SkillItem {
  name: string;
  level: 'Advanced' | 'Proficient' | 'Familiar';
  highlight?: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Programming Languages',
    description: 'Core systems, scientific, and application development languages.',
    skills: [
      { name: 'Python 3', level: 'Advanced', highlight: true },
      { name: 'C (Strict ANSI & Pointers)', level: 'Advanced', highlight: true },
      { name: 'C++', level: 'Proficient', highlight: true },
      { name: 'TypeScript', level: 'Proficient', highlight: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'Dart', level: 'Proficient' },
      { name: 'SQL', level: 'Proficient' },
      { name: 'HTML5 / CSS3', level: 'Advanced' },
    ],
  },
  {
    title: 'Machine Learning & Data Science',
    description: 'Statistically calibrated models, satellite time series, and uncertainty estimation.',
    skills: [
      { name: 'Conformal Prediction (Uncertainty)', level: 'Advanced', highlight: true },
      { name: 'Scikit-Learn (Random Forest)', level: 'Advanced', highlight: true },
      { name: 'LightGBM & Gradient Boosting', level: 'Proficient', highlight: true },
      { name: 'Sentinel Hub Satellite NDVI', level: 'Advanced', highlight: true },
      { name: 'Walk-Forward Out-of-Sample Testing', level: 'Proficient', highlight: true },
      { name: 'RAG Pipelines & LLMs (Gemini)', level: 'Advanced', highlight: true },
      { name: 'MLOps Pipeline Validation', level: 'Proficient', highlight: true },
      { name: 'NumPy & Pandas', level: 'Advanced' },
    ],
  },
  {
    title: 'Embedded Systems & Hardware',
    description: 'Microcontroller firmware, impedance spectroscopy, and sensor interfacing.',
    skills: [
      { name: 'ESP32 & Arduino Firmware', level: 'Advanced', highlight: true },
      { name: 'FDC1004 Leaf Capacitive Sensing', level: 'Advanced', highlight: true },
      { name: 'Electrochemical Impedance (EIS)', level: 'Proficient', highlight: true },
      { name: 'AD9833 Signal Gen & ADS1115 ADC', level: 'Proficient', highlight: true },
      { name: 'BLE 5.0 Proximity Handshakes', level: 'Proficient', highlight: true },
      { name: 'Multi-Sensor Arrays (Gas/DHT11/US)', level: 'Advanced' },
      { name: 'Hardware Schematics & Wiring', level: 'Proficient' },
      { name: 'CAN Bus Basics', level: 'Familiar' },
    ],
  },
  {
    title: 'Web & Backend Technologies',
    description: 'Modern front-end frameworks, 3D WebGL, mobile development, and APIs.',
    skills: [
      { name: 'React 19', level: 'Advanced', highlight: true },
      { name: 'Three.js / WebGL / VRM', level: 'Proficient', highlight: true },
      { name: 'Tailwind CSS v4', level: 'Advanced', highlight: true },
      { name: 'Flutter (Mobile App)', level: 'Proficient', highlight: true },
      { name: 'FastAPI & RESTful APIs', level: 'Proficient', highlight: true },
      { name: 'Flask & Streamlit', level: 'Advanced' },
      { name: 'Node.js', level: 'Proficient' },
      { name: 'Firebase (Firestore & Auth)', level: 'Advanced', highlight: true },
      { name: 'SQLite', level: 'Proficient' },
    ],
  },
  {
    title: 'DevOps & Engineering Practice',
    description: 'Continuous integration, security auditing, and cloud infrastructure.',
    skills: [
      { name: 'Git & GitHub', level: 'Advanced', highlight: true },
      { name: 'GitHub Actions (CI/CD)', level: 'Proficient', highlight: true },
      { name: 'Security Auditing (Firestore/RBAC)', level: 'Proficient', highlight: true },
      { name: 'Vercel Edge & Serverless', level: 'Proficient', highlight: true },
      { name: 'Linux / Bash Shell', level: 'Proficient' },
      { name: 'Automated Testing Suites', level: 'Proficient', highlight: true },
      { name: 'APK Static Analysis', level: 'Proficient' },
    ],
  },
  {
    title: 'Core Computer Science',
    description: 'Algorithmic paradigms, data structures, and kernel operating system principles.',
    skills: [
      { name: 'Data Structures (FIFO Queues/Trees)', level: 'Advanced', highlight: true },
      { name: 'Dynamic Linked Lists & Pointers', level: 'Advanced', highlight: true },
      { name: 'LeetCode Problem Solving', level: 'Proficient', highlight: true },
      { name: 'LinUCB Multi-Armed Bandits', level: 'Proficient', highlight: true },
      { name: 'POSIX Process Scheduling', level: 'Advanced', highlight: true },
      { name: 'Graph Theory & Link Prediction', level: 'Proficient' },
    ],
  },
];
