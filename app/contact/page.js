'use client';

import { useState } from 'react';
import { ArrowRight, Check, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT, SERVICE_OPTIONS } from '../data';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BackToTop from '../../components/BackToTop';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  service: SERVICE_OPTIONS[0] || '',
  message: '',
};

function validateContactForm(data) {
  if (!data.name || data.name.length < 2) {
    return 'Please enter your full name (at least 2 characters).';
  }

  const digitsOnly = data.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return 'Please enter a valid phone number (10 to 15 digits).';
  }

  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return 'Please enter a valid email address.';
  }

  return null;
}

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      service: form.service.trim(),
      message: form.message.trim(),
      sourcePath: '/contact',
    };

    const validationError = validateContactForm(payload);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = CONTACT?.formEndpoint || '/api/enquiry';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(
          data?.error || `Could not submit your inquiry. Please try again or email ${CONTACT.email}.`
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(`Network error. Please try again or email ${CONTACT.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header onContactClick={() => {}} />

      <main id="top" className="contact-page-sec">
        <div className="wrap contact-grid">
          <div className="contact-left">
            <h1>Get in Touch with Clearby Political</h1>
            <p className="contact-lead">
              Share your campaign goals, constituency or organisation details, timeline, and required services.
            </p>

            <div className="contact-info-list">
              <div className="contact-info-card">
                <div className="contact-info-head">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <strong>Phone</strong>
                </div>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="contact-info-value">
                  {CONTACT.phone}
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-head">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <strong>Email</strong>
                </div>
                <a href={`mailto:${CONTACT.email}`} className="contact-info-value">
                  {CONTACT.email}
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-info-head">
                  <span className="contact-icon-badge" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <strong>Office</strong>
                </div>
                <p className="contact-info-value">{CONTACT.location}</p>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="done contact-done">
                <h2 className="contact-done-title">
                  <Check size={20} /> Inquiry Received
                </h2>
                <p>
                  Thank you, {form.name || 'there'}. Our team will review your campaign details and reach out soon.
                </p>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setSubmitted(false);
                    setErrorMsg('');
                    setForm(INITIAL_FORM);
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <label>
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </label>

                <div className="grid2">
                  <label>
                    <span>Phone Number</span>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                    />
                  </label>
                  <label>
                    <span>Email Address</span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <label>
                  <span>Service Needed</span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span>Campaign Details &amp; Timeline</span>
                  <textarea
                    rows={4}
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your election/campaign, location, and deliverables..."
                  />
                </label>

                {errorMsg && (
                  <p className="err" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary contact-submit-btn"
                  disabled={submitting}
                >
                  {submitting ? 'Submitting…' : 'Submit Inquiry'}{' '}
                  {!submitting && <ArrowRight size={18} strokeWidth={2.5} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}