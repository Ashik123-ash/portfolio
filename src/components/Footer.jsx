import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { openResume, RESUME_MISSING_MESSAGE } from '../lib/resume';
import { useToast } from './ToastProvider';

const year = new Date().getFullYear();

export default function Footer() {
  const notify = useToast();

  const handleResume = async () => {
    const opened = await openResume(profile.resumePath, 'download');
    if (!opened) notify(RESUME_MISSING_MESSAGE, 'info');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#03050b]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[700px] -translate-x-1/2 rounded-full bg-blue-600/[0.07] blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-10 left-1/2 w-full -translate-x-1/2 select-none text-center font-display text-[22vw] font-bold leading-none tracking-tighter text-white/[0.015]" aria-hidden="true">
        ASHIK
      </div>

      <div className="shell relative py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.9fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-3 rounded-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-600/30 to-violet-600/30 font-display text-sm font-bold text-white">
                MA
              </span>
              <span className="leading-tight">
                <span className="block font-display text-sm font-semibold text-white">Mahammad Ashik</span>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Data · AI · Python
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-[12.5px] leading-relaxed text-slate-400">
              Aspiring Data Engineer and Python developer, turning data into clear insights and practical
              solutions.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.05] px-3 py-1.5 text-[10.5px] font-medium text-emerald-300/90">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {profile.availability}
            </div>
            <div className="mt-6 flex items-center gap-2">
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
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn hover:!border-emerald-400/40 hover:!bg-emerald-500/10 hover:!text-emerald-300"
                aria-label="WhatsApp (opens in a new tab)"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="icon-btn"
                aria-label={`Email ${profile.name}`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Explore</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-[12px] text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={handleResume}
              className="mt-5 inline-flex items-center gap-2 text-[11px] font-medium text-blue-300 transition-colors hover:text-blue-200"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download resume
            </button>
          </div>

          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Get in touch</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={profile.phoneHref}
                  className="group inline-flex items-center gap-2.5 text-[12px] text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-slate-600 transition-colors group-hover:text-blue-400" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 break-all text-[12px] text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-slate-600 transition-colors group-hover:text-blue-400" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[12px] text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                {profile.location}
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-medium text-blue-300 transition-colors hover:text-blue-200"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] text-slate-400">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="text-[10.5px] text-slate-400">
            Designed &amp; built with React, Vite &amp; Tailwind CSS.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-slate-400 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
