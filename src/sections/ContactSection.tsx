import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { getRevealProps, getSpatialTransition, useReducedMotion } from '../hooks/useReducedMotion';
import { Container } from '../components/layout/Container';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Button } from '../components/ui/Button';

export interface ContactSectionProps {
  selectedInterest: string;
}

interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  interest: string;
  brief: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ selectedInterest }: ContactSectionProps) {
  const reducedMotion = useReducedMotion();
  const spatialTransition = getSpatialTransition(reducedMotion);

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    company: '',
    interest: selectedInterest || siteContent.contact.interestOptions[0],
    brief: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (selectedInterest) {
      setValues((prev) => ({ ...prev, interest: selectedInterest }));
      setIsSubmitted(false);
    }
  }, [selectedInterest]);

  const validate = (form: ContactFormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!form.email.trim() || !EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!form.company.trim()) {
      nextErrors.company = 'Please enter your company or organization name.';
    }
    if (form.brief.trim().length < 15) {
      nextErrors.brief = 'Please share a brief summary (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 200);
  };

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string): void => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleReset = (): void => {
    setIsSubmitted(false);
    setValues({
      name: '',
      email: '',
      company: '',
      interest: siteContent.contact.interestOptions[0],
      brief: '',
    });
    setErrors({});
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-[12px] border bg-[var(--bg-elevated)] px-3.5 py-2.5 text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] transition-colors duration-200 focus:border-[var(--focus-ring)]';

  return (
    <section
      id="contact"
      className="spatial-band border-t border-[var(--border-subtle)] py-24 md:py-32"
    >
      <Container variant="editorial">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={siteContent.contact.eyebrow}
              headline={siteContent.contact.headline}
              subheadline={siteContent.contact.subheadline}
            />

            <motion.div
              {...getRevealProps(reducedMotion)}
              className="mt-10 space-y-6 border-t border-[var(--border-subtle)] pt-8"
            >
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${siteContent.brand.email}`}
                    className="mt-0.5 block text-[16px] font-medium text-[var(--text-primary)] transition-colors duration-200 hover:text-[var(--accent-text)]"
                  >
                    {siteContent.brand.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[12px] font-medium text-[var(--text-secondary)]">
                    Response Time SLA
                  </p>
                  <p className="mt-0.5 text-[16px] font-medium text-[var(--text-primary)]">
                    {siteContent.brand.responseSla}
                  </p>
                  <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
                    {siteContent.contact.guaranteeNote}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Validated Intake Floating Window */}
          <motion.div
            {...getRevealProps(reducedMotion)}
            className="lg:col-span-7"
          >
            <div className="spatial-card p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="submitted"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={spatialTransition}
                    className="py-8 text-left"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="spatial-elevated flex h-11 w-11 items-center justify-center !rounded-full">
                      <CheckCircle2
                        className="h-5 w-5 text-[var(--accent-text)]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="display-heading mt-5 text-[26px] text-[var(--text-primary)]">
                      Brief received.
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.55] text-[var(--text-secondary)]">
                      Thank you, {values.name}. A principal engineer will review your note on{' '}
                      <span className="font-medium text-[var(--text-primary)]">
                        {values.interest}
                      </span>{' '}
                      and reply to{' '}
                      <span className="font-medium text-[var(--text-primary)]">
                        {values.email}
                      </span>{' '}
                      within 1 business day.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Button variant="secondary" size="md" onClick={handleReset}>
                        Submit another brief
                      </Button>
                      <a
                        href={`mailto:${siteContent.brand.email}?subject=${encodeURIComponent(
                          `${values.interest} — ${values.company}`
                        )}`}
                        className="text-[14px] font-medium text-[var(--accent-text)] hover:opacity-85"
                      >
                        Or open in your mail client
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={spatialTransition}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-medium text-[var(--text-primary)]"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="Alex Mercer"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          className={`${inputBaseClass} ${
                            errors.name
                              ? 'border-[var(--status-error)]'
                              : 'border-[var(--border-subtle)]'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="error-name"
                            className="mt-1.5 text-[12px] font-medium text-[var(--status-error)]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-medium text-[var(--text-primary)]"
                        >
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="alex@company.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          className={`${inputBaseClass} ${
                            errors.email
                              ? 'border-[var(--status-error)]'
                              : 'border-[var(--border-subtle)]'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            className="mt-1.5 text-[12px] font-medium text-[var(--status-error)]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-[13px] font-medium text-[var(--text-primary)]"
                        >
                          Company
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={values.company}
                          onChange={(e) => handleFieldChange('company', e.target.value)}
                          placeholder="Northwind Freight"
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={errors.company ? 'error-company' : undefined}
                          className={`${inputBaseClass} ${
                            errors.company
                              ? 'border-[var(--status-error)]'
                              : 'border-[var(--border-subtle)]'
                          }`}
                        />
                        {errors.company && (
                          <p
                            id="error-company"
                            className="mt-1.5 text-[12px] font-medium text-[var(--status-error)]"
                          >
                            {errors.company}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-interest"
                          className="block text-[13px] font-medium text-[var(--text-primary)]"
                        >
                          Area of Interest
                        </label>
                        <select
                          id="contact-interest"
                          name="interest"
                          value={values.interest}
                          onChange={(e) => handleFieldChange('interest', e.target.value)}
                          className={`${inputBaseClass} border-[var(--border-subtle)]`}
                        >
                          {siteContent.contact.interestOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="block text-[13px] font-medium text-[var(--text-primary)]"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="contact-brief"
                        name="brief"
                        rows={4}
                        value={values.brief}
                        onChange={(e) => handleFieldChange('brief', e.target.value)}
                        placeholder="Describe the workflow, system bottleneck, or target timeline..."
                        aria-invalid={Boolean(errors.brief)}
                        aria-describedby={errors.brief ? 'error-brief' : undefined}
                        className={`${inputBaseClass} resize-y ${
                          errors.brief
                            ? 'border-[var(--status-error)]'
                            : 'border-[var(--border-subtle)]'
                        }`}
                      />
                      {errors.brief && (
                        <p
                          id="error-brief"
                          className="mt-1.5 text-[12px] font-medium text-[var(--status-error)]"
                        >
                          {errors.brief}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[12px] text-[var(--text-secondary)]">
                        No automated drip sequences. Direct reply only.
                      </p>
                      <Button
                        type="submit"
                        variant="primary"
                        size="md"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : 'Send project brief'}
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
