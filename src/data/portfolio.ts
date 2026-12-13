export type ProjectCategory =
  | 'All'
  | 'AI Infra & Distributed'
  | 'Compilers & VMs'
  | 'Spatial Math & Science'
  | 'Product & Web';

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string;
  featured?: boolean;
  accent: 'sky' | 'amber' | 'emerald' | 'indigo';
  year: string;
  summary: string;
  problemStatement: string;
  architectureSteps: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  stack: string[];
  repoUrl: string;
  secondaryRepo?: { label: string; url: string };
  liveUrl?: string;
  keyBadge: string;
}

export interface BenchmarkEntry {
  id: string;
  suite: 'ujit' | 'typemetric';
  workload: string;
  baselineLabel: string;
  baselineValue: string;
  optimizedLabel: string;
  optimizedValue: string;
  impact: string;
  /** Visual percentage for the baseline bar (always 100 for normalized comparison) vs optimized bar */
  optimizedBarPct: number;
  note: string;
  sourceUrl: string;
}

export interface Publication {
  id: string;
  type: 'Technical Manuscript' | 'Live Open PWA' | 'Systems Monograph' | 'Architecture Spec';
  title: string;
  subtitle: string;
  date: string;
  description: string;
  tags: string[];
  url: string;
  ctaLabel: string;
}

export interface StackDomain {
  id: string;
  title: string;
  subtitle: string;
  accent: 'sky' | 'amber' | 'emerald' | 'indigo';
  items: string[];
}

export const PROFILE = {
  name: 'Najmos Sakib',
  handle: 'nasakib',
  alias: 'wareNtare',
  role: 'Systems Engineer, Founder & Independent Researcher',
  headline: 'Building sovereign AI infrastructure, zero-dependency JIT compilers, and formally verified software.',
  location: 'Atlanta Metro · Hoschton, GA',
  availability: 'Open to systems engineering, technical founding & research collaborations',
  github: 'https://github.com/nasakib',
  linkedin: 'https://www.linkedin.com/in/najmos-sakib-7028341a2/',
  liveLibraryUrl: 'https://nasakib.github.io/plain-english-foundations/',
  // Add a public business/contact email here if you want a direct mailto button to appear
  email: '',
};

