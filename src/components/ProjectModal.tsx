import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0D1016] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0D1016]/95 px-6 py-5 backdrop-blur-md">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
              <span className="text-sky-300">{project.category}</span>
              <span>·</span>
              <span>{project.status}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
            <h2
              id="modal-project-title"
              className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#F3F5F8]"
            >
              {project.name}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] bg-white/[0.03] text-slate-400 transition-colors hover:border-white/[0.2] hover:text-white"
            aria-label="Close architecture modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-7 px-6 py-6">
          {/* Problem / engineering context */}
          <section>
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Engineering Context
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {project.problemStatement}
            </p>
          </section>

          {/* Architecture pipeline */}
          <section>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <Layers className="h-3.5 w-3.5 text-sky-400" />
              <span>System Architecture Pipeline</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-1">
              {project.architectureSteps.map((step, idx) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#11151E] px-4 py-2.5"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-sky-400/30 bg-sky-400/10 font-mono text-xs font-semibold text-sky-300">
                    {idx + 1}
                  </span>
                  <span className="font-mono text-xs text-slate-200">{step}</span>
                  {idx < project.architectureSteps.length - 1 && (
                    <ArrowRight className="ml-auto hidden h-3.5 w-3.5 text-slate-600 sm:block" />
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Metrics grid */}
          <section>
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Measured Specifications
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.07] bg-[#0A0D12] p-3.5"
                >
                  <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-[#F3F5F8]">
                    {metric.value}
                  </div>
                  {metric.note && <div className="mt-0.5 text-xs text-slate-500">{metric.note}</div>}
                </div>
              ))}
            </div>
          </section>

          {/* Key technical highlights */}
          <section>
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Key Technical Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Full stack */}
          <section>
            <h3 className="font-mono text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Technologies &amp; Interfaces
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Footer action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0A0D12] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F3F5F8] px-4 py-2 text-xs font-semibold text-[#090B0E] transition-colors hover:bg-white"
            >
              <Github className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>

            {project.secondaryRepo && (
              <a
                href={project.secondaryRepo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/[0.22] hover:bg-white/[0.06]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>{project.secondaryRepo.label}</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-2 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-400/20"
              >
                <span>Open Live Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs text-slate-500 transition-colors hover:text-slate-300"
          >
            ESC to close
          </button>
        </div>
      </div>
    </div>
  );
}
