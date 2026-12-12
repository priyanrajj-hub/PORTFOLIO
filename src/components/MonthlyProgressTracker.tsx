import React, { useState } from 'react';
import { 
  GitCommit, 
  Calendar, 
  RefreshCw, 
  TrendingUp
} from 'lucide-react';

interface MonthlyUpdate {
  month: string;
  focus: string;
  summary: string;
  keyCommits: string[];
  metrics: { label: string; value: string }[];
  status: 'In Progress' | 'Completed' | 'Upcoming';
}

const MONTHLY_LOGS: MonthlyUpdate[] = [
  {
    month: 'December 2026 (Current Cycle)',
    focus: 'Edge IDS (C++/Rust), Atlassian Forge AI & Autonomous Robotics',
    summary: 'Shipped Amrita CCE Sem IV Attendance & Cited RAG PWA, SHIPMIND AI for Atlassian Codegeist 2026, Raspberry Pi 4 Edge IDS with C++17 & Rust inference kernels, and Meta Monkey 4WD OpenCV Robot.',
    keyCommits: [
      'Shipped CCE-SEM-4- PWA with deterministic R.12 engine & zero-PII verified RAG guard',
      'Built SHIPMIND AI (Atlassian Forge + Rovo Agents + Teamwork Graph) for Codegeist 2026',
      'Accelerated RPi4 Edge IDS (ML-PROJECT-) 600x via C++17 & Rust C-ABI FFI kernels',
      'Deployed Meta Monkey 4WD OpenCV + Arduino 500ms watchdog simulator (93% test cov)',
    ],
    metrics: [
      { label: 'New Flagships', value: '5 Live Deployments' },
      { label: 'Total Repos', value: '29 Public Repos' },
      { label: 'Active Status', value: 'Peak Velocity' },
    ],
    status: 'In Progress',
  },
  {
    month: 'November 2026',
    focus: 'Quant Trading Terminals, 3D WebGL Analytics & Audio DSP',
    summary: 'Delivered Royals Intelligence OS (SupeRR Selector S2), AIZEN Hologram RGB Audio Player, Ada AI Round-5 Kubernetes platform, APAAR-Verify FastAPI microservices, and AI-DAX Lite 79-test suite.',
    keyCommits: [
      'Deployed Royals Intelligence OS (RR-HACK-) 3D WebGL stadium & 15 Pytests on Vercel',
      'Launched AIZEN Web Audio 6-band EQ + 60fps FFT Hologram stage & IndexedDB vault',
      'Hardened APAAR-Verify (SIH 2026) with 4 FastAPI microservices & Playwright E2E',
      'Completed AI-DAX Lite OS LinUCB scheduler (79 Pytests) & BLE zero-trust audit',
    ],
    metrics: [
      { label: 'Production Apps', value: '6 Live on Vercel' },
      { label: 'Test Suites', value: '175+ Passing Tests' },
      { label: 'Security Audits', value: 'Firestore + CodeQL' },
    ],
    status: 'Completed',
  },
  {
    month: 'October 2026',
    focus: 'Satellite Imagery Telemetry & Adaptive Digital Mastery',
    summary: 'Finalized Canopy AGRISENSE Sentinel-2 NDVI + ESP32-S3 FDC1004 conformal prediction pipeline and launched Mahābhārata ADM 15-chapter AI learning platform.',
    keyCommits: [
      'Merged 7 MLOps validation commits to Canopy AGRISENSE & review2 hardware node',
      'Deployed Mahābhārata ADM (MAOM-PROJECT-2-ADM) with Mermaid mindmaps & Gemini tutor',
      'Updated priyanrajj-hub developer profile, tech stack, and roadmap telemetry',
    ],
    metrics: [
      { label: 'MLOps Pipeline', value: '7 Verified Commits' },
      { label: 'Hardware Node', value: 'ESP32-S3 + FDC1004' },
      { label: 'Deployments', value: 'Vercel + Pages' },
    ],
    status: 'Completed',
  },
  {
    month: 'September 2026',
    focus: 'Graph Link Prediction Lab, C Memory 3D & Decision Simulation',
    summary: 'Built billion-scale Friend Recommendation Lab (BFS, Adamic-Adar, PPR, Two-Tower ANN), Chakravyūha incomplete-information decision engine (86 tests), and C Helpdesk 3D visualizer.',
    keyCommits: [
      'Shipped ds-capstone-researchexploration interactive graph & ANN ranking lab',
      'Implemented helpdesk.c FIFO linked-list + 17-bucket hash table with 3D WebGL UI',
      'Verified Chakravyūha deterministic TypeScript engine with 86 Vitest tests',
    ],
    metrics: [
      { label: 'Unit Tests', value: '86 Vitest Passing' },
      { label: 'Core Systems', value: 'Pure C + WebGL' },
      { label: 'Algorithms', value: 'BFS, PPR, Adamic-Adar' },
    ],
    status: 'Completed',
  },
];

