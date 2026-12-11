import { useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { openResume, RESUME_MISSING_MESSAGE } from '../lib/resume';
import { useToast } from './ToastProvider';
import Reveal from './Reveal';

const marqueeItems = [
  'Python',
  'SQL',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Machine Learning',
  'NLP',
  'Power BI',
  'Data Visualization',
  'Git',
];

function GoTo({ id, className, children }) {
  const handleClick = (event) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };
  return (
    <a href={`#${id}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}

function ProfileAvatar() {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(profile.profileImage) && !imageFailed;

  return (
    <div className="relative mx-auto flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_180deg,#3b82f6,#8b5cf6,#22d3ee,#3b82f6)] opacity-70 blur-[2px]" aria-hidden="true" />
      <div className="absolute inset-[6px] rounded-full bg-[#080d1c]" aria-hidden="true" />
      <div className="absolute inset-0 animate-pulse-ring rounded-full border border-blue-400/30" aria-hidden="true" />

      {showImage ? (
        <img
          src={profile.profileImage}
          alt={`Portrait of ${profile.name}`}
          onError={() => setImageFailed(true)}
          className="relative h-[168px] w-[168px] rounded-full object-cover"
          width="168"
          height="168"
        />
      ) : (
        <div className="relative flex h-[168px] w-[168px] flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.28),transparent_60%),radial-gradient(circle_at_75%_80%,rgba(139,92,246,0.3),transparent_55%)]">
          <span className="font-display text-[52px] font-bold leading-none tracking-tight text-white">
            {profile.initials}
          </span>
          <span className="mt-3 text-[9px] font-semibold uppercase tracking-[0.34em] text-blue-200/70">
            Portfolio
          </span>
        </div>
      )}
    </div>
  );
}

export default function Hero() {
  const [resuming, setResuming] = useState(false);
  const notify = useToast();

  const handleResume = async () => {
    setResuming(true);
    const opened = await openResume(profile.resumePath, 'download');
    setResuming(false);
    if (!opened) notify(RESUME_MISSING_MESSAGE, 'info');
  };

  return (
    <section id="home" className="relative isolate overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      {/* Ambient background */}
      <div className="grid-backdrop absolute inset-0 -z-20" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora -left-32 top-10 h-[420px] w-[420px] animate-drift bg-blue-600/25" />
        <div className="aurora right-[-10%] top-[-5%] h-[460px] w-[460px] animate-drift bg-violet-600/20 [animation-delay:-4s]" />
        <div className="aurora bottom-[-20%] left-[35%] h-[360px] w-[360px] animate-drift bg-cyan-500/10 [animation-delay:-8s]" />
      </div>
      <div className="noise pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" aria-hidden="true" />

      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          {/* ── Copy ─────────────────────────────────────────── */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-[11px] font-medium text-emerald-300/90 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </div>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="mt-6 font-display leading-[1.06] tracking-[-0.03em]">
                <span className="block text-sm font-medium tracking-normal text-slate-400 sm:text-base">
                  Hello, I&apos;m <span className="font-semibold text-white">{profile.name}</span>
                  <span className="text-blue-400">.</span>
                </span>
                <span className="mt-4 block text-[2.15rem] font-bold text-white sm:text-[2.9rem] lg:text-[3.35rem] xl:text-[3.6rem]">
                  Transforming Data into{' '}
                  <span className="text-gradient animate-gradient">Meaningful Insights.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-5 text-sm font-medium tracking-wide text-blue-200/80 sm:text-[15px]">
                {profile.subtitle}
              </p>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={210}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button type="button" onClick={handleResume} disabled={resuming} className="btn-primary">
                  {resuming ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  Download Resume
                </button>
                <GoTo id="projects" className="btn-secondary">
                  Explore My Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </GoTo>
                <GoTo id="contact" className="btn-ghost">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact Me
                </GoTo>
              </div>
            </Reveal>

            <Reveal delay={280}>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <div className="flex items-center gap-2.5">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn"
                    aria-label="LinkedIn profile (opens in a new tab)"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  {profile.github ? (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn"
                      aria-label="GitHub profile (opens in a new tab)"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  <a
                    href={`mailto:${profile.email}`}
                    className="icon-btn"
                    aria-label={`Email ${profile.name}`}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
                <span className="hidden h-4 w-px bg-white/10 sm:block" aria-hidden="true" />
                <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-blue-400/80" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <dl className="mt-9 grid max-w-md grid-cols-3 divide-x divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] backdrop-blur-md">
                {[
                  { value: '8.4', label: 'CGPA / 10' },
                  { value: String(projects.length).padStart(2, '0'), label: 'Core Projects' },
                  { value: 'BE', label: 'AI & Data Science' },
                ].map((stat) => (
                  <div key={stat.label} className="px-3 py-4 text-center sm:px-4">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block font-display text-xl font-semibold text-white sm:text-2xl">
                        {stat.value}
                      </span>
                      <span className="mt-1 block text-[9.5px] font-medium uppercase leading-tight tracking-[0.14em] text-slate-500">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* ── Profile card ─────────────────────────────────── */}
          <Reveal delay={200} className="relative mx-auto w-full max-w-[400px] lg:mx-0 lg:justify-self-end">
            <div className="relative px-4 py-6 sm:px-8">
              <div
                className="absolute left-1/2 top-1/2 -z-10 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-blue-600/25 via-indigo-600/20 to-violet-600/25 blur-[70px]"
                aria-hidden="true"
              />
              <div
                className="absolute inset-6 -z-10 animate-[spin_26s_linear_infinite] rounded-[3rem] bg-[conic-gradient(from_0deg,transparent,rgba(59,130,246,0.35),transparent_35%,rgba(139,92,246,0.35),transparent_70%)] blur-2xl"
                aria-hidden="true"
              />

              <div className="gradient-border glass rounded-[2rem] p-2 shadow-card">
                <div className="relative overflow-hidden rounded-[1.65rem] border border-white/[0.06] bg-[linear-gradient(160deg,#0c1428_0%,#080d1c_55%,#0b0a1e_100%)]">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" aria-hidden="true" />

                  <div className="flex items-center justify-between border-b border-white/[0.05] px-5 py-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-slate-500">
                      profile.jsx
                    </span>
                  </div>

                  <div className="px-6 pb-6 pt-8 text-center">
                    <ProfileAvatar />

                    <h2 className="mt-6 font-display text-xl font-semibold tracking-tight text-white">
                      {profile.name}
                    </h2>
                    <p className="mt-1.5 text-[11px] font-medium leading-relaxed text-slate-400">
                      {profile.title.replace(/\s\|\s/g, ' · ')}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                      <span className="chip">
                        <Code2 className="h-3 w-3 text-blue-400" aria-hidden="true" />
                        Python
                      </span>
                      <span className="chip">
                        <BrainCircuit className="h-3 w-3 text-violet-400" aria-hidden="true" />
                        ML
                      </span>
                      <span className="chip">
                        <Sparkles className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                        Analytics
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-3 divide-x divide-white/[0.06] rounded-xl border border-white/[0.06] bg-white/[0.02] py-3">
                      <div>
                        <p className="font-display text-sm font-semibold text-white">8.4</p>
                        <p className="mt-0.5 text-[8.5px] uppercase tracking-[0.12em] text-slate-500">CGPA</p>
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-white">{projects.length}</p>
                        <p className="mt-0.5 text-[8.5px] uppercase tracking-[0.12em] text-slate-500">Projects</p>
                      </div>
                      <div>
                        <p className="font-display text-sm font-semibold text-emerald-300">Open</p>
                        <p className="mt-0.5 text-[8.5px] uppercase tracking-[0.12em] text-slate-500">To Work</p>
                      </div>
                    </div>

                    <p className="mt-4 inline-flex items-center gap-1.5 text-[10px] text-slate-500">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Mangalore, Karnataka
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating accent cards */}
              <div className="absolute -left-2 top-24 hidden animate-float items-center gap-2 rounded-xl border border-white/10 bg-[#0a1020]/90 px-3 py-2 text-[10px] font-medium text-slate-300 shadow-xl backdrop-blur-md sm:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                  <BrainCircuit className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Machine Learning
              </div>
              <div className="absolute -right-1 bottom-28 hidden animate-float-slow items-center gap-2 rounded-xl border border-white/10 bg-[#0a1020]/90 px-3 py-2 text-[10px] font-medium text-slate-300 shadow-xl backdrop-blur-md sm:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                BE · AI &amp; DS
              </div>
              <div className="absolute right-3 top-12 hidden h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_18px_4px_rgba(34,211,238,0.5)] sm:block" aria-hidden="true" />
              <div className="absolute bottom-16 left-3 hidden h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_16px_4px_rgba(167,139,250,0.45)] sm:block" aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Tech marquee */}
      <div className="relative mt-16 border-y border-white/[0.05] bg-white/[0.012] py-4 sm:mt-20">
        <div className="shell mb-3 flex items-center justify-between gap-4">
          <span className="text-[9.5px] font-semibold uppercase tracking-[0.28em] text-slate-600">
            Tools I work with
          </span>
          <span className="hidden items-center gap-1.5 text-[9.5px] uppercase tracking-[0.2em] text-slate-600 sm:inline-flex">
            <span className="h-1 w-1 rounded-full bg-blue-400/70" aria-hidden="true" />
            Always learning
          </span>
        </div>
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
                {marqueeItems.map((item) => (
                  <span key={`${copy}-${item}`} className="flex items-center">
                    <span className="whitespace-nowrap px-6 font-display text-sm font-medium text-slate-500 transition-colors hover:text-slate-200">
                      {item}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-blue-500/40" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
