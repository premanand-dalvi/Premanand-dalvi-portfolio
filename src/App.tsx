import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  BadgeCheck,
  Box,
  Check,
  ChevronDown,
  ChevronUp,
  Cloud,
  Code2,
  Copy,
  ExternalLink,
  Mail,
  Network,
  Rocket,
  ShieldCheck,
  ShieldHalf,
  Terminal,
  Trophy,
} from 'lucide-react';
import { ContactModal } from './components/ContactModal';
import { FrostGlassCard } from './components/FrostGlassCard';
import { FrostParticles } from './components/FrostParticles';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { SafeImage } from './components/SafeImage';
import { ShinyBackdrop } from './components/ShinyBackdrop';
import { TechMarquee } from './components/TechMarquee';
import {
  CERTIFICATES,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificateItem,
  type ProjectCategory,
  type ProjectItem,
  type SkillGroup,
} from './data/portfolio';

const FROST_STORAGE_KEY = 'pd_portfolio_frost_enabled';

function SkillIcon({ icon }: { icon: SkillGroup['icon'] }) {
  switch (icon) {
    case 'cloud':
      return <Cloud className="w-[18px] h-[18px]" />;
    case 'hub':
      return <Network className="w-[18px] h-[18px]" />;
    case 'rocket':
      return <Rocket className="w-[18px] h-[18px]" />;
    case 'shield':
      return <ShieldHalf className="w-[18px] h-[18px]" />;
  }
}

function CertIcon({ icon }: { icon: CertificateItem['icon'] }) {
  switch (icon) {
    case 'award':
      return <Award className="w-[18px] h-[18px]" />;
    case 'verified_user':
      return <ShieldCheck className="w-[18px] h-[18px]" />;
    case 'code_blocks':
      return <Code2 className="w-[18px] h-[18px]" />;
    case 'military_tech':
      return <Trophy className="w-[18px] h-[18px]" />;
  }
}

