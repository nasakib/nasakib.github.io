import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Layers, Search, X } from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

interface PaletteItem {
  id: string;
  group: 'Sections' | 'Systems & Projects' | 'External Links';
  title: string;
  subtitle: string;
  action: () => void;
  external?: boolean;
}

export function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(() => {
    const sections: PaletteItem[] = [
      {
        id: 'sec-systems',
        group: 'Sections',
        title: 'Flagship Systems & Projects',
        subtitle: 'Jump to #systems',
        action: () => {
          document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-benchmarks',
        group: 'Sections',
        title: 'Verified Benchmarks & Z3 Proofs',
        subtitle: 'Jump to #benchmarks',
        action: () => {
          document.getElementById('benchmarks')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-research',
        group: 'Sections',
        title: 'Research Papers & Publications',
        subtitle: 'Jump to #research',
        action: () => {
          document.getElementById('research')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-stack',
        group: 'Sections',
        title: 'Technical Stack & Domains',
        subtitle: 'Jump to #stack',
        action: () => {
          document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'sec-about',
        group: 'Sections',
        title: 'Background, Trajectory & Contact',
        subtitle: 'Jump to #about',
        action: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
    ];

    const projectItems: PaletteItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Systems & Projects',
      title: project.name,
      subtitle: `${project.category} · ${project.keyBadge}`,
      action: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const externalItems: PaletteItem[] = [
      {
        id: 'ext-github',
        group: 'External Links',
        title: 'GitHub (@nasakib)',
        subtitle: PROFILE.github,
        external: true,
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-linkedin',
        group: 'External Links',
        title: 'LinkedIn — Najmos Sakib',
        subtitle: 'Professional profile & messaging',
        external: true,
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'ext-pwa',
        group: 'External Links',
        title: 'Plain-English Foundations Library (Live PWA)',
        subtitle: PROFILE.liveLibraryUrl,
        external: true,
        action: () => {
          window.open(PROFILE.liveLibraryUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...projectItems, ...sections, ...externalItems];
  }, [onClose, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0D1016] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-sky-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, benchmark, section, or link..."
            className="w-full bg-transparent text-sm text-[#F3F5F8] placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-500 hover:bg-white/[0.06] hover:text-slate-300"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-xs text-slate-500">
              No matches for "{query}"
            </div>
          ) : (
            <ul role="listbox">
              {filtered.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                        isSelected ? 'bg-sky-400/12 text-[#F3F5F8]' : 'text-slate-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Layers
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-sky-400' : 'text-slate-500'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{item.title}</div>
                          <div className="truncate font-mono text-[11px] text-slate-500">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] text-slate-500">
                        {item.external ? (
                          <ExternalLink className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#0A0D12] px-4 py-2 font-mono text-[10px] text-slate-500">
          <span>↑↓ Navigate · Enter Open</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
}
