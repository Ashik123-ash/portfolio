import { ArrowUpRight, Check, ExternalLink, FolderGit2, Github, Layers, Mail } from 'lucide-react';
import { projects, profile } from '../data/portfolio';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function ProjectCard({ project, index, featured = false }) {
  return (
    <article
      className={`group glass glass-hover relative h-full overflow-hidden rounded-2xl ${
        featured ? 'lg:grid lg:grid-cols-[1.02fr_0.98fr]' : 'flex flex-col'
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? 'lg:h-full' : ''}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-violet-600/10" aria-hidden="true" />
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035] ${
            featured ? 'aspect-[16/10] lg:h-full lg:aspect-auto lg:min-h-[340px]' : 'aspect-[16/9]'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b16] via-[#070b16]/10 to-transparent" aria-hidden="true" />
        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#060a15]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 to-violet-400" aria-hidden="true" />
            {project.category}
          </span>
          {featured && (
            <span className="rounded-full border border-blue-400/25 bg-blue-500/15 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-blue-200 backdrop-blur-md">
              Featured
            </span>
          )}
        </div>
        <span className="absolute right-4 top-4 font-mono text-[10px] text-white/45">0{index + 1}</span>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'p-6 sm:p-8' : 'p-6'}`}>
        <div className="flex items-start justify-between gap-3">
          <h3
            className={`font-display font-semibold leading-snug tracking-tight text-white ${
              featured ? 'text-xl sm:text-2xl' : 'text-[17px]'
            }`}
          >
            {project.title}
          </h3>
          <ArrowUpRight
            className="mt-1 h-4 w-4 shrink-0 text-slate-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-300"
            aria-hidden="true"
          />
        </div>

        <p className="mt-3 text-[13px] leading-relaxed text-slate-400">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span key={tech} className="chip !px-2.5 !py-0.5 !text-[10px]">
              {tech}
            </span>
          ))}
        </div>

        <div className={`mt-5 border-t border-white/[0.06] pt-4 ${featured ? 'sm:mt-6' : ''}`}>
          <p className="mb-2.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-slate-600">
            Key features
          </p>
          <ul className={`grid gap-x-4 gap-y-2 ${featured ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-[11.5px] leading-relaxed text-slate-400">
                <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                  <Check className="h-2.5 w-2.5 text-blue-300" aria-hidden="true" strokeWidth={3} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className={`mt-auto flex flex-wrap items-center gap-2.5 pt-6 ${featured ? 'sm:pt-7' : ''}`}>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-4 !py-2.5 !text-[12px]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Project
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !px-4 !py-2.5 !text-[12px]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          ) : null}

          {!project.liveUrl && !project.githubUrl ? (
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent(`Question about ${project.title}`)}`}
              className="btn-secondary !px-4 !py-2.5 !text-[12px]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Ask About This Project
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora right-[-8%] top-10 h-[420px] w-[420px] bg-violet-700/10" />
        <div className="aurora bottom-0 left-[-10%] h-[360px] w-[360px] bg-blue-700/10" />
      </div>

      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              index="03"
              eyebrow="Selected projects"
              title="Projects that turn ideas into working systems."
              lead="Hands-on academic and self-driven work across machine learning, deep learning and natural language processing."
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-blue-300">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {String(projects.length).padStart(2, '0')} projects
                </p>
                <p className="text-[10.5px] text-slate-500">Built with Python &amp; data tools</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-11 space-y-5">
          <Reveal>
            <ProjectCard project={featured} index={0} featured />
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((project, index) => (
              <Reveal key={project.id} delay={(index + 1) * 90}>
                <ProjectCard project={project} index={index + 1} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={100}>
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-xl border border-dashed border-white/10 bg-white/[0.015] px-5 py-4 sm:flex-row sm:items-center">
            <p className="inline-flex items-center gap-2 text-[11px] text-slate-500">
              <FolderGit2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              Project walkthroughs and source code can be shared on request.
            </p>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent('Project walkthrough request')}`}
              className="text-[10px] font-semibold uppercase tracking-[0.16em] text-blue-300 transition-colors hover:text-blue-200"
            >
              Request a walkthrough
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
