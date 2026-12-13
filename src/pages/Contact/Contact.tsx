import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Page, PageHeader } from '../../components/PageTransition/Page';
import { TiltCard } from '../../components/TiltCard/TiltCard';
import { Icon } from '../../components/Icons';
import { PERSONAL_INFO } from '../../data/personalInfo';
import { activeSocials } from '../../data/socialLinks';
import { EASE, fadeUp, stagger } from '../../animations/variants';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error';

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** Submissions faster than this after the page loads are almost certainly bots. */
const MIN_FILL_MS = 2500;

const validate = (f: Fields): Errors => {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (f.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.';
  else if (f.message.length > 5000) e.message = 'Please keep it under 5000 characters.';
  return e;
};

const buildMailto = (f: Fields) =>
  `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(f.subject || `Message from ${f.name}`)}&body=${encodeURIComponent(
    `Name: ${f.name}\nEmail: ${f.email}\n\n${f.message}`,
  )}`;

/**
 * Sends through Web3Forms (access key in personalInfo.ts). If no key is set it
 * uses FormSubmit's AJAX endpoint. Any failure offers a pre-filled mailto
 * fallback so a message can always be delivered.
 */
const send = async (f: Fields, botcheck: string) => {
  const key = PERSONAL_INFO.web3formsKey.trim();
  const subject = f.subject.trim() || `Portfolio inquiry from ${f.name}`;
  const endpoint = key ? 'https://api.web3forms.com/submit' : `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;
  const payload = key
    ? { access_key: key, name: f.name, email: f.email, subject, message: f.message, botcheck, from_name: 'Portfolio contact form' }
    : { name: f.name, email: f.email, subject, message: f.message, _subject: subject, _honey: botcheck, _template: 'table' };

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || !(data.success === true || data.success === 'true')) {
    throw new Error(data?.message || 'The message service did not accept the request.');
  }
};

const Field: React.FC<{
  id: keyof Fields;
  label: string;
  value: string;
  error?: string;
  textarea?: boolean;
  type?: string;
  autoComplete?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  onChange: (v: string) => void;
  onBlur: () => void;
}> = ({ id, label, value, error, textarea, type = 'text', autoComplete, inputRef, onChange, onBlur }) => {
  const common = {
    id,
    name: id,
    value,
    onBlur,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    placeholder: ' ',
    className: `peer w-full rounded-2xl border bg-white/[0.03] px-4 pt-6 pb-2.5 text-[0.95rem] text-fg outline-none transition-all duration-300 placeholder-transparent focus:bg-white/[0.05] ${
      error ? 'border-white/70 bg-white/[0.05]' : 'border-white/10 focus:border-white/40 focus:shadow-[0_0_0_4px_rgb(255_255_255/0.07)]'
    }`,
  };
  return (
    <div className="relative">
      {textarea ? (
        <textarea {...common} rows={6} maxLength={5000} onChange={(e) => onChange(e.target.value)} className={`${common.className} resize-y min-h-[160px]`} />
      ) : (
        <input {...common} ref={inputRef} type={type} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 font-mono text-[0.65rem] uppercase tracking-widest text-muted transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:font-sans peer-placeholder-shown:text-sm peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:font-mono peer-focus:text-[0.65rem] peer-focus:uppercase peer-focus:tracking-widest peer-focus:text-soft"
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 pl-1 text-xs text-fg"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Contact: React.FC<{ param?: string }> = ({ param }) => {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');
  const [copied, setCopied] = useState(false);
  const [botcheck, setBotcheck] = useState('');
  const loadedAt = useRef(0);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadedAt.current = Date.now();
  }, []);

  // Deep link #/contact/form focuses the form (used by the footer mail icon).
  useEffect(() => {
    if (param !== 'form') return;
    const id = window.setTimeout(() => {
      nameRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      nameRef.current?.focus({ preventScroll: true });
    }, 650);
    return () => window.clearTimeout(id);
  }, [param]);

  const errors = validate(fields);
  const shown = (k: keyof Fields) => (touched[k] ? errors[k] : undefined);
  const set = (k: keyof Fields) => (v: string) => setFields((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errors).length) return;

    // Honeypot filled or submitted inhumanly fast: pretend success, send nothing.
    if (botcheck || Date.now() - loadedAt.current < MIN_FILL_MS) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    setServerError('');
    try {
      await send(fields, botcheck);
      setStatus('sent');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not send right now.');
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  return (
    <Page id="contact" showNext={false}>
      {/* gradient reveal glow behind the header */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[420px] w-[min(900px,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.16),rgb(255_255_255/0.07)_45%,transparent_70%)] blur-2xl"
      />
      <PageHeader
        index="08"
        eyebrow="Contact"
        title="Let's build something together."
        highlight={['together.']}
        subtitle={`${PERSONAL_INFO.availability} I usually reply within a couple of days.`}
        align="center"
      />

      <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.35fr]">
        {/* Direct channels */}
        <motion.div variants={stagger(0.08, 0.4)} initial="hidden" animate="show" className="space-y-4">
          <motion.div variants={fadeUp}>
            <TiltCard max={6} className="rounded-3xl">
              <div className="glow-border rounded-3xl surface p-6">
                <p className="eyebrow mb-3 !text-[0.65rem]">Email me directly</p>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="break-all font-display text-lg sm:text-xl font-semibold text-fg hover:text-white transition-colors">
                  {PERSONAL_INFO.email}
                </a>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-fg transition-colors hover:border-white/40"
                  >
                    <Icon name={copied ? 'Check' : 'Copy'} className={`h-3.5 w-3.5 ${copied ? 'text-fg' : ''}`} />
                    {copied ? 'Copied!' : 'Copy address'}
                  </button>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-fg transition-colors hover:border-white/40"
                  >
                    <Icon name="Mail" className="h-3.5 w-3.5" /> Open mail app
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center gap-3 rounded-3xl surface p-5 text-sm text-muted">
            <Icon name="MapPin" className="h-5 w-5 text-soft" /> {PERSONAL_INFO.location}
          </motion.div>

          {activeSocials()
            .filter((s) => s.id !== 'email')
            .map((s) => (
              <motion.a
                key={s.id}
                variants={fadeUp}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 6 }}
                className="group flex items-center gap-4 rounded-3xl surface p-5 transition-colors hover:border-white/40"
              >
                <span className="icon-tile h-11 w-11 shrink-0 rounded-2xl transition-colors group-hover:bg-white group-hover:text-black group-hover:text-white">
                  <Icon name={s.id} className="h-5 w-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-semibold text-fg">{s.label}</span>
                  <span className="block font-mono text-xs text-muted">{s.handle}</span>
                </span>
                <Icon name="ArrowUpRight" className="h-5 w-5 text-muted transition-colors group-hover:text-white" />
              </motion.a>
            ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: EASE }}
          className="glow-border relative overflow-hidden rounded-[2rem] glass p-6 sm:p-8"
        >
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[460px] flex-col items-center justify-center text-center"
                role="status"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                  className="grid h-20 w-20 place-items-center rounded-full bg-white/[0.06] text-fg shadow-[0_0_60px_-10px_rgb(255_255_255/0.45)]"
                >
                  <Icon name="Check" className="h-9 w-9" />
                </motion.span>
                <h2 className="mt-6 font-display text-2xl font-semibold">Message sent!</h2>
                <p className="mt-2 max-w-sm text-muted">Thanks for reaching out — I&apos;ll get back to you at the email you provided.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFields(EMPTY);
                    setTouched({});
                    setStatus('idle');
                    loadedAt.current = Date.now();
                  }}
                  className="mt-8 rounded-full border border-white/10 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold hover:border-white/40"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, scale: 0.97 }} className="space-y-4" aria-label="Contact form">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Your name" autoComplete="name" inputRef={nameRef} value={fields.name} error={shown('name')} onChange={set('name')} onBlur={() => setTouched((t) => ({ ...t, name: true }))} />
                  <Field id="email" label="Email address" type="email" autoComplete="email" value={fields.email} error={shown('email')} onChange={set('email')} onBlur={() => setTouched((t) => ({ ...t, email: true }))} />
                </div>
                <Field id="subject" label="Subject" value={fields.subject} error={shown('subject')} onChange={set('subject')} onBlur={() => setTouched((t) => ({ ...t, subject: true }))} />
                <Field id="message" label="Message" textarea value={fields.message} error={shown('message')} onChange={set('message')} onBlur={() => setTouched((t) => ({ ...t, message: true }))} />

                {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="botcheck">Leave this field empty</label>
                  <input id="botcheck" name="botcheck" type="text" tabIndex={-1} autoComplete="off" value={botcheck} onChange={(e) => setBotcheck(e.target.value)} />
                </div>

                <AnimatePresence>
                  {status === 'error' && (
                    <motion.div
                      role="alert"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden rounded-2xl border border-white/25 bg-white/[0.06] p-4 text-sm text-fg"
                    >
                      <p className="flex items-start gap-2">
                        <Icon name="Info" className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>
                          {serverError} You can still send it through your email app — your message is pre-filled.
                        </span>
                      </p>
                      <a
                        href={buildMailto(fields)}
                        className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-4 py-2 text-xs font-semibold text-fg hover:bg-white/[0.06]"
                      >
                        <Icon name="Mail" className="h-3.5 w-3.5" /> Send via email app
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-muted">
                    <Icon name="ShieldCheck" className="mr-1 inline h-3.5 w-3.5 text-fg" />
                    Spam-protected. Your details are only used to reply.
                  </p>
                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    whileHover={{ scale: status === 'sending' ? 1 : 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[52px] items-center gap-2 rounded-full btn-primary px-7 py-3 font-semibold text-white disabled:opacity-70"
                  >
                    {status === 'sending' ? (
                      <>
                        <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }} className="inline-flex">
                          <Icon name="Loader" className="h-4 w-4" />
                        </motion.span>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send message <Icon name="Send" className="h-4 w-4" />
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </Page>
  );
};

export default Contact;
