import { useState } from 'react';
import { ArrowUpRight, Gauge, ShieldCheck } from 'lucide-react';
import { BENCHMARKS } from '../data/portfolio';

export function BenchmarkLab() {
  const [suite, setSuite] = useState<'ujit' | 'typemetric'>('ujit');
  const activeEntries = BENCHMARKS.filter((b) => b.suite === suite);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] overflow-hidden">
      {/* Header + Suite Toggle */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] bg-[#11151D] p-5 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
            <Gauge className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-[#F3F5F8]">
              Measured Systems Telemetry
            </h3>
            <p className="text-xs text-slate-400">
              Hardware-verified benchmarks &amp; formal Z3 SMT invariants from public C99 repositories
            </p>
          </div>
        </div>

        <div
          className="inline-flex rounded-xl border border-white/[0.08] bg-[#090B0E] p-1"
          role="tablist"
          aria-label="Benchmark suite selector"
        >
          <button
            type="button"
            role="tab"
            aria-selected={suite === 'ujit'}
            onClick={() => setSuite('ujit')}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
              suite === 'ujit'
                ? 'bg-sky-400/15 text-sky-300 border border-sky-400/30'
                : 'border border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            ujit (C99 Codegen)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={suite === 'typemetric'}
            onClick={() => setSuite('typemetric')}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs transition-colors ${
              suite === 'typemetric'
                ? 'bg-amber-400/15 text-amber-300 border border-amber-400/30'
                : 'border border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Typemetric-JIT (Runtime)
          </button>
        </div>
      </div>

      {/* Benchmark rows */}
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {activeEntries.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-white/[0.06] bg-[#0A0D12] p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-sm font-semibold text-[#F3F5F8]">
                  {entry.workload}
                </h4>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                    suite === 'ujit'
                      ? 'border-sky-400/30 bg-sky-400/10 text-sky-300'
                      : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                  }`}
                >
                  {entry.impact}
                </span>
              </div>

              {/* Baseline bar */}
              <div className="mt-3.5 space-y-2">
                <div>
                  <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>{entry.baselineLabel}</span>
                    <span>{entry.baselineValue}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.05]">
                    <div className="h-full w-full rounded-full bg-slate-600/70" />
                  </div>
                </div>

                {/* Optimized bar */}
                <div>
                  <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-slate-200">
                    <span>{entry.optimizedLabel}</span>
                    <span className={suite === 'ujit' ? 'text-sky-300' : 'text-amber-300'}>
                      {entry.optimizedValue}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.05]">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        suite === 'ujit' ? 'bg-sky-400' : 'bg-amber-400'
                      }`}
                      style={{ width: `${Math.max(entry.optimizedBarPct, 2)}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-500">{entry.note}</p>
            </div>
          ))}
        </div>

        {/* Side Formal Verification / Summary Callout */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#10141C] p-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>Formal Verification &amp; Bounds</span>
            </div>

            {suite === 'ujit' ? (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-slate-300">
                  <strong className="text-[#F3F5F8]">Zero-dependency C99 compilation:</strong> parses
                  pseudocode into three-address IR, folds constants, and emits native executable
                  pages in <span className="font-mono text-sky-300">0.078 ms</span> per function.
                </p>
                <dl className="space-y-2.5 border-t border-white/[0.07] pt-4 font-mono text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Targets</dt>
                    <dd className="text-slate-200">x86-64 · RV64GC</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Compile Rate</dt>
                    <dd className="text-slate-200">&gt;12,000 fns / sec</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Dependencies</dt>
                    <dd className="text-emerald-300">Standard libc only</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-500">Host Harness</dt>
                    <dd className="text-slate-200">make test · make bench</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <p className="text-sm leading-relaxed text-slate-300">
                  Every algebraic invariant in{' '}
                  <strong className="text-[#F3F5F8]">Typemetric-JIT</strong> is mechanically proven
                  with <span className="font-mono text-emerald-300">Microsoft Z3</span> before native
                  emission.
                </p>
                <ul className="space-y-2 border-t border-white/[0.07] pt-4 font-mono text-[11.5px] text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Metric space axioms (triangle inequality, 0 counterexamples)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>Gonzalez k-center 2-approximation bound in O(1) auxiliary space</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>64-bit scalar key ↔ memcmp isomorphism across 2⁶⁴ space</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400">✓</span>
                    <span>WHT invertibility &amp; Clenshaw Chebyshev recurrence soundness</span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          <a
            href={
              suite === 'ujit'
                ? 'https://github.com/nasakib/universal-jit'
                : 'https://github.com/nasakib/typemetric-jit/tree/main/verification'
            }
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-between rounded-lg border border-white/[0.1] bg-[#0A0D12] px-3.5 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-white/[0.22] hover:text-white"
          >
            <span>{suite === 'ujit' ? 'Inspect ujit Benchmarks' : 'Inspect Z3 Proof Suite'}</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
