'use client';

import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { CONTACT } from '../app/data';

export default function ServiceEnquiryForm({ serviceName, slug }) {
  const [enquiry, setEnquiry] = useState({
    name: '',
    phone: '',
    constituency: '',
    language: 'Marathi',
    message: '',
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...enquiry,
          service: serviceName,
          sourcePath: `/services/${slug}`,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok) {
        setError(data?.error || 'Could not submit enquiry. Please try again.');
      } else {
        setSent(true);
        setEnquiry({ name: '', phone: '', constituency: '', language: 'Marathi', message: '' });
      }
    } catch {
      setError('Network error while submitting enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="svc-enquiry-card">
      <span className="svc-sidebar-tag">
        <Layers size={14} /> Service Enquiry
      </span>
      <h3>Discuss {serviceName}</h3>
      <p>Share your constituency and timeline—we&apos;ll help map out the right next steps.</p>

      {sent ? (
        <div className="done">
          <h4>Enquiry Received</h4>
          <p>Thank you. Our team will reach out shortly.</p>
          <button type="button" className="btn" onClick={() => setSent(false)}>
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form className="svc-side-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input
              type="text"
              required
              value={enquiry.name}
              onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
              placeholder="Your name"
            />
          </label>
          <label>
            <span>Phone</span>
            <input
              type="tel"
              required
              value={enquiry.phone}
              onChange={(e) => setEnquiry({ ...enquiry, phone: e.target.value })}
              placeholder="+91 98765 43210"
            />
          </label>
          <label>
            <span>Election and constituency</span>
            <input
              type="text"
              value={enquiry.constituency}
              onChange={(e) => setEnquiry({ ...enquiry, constituency: e.target.value })}
              placeholder="e.g. Pune Municipal / Assembly"
            />
          </label>
          <label>
            <span>Preferred language</span>
            <select
              value={enquiry.language}
              onChange={(e) => setEnquiry({ ...enquiry, language: e.target.value })}
            >
              <option value="Marathi">Marathi</option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
            </select>
          </label>
          <label>
            <span>Message</span>
            <textarea
              rows={3}
              value={enquiry.message}
              onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
              placeholder={`Interested in ${serviceName}...`}
            />
          </label>
          {error && <p style={{ color: '#fca5a5', fontSize: '0.85rem', margin: 0 }}>{error}</p>}
          <button type="submit" className="btn-primary svc-side-submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Book a Campaign Consultation'} <ArrowRight size={17} />
          </button>
        </form>
      )}

      <p className="svc-side-note">
        Direct line: <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
      </p>
    </div>
  );
}