export default function App() {
  const [frostEnabled, setFrostEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(FROST_STORAGE_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });

  const [roleIndex, setRoleIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSkillId, setActiveSkillId] = useState<string | null>(null);
  const [expandedExpId, setExpandedExpId] = useState<string | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('projects');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem(FROST_STORAGE_KEY, String(frostEnabled));
    } catch {
      // ignore storage errors
    }
  }, [frostEnabled]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roleTicker.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const sectionIds = ['projects', 'skills', 'experience', 'certificates', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Scroll-reveal entrance for below-the-fold sections
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (els.length === 0) return;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px' }
    );

    els.forEach((el) => revealObserver.observe(el));

    // Guarantee all sections become visible even if an observer is throttled
    const safetyTimer = window.setTimeout(() => {
      els.forEach((el) => el.classList.add('reveal-visible'));
    }, 400);

    return () => {
      window.clearTimeout(safetyTimer);
      revealObserver.disconnect();
    };
  }, []);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      showToast('Email copied to clipboard');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast(`Email: ${PROFILE.email}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col hero-glow text-ink font-body">
      {/* Freezing Frost Shimmer Layer */}
      <FrostParticles enabled={frostEnabled} />

      {/* Upgraded Shiny Aurora, Grid, Sparkles & Cursor Spotlight Backdrop */}
      <ShinyBackdrop enabled={frostEnabled} />

      {/* Sticky Frosted Glass Navbar with Live Scroll Progress Ribbon */}
      <Navbar
        frostEnabled={frostEnabled}
        onToggleFrost={() => setFrostEnabled((prev) => !prev)}
        activeSection={activeSection}
        onOpenContact={() => setContactOpen(true)}
      />

      <main id="top" className="flex-1 relative z-10">
        {/* Bento Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Portrait Card with Rotating Conic Halo & Subtle Orbit Ring */}
            <div
              className="lg:col-span-5 lg:order-2 flex justify-center animate-in-up"
              style={{ animationDelay: '120ms' }}
            >
              <div className="relative w-full max-w-sm">
                <div
                  aria-hidden="true"
                  className="orbit-halo pointer-events-none hidden sm:block absolute -inset-4 rounded-[2.2rem] border border-dashed border-amber-400/45"
                />
                <div className="relative gold-ring portrait-float p-1.5 rounded-3xl">
                  <div className="rounded-[20px] overflow-hidden bg-white/55 backdrop-blur-2xl">
                    <div className="relative bg-surface-gold">
                      <SafeImage
                        src={PROFILE.portraitUrl}
                        alt={PROFILE.portraitAlt}
                        fallbackTitle={PROFILE.shortName}
                        fallbackSubtitle={PROFILE.tagline}
                        variant="portrait"
                        className="w-full h-80 sm:h-96 object-cover object-top"
                      />
                    </div>
                    <div className="bg-white/80 backdrop-blur-2xl border-t border-white/95 px-4 py-3.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-headline font-bold text-sm text-ink">
                          {PROFILE.shortName}
                        </p>
                        <p className="font-mono text-[11px] text-orange-deep font-medium">
                          {PROFILE.tagline}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 border border-white/95 font-mono text-[11px] font-semibold text-gold-deep shrink-0 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-orange-bright status-ping" />
                        {PROFILE.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Copy & Bento Stats */}
            <div className="lg:col-span-7 lg:order-1 space-y-6 animate-in-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/75 backdrop-blur-xl border border-white/95 text-gold-deep font-mono text-xs font-semibold shadow-sm max-w-full">
                <span className="w-2 h-2 rounded-full bg-orange-bright status-ping shrink-0" />
                <span key={roleIndex} className="animate-ticker truncate">
                  {PROFILE.roleTicker[roleIndex]}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-headline font-extrabold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight leading-tight text-balance">
                  Engineering <span className="shimmer-text">AWS &amp; EKS</span> Systems With
                  Precision.
                </h1>
                <p className="text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed text-pretty">
                  I’m <strong className="text-ink font-semibold">{PROFILE.fullName}</strong> — a
                  BCA graduate (8.58 CGPA) &amp; Cloud/DevOps Engineer building automated AWS
                  infrastructure, zero-trust Kubernetes clusters, microservices video platforms, and
                  real-time MERN apps.
                </p>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="shine-cta inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-white font-headline font-bold text-sm sm:text-base whitespace-nowrap shrink-0"
                >
                  <span>Explore {PROJECTS.length} Projects</span>
                  <ArrowDown className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/75 backdrop-blur-xl border border-white/95 hover:bg-white/95 text-orange-deep font-mono text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <BadgeCheck className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/75 backdrop-blur-xl border border-white/95 hover:bg-white/95 text-ink font-mono text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Terminal className="w-4 h-4 text-gold-deep" />
                  <span>{PROFILE.handle}</span>
                </a>
              </div>

              {/* Frosted Glass Bento Metric Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {PROFILE.metrics.map((metric) => (
                  <FrostGlassCard key={metric.label} className="rounded-2xl p-3.5">
                    <div className="relative z-10">
                      <p
                        className={`font-mono text-[11px] uppercase font-semibold ${
                          metric.tone === 'gold' ? 'text-gold-deep' : 'text-orange-deep'
                        }`}
                      >
                        {metric.label}
                      </p>
                      <p className="font-headline font-extrabold text-xl text-ink mt-0.5 tabular-nums">
                        {metric.value}
                      </p>
                    </div>
                  </FrostGlassCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Infinite Animated Tech Stack Marquee */}
        <TechMarquee />

        {/* Featured Projects (Balanced 2x2 Grid for 4 Projects) */}
        <section
          id="projects"
          className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 scroll-mt-16"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/65 backdrop-blur-md border border-white/85 font-mono text-xs font-semibold text-orange-deep mb-2 shadow-sm">
                <Box className="w-3.5 h-3.5" />
                VERIFIED PROJECTS • {PROFILE.handle}
              </span>
              <h2 className="font-headline font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
                Featured AWS, Microservices &amp; MERN Builds
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-1">
                Real production-style architectures from my Cloud, DevOps &amp; full-stack
                engineering work. Click any card to inspect its pipeline.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {(
                [
                  { id: 'all', label: `All (${PROJECTS.length})` },
                  { id: 'aws', label: 'AWS & Cloud' },
                  { id: 'mern', label: 'MERN' },
                ] as Array<{ id: ProjectCategory; label: string }>
              ).map((tab) => {
                const active = projectFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setProjectFilter(tab.id)}
                    className={`px-3.5 py-1.5 rounded-full font-mono text-xs font-semibold cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0 ${
                      active
                        ? 'shine-cta text-white shadow-sm'
                        : 'bg-white/60 backdrop-blur-md border border-white/85 text-ink-muted hover:text-ink hover:bg-white/85'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 items-stretch ${
              filteredProjects.length === 1 ? 'md:grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
            }`}
          >
            {filteredProjects.map((project, idx) => (
              <FrostGlassCard
                key={project.id}
                as="article"
                style={{ animationDelay: `${idx * 80}ms` }}
                className="animate-in-up rounded-3xl overflow-hidden flex flex-col h-full cursor-pointer focus-within:ring-2 focus-within:ring-orange-bright group"
                onClick={() => setSelectedProject(project)}
              >
                <div
                  className={`relative aspect-video overflow-hidden border-b border-white/75 ${
                    project.surfaceTone === 'gold' ? 'bg-surface-gold' : 'bg-surface-orange'
                  }`}
                >
                  <SafeImage
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.badgeText}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-white/95 font-mono text-[11px] font-semibold shadow-sm ${
                      project.badgeTone === 'gold' ? 'text-gold-deep' : 'text-orange-deep'
                    }`}
                  >
                    {project.badgeText}
                  </span>
                </div>

                <div className="relative z-10 p-6 flex-1 flex flex-col gap-4">
                  <div>
                    <h3 className="font-headline font-bold text-xl sm:text-2xl text-ink">
                      {project.title}
                    </h3>
                    <p
                      className={`text-xs font-mono mt-0.5 font-medium ${
                        project.badgeTone === 'gold' ? 'text-orange-deep' : 'text-gold-deep'
                      }`}
                    >
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-ink-muted mt-2.5 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`px-2.5 py-1 rounded-lg bg-white/65 border border-white/90 font-mono text-[11px] font-medium ${
                          tag.tone === 'gold' ? 'text-gold-deep' : 'text-orange-deep'
                        }`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-amber-900/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="font-mono text-xs text-ink-muted hover:text-ink underline-offset-2 hover:underline cursor-pointer text-left"
                    >
                      {project.footerNote}
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-headline font-bold text-xs text-orange-deep hover:text-gold-deep transition-colors shrink-0"
                    >
                      <span>GitHub</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </FrostGlassCard>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section
          id="skills"
          className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/70 scroll-mt-16"
        >
          <div className="mb-8">
            <h2 className="font-headline font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
              Cloud &amp; DevOps Stack
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1">
              Core infrastructure, container orchestration, CI/CD, and security tooling.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {SKILL_GROUPS.map((group, idx) => {
              const isExpanded = activeSkillId === group.id;
              return (
                <FrostGlassCard
                  key={group.id}
                  className="rounded-2xl p-5 flex flex-col cursor-pointer"
                  onClick={() => setActiveSkillId((prev) => (prev === group.id ? null : group.id))}
                >
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className={`icon-pop w-9 h-9 rounded-xl bg-white/85 border border-white/95 flex items-center justify-center mb-3 shadow-sm ${
                          group.accent === 'gold' ? 'text-gold-deep' : 'text-orange-deep'
                        }`}
                        style={{ animationDelay: `${idx * 0.4}s` }}
                      >
                        <SkillIcon icon={group.icon} />
                      </div>
                      <button
                        type="button"
                        aria-label={
                          isExpanded
                            ? `Collapse ${group.title} tools`
                            : `Expand ${group.title} tools`
                        }
                        className="text-ink-muted hover:text-orange-deep p-1 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveSkillId((prev) => (prev === group.id ? null : group.id));
                        }}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    <h3 className="font-headline font-bold text-base text-ink">{group.title}</h3>
                    {isExpanded ? (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`px-2 py-0.5 rounded-md bg-white/80 border border-white/95 font-mono text-[11px] font-medium ${
                              group.accent === 'gold' ? 'text-gold-deep' : 'text-orange-deep'
                            }`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">
                        {group.description}
                      </p>
                    )}
                  </div>
                </FrostGlassCard>
              );
            })}
          </div>
        </section>

        {/* Experience & Education */}
        <section
          id="experience"
          className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/70 scroll-mt-16"
        >
          <div className="mb-8">
            <h2 className="font-headline font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
              Experience &amp; Education
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-1">
              Hands-on cloud support, DevOps engineering, and full-stack internships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {EXPERIENCES.map((exp) => {
              const isOpen = expandedExpId === exp.id;
              return (
                <FrostGlassCard
                  key={exp.id}
                  as="article"
                  className="rounded-2xl p-5 flex flex-col justify-between gap-3 cursor-pointer"
                  onClick={() => setExpandedExpId((prev) => (prev === exp.id ? null : exp.id))}
                >
                  <div className="relative z-10 flex flex-col h-full justify-between gap-3">
                    <div>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          exp.accent === 'orange' ? 'text-orange-deep' : 'text-gold-deep'
                        }`}
                      >
                        {exp.period}
                      </span>
                      <h3 className="font-headline font-bold text-base text-ink mt-1">
                        {exp.role}
                      </h3>
                      <p
                        className={`text-xs font-semibold ${
                          exp.accent === 'orange' ? 'text-gold-deep' : 'text-orange-deep'
                        }`}
                      >
                        {exp.organization}
                      </p>
                      <p className="text-xs sm:text-sm text-ink-muted mt-2 leading-relaxed">
                        {exp.summary}
                      </p>
                      {isOpen && (
                        <ul className="mt-3 pt-3 border-t border-amber-900/10 space-y-1.5 text-xs text-ink-muted leading-relaxed">
                          {exp.highlights.map((hl) => (
                            <li key={hl} className="flex items-start gap-1.5">
                              <span
                                className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                                  exp.accent === 'orange' ? 'bg-orange-bright' : 'bg-gold-bright'
                                }`}
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedExpId((prev) => (prev === exp.id ? null : exp.id));
                      }}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-orange-deep hover:text-gold-deep transition-colors self-start cursor-pointer"
                    >
                      <span>{isOpen ? 'Show less' : 'Key highlights'}</span>
                      {isOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </FrostGlassCard>
              );
            })}
          </div>
        </section>

        {/* Certificates & LinkedIn Credentials */}
        <section
          id="certificates"
          className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-white/70 scroll-mt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/65 backdrop-blur-md border border-white/85 font-mono text-xs font-semibold text-gold-deep mb-2 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-orange-deep" />
                VERIFIED CREDENTIALS
              </span>
              <h2 className="font-headline font-extrabold text-2xl sm:text-3xl text-ink tracking-tight">
                Certificates &amp; LinkedIn Profile
              </h2>
              <p className="text-sm sm:text-base text-ink-muted mt-1">
                AWS, Datacom &amp; Deloitte job simulations, internships, and hands-on training credentials.
              </p>
            </div>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shine-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-white font-headline font-bold text-xs sm:text-sm shrink-0 self-start md:self-auto whitespace-nowrap"
            >
              <BadgeCheck className="w-4 h-4" />
              <span>View LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {CERTIFICATES.map((cert) => (
              <FrostGlassCard
                key={cert.id}
                as="article"
                className="rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="relative z-10 flex flex-col h-full justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`w-9 h-9 rounded-xl bg-white/75 border border-white/95 flex items-center justify-center shadow-sm ${
                          cert.accent === 'orange' ? 'text-orange-deep' : 'text-gold-deep'
                        }`}
                      >
                        <CertIcon icon={cert.icon} />
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full bg-white/75 border border-white/90 font-mono text-[10px] font-semibold ${
                          cert.accent === 'orange' ? 'text-orange-deep' : 'text-gold-deep'
                        }`}
                      >
                        {cert.kind}
                      </span>
                    </div>
                    <h3 className="font-headline font-bold text-base text-ink">{cert.title}</h3>
                    <p
                      className={`text-xs font-semibold mt-0.5 ${
                        cert.accent === 'orange' ? 'text-gold-deep' : 'text-orange-deep'
                      }`}
                    >
                      {cert.issuer}
                    </p>
                    <p className="text-xs text-ink-muted mt-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted pt-2 border-t border-amber-900/10 tabular-nums">
                    {cert.period}
                  </span>
                </div>
              </FrostGlassCard>
            ))}
          </div>
        </section>

        {/* Contact Shine Banner */}
        <section
          id="contact"
          className="reveal max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-14 scroll-mt-16"
        >
          <div className="gold-ring p-1 rounded-3xl">
            <div className="rounded-[22px] bg-white/65 backdrop-blur-2xl border border-white/90 px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 border border-white/90 font-mono text-xs font-semibold text-gold-deep shadow-sm">
                  READY TO DEPLOY
                </span>
                <h2 className="font-headline font-extrabold text-2xl sm:text-3xl text-ink tracking-tight text-balance">
                  Let’s build your next cloud system together.
                </h2>
                <p className="text-sm sm:text-base text-ink-muted tabular-nums">
                  {PROFILE.fullLocation} • {PROFILE.phone} • {PROFILE.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="shine-cta inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white font-headline font-bold text-sm whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Premanand</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 text-ink font-mono text-xs sm:text-sm font-semibold hover:bg-white/95 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gold-deep" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 text-orange-deep font-mono text-xs sm:text-sm font-semibold hover:bg-white/95 transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/75 backdrop-blur-md border border-white/90 text-gold-deep font-mono text-xs sm:text-sm font-semibold hover:bg-white/95 transition-colors whitespace-nowrap"
                >
                  <span>GitHub {PROFILE.handle}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/75 bg-white/55 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <span className="font-body">© 2026 {PROFILE.fullName} • Pune, India</span>
          <div className="flex items-center gap-5 font-mono">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-deep transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-orange-deep transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-orange-deep transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        onNotify={showToast}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-2xl bg-ink/90 text-white font-mono text-xs font-medium shadow-xl backdrop-blur-md border border-white/15"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
