import { ArrowUpRight, Briefcase, Building2, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import { experience, profile } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora left-[-8%] top-1/4 h-[360px] w-[360px] bg-indigo-700/10" />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="Experience"
              title="Where I've put my learning into practice."
              lead="An early-career internship focused on building practical familiarity with data science workflows and Python."
            />
          </Reveal>
          <Reveal delay={100}>
            <span className="chip !px-3 !py-1.5">
              <Briefcase className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              Internship experience
            </span>
          </Reveal>
        </div>

        <div className="relative mt-11">
          <div
            className="absolute bottom-0 left-[19px] top-0 hidden w-px bg-gradient-to-b from-blue-500/50 via-violet-500/30 to-transparent sm:block"
            aria-hidden="true"
          />

          <div className="space-y-5">
            {experience.map((item, index) => (
              <Reveal key={`${item.company}-${item.role}`} delay={index * 90}>
                <div className="relative sm:pl-14">
                  <span
                    className="absolute left-0 top-7 hidden h-10 w-10 items-center justify-center rounded-full border border-blue-400/25 bg-[#080d1c] text-blue-300 shadow-[0_0_24px_-4px_rgba(59,130,246,0.5)] sm:flex"
                    aria-hidden="true"
                  >
                    <Briefcase className="h-4 w-4" />
                  </span>

                  <article className="glass glass-hover overflow-hidden rounded-2xl">
                    <div className="grid lg:grid-cols-[260px_1fr]">
                      <div className="relative border-b border-white/[0.06] bg-white/[0.02] p-6 lg:border-b-0 lg:border-r">
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-600/[0.07] to-transparent"
                          aria-hidden="true"
                        />
                        <div className="relative">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-violet-500/20 font-display text-sm font-bold text-white">
                            IT
                          </span>
                          <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white">
                            {item.company}
                          </h3>
                          <p className="mt-1 text-[13px] font-medium text-blue-200/90">{item.role}</p>

                          <div className="mt-4 space-y-2 text-[11.5px] text-slate-500">
                            <p className="inline-flex items-center gap-2">
                              <Building2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                              {item.type}
                            </p>
                            {item.duration ? (
                              <p className="inline-flex items-center gap-2">
                                <CalendarDays className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                                {item.duration}
                              </p>
                            ) : null}
                            {item.location ? (
                              <p className="inline-flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                                {item.location}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md border border-emerald-400/20 bg-emerald-400/[0.07] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
                            Internship
                          </span>
                          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[9.5px] font-medium uppercase tracking-[0.12em] text-slate-400">
                            Data Science
                          </span>
                        </div>

                        <p className="mt-4 max-w-2xl text-[13px] leading-[1.8] text-slate-400">
                          {item.description}
                        </p>

                        <div className="mt-5">
                          <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-slate-600">
                            Areas of exposure
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {item.focus.map((focus) => (
                              <span key={focus} className="chip !bg-white/[0.025]">
                                <Sparkles className="h-2.5 w-2.5 text-violet-400/80" aria-hidden="true" />
                                {focus}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-r from-blue-500/[0.06] to-violet-500/[0.06] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-[12px] leading-relaxed text-slate-400">
              Looking for an opportunity to contribute to a data-driven team and keep growing as an engineer.
            </p>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-semibold text-blue-300 transition-colors hover:text-blue-200"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        <span className="sr-only">{profile.name} internship history</span>
      </div>
    </section>
  );
}
