import { ArrowUpRight, Award, BookOpen, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { about, education } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const educationFacts = [
  { label: 'Institution', value: 'Bearys Institute of Technology' },
  { label: 'Programme', value: 'BE · Artificial Intelligence & Data Science' },
  { label: 'Location', value: 'Mangalore, Karnataka' },
];

export default function Education() {
  const primary = education[0] || about.education;

  return (
    <section id="education" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora right-[-10%] top-1/3 h-[380px] w-[380px] bg-violet-700/10" />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="Education"
              title="An academic foundation in AI and data."
              lead="Four years of engineering study focused on artificial intelligence, data science and the fundamentals behind modern software."
            />
          </Reveal>
          <Reveal delay={100}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-[11px] font-medium text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Degree completed
            </span>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="gradient-border glass relative mt-11 overflow-hidden rounded-3xl">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.12),transparent_55%)]"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    <GraduationCap className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Bachelor of Engineering
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-blue-300/80">{primary.status}</p>
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                  Artificial Intelligence and Data Science
                </h3>
                <p className="mt-2 inline-flex items-center gap-2 text-[13px] text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  Bearys Institute of Technology · Mangalore, Karnataka
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="chip !border-blue-400/20 !bg-blue-500/[0.08] !text-blue-200">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    AI &amp; Data Science
                  </span>
                  <span className="chip !border-violet-400/20 !bg-violet-500/[0.08] !text-violet-200">
                    <Award className="h-3 w-3" aria-hidden="true" />
                    BE Graduate
                  </span>
                  <span className="chip">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                    Completed
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#080d1c]/70 px-6 py-5 lg:min-w-[240px] lg:flex-col lg:items-start lg:gap-4">
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Final CGPA
                  </p>
                  <p className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                    8.4<span className="ml-1 text-lg font-medium text-slate-500">/ 10</span>
                  </p>
                </div>
                <div className="h-10 w-px bg-white/10 lg:h-px lg:w-full" aria-hidden="true" />
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                    Performance
                  </p>
                  <p className="mt-1.5 text-[12px] font-medium text-emerald-300">Strong academic record</p>
                </div>
              </div>
            </div>

            <div className="relative grid border-t border-white/[0.06] sm:grid-cols-3">
              {educationFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-b border-white/[0.06] px-6 py-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 sm:px-7"
                >
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-slate-600">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-snug text-slate-400">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-[12px] leading-relaxed text-slate-400">
              Education gave me the fundamentals — projects and continuous practice keep them current.
            </p>
            <a
              href="#skills"
              className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-blue-300 transition-colors hover:text-blue-200"
            >
              View technical skills
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
