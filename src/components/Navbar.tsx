import { useState } from 'react';
import { Github, Linkedin, Menu, Search, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Systems', href: '#systems' },
  { label: 'Benchmarks', href: '#benchmarks' },
  { label: 'Research', href: '#research' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090B0E]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Najmos Sakib home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-[#0F131A] font-mono text-xs font-semibold tracking-tight text-sky-300 transition-colors group-hover:border-sky-400/60 group-hover:text-sky-200">
            NS
          </span>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F3F5F8]">
              {PROFILE.name}
            </span>
            <span className="hidden font-mono text-xs text-slate-500 sm:inline">
              @{PROFILE.handle}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-sm text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-[#F3F5F8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0F1218] px-2.5 py-1.5 text-xs text-slate-400 transition-colors hover:border-white/[0.16] hover:text-slate-200"
            aria-label="Open quick navigation palette"
          >
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <span className="hidden sm:inline">Jump</span>
            <kbd className="rounded border border-white/[0.1] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Ctrl K
            </kbd>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0F1218] text-slate-400 transition-colors hover:border-white/[0.18] hover:text-[#F3F5F8]"
            aria-label="GitHub profile"
            title="GitHub (@nasakib)"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0F1218] text-slate-400 transition-colors hover:border-white/[0.18] hover:text-[#F3F5F8]"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0F1218] text-slate-300 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.07] bg-[#0B0E13] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
