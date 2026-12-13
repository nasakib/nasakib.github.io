import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectCardProps {
  project: Project;
  onInspect: (project: Project) => void;
}

const ACCENT_MAP = {
  sky: {
    topLine: 'from-sky-400/60 via-sky-400/20 to-transparent',
    badge: 'border-sky-400/25 bg-sky-400/10 text-sky-300',
    metric: 'text-sky-300',
  },
  amber: {
    topLine: 'from-amber-400/60 via-amber-400/20 to-transparent',
    badge: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
    metric: 'text-amber-300',
  },
  emerald: {
    topLine: 'from-emerald-400/60 via-emerald-400/20 to-transparent',
    badge: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
    metric: 'text-emerald-300',
  },
  indigo: {
    topLine: 'from-indigo-400/60 via-indigo-400/20 to-transparent',
    badge: 'border-indigo-400/25 bg-indigo-400/10 text-indigo-300',
    metric: 'text-indigo-300',
  },
};

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  const accent = ACCENT_MAP[project.accent];
  const visibleStack = project.stack.slice(0, 5);
  const overflowCount = project.stack.length - visibleStack.length;
  const primaryMetric = project.metrics[0];

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0F1218] p-6 transition-all duration-200 hover:border-white/[0.17] hover:bg-[#12161F]">
      {/* Subtle top hairline accent */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-40 transition-opacity group-hover:opacity-100 ${accent.topLine}`}
      />

      <div>
        {/* Metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-slate-500">
            {project.category} · {project.year}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.badge}`}
          >
            {project.keyBadge}
          </span>
        </div>

        {/* Title & tagline */}
        <div className="mt-4">
          <h3 className="font-display text-xl font-semibold tracking-tight text-[#F3F5F8] transition-colors group-hover:text-white">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="text-left focus:outline-none"
            >
              {project.name}
            </button>
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-400">{project.tagline}</p>
        </div>

        {/* Summary */}
        <p className="mt-3.5 text-sm leading-relaxed text-slate-400">{project.summary}</p>

        {/* Highlight metric strip */}
        {primaryMetric && (
          <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0A0D12] px-3.5 py-2.5">
            <div className="min-w-0">
              <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                {primaryMetric.label}
              </div>
              {primaryMetric.note && (
                <div className="truncate text-[11px] text-slate-500">{primaryMetric.note}</div>
              )}
            </div>
            <div className={`shrink-0 whitespace-nowrap font-mono text-xs font-semibold sm:text-sm ${accent.metric}`}>
              {primaryMetric.value}
            </div>
          </div>
        )}
      </div>

      {/* Stack + Footer Actions */}
      <div className="mt-5 pt-4 border-t border-white/[0.06]">
        <div className="flex flex-wrap gap-1.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono text-[11px] text-slate-400"
            >
              {tech}
            </span>
          ))}
          {overflowCount > 0 && (
            <span className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[11px] text-slate-500">
              +{overflowCount}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 transition-colors hover:text-sky-200"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Architecture &amp; Specs</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/15"
              >
                <span>Live</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-white/[0.2] hover:bg-white/[0.06] hover:text-white"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Source</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
