import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import {
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  PUBLICATIONS,
  STACK_DOMAINS,
  TIMELINE,
  type Project,
  type ProjectCategory,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroTelemetry } from './components/HeroTelemetry';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { BenchmarkLab } from './components/BenchmarkLab';
import { CommandPalette } from './components/CommandPalette';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI Infra & Distributed',
  'Compilers & VMs',
  'Spatial Math & Science',
  'Product & Web',
];

const STACK_ACCENT_BORDER = {
  sky: 'border-sky-400/25 text-sky-300',
  amber: 'border-amber-400/25 text-amber-300',
  emerald: 'border-emerald-400/25 text-emerald-300',
  indigo: 'border-indigo-400/25 text-indigo-300',
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const handleCopyGithub = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.github);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#090B0E] text-[#F3F5F8]">
      {/* Subtle architectural coordinate background */}
      <div className="pointer-events-none fixed inset-0 bg-systems-grid opacity-70" />
      <div className="pointer-events-none fixed inset-0 hero-radial-glow" />

      <div className="relative z-10">
        <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />

        <main>
          {/* HERO SECTION */}
          <section className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6">
                <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-white/[0.09] bg-[#0F1218] px-3.5 py-1.5 font-mono text-xs text-slate-300 sm:rounded-full">
                  <span className="inline-flex items-center gap-2 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>{PROFILE.location}</span>
                  </span>
                  <span className="hidden text-slate-600 sm:inline">/</span>
                  <span className="whitespace-nowrap text-sky-300">Systems · Founder · R&amp;D</span>
                </div>

                <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#F3F5F8] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                  {PROFILE.name}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {PROFILE.headline}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
                  Founder &amp; CEO of{' '}
                  <span className="font-medium text-slate-200">Spotlight Local Corp.</span> and
                  principal architect behind{' '}
                  <span className="font-medium text-slate-200">ClothOS / Loom Fabric</span>,{' '}
                  <span className="font-medium text-slate-200">Typemetric-JIT</span>,{' '}
                  <span className="font-medium text-slate-200">ujit</span>, and{' '}
                  <span className="font-medium text-slate-200">Fourier&apos;s Library</span>.
                  Operating from bare-metal C99 machine code and Microsoft Z3 proofs up to commercial
                  TypeScript products.
                </p>

                {/* Primary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#systems"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F3F5F8] px-5 py-2.5 text-sm font-semibold text-[#090B0E] transition-colors hover:bg-white"
                  >
                    <span>Explore Systems</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0F1218] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/[0.24] hover:bg-[#151A22]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>

                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/[0.2] hover:bg-white/[0.04] hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                {/* Keyboard hint */}
                <div className="mt-7 flex items-center gap-2 font-mono text-xs text-slate-500">
                  <Terminal className="h-3.5 w-3.5 text-slate-600" />
                  <span>
                    Press{' '}
                    <button
                      type="button"
                      onClick={() => setPaletteOpen(true)}
                      className="rounded border border-white/[0.1] bg-white/[0.03] px-1.5 py-0.5 text-slate-300 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                    >
                      Ctrl K
                    </button>{' '}
                    for quick architecture navigation
                  </span>
                </div>
              </div>

              {/* Right Interactive Telemetry Column */}
              <div className="lg:col-span-6">
                <HeroTelemetry onSelectProject={setActiveProject} />
              </div>
            </div>

            {/* Key Measured Highlights Strip */}
            <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/[0.07] bg-[#0D1016]/90 px-4 py-4"
                >
                  <div className="font-mono text-xl font-semibold tracking-tight text-[#F3F5F8]">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-sky-300">{item.label}</div>
                  <div className="mt-1 text-[11.5px] leading-snug text-slate-500">{item.detail}</div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 1: FLAGSHIP SYSTEMS & PROJECTS */}
          <section
            id="systems"
            className="mx-auto max-w-6xl border-t border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="font-mono text-xs font-medium tracking-wider text-sky-400 uppercase">
                  01 // Flagship Systems &amp; Products
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F5F8]">
                  Selected Engineering Work
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-400">
                  Public repositories, ventures, and systems prototypes. Click any card to inspect
                  its execution architecture, measured specifications, and source links.
                </p>
              </div>

              {/* Category filter tabs */}
              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Filter projects by domain"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                        active
                          ? 'border-sky-400/40 bg-sky-400/12 text-sky-200'
                          : 'border-white/[0.08] bg-[#0F1218] text-slate-400 hover:border-white/[0.16] hover:text-slate-200'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onInspect={setActiveProject} />
              ))}
            </div>
          </section>

          {/* SECTION 2: BENCHMARKS & FORMAL VERIFICATION */}
          <section
            id="benchmarks"
            className="mx-auto max-w-6xl border-t border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8">
              <div className="font-mono text-xs font-medium tracking-wider text-amber-400 uppercase">
                02 // Benchmarks &amp; Formal Verification
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F5F8]">
                Measured Performance, Not Hand-Waving
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Empirical timings and Z3 SMT verification bounds reproduced directly from the{' '}
                <code className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-xs text-slate-300">
                  universal-jit
                </code>{' '}
                and{' '}
                <code className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-xs text-slate-300">
                  typemetric-jit
                </code>{' '}
                test harnesses.
              </p>
            </div>

            <BenchmarkLab />
          </section>

          {/* SECTION 3: RESEARCH, PAPERS & OPEN PUBLICATIONS */}
          <section
            id="research"
            className="mx-auto max-w-6xl border-t border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-xs font-medium tracking-wider text-emerald-400 uppercase">
                  03 // Research &amp; Open Publications
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F5F8]">
                  Papers, Specifications &amp; Plain-English Writing
                </h2>
              </div>
              <a
                href={PROFILE.liveLibraryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 transition-colors hover:text-emerald-200"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>nasakib.github.io/plain-english-foundations</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {PUBLICATIONS.map((pub) => (
                <a
                  key={pub.id}
                  href={pub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0F1218] p-6 transition-all hover:border-white/[0.18] hover:bg-[#12161F]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-sky-300">
                        {pub.type}
                      </span>
                      <span className="text-slate-500">{pub.date}</span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#F3F5F8] group-hover:text-white">
                      {pub.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11.5px] text-slate-500">{pub.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{pub.description}</p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-white/[0.07] bg-white/[0.02] px-2 py-0.5 font-mono text-[10.5px] text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-sky-300 group-hover:text-sky-200">
                      <span>{pub.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* SECTION 4: TECHNICAL STACK MATRIX */}
          <section
            id="stack"
            className="mx-auto max-w-6xl border-t border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8">
              <div className="font-mono text-xs font-medium tracking-wider text-indigo-400 uppercase">
                04 // Technical Stack
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F5F8]">
                Full-Stack Depth from Silicon to Browser
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Core languages, runtimes, solvers, and infrastructure interfaces used in production
                and active R&amp;D across my repositories.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STACK_DOMAINS.map((domain) => (
                <div
                  key={domain.id}
                  className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Cpu className={`h-4 w-4 ${STACK_ACCENT_BORDER[domain.accent].split(' ')[1]}`} />
                    <span className="font-mono text-[10px] text-slate-500 uppercase">
                      {domain.items.length} tools
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-semibold text-[#F3F5F8]">
                    {domain.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{domain.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {domain.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-white/[0.07] bg-[#121620] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION 5: ABOUT, TRAJECTORY & CONTACT */}
          <section
            id="about"
            className="mx-auto max-w-6xl border-t border-white/[0.07] px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="grid gap-10 lg:grid-cols-12">
              {/* Background & Trajectory */}
              <div className="lg:col-span-7">
                <div className="font-mono text-xs font-medium tracking-wider text-sky-400 uppercase">
                  05 // Background &amp; Trajectory
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F3F5F8]">
                  Engineering From First Principles
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  I build systems that sit at the boundary between low-level performance and
                  practical human utility. My path started close to physical hardware—diagnosing and
                  repairing devices hands-on—before moving through Computer Science studies at
                  Western Governors University into full-stack web engineering, compiler design,
                  local-first AI compute fabrics, and founding{' '}
                  <span className="text-[#F3F5F8] font-medium">Spotlight Local Corp.</span>
                </p>

                <div className="mt-8 space-y-5 border-l border-white/[0.1] pl-5">
                  {TIMELINE.map((item) => (
                    <div key={item.title} className="relative">
                      <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border border-sky-400 bg-[#090B0E]" />
                      <div className="font-mono text-[11px] text-sky-300">{item.period}</div>
                      <h3 className="mt-0.5 font-display text-base font-semibold text-[#F3F5F8]">
                        {item.title}
                      </h3>
                      <div className="font-mono text-[11px] text-slate-500">{item.location}</div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact / Connect Panel */}
              <div className="lg:col-span-5">
                <div className="sticky top-24 rounded-2xl border border-white/[0.09] bg-[#0D1016] p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
                      Connect &amp; Collaborate
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                      <MapPin className="h-3 w-3" />
                      Atlanta, GA
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F3F5F8]">
                    Let&apos;s build something durable.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {PROFILE.availability}. Reach out on LinkedIn or explore code and open-source
                    releases on GitHub.
                  </p>

                  <div className="mt-6 space-y-2.5">
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#11151E] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <Github className="h-4 w-4 text-sky-400" />
                        <span>
                          <span className="block font-medium">GitHub</span>
                          <span className="block font-mono text-[11px] text-slate-500">
                            github.com/nasakib
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#11151E] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white"
                    >
                      <span className="flex items-center gap-3">
                        <Linkedin className="h-4 w-4 text-sky-400" />
                        <span>
                          <span className="block font-medium">LinkedIn</span>
                          <span className="block font-mono text-[11px] text-slate-500">
                            Najmos Sakib · Direct Message
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-400" />
                    </a>

                    {PROFILE.email && (
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="flex items-center justify-between rounded-xl border border-white/[0.09] bg-[#11151E] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-sky-400/40 hover:text-white"
                      >
                        <span className="flex items-center gap-3">
                          <Mail className="h-4 w-4 text-emerald-400" />
                          <span>
                            <span className="block font-medium">Email</span>
                            <span className="block font-mono text-[11px] text-slate-500">
                              {PROFILE.email}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-slate-400" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyGithub}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0A0D12] px-4 py-2.5 font-mono text-xs text-slate-400 transition-colors hover:border-white/[0.18] hover:text-slate-200"
                    >
                      {copiedUrl ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied github.com/nasakib</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy GitHub Profile URL</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-white/[0.07] bg-[#07090C]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 font-mono">
              <span className="text-slate-300">{PROFILE.name}</span>
              <span>·</span>
              <span>nasakib.github.io</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 font-mono sm:flex-row sm:gap-4">
              <a
                href="https://github.com/nasakib/nasakib.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap transition-colors hover:text-slate-300"
              >
                Site Source
              </a>
              <span className="hidden sm:inline">·</span>
              <span className="text-center sm:text-left">Built with Vite, React &amp; TypeScript</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals & Command Palette */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={setActiveProject}
      />
    </div>
  );
}
