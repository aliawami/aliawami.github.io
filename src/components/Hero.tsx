import { meta, stats } from '../data';
import phoneAr from '../assets/mubrram/phone-ar.webp';
import phoneEn from '../assets/mubrram/phone-en.webp';

const secondaryLink =
  'min-h-11 px-5 py-3 border border-white/15 hover:border-white/30 text-slate-300 hover:text-white rounded-xl transition-colors duration-200 text-sm flex items-center gap-2';

export default function Hero() {
  return (
    <section className="relative overflow-hidden lg:min-h-svh flex items-center">
      <div className="max-w-6xl mx-auto px-6 pt-28 w-full grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-14 lg:gap-12 lg:self-stretch">
        <div className="lg:self-center lg:pb-20">
          <h1 className="font-display font-bold text-white leading-[0.95] tracking-tight text-[clamp(3rem,7.5vw,5.75rem)] mb-5">
            {meta.name}
          </h1>
          <p className="font-display font-medium text-sky-400 text-xl mb-5">{meta.title}</p>
          <p className="text-slate-300 text-lg leading-relaxed max-w-xl mb-8">{meta.summary}</p>

          <div className="flex flex-wrap gap-3 mb-12">
            <a
              href="#work"
              className="min-h-11 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-slate-900 font-semibold rounded-xl transition-colors duration-200 text-sm font-display flex items-center"
            >
              View Projects
            </a>
            <a href={meta.linkedin} target="_blank" rel="noopener noreferrer" className={secondaryLink}>
              <LinkedInIcon /> LinkedIn
            </a>
            <a href={meta.github} target="_blank" rel="noopener noreferrer" className={secondaryLink}>
              <GitHubIcon /> GitHub
            </a>
          </div>

          <dl className="grid grid-cols-3 gap-4 max-w-lg pt-8 border-t border-white/10">
            {stats.map(s => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="text-slate-400 text-xs">{s.label}</dt>
                <dd className="font-display font-bold text-3xl text-white leading-none mb-1.5">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The same screen in both reading directions, running off the bottom edge */}
        <figure className="flex flex-col lg:self-end">
          <figcaption className="text-slate-400 text-sm mb-5 lg:text-right">
            <a
              href="https://mubrram.app/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-200 underline decoration-white/30 underline-offset-4 hover:decoration-white"
            >
              Mubrram
            </a>
            , my app for Saudi freelancers, in English and Arabic
          </figcaption>
          <div className="relative w-full max-w-[30rem] mx-auto lg:mr-0 aspect-[10/9] sm:aspect-[10/11]">
            <img
              src={phoneAr}
              alt="Mubrram dashboard in Arabic, laid out right to left"
              width={542}
              height={1070}
              className="absolute right-0 top-[11%] w-[55%] h-auto"
            />
            <img
              src={phoneEn}
              alt="Mubrram dashboard in English, showing collected, pending and late payments"
              width={542}
              height={1070}
              fetchPriority="high"
              className="absolute left-0 top-0 w-[58%] h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg aria-hidden="true" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
