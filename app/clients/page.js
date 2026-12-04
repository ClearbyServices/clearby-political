'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CLIENT_REVIEWS, PARTY_LOGOS } from '../data';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModalForm from '../../components/ModalForm';
import BackToTop from '../../components/BackToTop';
import { ClientTestimonials } from '../../components/ClientTestimonials';

export default function ClientsPage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header onContactClick={() => setOpen(true)} />

      <main id="top">
        <section className="policy-hero">
          <div className="wrap">
            <span className="policy-badge">Leaders &amp; Constituencies</span>
            <h1>Our Clients</h1>
            <p className="policy-intro">
              See how our digital strategy, branding, and coordinated ground execution support candidates, representatives, and campaign teams across Maharashtra and India.
            </p>
            <div className="about-hero-actions">
              <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
                Book a Campaign Consultation <ArrowRight size={18} />
              </button>
              <Link href="/work" className="btn-secondary">
                View Creative Work
              </Link>
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: 'var(--beige)' }}>
          <div className="wrap">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '18px' }}>
              {PARTY_LOGOS.map((client) => (
                <article key={client.name} className="about-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {client.image ? (
                    <img
                      src={client.image}
                      alt={client.name}
                      style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '12px' }}
                    />
                  ) : null}
                  <strong style={{ fontSize: '1.05rem', color: 'var(--navy)' }}>{client.name}</strong>
                  {client.role ? (
                    <span style={{ fontSize: '0.88rem', opacity: 0.8 }}>{client.role}</span>
                  ) : null}
                </article>
              ))}
            </div>

            {CLIENT_REVIEWS?.length ? (
              <div style={{ marginTop: '56px' }}>
                <ClientTestimonials reviews={CLIENT_REVIEWS} />
              </div>
            ) : null}
          </div>
        </section>
      </main>

      <Footer />
      <ModalForm open={open} onClose={() => setOpen(false)} />
      <BackToTop />
    </>
  );
}