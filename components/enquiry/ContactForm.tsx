'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export const ENQUIRY_SUBJECT_OPTIONS = [
  'New Project Consultation',
  'Architecture Design & Planning',
  'Interior Design & Fit-Out',
  'Turnkey Architecture & PMC',
  'Resort Development Enquiry',
  'Cost Estimation Follow-up',
  'Careers / General Enquiry',
] as const;

export interface ContactFormProps {
  variant?: 'page' | 'modal';
  defaultSubject?: string;
  defaultInterest?: string;
  sourceLabel?: string;
  inputIdPrefix?: string;
  onSuccess?: () => void;
}

interface FormState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  comments?: string;
  verify?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHAR_REGEX = /^[+\d\s()-]{8,22}$/;
const DUPLICATE_COOLDOWN_MS = 60_000;

export function ContactForm({
  variant = 'page',
  defaultSubject = 'New Project Consultation',
  defaultInterest = '',
  sourceLabel = 'Contact Page Form',
  inputIdPrefix = 'contact',
  onSuccess,
}: ContactFormProps) {
  const pathname = usePathname();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [interest, setInterest] = useState(defaultInterest);
  const [comments, setComments] = useState('');
  const [verify, setVerify] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formState, setFormState] = useState<FormState>({ status: 'idle', message: '' });

  const isSubmittingRef = useRef(false);
  const lastSubmissionRef = useRef<{ signature: string; at: number } | null>(null);

  useEffect(() => {
    setSubject(defaultSubject || 'New Project Consultation');
  }, [defaultSubject]);

  useEffect(() => {
    setInterest(defaultInterest || '');
  }, [defaultInterest]);

  const idFor = (field: string) => `${inputIdPrefix}-${field}`;

  const validateFields = (): FieldErrors => {
    const errors: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    const trimmedSubject = subject.trim();
    const trimmedComments = comments.trim();
    const trimmedVerify = verify.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      errors.name = 'Please enter your full name (2–120 characters).';
    }
    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 160) {
      errors.email = 'Please enter a valid email address.';
    }
    if (
      !PHONE_CHAR_REGEX.test(trimmedPhone) ||
      phoneDigits.length < 8 ||
      phoneDigits.length > 15
    ) {
      errors.phone = 'Please enter a valid mobile number (8–15 digits).';
    }
    if (trimmedSubject.length < 2) {
      errors.subject = 'Please select an enquiry type.';
    }
    if (trimmedComments.length < 10 || trimmedComments.length > 4000) {
      errors.comments = 'Please describe your project or enquiry (at least 10 characters).';
    }
    if (trimmedVerify !== '4') {
      errors.verify = 'Please enter 4 (sum of 1 + 3).';
    }

    return errors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmittingRef.current) {
      return;
    }

    const errors = validateFields();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setFormState({
        status: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    const phoneDigits = phone.trim().replace(/\D/g, '');
    const signature = `${email.trim().toLowerCase()}|${phoneDigits}|${comments.trim().toLowerCase()}`;
    const last = lastSubmissionRef.current;
    if (last && last.signature === signature && Date.now() - last.at < DUPLICATE_COOLDOWN_MS) {
      setFormState({
        status: 'error',
        message:
          'This enquiry was already submitted moments ago. Please wait a minute before sending again.',
      });
      return;
    }

    isSubmittingRef.current = true;
    setFormState({ status: 'submitting', message: '' });

    const sourceUrl =
      typeof window !== 'undefined' ? window.location.href : `https://terra72.in${pathname || '/'}`;
    const submittedAt = new Date().toISOString();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          interest: interest.trim(),
          comments: comments.trim(),
          verify: verify.trim(),
          website,
          sourceUrl,
          sourceLabel,
          submittedAt,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        delivered?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok || data.delivered !== true) {
        setFormState({
          status: 'error',
          message:
            data.error ||
            'Unable to send your enquiry right now. Please email terra72n@gmail.com or call +91 93443 38841 directly.',
        });
        return;
      }

      lastSubmissionRef.current = { signature, at: Date.now() };
      setFormState({
        status: 'success',
        message:
          data.message ||
          'Thank you! Your enquiry has been delivered to the Terra72 team. We will get back to you shortly.',
      });
      setName('');
      setEmail('');
      setPhone('');
      setComments('');
      setVerify('');
      setFieldErrors({});
      onSuccess?.();
    } catch {
      setFormState({
        status: 'error',
        message:
          'Network error while sending enquiry. Please email terra72n@gmail.com or call +91 93443 38841 directly.',
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const resetForAnother = () => {
    setFormState({ status: 'idle', message: '' });
    setFieldErrors({});
  };

  const isModal = variant === 'modal';

  return (
    <div id={isModal ? undefined : 'contact-formular'} className={isModal ? 't72-modal-form-wrap' : 't72-page-form-wrap'}>
      {formState.message && (
        <div
          id={isModal ? undefined : 'message'}
          role="alert"
          aria-live="polite"
          className={`t72-form-feedback ${formState.status === 'success' ? 'success' : 'error'}`}
          style={{ display: 'block' }}
        >
          {formState.message}
        </div>
      )}

      {formState.status === 'success' ? (
        <div className="t72-form-success-actions">
          <button
            type="button"
            className={isModal ? 't72-modal-submit-btn' : 't72-btn-primary'}
            onClick={resetForAnother}
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          name={isModal ? 'modalcontactform' : 'contactform'}
          id={isModal ? 't72-modal-contactform' : 'contactform'}
          className={`t72-enquiry-form ${isModal ? 't72-enquiry-form-modal' : 't72-enquiry-form-page'}`}
          noValidate
        >
          {/* Honeypot field hidden from human users */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
            <label htmlFor={idFor('website')}>Website</label>
            <input
              type="text"
              id={idFor('website')}
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="t72-form-grid">
            <div className="t72-field">
              <label htmlFor={idFor('name')} className="t72-field-label">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                name="name"
                type="text"
                id={idFor('name')}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="What's Your Name"
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? idFor('name-error') : undefined}
              />
              {fieldErrors.name && (
                <p id={idFor('name-error')} className="t72-field-error">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="t72-field">
              <label htmlFor={idFor('email')} className="t72-field-label">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                name="email"
                type="email"
                id={idFor('email')}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                required
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? idFor('email-error') : undefined}
              />
              {fieldErrors.email && (
                <p id={idFor('email-error')} className="t72-field-error">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="t72-field">
              <label htmlFor={idFor('phone')} className="t72-field-label">
                Mobile Number <span aria-hidden="true">*</span>
              </label>
              <input
                name="phone"
                type="tel"
                id={idFor('phone')}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+91 98765 43210"
                required
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? idFor('phone-error') : undefined}
              />
              {fieldErrors.phone && (
                <p id={idFor('phone-error')} className="t72-field-error">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div className="t72-field">
              <label htmlFor={idFor('subject')} className="t72-field-label">
                Enquiry Type <span aria-hidden="true">*</span>
              </label>
              <select
                name="subject"
                id={idFor('subject')}
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (fieldErrors.subject) setFieldErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                required
                aria-invalid={Boolean(fieldErrors.subject)}
                aria-describedby={fieldErrors.subject ? idFor('subject-error') : undefined}
              >
                {!ENQUIRY_SUBJECT_OPTIONS.includes(subject as (typeof ENQUIRY_SUBJECT_OPTIONS)[number]) &&
                  subject && <option value={subject}>{subject}</option>}
                {ENQUIRY_SUBJECT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {fieldErrors.subject && (
                <p id={idFor('subject-error')} className="t72-field-error">
                  {fieldErrors.subject}
                </p>
              )}
            </div>
          </div>

          <div className="t72-field t72-field-full">
            <label htmlFor={idFor('interest')} className="t72-field-label">
              Project or Service of Interest
            </label>
            <input
              name="interest"
              type="text"
              id={idFor('interest')}
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              placeholder="e.g., Residential Villa in Chennai, Corporate Interior, 3.03 Acres Resort"
            />
          </div>

          <div className="t72-field t72-field-full">
            <label htmlFor={idFor('comments')} className="t72-field-label">
              Project Details &amp; Message <span aria-hidden="true">*</span>
            </label>
            <textarea
              name="comments"
              cols={40}
              rows={isModal ? 3 : 4}
              id={idFor('comments')}
              value={comments}
              onChange={(e) => {
                setComments(e.target.value);
                if (fieldErrors.comments) setFieldErrors((prev) => ({ ...prev, comments: undefined }));
              }}
              placeholder="Share your plot location, approximate area (sq ft), timeline, or project goals"
              required
              aria-invalid={Boolean(fieldErrors.comments)}
              aria-describedby={fieldErrors.comments ? idFor('comments-error') : undefined}
            />
            {fieldErrors.comments && (
              <p id={idFor('comments-error')} className="t72-field-error">
                {fieldErrors.comments}
              </p>
            )}
          </div>

          <div className="t72-verify-row">
            <div className="t72-verify-inline">
              <ul className="verify-sum" aria-hidden="true">
                <li>1</li>
                <li>+</li>
                <li>3</li>
                <li>=</li>
              </ul>
              <input
                name="verify"
                type="text"
                inputMode="numeric"
                id={idFor('verify')}
                size={4}
                value={verify}
                onChange={(e) => {
                  setVerify(e.target.value);
                  if (fieldErrors.verify) setFieldErrors((prev) => ({ ...prev, verify: undefined }));
                }}
                required
                aria-label="Verification: 1 + 3 equals"
                aria-invalid={Boolean(fieldErrors.verify)}
                aria-describedby={fieldErrors.verify ? idFor('verify-error') : undefined}
              />
              <span className="t72-verify-caption">
                <span>*</span> Verification
              </span>
            </div>
            {fieldErrors.verify && (
              <p id={idFor('verify-error')} className="t72-field-error">
                {fieldErrors.verify}
              </p>
            )}
          </div>

          <div className="t72-form-actions">
            <button
              type="submit"
              id={isModal ? 't72-modal-submit' : 'submit'}
              className={isModal ? 't72-modal-submit-btn' : 't72-page-submit-btn'}
              disabled={formState.status === 'submitting'}
            >
              {formState.status === 'submitting' ? 'Sending Enquiry...' : 'Submit Enquiry'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
