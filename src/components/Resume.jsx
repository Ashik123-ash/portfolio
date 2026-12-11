import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { isResumeAvailable, openResume, RESUME_MISSING_MESSAGE } from '../lib/resume';
import { useToast } from './ToastProvider';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function DocumentPreview({ status }) {
  if (status === 'missing') {
    return (
      <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
        <div className="pointer-events-none absolute inset-x-6 -bottom-3 h-full rounded-2xl border border-white/10 bg-white/[0.02] blur-[1px]" />
        <div className="relative flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-500">
            <FileText className="h-7 w-7" />
          </span>
          <p className="mt-4 font-mono text-[11px] font-medium text-slate-400">ashik_resume.pdf</p>
          <p className="mt-1.5 text-[10px] text-slate-600">PDF not uploaded yet</p>
          <span className="mt-5 rounded-full border border-amber-400/20 bg-amber-400/[0.06] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-amber-300/80">
            Placeholder
          </span>
        </div>
      </div>
    );
  }

  if (status === 'checking') {
    return (
      <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
        <div className="flex min-h-[360px] animate-pulse flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.02] px-6">
          <span className="h-14 w-14 rounded-2xl bg-white/[0.05]" />
          <span className="mt-4 h-2 w-28 rounded-full bg-white/[0.06]" />
          <span className="mt-2 h-2 w-20 rounded-full bg-white/[0.04]" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-[300px]" aria-hidden="true">
      <div className="absolute inset-x-6 -bottom-3 h-full rounded-2xl border border-white/10 bg-white/[0.03] blur-[1px]" />
      <div className="absolute inset-x-3 -bottom-1.5 h-full rounded-2xl border border-white/[0.08] bg-white/[0.04]" />

      <div className="relative rotate-[-1.5deg] overflow-hidden rounded-2xl border border-white/15 bg-[#f4f6fb] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:rotate-0">
        <div className="relative bg-[linear-gradient(120deg,#101a33,#1e1b4b)] px-5 pb-4 pt-5">
          <div className="flex items-center justify-between">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-display text-[10px] font-bold text-white">
              MA
            </span>
            <span className="rounded border border-white/20 px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-[0.14em] text-blue-200">
              PDF
            </span>
          </div>
          <p className="mt-4 font-display text-[15px] font-bold leading-none text-white">Mahammad Ashik</p>
          <p className="mt-1.5 text-[6.5px] font-medium uppercase tracking-[0.14em] text-blue-200/80">
            Data Engineer · Python · AI
          </p>
          <div className="mt-3 flex gap-3 text-[5.5px] text-slate-400">
            <span className="flex items-center gap-1">
              <Mail className="h-1.5 w-1.5" /> asshikk22111@gmail.com
            </span>
            <span className="flex items-center gap-1">
              <Phone className="h-1.5 w-1.5" /> +91 9019444097
            </span>
          </div>
        </div>

        <div className="space-y-4 px-5 py-4">
          <div>
            <p className="text-[6px] font-bold uppercase tracking-[0.2em] text-indigo-500">Education</p>
            <p className="mt-1.5 text-[8px] font-semibold text-slate-800">BE — AI &amp; Data Science</p>
            <p className="text-[6.5px] text-slate-500">Bearys Institute of Technology · CGPA 8.4/10</p>
          </div>
          <div>
            <p className="text-[6px] font-bold uppercase tracking-[0.2em] text-indigo-500">Internship</p>
            <p className="mt-1.5 text-[8px] font-semibold text-slate-800">Data Science Intern</p>
            <p className="text-[6.5px] text-slate-500">Inventeron Technology</p>
            <div className="mt-1.5 space-y-1">
              <span className="block h-1 w-full rounded-full bg-slate-200" />
              <span className="block h-1 w-11/12 rounded-full bg-slate-200" />
            </div>
          </div>
          <div>
            <p className="text-[6px] font-bold uppercase tracking-[0.2em] text-indigo-500">Skills</p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {['Python', 'SQL', 'Pandas', 'ML', 'NLP', 'Power BI'].map((skill) => (
                <span key={skill} className="rounded bg-indigo-50 px-1.5 py-0.5 text-[5.5px] font-medium text-indigo-600">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="border-t border-slate-200 pt-2">
            <div className="flex items-center justify-between text-[5.5px] text-slate-400">
              <span>Mahammad Ashik</span>
              <span className="flex items-center gap-1">
                <MapPin className="h-1.5 w-1.5" /> Mangalore, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Resume() {
  const [status, setStatus] = useState('checking');
  const [busy, setBusy] = useState('');
  const notify = useToast();

  useEffect(() => {
    let alive = true;
    isResumeAvailable(profile.resumePath).then((available) => {
      if (alive) setStatus(available ? 'available' : 'missing');
    });
    return () => {
      alive = false;
    };
  }, []);

  const handleResume = async (mode) => {
    setBusy(mode);
    const opened = await openResume(profile.resumePath, mode);
    setBusy('');
    if (!opened) {
      setStatus('missing');
      notify(RESUME_MISSING_MESSAGE, 'info');
    }
  };

  return (
    <section id="resume" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora left-[30%] top-0 h-[380px] w-[380px] bg-blue-700/10" />
      </div>

      <div className="shell">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Resume"
            title="The full story, in one document."
            lead="A concise overview of my education, internship, technical skills and projects — ready to download or open in a new tab."
            align="center"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="gradient-border glass group relative mt-11 overflow-hidden rounded-3xl">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_20%,rgba(59,130,246,0.13),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgba(139,92,246,0.12),transparent_55%)]"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/10 blur-[80px]" aria-hidden="true" />

            <div className="relative grid gap-10 p-6 sm:p-8 lg:grid-cols-[1fr_340px] lg:items-center lg:gap-14 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-blue-200">
                    <FileText className="h-3 w-3" aria-hidden="true" />
                    Curriculum Vitae
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] font-medium text-slate-400">
                    PDF format
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                  Ready for the next{' '}
                  <span className="text-gradient">opportunity.</span>
                </h3>
                <p className="mt-4 max-w-lg text-[13.5px] leading-relaxed text-slate-400">
                  If you&apos;re a recruiter or hiring manager, the resume covers my academic background,
                  internship exposure and the projects I&apos;ve built with Python and machine learning.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleResume('download')}
                    disabled={Boolean(busy)}
                    className="btn-primary"
                  >
                    {busy === 'download' ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    Download Resume
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResume('view')}
                    disabled={Boolean(busy)}
                    className="btn-secondary"
                  >
                    {busy === 'view' ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                    View Resume
                  </button>
                </div>

                <div
                  className={`mt-5 rounded-xl border p-3.5 ${
                    status === 'missing'
                      ? 'border-amber-400/20 bg-amber-400/[0.05]'
                      : status === 'available'
                        ? 'border-emerald-400/20 bg-emerald-400/[0.05]'
                        : 'border-white/10 bg-white/[0.02]'
                  }`}
                  role="status"
                >
                  {status === 'checking' && (
                    <p className="flex items-center gap-2 text-[11px] text-slate-400">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-500" aria-hidden="true" />
                      Checking resume availability…
                    </p>
                  )}
                  {status === 'available' && (
                    <p className="flex items-start gap-2 text-[11px] leading-relaxed text-emerald-200/90">
                      <CheckCircle2 className="mt-px h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span>
                        <span className="font-semibold">ashik_resume.pdf</span> is ready to download or view.
                      </span>
                    </p>
                  )}
                  {status === 'missing' && (
                    <div className="flex items-start gap-2 text-[11px] leading-relaxed text-amber-200/90">
                      <AlertTriangle className="mt-px h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">Resume PDF not added yet</p>
                        <p className="mt-1 text-[10.5px] text-amber-200/70">
                          Place <code className="rounded bg-black/30 px-1 py-0.5 font-mono text-[10px] text-amber-100">
                            ashik_resume.pdf
                          </code>{' '}
                          in the <code className="rounded bg-black/30 px-1 py-0.5 font-mono text-[10px] text-amber-100">public/</code>{' '}
                          folder to activate the download and view buttons.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-5 text-[10.5px] text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-slate-600" aria-hidden="true" /> Mangalore, India
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3 w-3 text-slate-600" aria-hidden="true" /> {profile.email}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 font-medium text-blue-300 transition-colors hover:text-blue-200"
                  >
                    Prefer to talk? <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex justify-center lg:justify-end">
                <DocumentPreview status={status} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
