// Categorized Skills with proficiency levels
// Categories: Programming Languages, Machine Learning & Data Science, Embedded Systems & Hardware, Web & Backend Technologies, DevOps & Engineering Practice, Core Computer Science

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
    description: 'Systems, native FFI kernels, scientific computing, and full-stack TypeScript.',
    skills: [
      { name: 'Python 3', level: 'Advanced', highlight: true },
      { name: 'C (Strict ANSI & Pointers)', level: 'Advanced', highlight: true },
      { name: 'C++17 (Native Kernels)', level: 'Proficient', highlight: true },
      { name: 'Rust (C-ABI FFI)', level: 'Proficient', highlight: true },
      { name: 'TypeScript', level: 'Advanced', highlight: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced' },
      { name: 'Dart', level: 'Proficient' },
      { name: 'SQL', level: 'Proficient' },
      { name: 'HTML5 / CSS3', level: 'Advanced' },
    ],
  },
  {
    title: 'Machine Learning & Data Science',
    description: 'Edge ML cascades, conformal uncertainty, purged backtesting, and hybrid RAG systems.',
    skills: [
      { name: 'Conformal Prediction', level: 'Advanced', highlight: true },
      { name: 'Scikit-Learn (RF & Isolation Forest)', level: 'Advanced', highlight: true },
      { name: 'Hybrid RAG (BM25 / TF-IDF / Cosine)', level: 'Advanced', highlight: true },
      { name: 'Gemini AI & Multi-Model Routing', level: 'Advanced', highlight: true },
      { name: 'Purged Walk-Forward Validation', level: 'Proficient', highlight: true },
      { name: 'OpenCV Computer Vision', level: 'Proficient', highlight: true },
      { name: 'Sentinel Hub Satellite NDVI', level: 'Advanced' },
      { name: 'Qiskit Quantum Simulation', level: 'Proficient' },
      { name: 'NumPy, Pandas & LightGBM', level: 'Advanced' },
    ],
  },
  {
    title: 'Embedded Systems & Hardware',
    description: 'Edge Linux gateways, microcontroller firmware, impedance spectroscopy, and fail-safe robotics.',
    skills: [
      { name: 'Raspberry Pi 4 Edge Compute', level: 'Advanced', highlight: true },
      { name: 'ESP32 / ESP32-S3 & Arduino', level: 'Advanced', highlight: true },
      { name: 'FDC1004 Leaf Capacitive Sensing', level: 'Advanced', highlight: true },
      { name: 'Electrochemical Impedance (EIS)', level: 'Proficient', highlight: true },
      { name: 'AD9833 & ADS1115 16-bit ADC', level: 'Proficient', highlight: true },
      { name: 'BLE 5.0 Rotating Nonce', level: 'Proficient', highlight: true },
      { name: '500ms Watchdog & Motor Control', level: 'Proficient' },
      { name: 'Multi-Sensor Arrays & Schematics', level: 'Advanced' },
    ],
  },
  {
    title: 'Web & Backend Technologies',
    description: 'Modern React/Next.js apps, 3D WebGL, Atlassian Forge, Web Audio FFT, and Python APIs.',
    skills: [
      { name: 'React 19 & Next.js 15', level: 'Advanced', highlight: true },
      { name: 'FastAPI & WebSockets', level: 'Advanced', highlight: true },
      { name: 'Three.js / WebGL / VRM', level: 'Proficient', highlight: true },
      { name: 'Tailwind CSS v4', level: 'Advanced', highlight: true },
      { name: 'Atlassian Forge / Rovo / MCP', level: 'Proficient', highlight: true },
      { name: 'Web Audio API (FFT) & PWAs', level: 'Proficient', highlight: true },
      { name: 'Flutter & Firebase (Firestore)', level: 'Advanced' },
      { name: 'PostgreSQL, SQLAlchemy & Redis', level: 'Proficient' },
    ],
  },
  {
    title: 'DevOps & Engineering Practice',
    description: 'Automated testing, security hardening, containerization, and edge CI/CD pipelines.',
    skills: [
      { name: 'Git & GitHub Actions CI/CD', level: 'Advanced', highlight: true },
      { name: 'Pytest, Vitest & Playwright E2E', level: 'Advanced', highlight: true },
      { name: 'Security Auditing (RBAC / Rules / CodeQL)', level: 'Proficient', highlight: true },
      { name: 'Vercel Edge & Serverless', level: 'Advanced', highlight: true },
      { name: 'Docker & Kubernetes / Helm', level: 'Proficient', highlight: true },
      { name: 'Linux / Bash / FFmpeg', level: 'Proficient' },
      { name: 'APK Static Analysis', level: 'Proficient' },
    ],
  },
  {
    title: 'Core Computer Science',
    description: 'Algorithmic paradigms, data structures, and kernel operating system principles.',
    skills: [
      { name: 'Data Structures (Queues, Trees, Hashing)', level: 'Advanced', highlight: true },
      { name: 'Dynamic Linked Lists & Pointers', level: 'Advanced', highlight: true },
      { name: 'LeetCode & Codeforces DSA', level: 'Proficient', highlight: true },
      { name: 'LinUCB Bandits (Sherman-Morrison)', level: 'Proficient', highlight: true },
      { name: 'POSIX Process Scheduling', level: 'Advanced', highlight: true },
      { name: 'Graph Theory & Link Prediction', level: 'Proficient' },
    ],
  },
];