export const HERO_METRICS = [
  {
    value: '78.8x – 88.5x',
    label: 'Native C99 JIT Speedup',
    detail: 'ujit x86-64 / RV64GC vs. interpreted Python (0.078 ms compile)',
  },
  {
    value: '585.1x',
    label: 'LUT Footprint Reduction',
    detail: '32 KB lookup table compressed to 56 B Chebyshev recurrence',
  },
  {
    value: '0 / 2⁶⁴',
    label: 'Z3 Formal Counterexamples',
    detail: 'Metric axioms & 64-bit scalar lowering verified via Microsoft Z3',
  },
  {
    value: '8 Books · 96 Ideas',
    label: 'Published Open PWA',
    detail: 'Plain-English Foundations live & offline-ready on GitHub Pages',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'loom-fabric',
    name: 'ClothOS & Loom Fabric',
    tagline: 'Local-first AI workspace, heterogeneous compute scheduler & zero-trust privacy proxy',
    category: 'AI Infra & Distributed',
    status: 'Active · Public',
    featured: true,
    accent: 'sky',
    year: '2026',
    keyBadge: 'Local-First AI Fabric',
    summary:
      'A sovereign AI compute workspace combining a FastAPI SSE telemetry dashboard, sandboxed coding harness (weft), deterministic transformer VRAM/layer split planner, OpenCL GPU kernels, and an enterprise privacy airlock with LAN/Tailscale mesh discovery.',
    problemStatement:
      'Modern AI workflows force a brittle trade-off between leaky cloud APIs and fragmented local scripts. ClothOS / Loom Fabric unifies local Ollama execution, hardware telemetry, deterministic VRAM budgeting, and automatic scrubbed peer failover across desktop and LAN nodes.',
    architectureSteps: [
      'NVML + OpenCL + psutil Hardware Telemetry',
      'Deterministic GQA / KV-Cache Layer Planner',
      'TorqueScrubber PII Redaction & RehydrationVault',
      'LAN UDP / Tailscale Peer Gossip & Failover',
      'SHA-256 Hash-Chained Audit Ledger & SSE UI',
    ],
    highlights: [
      'OpenAI (/v1/chat/completions) and Anthropic (/v1/messages) drop-in privacy proxy with standard, HIPAA, PCI, and strict policy packs.',
      'Game-aware GPU autopilot detects heavy local graphics/VRAM load and silently offloads AI requests to idle LAN/Tailscale peers.',
      'Ships `weft`, a workspace-jailed tool-calling coding harness with destructive-command blocklists and redacted JSONL session trails.',
      '24/7 PID-locked background experiment worker executing OpenCL sweeps and recording structured findings in SQLite WAL.',
    ],
    metrics: [
      { label: 'Proxy APIs', value: 'OpenAI + Anthropic', note: 'Drop-in local privacy airlock' },
      { label: 'Discovery', value: 'LAN UDP + Tailscale', note: '1-hop peer table gossip' },
      { label: 'Auditability', value: 'SHA-256 Chain', note: 'Tamper-evident exportable ledger' },
      { label: 'Test Suite', value: '180+ Test Files', note: 'Unit & enterprise integration suites' },
    ],
    stack: ['Python', 'FastAPI', 'Ray', 'Ollama', 'OpenCL', 'SQLite WAL', 'SSE', 'Ed25519'],
    repoUrl: 'https://github.com/nasakib/loom-fabric',
    secondaryRepo: {
      label: 'Enterprise Edition',
      url: 'https://github.com/nasakib/loom-fabric-enterprise',
    },
  },
  {
    id: 'typemetric-jit',
    name: 'Typemetric-JIT',
    tagline: 'Metric type-space optimization, spectral transforms & Z3-verified JIT pruning',
    category: 'Compilers & VMs',
    status: 'C99 Library + Paper',
    featured: true,
    accent: 'amber',
    year: '2026',
    keyBadge: '585x LUT Compression',
    summary:
      'Zero-dependency C99 systems library eliminating polymorphic version explosion and branch misprediction overhead in Lazy Basic Block Versioning (LBBV) JIT compilers, backed by Microsoft Z3 formal proofs and drop-in adapters for YJIT, CPython 3.13+, and MiniVM.',
    problemStatement:
      'Dynamic language JITs using temporal LRU eviction suffer severe deoptimization thrashing under bursty polymorphic workloads, while indirect `memcmp` type guards and large discrete lookup tables fragment CPU instruction and L1 data caches.',
    architectureSteps: [
      'Bit-Packed 64-bit Scalar Type Keys',
      'Discrete Metric Space Embedding (T^k, d)',
      'Gonzalez k-Center Farthest-Point Pruning',
      'Walsh-Hadamard Branchless Logic + Chebyshev FMA',
      'YJIT (Rust FFI) / CPython Tier-2 / MiniVM Adapters',
    ],
    highlights: [
      'Formulates JIT version pruning as the Metric k-Center problem; Gonzalez sampling guarantees a 2-approximation in O(K·N) time and O(1) auxiliary memory.',
      'Replaces nested branchy decision trees with sparse Fast Walsh-Hadamard Transforms evaluated via branchless SIMD bitwise parity.',
      'Compresses 32 KB lookup tables into 56-byte degree-6 Chebyshev polynomial expansions evaluated via Clenshaw recurrence in hardware FMA.',
      'Formally verified metric axioms, Gonzalez bounds, 64-bit scalar isomorphism across 2^64 inputs, and spectral soundness using Microsoft Z3.',
    ],
    metrics: [
      { label: 'LUT Compression', value: '32 KB → 56 B', note: '585.1x smaller, 1.05x faster' },
      { label: 'Phase Sync Step', value: '18.4 ns → 3.1 ns', note: '5.9x faster, zero drift' },
      { label: 'Polymorphic Deopts', value: '50% → 0%', note: 'vs. LRU under bursty regimes' },
      { label: 'Formal Verification', value: '0 Counterexamples', note: 'Microsoft Z3 SMT proof suite' },
    ],
    stack: ['C99', 'Z3 SMT', 'Rust FFI', 'Python', 'Ray', 'x86-64', 'LaTeX'],
    repoUrl: 'https://github.com/nasakib/typemetric-jit',
  },
  {
    id: 'universal-jit',
    name: 'Universal JIT (ujit)',
    tagline: 'Zero-dependency C99 single-pass JIT emitting native x86-64 & RV64GC machine code',
    category: 'Compilers & VMs',
    status: 'C99 Engine + Python ABI',
    featured: true,
    accent: 'amber',
    year: '2026',
    keyBadge: '0.078 ms Compile',
    summary:
      'Embeddable C99 just-in-time compiler that parses structured algorithmic pseudocode into three-address IR, applies constant folding, and emits executable native x86-64 and RISC-V 64-bit machine code directly into OS executable pages at sub-millisecond latency.',
    problemStatement:
      'Embedding full compiler toolchains like LLVM adds hundreds of megabytes of dependency weight and high cold-start compile latency when runtimes only need fast, portable native kernel synthesis.',
    architectureSteps: [
      'Pseudocode Lexer & Recursive Parser',
      'Three-Address Intermediate Representation',
      'Constant Folding & Register Allocation',
      'x86-64 & RV64GC Direct Machine Code Emitter',
      'VirtualAlloc / mmap Executable Page Dispatch',
    ],
    highlights: [
      'Pure portable C99 with zero third-party dependencies beyond standard libc — compiles into libujit.a, libujit.so/.dll, and standalone CLI.',
      'Synthesizes executable native routines in 0.078 ms (>12,000 compiled routines/second) with proper instruction-cache coherence.',
      'Supports full control flow (if/else, while), arithmetic, bitwise shifts, comparisons, and dual x86-64 + RV64GC targets.',
      'Exposes a clean C ABI (`include/ujit.h`), Python `ctypes` bindings with runtime fallback, and hex disassembly inspection.',
    ],
    metrics: [
      { label: 'Collatz (N=100k)', value: '78.8x Speedup', note: '14.20 ms → 0.18 ms vs. Python' },
      { label: 'Iterative GCD', value: '74.5x Speedup', note: '8.94 ms → 0.12 ms vs. Python' },
      { label: 'Ternary MAC', value: '88.5x Speedup', note: '18.60 ms → 0.21 ms vs. Python' },
      { label: 'Compile Latency', value: '0.078 ms / fn', note: 'In-memory parse to native code' },
    ],
    stack: ['C99', 'x86-64 Machine Code', 'RV64GC (RISC-V)', 'Python ctypes', 'mmap / VirtualAlloc'],
    repoUrl: 'https://github.com/nasakib/universal-jit',
  },
  {
    id: 'spotlight-local',
    name: 'Spotlight Local',
    tagline: 'Hyper-local discovery, AI neighborhood guide & merchant commerce platform',
    category: 'Product & Web',
    status: 'Founder & CEO · Venture',
    featured: true,
    accent: 'emerald',
    year: '2026',
    keyBadge: 'Delaware C-Corp Venture',
    summary:
      'Hyper-local discovery and merchant software built under Spotlight Local Corp. Combines a weather-aware geographic feed, community shoutouts, semantic AI local guide, and merchant tools with cleanly swappable cloud/local infrastructure boundaries.',
    problemStatement:
      'Local merchants are squeezed by opaque aggregator fees while consumers sift through stale, ad-heavy directories. Meanwhile, early-stage SaaS deployments often accumulate runaway managed-cloud costs before reaching scale.',
    architectureSteps: [
      'Next.js 15 + React 19 Geographic Client',
      'Firebase Auth / Firestore Real-Time State',
      'Swappable Provider Boundary (Local ↔ Cloud)',
      'Ollama / Azure OpenAI Chat + 768-dim Embeddings',
      'OpenStreetMap / Azure Maps + Stripe Commerce',
    ],
    highlights: [
      'Architected around environment-switched provider boundaries (`AI_PROVIDER`, `VECTOR_BACKEND`, `MAPS_PROVIDER`) allowing $0 local/Spark deployments or instant switch to Azure OpenAI, Pinecone, and managed Maps.',
      'Implements inline post vectorization and local JSONL semantic search using 768-dimensional `nomic-embed-text` embeddings.',
      'Integrates merchant commerce rails, weather-aware proximity feeds, and Vitest unit/vector-store test coverage.',
      'Companion open-source edition (`prose`) structured for clean Firebase App Hosting deployment.',
    ],
    metrics: [
      { label: 'Stack', value: 'Next.js 15 / React 19', note: 'Strict TypeScript + Vitest' },
      { label: 'Local Demo Cost', value: '$0 / mo', note: 'Ollama + OSM + Firebase Spark' },
      { label: 'Vector Search', value: '768-dim Local Index', note: 'Inline embedding on publish' },
      { label: 'Role', value: 'Founder & CEO', note: 'Spotlight Local Corp.' },
    ],
    stack: ['TypeScript', 'Next.js 15', 'React 19', 'Firebase', 'Stripe', 'Ollama', 'OpenStreetMap', 'Vitest'],
    repoUrl: 'https://github.com/nasakib/spotlight-local',
    secondaryRepo: {
      label: 'Prose Edition',
      url: 'https://github.com/nasakib/prose',
    },
  },
  {
    id: 'fouriers-library',
    name: "Fourier's Library",
    tagline: '3D spatial computing workbench compiling physics & math constraints into Z3 SMT',
    category: 'Spatial Math & Science',
    status: 'Open-Source R&D',
    accent: 'indigo',
    year: '2026',
    keyBadge: '3D Spatial + Z3 SMT',
    summary:
      'An interactive 3D spatial instrument and formal verification workbench that translates symbolic algebra, fluid continuity, Kirchhoff circuits, and thermodynamic laws into tactile manifolds backed by Microsoft Z3 and harmonic Web Audio.',
    problemStatement:
      'Linear 1D equations hide structural invariants behind typographic notation, forcing learners and engineers to mentally simulate conservation laws without tactile or formal feedback.',
    architectureSteps: [
      '3D Refractive Node Canvas (Three.js / R3F)',
      'Real-Time WebSocket Constraint Serialization',
      'Microsoft Z3 SMT Conservation Solver',
      'Hookean Repulsion Physics + Pythagorean Web Audio',
      'Reality Tether Export (LaTeX / SVG / ZX-Calculus)',
    ],
    highlights: [
      'Unifies four mathematical sectors under one spatial UI: integer balance, fluid mass continuity, Kirchhoff voltage loops, and multivariable thermodynamic cycles.',
      'Violating a physical conservation law triggers Z3 `UNSAT` feedback with Hookean spring repulsion and dissonant tritone audio; `SAT` locks into glowing conduits and pure Pythagorean fifths.',
      'Includes a Bayesian Active Inference loop computing variational free energy (KL divergence) against real-world empirical lab friction reports.',
      'Enforces a strict boundary axiom separating verifiable mathematical/physical invariants from subjective judgment.',
    ],
    metrics: [
      { label: 'Formal Engine', value: 'Microsoft Z3', note: 'Real-time SAT/UNSAT culling' },
      { label: '3D Viewport', value: 'React Three Fiber', note: 'WebSocket live manifold updates' },
      { label: 'Sectors', value: '4 Progressive Tiers', note: 'Arithmetic to Carnot & ZX-Calculus' },
      { label: 'Outputs', value: 'LaTeX / SVG / Python', note: 'Rosetta Stone deliverables' },
    ],
    stack: ['Rust', 'TypeScript', 'Next.js 15', 'Three.js', 'FastAPI', 'Microsoft Z3', 'Web Audio API'],
    repoUrl: 'https://github.com/nasakib/fouriersLibrary',
  },
  {
    id: 'plain-english-foundations',
    name: 'Plain-English Foundations Library',
    tagline: 'Eight jargon-free books isolating 96 core human, math & science concepts as an offline PWA',
    category: 'Spatial Math & Science',
    status: 'Live on GitHub Pages',
    accent: 'emerald',
    year: '2026',
    keyBadge: 'Live Offline PWA',
    summary:
      'An open, installable Progressive Web App delivering eight books and 96 self-contained plain-English cards — starting from physiology, calm, and empathy, and building cleanly through logic, numbers, physics, biology, and systems.',
    problemStatement:
      'Foundational thinking across health, mathematics, physics, and systems theory is routinely locked behind intimidating jargon and fragmented textbooks.',
    architectureSteps: [
      '8 Structured Books (Markdown + Styled HTML)',
      '6-Part Uniform Concept Card Grammar',
      'Zero-Framework Vanilla Static Bundle',
      'Service Worker Offline Cache & Web Manifest',
      'Automated GitHub Pages Hosting',
    ],
    highlights: [
      'Every concept follows a disciplined 6-part structure: The Simple Idea, Picture This, How It Works, In Everyday Life, Tiny Step to Try, and Do Not Mix Up With.',
      'Works completely offline via Service Worker caching and installs cleanly to phone or desktop home screens.',
      'Covers Body & Health, Emotional Calm, Empathy, Clear Thinking, Numbers & Patterns, Motion & Energy, Living Nature, and Systems & Community.',
    ],
    metrics: [
      { label: 'Scope', value: '8 Books · 96 Cards', note: 'Inside-out curriculum' },
      { label: 'Runtime', value: 'Offline-First PWA', note: 'Zero external runtime bloat' },
      { label: 'Availability', value: 'Live Public Site', note: 'GitHub Pages deployed' },
    ],
    stack: ['HTML5', 'CSS3', 'PWA', 'Service Worker', 'Technical Writing'],
    repoUrl: 'https://github.com/nasakib/plain-english-foundations',
    liveUrl: 'https://nasakib.github.io/plain-english-foundations/',
  },
  {
    id: 'vectorcore-advancements',
    name: 'VectorCore Advancements Suite',
    tagline: 'Modular systems SDKs: Torque Privacy Gateway, ujit/Typemetric, 3D CAD kernel & WAL state',
    category: 'AI Infra & Distributed',
    status: 'BSL-1.1 / Evaluation',
    accent: 'sky',
    year: '2026',
    keyBadge: '5 Core Systems Modules',
    summary:
      'Consolidated R&D release housing five standalone systems engineering modules — zero-trust PII scrubbing gateway, C99 JIT + typemetric SDK, cross-vendor GPU telemetry, a parametric NumPy 3D CAD kernel exporting .STL/.STEP, and atomic SQLite WAL state management.',
    problemStatement:
      'Packaging deep systems primitives for external evaluation requires clear module boundaries, reproducible architecture specs, and unambiguous evaluation vs. commercial licensing.',
    architectureSteps: [
      'torque-gateway-pro (PII Airlock + Hybrid Proxy)',
      'ujit-typemetric-sdk (C99 JIT + Metric Pruning)',
      'clothos-cad-engine (NumPy Solid Kernel → STL / AP214 STEP)',
      'sqlite-wal-state (Atomic Concurrent State Backend)',
      'Research Monographs & System Guides',
    ],
    highlights: [
      'Parametric NumPy 3D CAD solid kernel generating binary `.stl` meshes and ISO-10303-21 AP214 `.step` geometry directly from Python.',
      'Atomic SQLite Write-Ahead Log (`WAL`) state backend eliminating flat-JSON race conditions across concurrent workers.',
      'Ships clear BSL-1.1 evaluation licensing alongside unified architectural guides and research papers.',
    ],
    metrics: [
      { label: 'Modules', value: '5 Core Packages', note: 'Standalone engineering subsystems' },
      { label: 'CAD Export', value: '.STL + ISO STEP', note: 'Parametric NumPy kernel' },
      { label: 'Licensing', value: 'BSL-1.1', note: 'Free personal/academic eval' },
    ],
    stack: ['TypeScript', 'Python', 'C99', 'NumPy', 'SQLite WAL', 'ISO-10303 STEP'],
    repoUrl: 'https://github.com/nasakib/vectorcore-advancements',
  },
  {
    id: 'senpa-delt-ui',
    name: 'Senpa Delt UI',
    tagline: 'Low-latency Manifest V3 browser extension & dark glassmorphism HUD overhaul',
    category: 'Product & Web',
    status: 'MIT · Open Source',
    accent: 'indigo',
    year: '2026',
    keyBadge: 'Manifest V3 Extension',
    summary:
      'A modular Manifest V3 Chromium extension modernizing the competitive Senpa.io arena client with an orbital skin carousel, native React input/profile bridging, chat muting, emoji shortcodes, leaderboard #1 spectate hotkeys, and FPS-oriented visual controls.',
    problemStatement:
      'Browser-based real-time arena clients often suffer from cluttered menus, ad banners, and rigid HUDs that hurt visual clarity and input responsiveness during competitive play.',
    architectureSteps: [
      'Manifest V3 Content Orchestrator',
      'MutationObserver Stealth DOM Engine',
      'Native React Input & Profile Storage Bridge',
      'Orbital Skin Carousel & Theme Engine',
      'Chat Mute / Emoji Drawer + Leaderboard Hotkeys',
    ],
    highlights: [
      'Clean 10-module vanilla JS architecture (`bridge.js`, `hider.js`, `skins.js`, `chat.js`, `leaderboard.js`, `settings.js`) built with `extension.js`.',
      'Synchronizes custom skin URLs directly with Senpa native storage while offering an instant enemy-skin FPS toggle.',
      'Preserves 100% of native client settings while adding customizable frosted-glass chat, slash commands (`/mute`), and hotkey leader spectating.',
    ],
    metrics: [
      { label: 'Platform', value: 'Manifest V3', note: 'Modern Chromium extension' },
      { label: 'Architecture', value: '10 Core Modules', note: 'Zero-bloat DOM bridge' },
      { label: 'License', value: 'MIT', note: 'Open source' },
    ],
    stack: ['JavaScript', 'Manifest V3', 'CSS3', 'Extension.js', 'MutationObserver'],
    repoUrl: 'https://github.com/nasakib/senpa-delt-ui',
  },
];

