import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from '@phosphor-icons/react';
import { siteContent } from '../../data/siteContent';
import { getTransition, useReducedMotion } from '../../hooks/useReducedMotion';
import { Button } from '../ui/Button';

interface Values {
  name: string;
  email: string;
  website: string;
  message: string;
}
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY: Values = { name: '', email: '', website: '', message: '' };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Add your name so we know who to reply to.';
  if (!v.email.trim()) e.email = 'Add an email so we can reply.';
  else if (!EMAIL_PATTERN.test(v.email.trim())) e.email = 'This email looks incomplete. Check it reads like name@company.com.';
  if (v.website.trim() && !/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(v.website.trim()))
    e.website = 'Try a domain like yourcompany.com.';
  if (v.message.trim().length < 10) e.message = 'Add a sentence or two about what you need.';
  return e;
}

const FIELD_ORDER: (keyof Values)[] = ['name', 'email', 'website', 'message'];

export interface ContactFormProps {
  selectedInterest: string;
  onSelectInterest: (value: string) => void;
}

export function ContactForm({ selectedInterest, onSelectInterest }: ContactFormProps) {
  const { contact, brand } = siteContent;
  const reduced = useReducedMotion();
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [sent, setSent] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  const id = (f: string) => `${uid}-${f}`;

  const update = (field: keyof Values, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors((prev) => ({ ...prev, [field]: validate(next)[field] }));
  };

  const blur = (field: keyof Values) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validate(values)[field] }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, website: true, message: true });
    const firstBad = FIELD_ORDER.find((f) => found[f]);
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstBad))}`)?.focus();
      return;
    }

    const subject = `New enquiry from ${values.name.trim()}${selectedInterest ? ` · ${selectedInterest}` : ''}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.website.trim() ? `Website: ${values.website.trim()}` : null,
      selectedInterest ? `Interested in: ${selectedInterest}` : null,
      '',
      values.message.trim(),
    ]
      .filter((line) => line !== null)
      .join('\n');
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setSent(false);
  };

  const inputClass = (field: keyof Values) =>
    `body-3 mt-2 w-full rounded-lg border bg-[var(--bg-surface)] px-4 text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-[border-color,box-shadow] duration-300 ease-[var(--ease-out)] focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--accent)_25%,transparent)] focus-visible:outline-none ${
      errors[field] ? 'border-[var(--status-error)]' : 'border-[var(--border-default)] hover:border-[var(--border-strong)]'
    }`;

  const fieldError = (field: keyof Values) =>
    errors[field] ? (
      <p id={id(`${field}-error`)} className="caption-2 mt-2 text-[var(--status-error)]">
        {errors[field]}
      </p>
    ) : null;

  const a11y = (field: keyof Values, hintId?: string) => ({
    id: id(field),
    'aria-required': field === 'website' ? undefined : true,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby':
      [errors[field] ? id(`${field}-error`) : null, hintId ?? null].filter(Boolean).join(' ') || undefined,
  });

  const labelClass = 'title-4 text-[var(--text-primary)]';

  return (
    <div className="h-full">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            initial={reduced ? false : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={getTransition(reduced, 0.6)}
            className="flex h-full min-h-96 flex-col items-start justify-center"
            role="status"
          >
            <p className="caption-1 flex items-center gap-2 text-[var(--text-tertiary)]">
              <Check aria-hidden="true" className="h-4 w-4 text-[var(--accent-text)]" />
              Note drafted
            </p>
            <h3 ref={successRef} tabIndex={-1} className="heading-4 mt-4 text-[var(--text-primary)] outline-none">
              {contact.successTitle}
            </h3>
            <p className="body-3 mt-3 max-w-md text-[var(--text-secondary)]">{contact.successBody}</p>
            <p className="body-6 mt-6 text-[var(--text-tertiary)]">
              Email app did not open? Write to{' '}
              <a href={`mailto:${brand.email}`} className="text-[var(--text-primary)] underline underline-offset-4">
                {brand.email}
              </a>
            </p>
            <button
              type="button"
              onClick={reset}
              className="button-sm mt-8 min-h-11 text-[var(--text-secondary)] underline underline-offset-4 transition-colors duration-300 hover:text-[var(--text-primary)]"
            >
              Send another note
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={submit}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={getTransition(reduced, 0.3)}
            aria-labelledby={id('title')}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id={id('title')} className="heading-6 text-[var(--text-primary)]">
                {contact.formTitle}
              </h3>
              <span className="caption-2 mt-1 shrink-0 text-[var(--text-tertiary)]">Reply in 4h</span>
            </div>
            <div aria-hidden="true" className="h-6" />

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor={id('name')} className={labelClass}>
                  Name
                </label>
                <input
                  {...a11y('name')}
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update('name', e.target.value)}
                  onBlur={() => blur('name')}
                  className={`${inputClass('name')} h-12`}
                />
                {fieldError('name')}
              </div>
              <div>
                <label htmlFor={id('email')} className={labelClass}>
                  Email
                </label>
                <input
                  {...a11y('email')}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  onChange={(e) => update('email', e.target.value)}
                  onBlur={() => blur('email')}
                  className={`${inputClass('email')} h-12`}
                />
                {fieldError('email')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={id('website')} className={labelClass}>
                  Website <span className="caption-2 text-[var(--text-tertiary)]">(optional)</span>
                </label>
                <input
                  {...a11y('website')}
                  type="text"
                  autoComplete="url"
                  inputMode="url"
                  placeholder="yourcompany.com"
                  value={values.website}
                  onChange={(e) => update('website', e.target.value)}
                  onBlur={() => blur('website')}
                  className={`${inputClass('website')} h-12`}
                />
                {fieldError('website')}
              </div>
            </div>

            <fieldset className="mt-6">
              <legend className={labelClass}>What is it about?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {contact.interestOptions.map((option) => {
                  const on = option === selectedInterest;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={on}
                      onClick={() => onSelectInterest(on ? '' : option)}
                      className={`body-5 inline-flex min-h-11 items-center gap-2 rounded-full border px-4 transition-colors duration-300 ease-[var(--ease-out)] active:scale-[0.98] ${
                        on
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]'
                          : 'border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {on && <Check aria-hidden="true" weight="bold" className="h-3.5 w-3.5" />}
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor={id('message')} className={labelClass}>
                What is broken, or what do you want built?
              </label>
              <textarea
                {...a11y('message')}
                rows={4}
                value={values.message}
                onChange={(e) => update('message', e.target.value)}
                onBlur={() => blur('message')}
                className={`${inputClass('message')} resize-y py-3`}
              />
              {fieldError('message')}
            </div>

            <div className="mt-8">
              <Button type="submit" withArrow className="w-full sm:w-auto">
                Send note
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
