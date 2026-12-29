import { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Code2,
  Menu,
  Snowflake,
  X,
  Zap,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  frostEnabled: boolean;
  onToggleFrost: () => void;
  activeSection: string;
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Tech Stack', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({
  frostEnabled,
  onToggleFrost,
  activeSection,
  onOpenContact,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  // Update scroll progress bar directly via DOM ref (zero React re-renders on scroll)
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const bar = progressBarRef.current;
      if (bar) {
        const doc = document.documentElement;
        const total = doc.scrollHeight - window.innerHeight;
        const ratio = total <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / total));
        bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-white/95 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-bright rounded-xl"
        >
          <span className="w-9 h-9 rounded-xl gold-ring p-[1.5px] shrink-0 flex items-center justify-center">
            <span className="w-full h-full rounded-lg bg-white flex items-center justify-center font-headline font-extrabold text-sm text-orange-deep">
              {PROFILE.initials}
            </span>
          </span>
          <div className="min-w-0">
            <span className="block font-headline font-extrabold text-base sm:text-lg text-ink tracking-tight truncate">
              {PROFILE.shortName}
            </span>
            <span className="block font-mono text-[11px] text-gold-deep truncate">
              {PROFILE.handle}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-6 font-body text-sm font-semibold text-ink-muted"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`whitespace-nowrap shrink-0 transition-colors relative py-1 ${
                  isActive ? 'text-orange-deep' : 'hover:text-orange-deep'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-gold-bright to-orange-bright"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions + Frost Toggle + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleFrost}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/75 border border-white/90 text-gold-deep hover:text-orange-deep font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-bright"
            aria-pressed={frostEnabled}
          >
            <Snowflake className={`w-3.5 h-3.5 ${frostEnabled ? 'text-orange-bright' : ''}`} />
            <span>{frostEnabled ? 'Frost On' : 'Frost Off'}</span>
          </button>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/75 border border-white/90 text-orange-deep hover:bg-white font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <BadgeCheck className="w-3.5 h-3.5" />
            <span>LinkedIn</span>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/75 border border-white/90 text-gold-deep hover:text-orange-deep hover:bg-white font-mono text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="shine-cta inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white font-headline font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-bright focus-visible:ring-offset-2"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>Hire Me</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 rounded-xl bg-white/80 border border-white/90 flex items-center justify-center text-ink cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Live Gold-Orange Scroll Progress Ribbon */}
      <div aria-hidden="true" className="h-[2.5px] w-full bg-transparent overflow-hidden">
        <div
          ref={progressBarRef}
          className="h-full origin-left bg-gradient-to-r from-amber-300 via-orange-500 to-amber-500 will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/80 bg-white/95 px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeSection === link.id
                  ? 'bg-surface-orange text-orange-deep'
                  : 'text-ink hover:bg-surface-gold'
              }`}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onToggleFrost}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-mono font-semibold text-gold-deep bg-surface-gold/80 border border-amber-200/80 cursor-pointer"
          >
            <Snowflake className="w-3.5 h-3.5" />
            <span>{frostEnabled ? 'Frost Shimmer: On' : 'Frost Shimmer: Off'}</span>
          </button>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-semibold text-orange-deep bg-surface-orange/80 border border-orange-200/80"
            >
              <BadgeCheck className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono font-semibold text-gold-deep bg-surface-gold/80 border border-amber-200/80"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
