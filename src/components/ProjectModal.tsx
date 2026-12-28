import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/45 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-2xl border border-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video bg-surface-gold overflow-hidden border-b border-amber-900/10">
          <SafeImage
            src={project.imageUrl}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            fallbackSubtitle={project.badgeText}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
          <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-white font-mono text-xs font-semibold text-orange-deep shadow-sm">
            {project.badgeText}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-ink shadow-md flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <h3 id="project-modal-title" className="font-headline font-extrabold text-2xl sm:text-3xl tracking-tight">
              {project.title}
            </h3>
            <p className="font-mono text-xs sm:text-sm text-amber-200 mt-0.5">{project.subtitle}</p>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed">{project.summary}</p>

          {/* Architecture Flow */}
          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-wide text-gold-deep mb-3">
              Architecture Pipeline
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.architectureSteps.map((node) => (
                <div
                  key={node.step}
                  className="rounded-2xl bg-surface-gold/70 border border-amber-200/80 p-4"
                >
                  <p className="font-mono text-xs font-semibold text-orange-deep">{node.step}</p>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">{node.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <h4 className="font-headline font-bold text-sm uppercase tracking-wide text-orange-deep mb-3">
              Key Engineering Highlights
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                  <CheckCircle2 className="w-4 h-4 text-orange-bright shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Implemented vs Target Production Scope */}
          {(project.implementedScope || project.targetControls) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.implementedScope && (
                <div className="rounded-2xl bg-white border border-amber-200/80 p-4">
                  <p className="font-mono text-[11px] uppercase font-semibold text-gold-deep mb-2">
                    Implemented Work
                  </p>
                  <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                    {project.implementedScope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-bright shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {project.targetControls && (
                <div className="rounded-2xl bg-surface-orange/65 border border-orange-200/80 p-4">
                  <p className="font-mono text-[11px] uppercase font-semibold text-orange-deep mb-2">
                    Target Production Controls
                  </p>
                  <ul className="space-y-1.5 text-xs text-ink-muted leading-relaxed">
                    {project.targetControls.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-bright shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Outcome Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-surface-gold to-surface-orange border border-amber-200/80 p-4">
            <p className="font-mono text-[11px] uppercase font-semibold text-gold-deep">Outcome</p>
            <p className="text-sm font-medium text-ink mt-1">{project.outcome}</p>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-amber-900/10">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`px-2.5 py-1 rounded-lg bg-white border border-amber-200/80 font-mono text-xs font-medium ${
                    tag.tone === 'gold' ? 'text-gold-deep' : 'text-orange-deep'
                  }`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-white border border-amber-200/80 text-ink font-body font-semibold text-xs sm:text-sm hover:bg-surface-gold transition-colors cursor-pointer"
              >
                Close
              </button>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shine-cta inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-white font-headline font-bold text-xs sm:text-sm"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
