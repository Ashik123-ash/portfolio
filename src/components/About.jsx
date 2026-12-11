import { ArrowUpRight, BadgeCheck, GraduationCap, MapPin, Sparkles, Target } from 'lucide-react';
import { about, profile } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora right-[-15%] top-1/3 h-[380px] w-[380px] bg-violet-700/10" />
      </div>

      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Heading + quick facts */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="About me"
                title="A data-minded engineer with a builder's mindset."
                lead="Grounded in AI and data science, focused on building practical solutions — and still learning something new every week."
              />
            </Reveal>

            <Reveal delay={100}>
              <div className="glass mt-8 rounded-2xl p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Education
                    </p>
                    <p className="mt-1.5 font-display text-[15px] font-semibold leading-snug text-white">
                      {about.education.degree}
                    </p>
                    <p className="mt-0.5 text-[13px] text-slate-400">{about.education.specialization}</p>
                    <p className="mt-1 text-[12px] text-slate-500">{about.education.institution}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="rounded-lg border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                    CGPA {about.education.cgpa}
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                    {about.education.status}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    Mangalore
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-3 border-t border-white/[0.06] pt-5">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Career objective
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-400">{profile.objective}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Story + interest cards */}
          <div>
            <Reveal>
              <div className="relative">
                <span
                  className="pointer-events-none absolute -left-1 -top-6 font-display text-[80px] leading-none text-white/[0.045]"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="relative text-[15.5px] leading-[1.85] text-slate-300">
                  {about.paragraphs[0]}
                </p>
                <p className="mt-5 text-[14.5px] leading-[1.85] text-slate-400">{about.paragraphs[1]}</p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-7 flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span key={interest} className="chip !bg-white/[0.025] py-1.5">
                    <Sparkles className="h-3 w-3 text-violet-400/80" aria-hidden="true" />
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal delay={120}>
                <div className="glass glass-hover h-full rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/20 bg-violet-500/10 text-violet-300">
                      <Target className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-white">Career goals</h3>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {about.goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-slate-400">
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400/70" aria-hidden="true" />
                        {goal}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={180}>
                <div className="glass glass-hover h-full rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-500/10 text-emerald-300">
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-sm font-semibold text-white">Professional strengths</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {about.strengths.map((strength) => (
                      <span
                        key={strength}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[11.5px] text-slate-400"
                      >
                        <span className="h-1 w-1 rounded-full bg-emerald-400/80" aria-hidden="true" />
                        {strength}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 border-t border-white/[0.06] pt-3 text-[10.5px] leading-relaxed text-slate-500">
                    Strengths reflected in academic projects and internship work.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
