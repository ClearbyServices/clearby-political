'use client';

import { useState } from 'react';
import { ArrowRight, Check, Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT, SERVICE_OPTIONS } from '../data';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import BackToTop from '../../components/BackToTop';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: SERVICE_OPTIONS[0] || '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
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
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      service: SERVICE_OPTIONS[0] || '',
                      message: '',
                    });
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <label>
                  <span>Your Name</span>
                  <input
                    type="text"
                    required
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
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your election/campaign, location, and deliverables..."
                  />
                </label>

                <button type="submit" className="btn-primary contact-submit-btn">
                  Submit Inquiry <ArrowRight size={18} strokeWidth={2.5} />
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