import { BarChart3, BrainCircuit, Code2, Info, TrendingUp } from 'lucide-react';
import { skillGroups } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  code: Code2,
  chart: BarChart3,
  brain: BrainCircuit,
  tools: Wrench,
};

const levelStyles = {
  Intermediate: 'border-blue-400/25 bg-blue-500/10 text-blue-200',
  Beginner: 'border-violet-400/25 bg-violet-500/10 text-violet-200',
};

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora left-[-10%] top-1/4 h-[400px] w-[400px] bg-blue-700/10" />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Technical skills"
              title="The toolkit I use to work with data."
              lead="A practical, growing skill set across programming, analytics, machine learning and developer tools. Levels are an honest self-assessment — no inflated numbers."
            />
          </Reveal>

          <Reveal delay={100}>
            <div className="glass flex max-w-xs items-start gap-3 rounded-2xl p-4">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-400">
                <Info className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-white">How to read this</p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                  <span className="text-blue-300">Intermediate</span> — comfortable using it in projects.
                  <br />
                  <span className="text-violet-300">Beginner</span> — actively learning and practising.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <Reveal key={group.id} delay={index * 90} className="h-full">
                <article className="group glass glass-hover relative h-full overflow-hidden rounded-2xl p-6 sm:p-7">
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${group.accent} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-300 shadow-inner transition-colors duration-300 group-hover:border-blue-400/30 group-hover:text-blue-200">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-semibold text-white">{group.title}</h3>
                          <p className="mt-0.5 text-[11px] text-slate-500">{group.description}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-600">0{index + 1}</span>
                    </div>

                    <ul className="mt-6 space-y-1">
                      {group.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-center justify-between gap-3 rounded-lg px-1.5 py-2 transition-colors duration-200 hover:bg-white/[0.035]"
                        >
                          <span className="text-[13px] font-medium text-slate-300 transition-colors group-hover:text-slate-200">
                            {skill.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] ${
                              levelStyles[skill.level] || levelStyles.Beginner
                            }`}
                          >
                            {skill.level}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-4">
            <p className="inline-flex items-center gap-2 text-[11.5px] text-slate-400">
              <TrendingUp className="h-4 w-4 text-blue-400/80" aria-hidden="true" />
              Currently strengthening
            </p>
            <div className="flex flex-wrap gap-2">
              {['SQL fundamentals', 'Power BI', 'Git workflows', 'Data pipelines'].map((item) => (
                <span key={item} className="chip !text-[10.5px]">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