export const BENCHMARKS: BenchmarkEntry[] = [
  {
    id: 'ujit-ternary',
    suite: 'ujit',
    workload: 'Ternary MAC & Bitwise Accumulator',
    baselineLabel: 'Python Interpreted',
    baselineValue: '18.60 ms',
    optimizedLabel: 'ujit Native x86-64',
    optimizedValue: '0.21 ms',
    impact: '88.5x faster',
    optimizedBarPct: 3,
    note: 'Single-pass C99 IR → direct x86-64 machine code execution.',
    sourceUrl: 'https://github.com/nasakib/universal-jit',
  },
  {
    id: 'ujit-collatz',
    suite: 'ujit',
    workload: 'Collatz Sequence (27, N = 100k)',
    baselineLabel: 'Python Interpreted',
    baselineValue: '14.20 ms',
    optimizedLabel: 'ujit Native x86-64',
    optimizedValue: '0.18 ms',
    impact: '78.8x faster',
    optimizedBarPct: 3.5,
    note: 'Includes branch loops and integer modulo/arithmetic lowering.',
    sourceUrl: 'https://github.com/nasakib/universal-jit',
  },
  {
    id: 'ujit-gcd',
    suite: 'ujit',
    workload: 'Iterative GCD (50k steps)',
    baselineLabel: 'Python Interpreted',
    baselineValue: '8.94 ms',
    optimizedLabel: 'ujit Native x86-64',
    optimizedValue: '0.12 ms',
    impact: '74.5x faster',
    optimizedBarPct: 4,
    note: 'End-to-end compilation latency measured at 0.078 ms per routine.',
    sourceUrl: 'https://github.com/nasakib/universal-jit',
  },
  {
    id: 'tm-chebyshev',
    suite: 'typemetric',
    workload: 'Lookup Table Memory Footprint',
    baselineLabel: 'Discrete 32 KB LUT',
    baselineValue: '32,768 B',
    optimizedLabel: 'Chebyshev Degree-6 (FMA)',
    optimizedValue: '56 B',
    impact: '585.1x smaller · 1.05x faster',
    optimizedBarPct: 2.5,
    note: 'Clenshaw 3-term recurrence stays resident in CPU registers, eliminating cache evictions.',
    sourceUrl: 'https://github.com/nasakib/typemetric-jit',
  },
  {
    id: 'tm-phase',
    suite: 'typemetric',
    workload: 'Phase Synchronization Step (10⁶ iters)',
    baselineLabel: 'IEEE-754 sin/cos',
    baselineValue: '18.4 ns',
    optimizedLabel: 'Base-12 Integer Reflex',
    optimizedValue: '3.1 ns',
    impact: '5.9x faster · 0 drift',
    optimizedBarPct: 16.8,
    note: 'Quantized dozenal angular phase eliminates periodic trigonometric drift.',
    sourceUrl: 'https://github.com/nasakib/typemetric-jit',
  },
  {
    id: 'tm-wht',
    suite: 'typemetric',
    workload: 'Branchy Decision Tree Evaluation',
    baselineLabel: 'Nested if-else Branches',
    baselineValue: '11.8 ns',
    optimizedLabel: 'Spectral Walsh-Hadamard',
    optimizedValue: '10.8 ns',
    impact: '1.09x faster · 0 mispredicts',
    optimizedBarPct: 91.5,
    note: 'Branchless SIMD bitwise parity removes pipeline flushes on unpredictable inputs.',
    sourceUrl: 'https://github.com/nasakib/typemetric-jit',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'typemetric-paper',
    type: 'Technical Manuscript',
    title: 'Metric Type-Space Optimization and Speculative Trace Stitching for Lazy Basic Block JIT Compilers',
    subtitle: 'IEEE-format LaTeX manuscript · Z3 SMT verification suite · YJIT / CPython / MiniVM adapters',
    date: 'Nov 2026',
    description:
      'Formulates dynamic type specialization as a discrete metric space (T^k, d) and reframes JIT version cache pruning as the Metric k-Center problem using O(1)-space Gonzalez farthest-point sampling, paired with 64-bit scalar trace stitching and Z3 soundness proofs across 2^64 inputs.',
    tags: ['JIT Compilers', 'Metric k-Center', 'Microsoft Z3', 'LBBV'],
    url: 'https://github.com/nasakib/typemetric-jit/tree/main/paper',
    ctaLabel: 'Read Manuscript Source',
  },
  {
    id: 'foundations-pwa',
    type: 'Live Open PWA',
    title: 'The Plain-English Foundations Library (Books I–VIII)',
    subtitle: '96 standalone conceptual cards · Installable offline-ready Progressive Web App',
    date: 'Nov 2026',
    description:
      'An inside-out open textbook series stripping away academic jargon across human health, emotional grounding, critical thinking, mathematics, physics, living biology, and complex systems — deployed live on GitHub Pages.',
    tags: ['Open Education', 'PWA', 'First Principles', 'Systems Thinking'],
    url: 'https://nasakib.github.io/plain-english-foundations/',
    ctaLabel: 'Launch Live Library',
  },
  {
    id: 'clothos-guides',
    type: 'Systems Monograph',
    title: 'ClothOS & VectorCore Unified Systems Architecture',
    subtitle: 'Distributed compute governance, zero-trust PII scrubbing & local-first AI design',
    date: 'Dec 2026',
    description:
      'Technical system guides and architectural blueprints covering heterogeneous GPU/CPU cluster orchestration, deterministic VRAM/KV-cache planning, RehydrationVault tokenization, and offline-verifiable licensing.',
    tags: ['Distributed Systems', 'Privacy Proxy', 'Local AI', 'Architecture'],
    url: 'https://github.com/nasakib/vectorcore-advancements',
    ctaLabel: 'Inspect Research Repo',
  },
  {
    id: 'fouriers-thesis',
    type: 'Architecture Spec',
    title: "Fourier's Library: Beyond the 1D Typographic Bottleneck",
    subtitle: 'Spatial topological manifolds, Z3 conservation solvers & Bayesian Active Inference',
    date: 'Oct 2026',
    description:
      'Design specification and working prototype exploring how formal SMT constraints, Hookean physical feedback, and harmonic audio let operators feel and hear mathematical satisfiability in three dimensions.',
    tags: ['Spatial Computing', 'SMT Solvers', 'Active Inference', 'TDA'],
    url: 'https://github.com/nasakib/fouriersLibrary',
    ctaLabel: 'Explore Specification',
  },
];

