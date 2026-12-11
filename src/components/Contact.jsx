import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { contact, profile } from '../data/portfolio';
import { useToast } from './ToastProvider';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  phone: Phone,
  mail: Mail,
  linkedin: Linkedin,
  pin: MapPin,
};

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '', company: '' };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(field, value) {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address.';
      return '';
    case 'subject':
      if (!trimmed) return 'Please add a subject.';
      if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
      return '';
    case 'message':
      if (!trimmed) return 'Please write a message.';
      if (trimmed.length < 10) return 'Please add a little more detail (at least 10 characters).';
      return '';
    default:
      return '';
  }
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [sending, setSending] = useState(false);
  const notify = useToast();

  const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT || '').trim();

  const mailtoHref = useMemo(() => {
    const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim() || 'a visitor'}`;
    const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [values]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setStatus((current) => (current.type === 'idle' ? current : { type: 'idle', message: '' }));
    if (touched[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const fields = ['name', 'email', 'subject', 'message'];
    const nextErrors = {};
    fields.forEach((field) => {
      const error = validateField(field, values[field]);
      if (error) nextErrors[field] = error;
    });

    setTouched({ name: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstField = fields.find((field) => nextErrors[field]);
      document.getElementById(`contact-${firstField}`)?.focus();
      return;
    }

    if (values.company) {
      // Honeypot filled — silently ignore bots.
      return;
    }

    if (!endpoint) {
      setStatus({ type: 'fallback', message: '' });
      return;
    }

    setSending(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);

      setStatus({
        type: 'success',
        message: 'Your message was sent successfully. Thank you for reaching out.',
      });
      setValues(INITIAL_VALUES);
      setTouched({});
      notify('Message sent successfully.', 'success');
    } catch {
      setStatus({
        type: 'error',
        message: 'Your message could not be sent right now. You can email me directly instead.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section border-t border-white/[0.04]">
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="aurora left-[-10%] top-10 h-[420px] w-[420px] bg-blue-700/10" />
        <div className="aurora right-[-12%] bottom-0 h-[460px] w-[460px] bg-violet-700/10" />
      </div>

      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* Contact details */}
          <div>
            <Reveal>
              <SectionHeading
                index="07"
                eyebrow="Contact"
                title={contact.heading}
                lead={contact.subheading}
              />
            </Reveal>

            <Reveal delay={60}>
              <div className="mt-7 flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 backdrop-blur-md">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-blue-600/30 to-violet-600/30 font-display text-[13px] font-bold text-white">
                  MA
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[13.5px] font-semibold text-white">{profile.name}</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-slate-400">
                    {profile.title.replace(/\s\|\s/g, ' · ')}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[10px] text-slate-500">
                    <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                    {profile.location}
                  </p>
                </div>
                <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-emerald-300 sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Open
                </span>
              </div>
            </Reveal>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {contact.methods.map((method, index) => {
                const Icon = iconMap[method.icon] || Mail;
                const isExternal = Boolean(method.href) && method.href.startsWith('http');
                const content = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-blue-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      {method.href ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-slate-600 transition-colors group-hover:text-blue-300" aria-hidden="true" />
                      ) : null}
                    </div>
                    <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      {method.label}
                    </p>
                    <p className="mt-1 break-words text-[12px] font-medium leading-snug text-slate-300 transition-colors group-hover:text-white">
                      {method.value}
                    </p>
                  </>
                );

                return (
                  <Reveal key={method.id} delay={index * 60}>
                    {method.href ? (
                      <a
                        href={method.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="group glass glass-hover block h-full rounded-xl p-4"
                      >
                        {content}
                        {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
                      </a>
                    ) : (
                      <div className="group glass h-full rounded-xl p-4">{content}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={180}>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 flex items-center justify-between gap-4 rounded-xl border border-emerald-400/25 bg-emerald-500/[0.07] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-emerald-500/[0.11]"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/15 text-emerald-300">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300/70">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block text-[12.5px] font-medium text-emerald-100">
                      Chat with me directly
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-emerald-300 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
                <p className="text-[11px] leading-relaxed text-slate-500">
                  Prefer social? Connect with me on LinkedIn.
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-btn !h-11 !w-11"
                    aria-label="LinkedIn profile (opens in a new tab)"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {profile.github ? (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-btn !h-11 !w-11"
                      aria-label="GitHub profile (opens in a new tab)"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={100}>
            <div className="gradient-border glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-blue-600/[0.08] to-transparent"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                      Send me a message
                    </h3>
                    <p className="mt-1.5 text-[11.5px] text-slate-500">
                      {endpoint
                        ? 'Fill in the details and your message will be delivered to my inbox.'
                        : 'Complete the form, then send the message from your email app.'}
                    </p>
                  </div>
                  <span className="hidden rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-slate-500 sm:inline-flex">
                    Contact form
                  </span>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="field-label">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="field"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        required
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-rose-300">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="field-label">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="field"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        required
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-rose-300">
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="field-label">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      placeholder="What would you like to talk about?"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="field"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      required
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-rose-300">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label htmlFor="contact-message" className="field-label">
                        Message
                      </label>
                      <span className="mb-2 text-[10px] text-slate-600">{values.message.length} / 1000</span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={1000}
                      placeholder="Tell me about the role, project or question…"
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="field resize-y"
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      required
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-[10.5px] text-rose-300">
                        <AlertCircle className="h-3 w-3" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Honeypot for bots — hidden from users and assistive tech */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.company}
                      onChange={handleChange}
                    />
                  </div>

                  <button type="submit" disabled={sending} className="btn-primary w-full">
                    {sending ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-4 w-4" aria-hidden="true" />
                    )}
                    {sending ? 'Sending…' : 'Send Message'}
                  </button>

                  <p className="text-center text-[10px] leading-relaxed text-slate-600">
                    Your details are only used to reply to your message.
                  </p>
                </form>

                <div aria-live="polite" aria-atomic="true">
                  {status.type === 'success' && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07] p-3.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                      <div>
                        <p className="text-[11.5px] font-semibold text-emerald-200">Message sent</p>
                        <p className="mt-0.5 text-[10.5px] leading-relaxed text-emerald-200/70">{status.message}</p>
                      </div>
                    </div>
                  )}

                  {status.type === 'fallback' && (
                    <div className="mt-4 rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-4">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                        <div>
                          <p className="text-[11.5px] font-semibold text-amber-200">Nothing has been sent yet</p>
                          <p className="mt-1 text-[10.5px] leading-relaxed text-amber-200/70">
                            This form isn&apos;t connected to an email service yet. Use the button below to send the
                            same message from your email app — it will be addressed to me directly.
                          </p>
                        </div>
                      </div>
                      <a href={mailtoHref} className="btn-secondary mt-3 w-full !border-amber-300/25 !bg-amber-400/10 !py-2.5 !text-[11px] !text-amber-100">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Open email app with this message
                      </a>
                    </div>
                  )}

                  {status.type === 'error' && (
                    <div className="mt-4 rounded-xl border border-rose-400/25 bg-rose-400/[0.06] p-4">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                        <div>
                          <p className="text-[11.5px] font-semibold text-rose-200">Message not sent</p>
                          <p className="mt-1 text-[10.5px] leading-relaxed text-rose-200/70">{status.message}</p>
                        </div>
                      </div>
                      <a href={mailtoHref} className="btn-secondary mt-3 w-full !py-2.5 !text-[11px]">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Email me instead
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
