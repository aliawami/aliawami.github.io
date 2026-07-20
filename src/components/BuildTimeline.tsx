import { useInView } from '../hooks/useInView';
import { buildTimeline } from '../data';

export default function BuildTimeline() {
  const { ref, inView } = useInView(0.05);

  return (
    <section
      id="work"
      ref={ref as React.RefObject<HTMLElement>}
      className={`py-28 px-6 relative fade-up ${inView ? 'visible' : ''}`}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-0 top-1/3 w-[500px] h-[500px] rounded-full bg-sky-500/[0.04] blur-[120px]" />
        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-violet-500/[0.03] blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <p className="text-sky-400 text-xs font-mono tracking-widest uppercase mb-4">— Timeline</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4 leading-tight">
          What I've Shipped
        </h2>
        <p className="text-slate-500 text-sm mb-16 max-w-lg">
          Retrospective only — nothing here until it ships or enters review.
        </p>

        <div className="relative">
          <div className="absolute left-0 top-2 bottom-0 w-px bg-gradient-to-b from-sky-500/40 via-slate-700/30 to-transparent hidden md:block" />

          <div className="space-y-10">
            {buildTimeline.map(node => {
              if (node.status === 'next') {
                return (
                  <div key={node.id} className="md:pl-10 relative">
                    <div className="absolute left-[-4px] top-1.5 hidden md:block w-2 h-2 rounded-full border border-slate-600 bg-transparent" />
                    <p className="text-slate-600 text-sm italic">{node.note}</p>
                  </div>
                );
              }

              if (node.status === 'in_review' || node.status === 'launched') {
                const isLaunched = node.status === 'launched';
                return (
                  <div key={node.id} className="md:pl-10 relative">
                    <div
                      className={`absolute left-[-5px] top-2 hidden md:block w-2.5 h-2.5 rounded-full ring-4 ring-[#040912] ${
                        isLaunched ? 'bg-emerald-400' : 'bg-amber-400/80'
                      }`}
                    />
                    <div className="card-base rounded-2xl p-6 border-white/[0.06] max-w-lg">
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <h3 className="font-display font-semibold text-white text-lg">
                          {node.name}
                          {node.nameAr && (
                            <span className="text-slate-500 text-sm font-normal ml-2" dir="rtl" lang="ar">
                              {node.nameAr}
                            </span>
                          )}
                        </h3>
                        <StatusPill status={node.status} />
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed mb-5">{node.description}</p>
                      <a
                        href={node.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg border transition-colors ${
                          isLaunched
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 hover:bg-emerald-500/15'
                            : 'bg-amber-500/10 text-amber-300 border-amber-500/20 hover:bg-amber-500/15'
                        }`}
                      >
                        {isLaunched ? 'Download on the App Store' : 'Join the waitlist'}
                        <ArrowIcon />
                      </a>
                    </div>
                  </div>
                );
              }

              // shipped nodes
              return (
                <div key={node.id} className="md:pl-10 relative">
                  <div className="absolute left-[-5px] top-2 hidden md:block w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-[#040912]" />
                  <div className="group card-base rounded-2xl overflow-hidden hover:border-sky-500/25">
                    <div className="h-px bg-gradient-to-r from-sky-400 to-violet-400 opacity-40 group-hover:opacity-80 transition-opacity duration-300" />
                    <div className="p-7 grid md:grid-cols-2 gap-8">
                      {/* Narrative */}
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-display font-semibold text-white text-xl">{node.name}</h3>
                          <StatusPill status="shipped" />
                        </div>
                        <p className="text-sky-400/80 text-xs mb-4">{node.tagline} · {node.date}</p>
                        <p className="text-slate-400 text-sm leading-relaxed mb-3">
                          <span className="text-slate-300 font-medium">The problem: </span>
                          {node.problem}
                        </p>
                        <p className="text-slate-400 text-sm leading-relaxed mb-3">
                          <span className="text-slate-300 font-medium">The fix: </span>
                          {node.solution}
                        </p>
                        <p className="text-slate-500 text-xs leading-relaxed">
                          <span className="text-slate-400 font-medium">Used by: </span>
                          {node.usedBy}
                        </p>
                      </div>

                      {/* Proof panel */}
                      <div className="flex flex-col justify-between bg-white/[0.02] border border-white/[0.06] rounded-xl p-5">
                        <div>
                          <p className="text-xs text-slate-500 mb-3">{node.version} · Published</p>
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {node.stack!.map(tag => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <a
                          href={node.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-900 transition-colors w-full"
                        >
                          View on pub.dev
                          <ArrowIcon />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusPill({ status }: { status: 'shipped' | 'in_review' | 'launched' }) {
  const isGreen = status === 'shipped' || status === 'launched';
  const label = status === 'shipped' ? 'Shipped' : status === 'launched' ? 'Launched' : 'In Review';
  return (
    <span
      className={`shrink-0 text-xs px-2.5 py-0.5 rounded-full font-medium border whitespace-nowrap ${
        isGreen
          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
      }`}
    >
      {label}
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
  );
}
