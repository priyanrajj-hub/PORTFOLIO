import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Terminal, Shield, ArrowUp, Mail, Code2, FileText, Bot } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon, RedditIcon } from './components/BrandIcons';
import { PERSONAL_INFO } from './data/portfolioData';
import { getResumeUrl, RESUME_FILENAME } from './utils/resume';

const InteractiveBannerCard = lazy(() =>
  import('./components/InteractiveBannerCard').then((m) => ({ default: m.InteractiveBannerCard }))
);
const ExperienceSection = lazy(() =>
  import('./components/ExperienceSection').then((m) => ({ default: m.ExperienceSection }))
);
const EducationSection = lazy(() =>
  import('./components/EducationSection').then((m) => ({ default: m.EducationSection }))
);
const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((m) => ({ default: m.ProjectsSection }))
);
const SkillsSection = lazy(() =>
  import('./components/SkillsSection').then((m) => ({ default: m.SkillsSection }))
);
const CertificatesSection = lazy(() =>
  import('./components/CertificatesSection').then((m) => ({ default: m.CertificatesSection }))
);
const MonthlyProgressTracker = lazy(() =>
  import('./components/MonthlyProgressTracker').then((m) => ({ default: m.MonthlyProgressTracker }))
);
const CompetitiveProfiles = lazy(() =>
  import('./components/CompetitiveProfiles').then((m) => ({ default: m.CompetitiveProfiles }))
);
const InteractiveTerminal = lazy(() =>
  import('./components/InteractiveTerminal').then((m) => ({ default: m.InteractiveTerminal }))
);
const RoadmapAndSpecs = lazy(() =>
  import('./components/RoadmapAndSpecs').then((m) => ({ default: m.RoadmapAndSpecs }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const AiVoiceAssistant = lazy(() =>
  import('./components/AiVoiceAssistant').then((m) => ({ default: m.AiVoiceAssistant }))
);

const LOWER_SECTION_IDS = new Set([
  'education',
  'experience',
  'projects',
  'skills',
  'certificates',
  'progress',
  'competitive',
  'terminal',
  'roadmap',
  'specs',
  'contact',
]);

export function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [assistantMounted, setAssistantMounted] = useState(false);
  const [lowerSectionsMounted, setLowerSectionsMounted] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      return LOWER_SECTION_IDS.has(window.location.hash.slice(1));
    }
    return false;
  });
  const pendingHashRef = useRef<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Defer heavy lower sections until scrolled near or navigated to via anchor link
  useEffect(() => {
    if (lowerSectionsMounted) {
      if (pendingHashRef.current) {
        const targetId = pendingHashRef.current;
        pendingHashRef.current = null;
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    const handleHashOrClick = (e: Event) => {
      if (e.type === 'click') {
        const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
        const hashId = anchor?.getAttribute('href')?.slice(1);
        if (hashId && LOWER_SECTION_IDS.has(hashId)) {
          pendingHashRef.current = hashId;
          setLowerSectionsMounted(true);
        }
        return;
      }
      const hashId = window.location.hash.slice(1);
      if (LOWER_SECTION_IDS.has(hashId)) {
        pendingHashRef.current = hashId;
        setLowerSectionsMounted(true);
      }
    };

    document.addEventListener('click', handleHashOrClick, { capture: true });
    window.addEventListener('hashchange', handleHashOrClick);

    const activateOnInteraction = () => setLowerSectionsMounted(true);
    window.addEventListener('scroll', activateOnInteraction, { once: true, passive: true });
    window.addEventListener('wheel', activateOnInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', activateOnInteraction, { once: true, passive: true });
    window.addEventListener('pointerdown', activateOnInteraction, { once: true, passive: true });
    window.addEventListener('keydown', activateOnInteraction, { once: true, passive: true });

    return () => {
      document.removeEventListener('click', handleHashOrClick, { capture: true });
      window.removeEventListener('hashchange', handleHashOrClick);
      window.removeEventListener('scroll', activateOnInteraction);
      window.removeEventListener('wheel', activateOnInteraction);
      window.removeEventListener('touchstart', activateOnInteraction);
      window.removeEventListener('pointerdown', activateOnInteraction);
      window.removeEventListener('keydown', activateOnInteraction);
    };
  }, [lowerSectionsMounted]);

  useEffect(() => {
    if (assistantMounted) return;
    const handleOpen = () => setAssistantMounted(true);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        setAssistantMounted(true);
      }
    };
    window.addEventListener('open-ai-chat', handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('open-ai-chat', handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [assistantMounted]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07080d] text-[#f4f1ea] selection:bg-[#ffb703] selection:text-[#07080d] relative font-sans">
      
      {/* Stark Precision Grid Background Pattern */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20 z-0"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 183, 3, 0.15) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
        aria-hidden="true"
      />

      {/* Primary Sticky Navbar with Scroll-spy */}
      <Navbar />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10">
        
        {/* Section 1: Hero, 3D Core & J.A.R.V.I.S. Mainframe */}
        <HeroSection />

        {lowerSectionsMounted && (
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <InteractiveBannerCard />
            <ExperienceSection />
            <EducationSection />
            <ProjectsSection />
            <SkillsSection />
            <CertificatesSection />
            <MonthlyProgressTracker />
            <CompetitiveProfiles />

            <section id="terminal" className="py-20 relative">
              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ffb703]/10 border border-[#ffb703]/25 text-[#ffb703] text-xs font-mono mb-2 shadow-sm">
                    <Terminal className="w-3.5 h-3.5 text-[#ffb703]" />
                    <span>INTERACTIVE CLI INTERFACE</span>
                  </div>
                  <h2 className="text-3xl font-extrabold text-[#f4f1ea] tracking-tight">
                    Mainframe <span className="bg-gradient-to-r from-[#ffb703] via-[#ff6b35] to-[#ffb703] bg-clip-text text-transparent">Shell Emulator</span>
                  </h2>
                  <p className="mt-2 text-xs md:text-sm text-[#9a9aa8]">
                    Execute live system calls with command history, tab completion, theme switcher, and diagnostics.
                  </p>
                </div>

                <InteractiveTerminal />
              </div>
            </section>

            <RoadmapAndSpecs />
            <ContactSection />
          </Suspense>
        )}

      </main>

      {/* Floating Back-to-Top Button (Appears after 600px of scroll) */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 p-3 rounded-xl bg-[#10121a]/90 hover:bg-[#171a25] text-[#ffb703] border border-white/10 hover:border-[#ffb703]/50 transition-all shadow-xl backdrop-blur-md group"
          aria-label="Back to top"
          title="Return to top of page"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}

      {/* Interactive AI Voice & Knowledge Assistant (on mobile at top, accessible from Navbar to avoid Hero CTA overlap) */}
      {assistantMounted ? (
        <Suspense fallback={null}>
          <AiVoiceAssistant initialOpen={true} showFloatingOnMobile={showBackToTop} />
        </Suspense>
      ) : (
        <div className={`${showBackToTop ? 'block' : 'hidden sm:block'} fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40`}>
          <button
            type="button"
            onClick={() => setAssistantMounted(true)}
            className="group relative flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#10121a]/95 hover:bg-[#171a25] border border-[#ffb703]/40 text-[#ffb703] shadow-2xl shadow-[#ffb703]/20 backdrop-blur-xl transition-all duration-300 transform hover:scale-105 focus:outline-none"
            aria-label="Open J.A.R.V.I.S. AI Assistant (Shortcut: /)"
            title="Open J.A.R.V.I.S. (Press /)"
          >
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#ffb703] to-[#ff6b35] flex items-center justify-center p-0.5 shadow-md shadow-[#ffb703]/40">
              <Bot className="w-4 h-4 text-[#07080d]" />
            </div>
            <span className="font-mono font-bold text-xs tracking-wider text-[#f4f1ea] group-hover:text-[#ffb703] transition-colors">
              J.A.R.V.I.S.
            </span>
            <span className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-white/[0.08] text-[10px] font-mono text-[#9a9aa8]">
              /
            </span>
            <span className="w-2 h-2 rounded-full bg-[#34d399]" />
          </button>
        </div>
      )}

      {/* Upgraded Semantic Footer */}
      <footer className="py-12 bg-[#07080d] border-t border-white/[0.08] text-xs font-mono text-[#9a9aa8] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
            
            {/* Brand & Tagline */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1.5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#ffb703] via-[#ff6b35] to-[#ffb703] flex items-center justify-center font-mono font-black text-[#07080d] text-xs">
                  P
                </div>
                <span className="font-heading font-bold text-[#f4f1ea] text-sm">
                  Priyanraj J
                </span>
                <span className="text-[#9a9aa8]">•</span>
                <span className="text-[#ffb703]">Stark Protocol</span>
              </div>
              <p className="text-xs text-[#9a9aa8] max-w-md">
                AI and embedded-systems engineer building secure, intelligent systems.
              </p>
            </div>

            {/* Social Links Matrix */}
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#f4f1ea] border border-white/[0.08] hover:border-[#ffb703]/40 transition"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#f4f1ea] border border-white/[0.08] hover:border-[#ffb703]/40 transition"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#ffb703] border border-white/[0.08] hover:border-[#ffb703]/40 transition"
                aria-label="LeetCode Profile"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#ff6b35] border border-white/[0.08] hover:border-[#ff6b35]/40 transition"
                aria-label="Instagram Profile"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.links.reddit}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#ff6b35] border border-white/[0.08] hover:border-[#ff6b35]/40 transition"
                aria-label="Reddit Profile"
              >
                <RedditIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.links.email}`}
                className="p-2.5 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#ffb703] border border-white/[0.08] hover:border-[#ffb703]/40 transition"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={getResumeUrl()}
                target="_blank"
                rel="noopener noreferrer"
                download={RESUME_FILENAME}
                className="px-3 py-2 rounded-xl bg-[#10121a] hover:bg-[#171a25] text-[#9a9aa8] hover:text-[#ffb703] border border-white/[0.08] hover:border-[#ffb703]/40 transition flex items-center gap-1.5 text-xs font-mono"
                aria-label="Download Resume PDF"
                title="Download Resume (PDF)"
              >
                <FileText className="w-4 h-4 text-[#ffb703]" />
                <span className="hidden sm:inline">Resume</span>
              </a>
            </div>

          </div>

          {/* Copyright Sub-bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9a9aa8]">
            <div className="flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-[#ffb703]" />
              <span>&copy; 2026 Priyanraj J. All Rights Reserved.</span>
            </div>

            <div>
              Engineered with React 19, TypeScript, Three.js & Tailwind CSS
            </div>

            <button
              onClick={scrollToTop}
              className="text-[#9a9aa8] hover:text-[#ffb703] flex items-center gap-1 transition"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
