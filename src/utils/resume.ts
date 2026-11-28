/**
 * Utility to reliably resolve the resume PDF URL across both
 * GitHub Pages (e.g. /PORTFOLIO/) and Vercel / custom domains (root /).
 */
export const getResumeUrl = (): string => {
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    // On GitHub Pages project site (/PORTFOLIO or /PORTFOLIO/)
    if (pathname.toLowerCase().startsWith('/portfolio')) {
      const match = pathname.match(/^(\/[^/]+)/);
      const prefix = match ? match[1] : '/PORTFOLIO';
      return `${prefix}/resume.pdf?v=20261128`;
    }
    const base = import.meta.env.BASE_URL || './';
    if (base === './') {
      return './resume.pdf?v=20261128';
    }
    return `${base.replace(/\/$/, '')}/resume.pdf?v=20261128`;
  }
  return './resume.pdf?v=20261128';
};

export const RESUME_FILENAME = 'Priyanraj_J_Resume.pdf';