export const STACK_DOMAINS: StackDomain[] = [
  {
    id: 'systems',
    title: 'Systems & Compilers',
    subtitle: 'Bare-metal code generation, low-overhead memory & native ABIs',
    accent: 'amber',
    items: [
      'C99',
      'x86-64 Codegen',
      'RISC-V (RV64GC)',
      'Rust FFI',
      'C++',
      'mmap / VirtualAlloc',
      'SQLite WAL',
      'Ed25519 / SHA-256',
    ],
  },
  {
    id: 'ai-infra',
    title: 'AI Infra & Distributed Compute',
    subtitle: 'Local-first orchestration, privacy airlocks & agentic tooling',
    accent: 'sky',
    items: [
      'Python',
      'FastAPI',
      'Ray Clusters',
      'Ollama / Local LLMs',
      'PyTorch',
      'OpenCL',
      'MCP Servers',
      'PII Scrubbing Proxies',
    ],
  },
  {
    id: 'formal',
    title: 'Formal Methods & Spatial Math',
    subtitle: 'SMT verification, spectral transforms & 3D scientific UIs',
    accent: 'indigo',
    items: [
      'Microsoft Z3 SMT',
      'Walsh-Hadamard / Chebyshev',
      'Topological Data Analysis',
      'NetworkX',
      'NumPy / Parametric CAD',
      'Three.js / R3F',
      'Web Audio Synthesis',
      'LaTeX',
    ],
  },
  {
    id: 'web',
    title: 'Product & Full-Stack Web',
    subtitle: 'Commercial SaaS, hyper-local apps & offline-first interfaces',
    accent: 'emerald',
    items: [
      'TypeScript',
      'React 19',
      'Next.js 15',
      'Vite + Tailwind CSS',
      'Node.js',
      'Firebase / Supabase',
      'Stripe Commerce',
      'Manifest V3 / PWAs',
    ],
  },
];

export const TIMELINE = [
  {
    period: '2026 — Present',
    title: 'Founder, President & CEO — Spotlight Local Corp.',
    location: 'Hoschton, GA (Delaware C-Corp)',
    detail:
      'Architecting and leading a hyper-local discovery and B2B commerce platform with swappable cloud/local AI boundaries, Stripe payment infrastructure, and proximity-first neighborhood feeds.',
  },
  {
    period: '2025 — Present',
    title: 'Principal Systems Architect — ClothOS / Loom Fabric & Compiler R&D',
    location: 'Independent Research & Open Source',
    detail:
      'Designed and shipped local-first AI compute fabrics, zero-dependency C99 JIT compilers (ujit, typemetric-jit) with Z3 SMT formal proofs, Fourier’s Library 3D verification workbench, and the Plain-English Foundations PWA.',
  },
  {
    period: 'Foundations',
    title: 'Computer Science (WGU) · Hardware Diagnostics & Full-Stack Engineering',
    location: 'Atlanta Metro, GA',
    detail:
      'Built bottom-up systems intuition spanning physical electronics repair and diagnostics (UBreakIFix), Computer Science studies at Western Governors University, and end-to-end web application engineering.',
  },
];