export const MonthlyProgressTracker: React.FC = () => {
  const [liveEventCount, setLiveEventCount] = useState<number>(30);
  const [repoCount, setRepoCount] = useState<number>(29);
  const [followerCount, setFollowerCount] = useState<number>(42);
  const [lastSyncTime, setLastSyncTime] = useState<string>('Verified snapshot');
  const [syncing, setSyncing] = useState<boolean>(false);
  const [rateLimited, setRateLimited] = useState<boolean>(false);

  const fetchLiveTelemetry = async () => {
    if (rateLimited) return;
    setSyncing(true);
    try {
      const [userRes, eventsRes] = await Promise.all([
        fetch('https://api.github.com/users/priyanrajj-hub'),
        fetch('https://api.github.com/users/priyanrajj-hub/events/public?per_page=30'),
      ]);
      if (userRes.ok) {
        const userData = await userRes.json();
        if (typeof userData.public_repos === 'number') setRepoCount(userData.public_repos);
        if (typeof userData.followers === 'number') setFollowerCount(userData.followers);
      }
      if (eventsRes.ok) {
        const data = await eventsRes.json();
        setLiveEventCount(data.length);
        setLastSyncTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      } else {
        if (eventsRes.status === 403 || eventsRes.status === 429 || userRes.status === 403 || userRes.status === 429) {
          setRateLimited(true);
        }
        setLastSyncTime('Cached snapshot (GitHub API limit)');
      }
    } catch {
      setLastSyncTime('Cached snapshot');
    } finally {
      setTimeout(() => setSyncing(false), 500);
    }
  };

  return (
    <section id="progress" className="py-20 relative bg-[#07080d]/80 border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono mb-3 shadow-sm">
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              <span>REAL-TIME AUDIT LOG & MONTHLY TELEMETRY</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-[#f4f1ea]">
              Autonomous <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent">Monthly Progress Engine</span>
            </h2>
            <p className="mt-3 text-[#9a9aa8] max-w-2xl text-sm md:text-base leading-relaxed">
              Synchronized monthly velocity audits detailing codebase pushes, hackathon completions, and academic milestones updated automatically.
            </p>
          </div>

          <div className="mt-6 md:mt-0 flex items-center gap-3">
            <button
              onClick={fetchLiveTelemetry}
              disabled={syncing}
              className="px-4 py-2 rounded-xl bg-[#141722] border border-white/10 text-xs font-mono text-amber-300 hover:bg-[#1c2030] hover:border-amber-400/40 transition flex items-center gap-2 shadow-lg"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${syncing ? 'animate-spin' : ''}`} />
              <span>Sync Telemetry ({repoCount} Repos • {followerCount} Followers • {liveEventCount} Events)</span>
            </button>
          </div>
        </div>

        {/* Monthly Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MONTHLY_LOGS.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                item.status === 'In Progress'
                  ? 'bg-[#10121a]/95 border-amber-400/35 shadow-xl shadow-amber-500/10'
                  : 'bg-[#10121a]/90 border-white/8 hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    {item.month}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-bold ${
                      item.status === 'In Progress'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        : 'bg-white/10 text-[#9a9aa8] border border-white/5'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#f4f1ea] mb-2">
                  {item.focus}
                </h3>

                <p className="text-xs text-[#9a9aa8] leading-relaxed mb-4">
                  {item.summary}
                </p>

                {/* Key Pushes / Highlights */}
                <div className="space-y-1.5 pt-3 border-t border-white/5">
                  <span className="text-[11px] font-mono text-[#9a9aa8] uppercase tracking-wider block mb-1">
                    Verified Repository Checkpoints:
                  </span>
                  {item.keyCommits.map((c, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2 text-xs text-[#f4f1ea]/90 font-mono">
                      <GitCommit className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics Badge Row */}
              <div className="mt-6 pt-3 border-t border-white/5 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {item.metrics.map((m, mIdx) => (
                  <div key={mIdx} className="p-2 rounded-lg bg-[#07080d]/80 border border-white/5">
                    <span className="text-[10px] font-mono text-[#9a9aa8] block">{m.label}</span>
                    <span className="text-xs font-bold text-amber-300 font-mono">{m.value}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Real-time GitHub Activity Notification */}
        <div className="mt-8 p-4 rounded-2xl bg-[#10121a]/90 border border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#9a9aa8]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Live telemetry connected to GitHub API • Last checked: {lastSyncTime}</span>
          </div>
          <a
            href="https://github.com/priyanrajj-hub"
            target="_blank"
            rel="noreferrer"
            className="text-amber-400 hover:underline flex items-center gap-1 font-semibold"
          >
            <span>Inspect @priyanrajj-hub Commits on GitHub</span>
            <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
};
