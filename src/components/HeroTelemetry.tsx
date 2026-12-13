import { useState } from 'react';
import { ArrowUpRight, Cpu, Layers, Terminal } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';

interface HeroTelemetryProps {
  onSelectProject: (project: Project) => void;
}

const FEATURED_TABS: Array<{ id: string; label: string }> = [
  { id: 'loom-fabric', label: 'ClothOS' },
  { id: 'typemetric-jit', label: 'Typemetric' },
  { id: 'universal-jit', label: 'ujit' },
  { id: 'spotlight-local', label: 'Spotlight' },
];

const ACCENT_STYLES = {
  sky: {
    pill: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
    dot: 'bg-sky-400',
    stepNum: 'text-sky-400 border-sky-400/30 bg-sky-400/10',
  },
  amber: {
    pill: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    dot: 'bg-amber-400',
    stepNum: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  },
  emerald: {
    pill: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
    dot: 'bg-emerald-400',
    stepNum: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  },
  indigo: {
    pill: 'border-indigo-400/35 bg-indigo-400/10 text-indigo-300',
    dot: 'bg-indigo-400',
    stepNum: 'text-indigo-300 border-indigo-400/30 bg-indigo-400/10',
  },
};

export function HeroTelemetry({ onSelectProject }: HeroTelemetryProps) {
  const pillars = FEATURED_TABS.map((tab) => ({
    tabLabel: tab.label,
    project: PROJECTS.find((p) => p.id === tab.id)!,
  })).filter((entry) => Boolean(entry.project));
  const [activeId, setActiveId] = useState(pillars[0].project.id);

  const active = pillars.find((p) => p.project.id === activeId)?.project ?? pillars[0].project;
  const accent = ACCENT_STYLES[active.accent];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1016] shadow-2xl shadow-black/50">
      {/* Instrument header bar */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#11151D] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-3.5 w-3.5 text-sky-400" />
          <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase">
            Systems Inspector
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-500">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span>VERIFIED REPOS</span>
        </div>
      </div>

      {/* Pillar selector tabs */}
      <div
        className="grid grid-cols-2 gap-1.5 border-b border-white/[0.07] bg-[#0B0E13] p-2 sm:grid-cols-4"
        role="tablist"
        aria-label="Flagship systems selector"
      >
        {pillars.map(({ tabLabel, project }, index) => {
          const isActive = project.id === active.id;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(project.id)}
              className={`rounded-lg px-2.5 py-2 text-left transition-all ${
                isActive
                  ? 'border border-white/[0.14] bg-[#151A24] text-[#F3F5F8] shadow-sm'
                  : 'border border-transparent text-slate-500 hover:bg-white/[0.03] hover:text-slate-300'
              }`}
            >
              <div className="font-mono text-[10px] text-slate-500">0{index + 1}</div>
              <div className="truncate text-xs font-medium">{tabLabel}</div>
            </button>
          );
        })}
      </div>

      {/* Active pillar telemetry content */}
      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#F3F5F8]">{active.name}</h2>
            <p className="mt-0.5 text-xs text-slate-400">{active.tagline}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${accent.pill}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
            {active.keyBadge}
          </span>
        </div>

        {/* Execution pipeline */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
            <Layers className="h-3 w-3" />
            <span>Execution Architecture</span>
          </div>
          <ol className="space-y-2">
            {active.architectureSteps.map((step, idx) => (
              <li
                key={step}
                className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-[#11151E]/80 px-3 py-2 text-xs text-slate-200"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border font-mono text-[10px] font-semibold ${accent.stepNum}`}
                >
                  {idx + 1}
                </span>
                <span className="font-mono text-[11.5px] leading-snug text-slate-300">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Spec metrics strip */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {active.metrics.slice(0, 2).map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-white/[0.06] bg-[#0A0D12] px-3 py-2.5"
            >
              <div className="font-mono text-[10px] tracking-wide text-slate-500 uppercase">
                {metric.label}
              </div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[#F3F5F8]">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <button
            type="button"
            onClick={() => onSelectProject(active)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-1.5 text-xs font-medium text-sky-300 transition-colors hover:border-sky-400/50 hover:bg-sky-400/15"
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>Inspect Deep Dive</span>
          </button>

          <a
            href={active.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition-colors hover:text-[#F3F5F8]"
          >
            <span>github.com/nasakib/{active.repoUrl.split('/').pop()}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
