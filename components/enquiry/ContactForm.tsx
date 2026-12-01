'use client';

import React, { useState } from 'react';

interface FormState {
  status: 'idle' | 'submitting' | 'success' | 'error';
  message: string;
}

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [comments, setComments] = useState('');
  const [verify, setVerify] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [formState, setFormState] = useState<FormState>({ status: 'idle', message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: 'submitting', message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, comments, verify, website }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setFormState({
          status: 'error',
          message: data.error || 'Unable to submit your enquiry. Please try again.',
        });
        return;
      }

      setFormState({
        status: 'success',
        message: data.message || 'Thank you. Your enquiry has been received by Terra72.',
      });
      setName('');
      setEmail('');
      setComments('');
      setVerify('');
    } catch {
      setFormState({
        status: 'error',
        message: 'Network error while sending enquiry. Please email info@terra72.in directly.',
      });
    }
  };

  return (
    <div id="contact-formular">
      {formState.message && (
        <div
          id="message"
          role="alert"
          className={`t72-form-feedback ${formState.status === 'success' ? 'success' : 'error'}`}
          style={{ display: 'block' }}
        >
          {formState.message}
        </div>
      )}

      {formState.status !== 'success' && (
        <form onSubmit={handleSubmit} name="contactform" id="contactform" noValidate>
          {/* Honeypot field hidden from human users */}
          <div style={{ position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              type="text"
              id="website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="name-box">
            <input
              name="name"
              type="text"
              id="name"
              size={30}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="What's Your Name"
              required
              aria-label="Your Name"
            />
            <label className="input_label" />
          </div>

          <div className="email-box">
            <input
              name="email"
              type="email"
              id="email"
              size={30}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              required
              aria-label="Your Email"
            />
            <label className="input_label" />
          </div>

          <div className="message-box">
            <textarea
              name="comments"
              cols={40}
              rows={4}
              id="comments"
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Tell Us About Your Project"
              required
              aria-label="Project Details"
            />
            <label className="input_label slow" />
          </div>

          <div className="verify-box">
            <ul className="verify-sum" aria-hidden="true">
              <li>1</li>
              <li>+</li>
              <li>3</li>
              <li>=</li>
            </ul>
            <input
              name="verify"
              type="text"
              id="verify"
              size={4}
              value={verify}
              onChange={(e) => setVerify(e.target.value)}
              required
              aria-label="Verification: 1 + 3 equals"
            />
            <p className="required">
              <span>*</span> Captcha Validation
            </p>
          </div>

          <div className="button-box">
            <div className="clapat-button-wrap parallax-wrap hide-ball">
              <div className="clapat-button parallax-element">
                <div className="button-border">
                  <input
                    type="submit"
                    className="send_message"
                    id="submit"
                    disabled={formState.status === 'submitting'}
                    value={formState.status === 'submitting' ? 'Sending...' : 'Send Mail'}
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
