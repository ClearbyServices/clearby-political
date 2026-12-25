'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { CONTACT } from '../app/data';
import { getSupabaseBrowserClient } from '../lib/supabase';

const FALLBACK_FOOTER_SERVICES = [
  { slug: 'political-advertising-strategy', name: 'Political Advertising Strategy' },
  { slug: 'election-advertising', name: 'Election Advertising' },
  { slug: 'google-ads-political-campaigns', name: 'Google Ads for Political Campaigns' },
  { slug: 'facebook-ads-political-campaigns', name: 'Facebook & Instagram Ads' },
  { slug: 'political-survey-opinion-research', name: 'Political Survey & Opinion Research' },
  { slug: 'booth-voter-management', name: 'Booth & Voter Management' },
  { slug: 'social-media-war-room', name: 'Social Media War Room' },
  { slug: 'political-pr-image-building', name: 'Image Building & Political PR' },
  { slug: 'election-management-software', name: 'Election Management Software' },
  { slug: 'whatsapp-political-campaigns', name: 'WhatsApp Political Campaigns' },
  { slug: 'political-ai-voice-video-production', name: 'AI Voice & Video Production' },
  { slug: 'led-van-advertising', name: 'LED Van Advertising' },
  { slug: 'vision-document-printing', name: 'Vision Document Printing' },
  { slug: 'voter-slip-printer', name: 'Voter Slip Printer' },
];

const PAGES_AND_LEGAL = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Work', href: '/work' },
  { name: 'Contact', href: '/contact' },
  { name: 'Privacy Policy', href: '/privacy-policy' },
  { name: 'Terms of Service', href: '/terms' },
];

// Replace with your live profile URLs once confirmed
const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
];

function FooterColumn({ title, items, renderItem }) {
  return (
    <div className="footer-col">
      <h3>{title}</h3>
      <ul className="footer-links">{items.map(renderItem)}</ul>
    </div>
  );
}

export default function Footer() {
  const [services, setServices] = useState(FALLBACK_FOOTER_SERVICES);

  useEffect(() => {
    let active = true;

    async function loadFooterServices() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;

      try {
        const { data } = await supabase
          .from('services')
          .select('slug, name, sort_order')
          .eq('status', 'published')
          .order('sort_order', { ascending: true });

        if (active && Array.isArray(data) && data.length > 0) {
          setServices(data.slice(0, 14));
        }
      } catch {
        // Keep FALLBACK_FOOTER_SERVICES on error
      }
    }

    loadFooterServices();
    return () => { active = false; };
  }, []);

  const midPoint = Math.ceil(services.length / 2);
  const strategyServices = services.slice(0, midPoint);
  const mediaServices = services.slice(midPoint);

  return (
    <footer className="custom-footer">
      <style>{`
        .custom-footer { background: var(--navy); color: var(--beige); padding: 92px 0 36px; position: relative; overflow: hidden; border-top: 1px solid var(--navy-2); font-family: var(--body); }
        .footer-watermark { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); font-size: 14vw; font-weight: 900; opacity: .03; text-transform: uppercase; pointer-events: none; }
        .footer-container { max-width: 1160px; margin: 0 auto; padding: 0 24px; position: relative; z-index: 10; }
        .footer-grid { display: grid; grid-template-columns: 1fr; gap: 44px; margin-bottom: 72px; }
        @media (min-width: 860px) { .footer-grid { grid-template-columns: 1.5fr 1fr 1.2fr 1.2fr; gap: 32px; } }
        .footer-col { display: flex; flex-direction: column; gap: 20px; }
        .footer-logo { font-size: 1.5rem; font-weight: 800; font-family: var(--display); text-decoration: none; color: var(--beige); }
        .footer-logo span { color: var(--orange); }
        .footer-contact { display: flex; flex-direction: column; gap: 14px; font-size: .9rem; opacity: .9; }
        .contact-item { display: flex; align-items: flex-start; gap: 12px; text-decoration: none; color: inherit; transition: color .2s; }
        .contact-item:hover { color: var(--orange); }
        .contact-item svg { color: var(--orange); margin-top: 2px; flex-shrink: 0; }
        .footer-socials { display: flex; gap: 14px; }
        .footer-socials a { color: var(--beige); display: inline-flex; transition: color .2s, transform .2s; }
        .footer-socials a:hover { color: var(--orange); transform: translateY(-2px); }
        .footer-col h3 { font-size: 1rem; font-family: var(--display); margin: 0 0 12px; letter-spacing: .5px; }
        .footer-links { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 11px; }
        .footer-links a { text-decoration: none; color: var(--beige); opacity: .82; font-size: .9rem; font-weight: 500; transition: color .2s, opacity .2s; }
        .footer-links a:hover { opacity: 1; color: var(--orange); }
        .footer-bottom { border-top: 1px solid var(--navy-2); padding-top: 28px; display: flex; flex-direction: column; gap: 8px; justify-content: space-between; align-items: center; font-size: .85rem; opacity: .75; text-align: center; }
        @media (min-width: 600px) { .footer-bottom { flex-direction: row; text-align: left; } }
      `}</style>

      <div className="footer-watermark">Clearby</div>

      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link href="/" className="footer-logo">
              Clearby <span>Political</span>
            </Link>

            <div className="footer-contact">
              <a href={`mailto:${CONTACT.email}`} className="contact-item">
                <Mail size={18} /> {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="contact-item">
                <Phone size={18} /> {CONTACT.phone}
              </a>
              <div className="contact-item">
                <MapPin size={18} /> <span>{CONTACT.location}</span>
              </div>
            </div>

            <div className="footer-socials" aria-label="Social links">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <FooterColumn
            title="Pages & Legal"
            items={PAGES_AND_LEGAL}
            renderItem={(item) => (
              <li key={item.name}>
                <Link href={item.href}>{item.name}</Link>
              </li>
            )}
          />

          <FooterColumn
            title="Strategy & Digital"
            items={strategyServices}
            renderItem={(srv) => (
              <li key={srv.slug}>
                <Link href={`/services/${srv.slug}`}>{srv.name}</Link>
              </li>
            )}
          />

          <FooterColumn
            title="Media & Print"
            items={mediaServices}
            renderItem={(srv) => (
              <li key={srv.slug}>
                <Link href={`/services/${srv.slug}`}>{srv.name}</Link>
              </li>
            )}
          />
        </div>

        <div className="footer-bottom">
          <p>© Copyright Clearby Political {new Date().getFullYear()}. All rights reserved.</p>
          <p>Digital Presence. Creative Communication. Campaign Support.</p>
        </div>
      </div>
    </footer>
  );
}