import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Github, Linkedin, Loader2, Mail, Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';
import { openResume, RESUME_MISSING_MESSAGE } from '../lib/resume';
import { useToast } from './ToastProvider';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [resuming, setResuming] = useState(false);
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);
  const firstLinkRef = useRef(null);
  const notify = useToast();

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (y / max) * 100) : 0);

      const marker = y + window.innerHeight * 0.28;
      let current = 'home';
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section && section.offsetTop <= marker) current = link.id;
      }
      if (max - y < 60) current = 'contact';
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && menuPanelRef.current) {
        const focusable = Array.from(
          menuPanelRef.current.querySelectorAll('a[href], button:not([disabled])'),
        ).filter((element) => element.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const onDesktop = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    desktopQuery.addEventListener('change', onDesktop);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktopQuery.removeEventListener('change', onDesktop);
      window.clearTimeout(focusTimer);
    };
  }, [menuOpen]);

  const goTo = useCallback((event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }, 20);
  }, []);

  const handleResume = async () => {
    setResuming(true);
    const opened = await openResume(profile.resumePath, 'download');
    setResuming(false);
    if (!opened) notify(RESUME_MISSING_MESSAGE, 'info');
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'border-b border-white/[0.07] bg-[#04060e]/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(event) => goTo(event, 'home')}
            className="group flex items-center gap-3 rounded-xl"
          >
            <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-blue-600/30 via-indigo-600/20 to-violet-600/30 font-display text-sm font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
              <span className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-violet-500/20" />
              <span className="relative">MA</span>
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[14px] font-semibold tracking-tight text-white">
                Mahammad Ashik
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
                Data · AI · Python
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => goTo(event, link.id)}
                className={`nav-link ${active === link.id ? 'nav-link-active' : ''}`}
                aria-current={active === link.id ? 'page' : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResume}
              disabled={resuming}
              className="btn-primary hidden !px-4 !py-2.5 sm:inline-flex"
            >
              {resuming ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Resume</span>
            </button>

            <button
              type="button"
              ref={menuButtonRef}
              onClick={() => setMenuOpen((open) => !open)}
              className="icon-btn h-11 w-11 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-white/[0.04]" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-cyan-400 transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-[#04060e]/90 backdrop-blur-2xl"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-menu"
            ref={menuPanelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="mobile-menu relative flex h-full flex-col overflow-y-auto px-6 pb-8 pt-24"
          >
            <div className="pointer-events-none absolute -right-24 top-24 h-64 w-64 rounded-full bg-violet-600/20 blur-[100px]" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-20 bottom-16 h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]" aria-hidden="true" />

            <nav aria-label="Mobile" className="relative flex-1">
              <ul className="space-y-1">
                {navLinks.map((link, index) => (
                  <li key={link.id}>
                    <a
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={`#${link.id}`}
                      onClick={(event) => goTo(event, link.id)}
                      className={`group flex items-center justify-between border-b border-white/[0.06] py-3.5 transition-colors ${
                        active === link.id ? 'text-white' : 'text-slate-400'
                      }`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] text-blue-400/70">
                          0{index + 1}
                        </span>
                        <span className="font-display text-2xl font-medium tracking-tight group-hover:text-white">
                          {link.label}
                        </span>
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          active === link.id ? 'bg-gradient-to-r from-blue-400 to-violet-400' : 'bg-transparent'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="relative mt-8 space-y-5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  handleResume();
                }}
                className="btn-primary w-full"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </button>

              <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-xs text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <div className="flex items-center gap-2">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
