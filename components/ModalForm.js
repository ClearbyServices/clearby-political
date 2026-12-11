'use client';
import { useEffect, useState } from 'react';
import { CONTACT, SERVICE_OPTIONS } from '../app/data';

const FALLBACK_EMAIL = 'contact@clearbypolitical.com';

function validateForm(data) {
  if (!data.name || data.name.length < 2) {
    return 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    return 'Please enter a valid email address.';
  }

  const digitsOnly = data.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return 'Please enter a valid phone number (10 to 15 digits).';
  }

  if (!data.service) {
    return 'Please select a service.';
  }

  if (!data.requirements || data.requirements.length < 10) {
    return 'Please share a brief overview of your requirements (at least 10 characters).';
  }

  return null;
}

export default function ModalForm({ open, onClose }) {
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (open) {
      setStatus('idle');
      setErrorMsg('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (open) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const contactEmail = CONTACT?.email || FALLBACK_EMAIL;
  const endpoint = CONTACT?.formEndpoint || '/api/enquiry';

  async function submit(e) {
    e.preventDefault();
    setErrorMsg('');

    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const d = {
      name: (raw.name || '').trim(),
      email: (raw.email || '').trim(),
      phone: (raw.phone || '').trim(),
      organisation: (raw.organisation || '').trim(),
      service: (raw.service || '').trim(),
      requirements: (raw.requirements || '').trim(),
    };

    const validationError = validateForm(d);
    if (validationError) {
      setErrorMsg(validationError);
      setStatus('error');
      return;
    }

    setStatus('sending');
    try {
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...d,
          constituency: d.organisation,
          message: d.requirements,
          sourcePath: typeof window !== 'undefined' ? window.location.pathname : '/',
        }),
      });

      if (r.ok) {
        setStatus('done');
      } else {
        const resData = await r.json().catch(() => ({}));
        setErrorMsg(
          resData?.error || `Could not send. Please try again or email ${contactEmail}.`
        );
        setStatus('error');
      }
    } catch {
      setErrorMsg(`Network error. Please try again or email ${contactEmail}.`);
      setStatus('error');
    }
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mt"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="close"
          onClick={onClose}
          aria-label="Close enquiry form"
        >
          ×
        </button>

        {status === 'done' ? (
          <div className="done">
            <h2 id="mt">Thanks, we have your enquiry.</h2>
            <p>We will review your requirements and reply with a suggested scope.</p>
            <button type="button" className="btn" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 id="mt">Let&apos;s discuss your campaign.</h2>

            <div className="grid2">
              <label>
                Full name
                <input
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Your full name"
                />
              </label>

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Phone
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                />
              </label>

              <label>
                Organisation or candidate profile
                <input
                  name="organisation"
                  type="text"
                  maxLength={150}
                  placeholder="Party, candidate or constituency"
                />
              </label>
            </div>

            <label>
              Service needed
              <select name="service" defaultValue="" required>
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICE_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Requirements, location and timeline
              <textarea
                name="requirements"
                rows="4"
                required
                minLength={10}
                maxLength={2000}
                placeholder="Tell us about your constituency, election timeline, and goals..."
              />
            </label>

            {status === 'error' && (
              <p className="err" role="alert">
                {errorMsg || `Could not send. Please try again or email ${contactEmail}.`}
              </p>
            )}

            <button type="submit" className="btn" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}