'use client';
import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Phone,
  MessageCircle,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  CONTACT,
  HERO_CONTENT,
  INTRO_CONTENT,
  ABOUT_CONTENT,
  HOME_SERVICES,
  PROCESS_CONTENT,
  STEPS,
  WHO_WE_WORK_WITH,
  CASE_STUDIES,
  COMPLIANCE_CONTENT,
  PRINCIPLES,
  TECHNOLOGY_CONTENT,
  WHY,
  COMPARISON_CONTENT,
  LOCAL_PRESENCE,
  INSIGHTS_CONTENT,
  FAQ,
  FINAL_CTA,
  CLIENT_REVIEWS,
  PARTY_LOGOS,
  SERVICE_OPTIONS,
} from '../app/data';
import { getSupabaseBrowserClient } from '../lib/supabase';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ModalForm from '../components/ModalForm';
import FaqAccordion from '../components/FaqAccordion';
import BackToTop from '../components/BackToTop';
import { ClientTestimonials } from '../components/ClientTestimonials';
import WorkShowcase from '../components/WorkShowcase';

const SERVICE_LABEL_TO_SLUG = {
  'political advertising strategy': 'political-advertising-strategy',
  'election advertising': 'election-advertising',
  'google and youtube ads': 'google-ads-political-campaigns',
  'google ads for political campaigns': 'google-ads-political-campaigns',
  'facebook and instagram ads': 'facebook-ads-political-campaigns',
  'social media marketing (facebook & instagram ads)': 'facebook-ads-political-campaigns',
  'led van advertising': 'led-van-advertising',
  'political website development': 'political-website-development',
  'political survey': 'political-survey',
  'poll day management': 'poll-day-management',
  'political survey and opinion research': 'political-survey-opinion-research',
  'booth & voter management': 'booth-voter-management',
  'booth and voter management': 'booth-voter-management',
  'social media war room': 'social-media-war-room',
  'image building and political pr': 'political-pr-image-building',
  'election management software': 'election-management-software',
  'door-to-door campaign management and street play (नुक्कड़ नाटक)': 'door-to-door-management',
  'door to door management': 'door-to-door-management',
  'street play (nukkad natak, pathnatya)': 'street-play-nukkad-natak',
  'whatsapp political campaigns': 'whatsapp-political-campaigns',
  'ai personalized video & voice production': 'political-ai-voice-video-production',
  'ai voice and video production': 'political-ai-voice-video-production',
  'political song production': 'political-party-anthem-song-production',
  'political party anthem and song production': 'political-party-anthem-song-production',
  'candidate biography/documentary': 'political-candidate-biography-documentary',
  'candidate biography and documentary': 'political-candidate-biography-documentary',
  'vision document, manifesto and inland letter': 'vision-document-printing',
  'vision document printing': 'vision-document-printing',
  'voter slip printing': 'voter-slip-printer',
  'voter slip printer': 'voter-slip-printer',
};

function resolveServiceSlug(item) {
  if (!item) return null;
  if (typeof item === 'string') {
    return SERVICE_LABEL_TO_SLUG[item.trim().toLowerCase()] || null;
  }
  if (item.slug) return item.slug;
  if (item.name) {
    return SERVICE_LABEL_TO_SLUG[item.name.trim().toLowerCase()] || null;
  }
  return null;
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [enquiry, setEnquiry] = useState({
    name: '',
    phone: '',
    constituency: '',
    service: SERVICE_OPTIONS[0] || '',
    language: 'Marathi',
    message: '',
  });
  const [enquirySent, setEnquirySent] = useState(false);
  const [enquiryError, setEnquiryError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [dbHubs, setDbHubs] = useState([]);
  const [dbServices, setDbServices] = useState([]);
  const [dbHubServices, setDbHubServices] = useState([]);
  const insightsRef = useRef(null);

  const scrollInsights = (direction) => {
    const el = insightsRef.current;
    if (!el) return;
    const scrollAmount = Math.min(el.clientWidth * 0.85, 400);
    el.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    let active = true;

    async function loadServicesFromSupabase() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;

      try {
        const [hubsRes, servicesRes, mappingRes] = await Promise.all([
          supabase.from('hubs').select('*').order('sort_order', { ascending: true }),
          supabase.from('services').select('*').eq('status', 'published').order('sort_order', { ascending: true }),
          supabase.from('hub_services').select('hub_id, service_id, sort_order').order('sort_order', { ascending: true }),
        ]);

        if (!active) return;

        if (Array.isArray(hubsRes.data) && hubsRes.data.length > 0) setDbHubs(hubsRes.data);
        if (Array.isArray(servicesRes.data) && servicesRes.data.length > 0) setDbServices(servicesRes.data);
        if (Array.isArray(mappingRes.data) && mappingRes.data.length > 0) setDbHubServices(mappingRes.data);
      } catch {
        // Keep fallback HOME_SERVICES data
      }
    }

    loadServicesFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const serviceGroups = useMemo(() => {
    const fallbackGroups = Array.isArray(HOME_SERVICES?.groups) ? HOME_SERVICES.groups : [];

    if (dbHubs.length > 0 && dbServices.length > 0 && dbHubServices.length > 0) {
      const serviceById = new Map(dbServices.map((s) => [s.id, s]));

      return dbHubs.map((hub, idx) => {
        const fallbackGroup = fallbackGroups[idx] || {};
        const linkedServices = dbHubServices
          .filter((m) => m.hub_id === hub.id)
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
          .map((m) => serviceById.get(m.service_id))
          .filter(Boolean);

        return {
          title: hub.name || fallbackGroup.title || 'Campaign Services',
          description: hub.intro || fallbackGroup.description || '',
          items: linkedServices.length > 0 ? linkedServices : (fallbackGroup.items || []),
          href: `/services/${hub.slug}`,
          linkLabel: fallbackGroup.linkLabel || `Explore ${hub.name.toLowerCase()} →`,
        };
      });
    }

    return fallbackGroups;
  }, [dbHubs, dbServices, dbHubServices]);

  const showModal = () => setOpen(true);
  const hideModal = () => setOpen(false);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setEnquiryError('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...enquiry,
          sourcePath: '/',
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok) {
        setEnquiryError(data?.error || 'Could not submit enquiry. Please try again.');
      } else {
        setEnquirySent(true);
        setEnquiry({
          name: '',
          phone: '',
          constituency: '',
          service: SERVICE_OPTIONS[0] || '',
          language: 'Marathi',
          message: '',
        });
      }
    } catch {
      setEnquiryError('Network error while submitting enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header onContactClick={showModal} />

      <main id="top">

        {/* --- SECTION 1: HERO --- */}
        <section className="hero-modern">
          <div className="wrap hero-grid">
            <div>
              <span className="hero-tag">{HERO_CONTENT.eyebrow}</span>
              <h1>{HERO_CONTENT.headline}</h1>
              <p className="hero-subtitle" style={{ marginBottom: '12px', color: 'var(--beige)' }}>
                {HERO_CONTENT.subTag}
              </p>

              <p className="lead">{HERO_CONTENT.lead}</p>
              <div className="hero-actions">
                <Link className="btn-primary" href={HERO_CONTENT.primaryCta.href} style={{ textDecoration: 'none' }}>
                  {HERO_CONTENT.primaryCta.label} <ArrowRight size={18} strokeWidth={2.5} />
                </Link>
                <a className="btn-secondary" href={HERO_CONTENT.secondaryCta.href}>
                  {HERO_CONTENT.secondaryCta.label}
                </a>
              </div>
              <div className="hero-trust-line">
                <span>{HERO_CONTENT.trustLine}</span>
              </div>
            </div>

            <div className="hero-static-card">
              <img
                src="/hero.png"
                alt="Political Campaign Image"
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }}
              />
            </div>
          </div>
        </section>

        {/* --- CONTINUOUS INFINITE LOGO MARQUEE (A–X IN SEQUENCE) --- */}
        <section className="client-marquee-sec" aria-label="Political Symbols and Logos">
          <div className="marquee-container">
            <div className="marquee-track">
              <div className="marquee-group">
                {PARTY_LOGOS.map((logo, idx) => (
                  <div
                    className="client-badge"
                    key={`set1-${logo.id}-${idx}`}
                    style={{ animationDelay: `${idx * 0.08}s` }}
                  >
                    <img src={logo.img} alt={logo.name} loading="eager" />
                  </div>
                ))}
              </div>
              <div className="marquee-group" aria-hidden="true">
                {PARTY_LOGOS.map((logo, idx) => (
                  <div
                    className="client-badge"
                    key={`set2-${logo.id}-${idx}`}
                    style={{ animationDelay: `${idx * 0.08}s` }}
                  >
                    <img src={logo.img} alt="" loading="eager" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 2: INTRODUCTION --- */}
        <section className="intro-modern">
          <div className="wrap">
            <div className="intro-head">
              <h2>{INTRO_CONTENT.heading}</h2>
              <div className="intro-copy">
                {INTRO_CONTENT.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="intro-grid">
              {INTRO_CONTENT.pillars.map(([title, desc]) => (
                <article className="intro-card" key={title}>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION 3: ABOUT --- */}
        <section id="about" className="about-modern">
          <div className="wrap">
            <div className="about-left">
              <h2>{ABOUT_CONTENT.heading}</h2>
              <div className="about-intro">
                {ABOUT_CONTENT.paragraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'about-lead' : 'about-body'}>
                    {para}
                  </p>
                ))}
              </div>
              <div className="about-cta">
                <Link href={ABOUT_CONTENT.cta.href} className="btn">
                  {ABOUT_CONTENT.cta.label}
                </Link>
              </div>
            </div>

            <div className="about-right">
              <h3 className="about-beliefs-title">{ABOUT_CONTENT.beliefsHeading}</h3>
              <div className="about-beliefs-list">
                {ABOUT_CONTENT.beliefs.map(([title, desc], idx) => (
                  <div className="about-card" key={title}>
                    <span className="about-num">0{idx + 1}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- SECTION 4: SERVICES --- */}
        <section id="services" className="services-modern">
          <div className="wrap">
            <div className="services-head">
              <h2>{HOME_SERVICES.heading}</h2>
              <p>{HOME_SERVICES.subhead}</p>
            </div>

            <div className="svc-grid">
              {serviceGroups.map((group) => (
                <article className="svc-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {(Array.isArray(group.items) ? group.items : []).map((item, itemIdx) => {
                      const label = typeof item === 'string' ? item : item.name;
                      const slug = resolveServiceSlug(item);
                      return (
                        <li key={typeof item === 'string' ? `${item}-${itemIdx}` : (item.slug || item.id || itemIdx)}>
                          {slug ? (
                            <Link href={`/services/${slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                              {label}
                            </Link>
                          ) : (
                            label
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <Link href={group.href} className="svc-link">
                    {group.linkLabel}
                  </Link>
                </article>
              ))}
            </div>

            <div className="services-cta">
              <Link href={HOME_SERVICES.cta.href} className="btn-primary">
                {HOME_SERVICES.cta.label}
              </Link>
            </div>
          </div>
        </section>

        {/* --- SECTION 5: HOW WE WORK (PROCESS) --- */}
        <section id="process" className="process-modern">
          <div className="wrap">
            <div className="process-head">
              <h2>{PROCESS_CONTENT.heading}</h2>
              <p>{PROCESS_CONTENT.subhead}</p>
            </div>

            <div className="process-timeline">
              {STEPS.map(([t, d]) => (
                <div className="process-step" key={t}>
                  <div className="step-indicator" aria-hidden="true"></div>
                  <div className="step-content">
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="process-cta">
              <Link href={PROCESS_CONTENT.cta.href} className="btn-primary">
                {PROCESS_CONTENT.cta.label}
              </Link>
            </div>
          </div>
        </section>

        {/* --- SECTION 6: WHO WE WORK WITH --- */}
        <section id="campaigns" className="who-modern">
          <div className="wrap">
            <div className="who-head">
              <h2>{WHO_WE_WORK_WITH.heading}</h2>
            </div>

            <div className="who-grid">
              {WHO_WE_WORK_WITH.items.map((item, idx) => (
                <article className="who-card" key={idx}>
                  <span className="who-badge">0{idx + 1}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION 7: OUR WORK --- */}
        <WorkShowcase />

        {/* --- SECTION 8: OUR CLIENTS --- */}
        <div id="clients">
          <ClientTestimonials testimonials={CLIENT_REVIEWS} />
        </div>

        {/* --- SECTION 9: CASE STUDIES --- */}
        <section id="case-studies" className="cases-modern">
          <div className="wrap">
            <div className="cases-head">
              <h2>{CASE_STUDIES.heading}</h2>
            </div>

            <div className="cases-grid">
              {CASE_STUDIES.items.map((cs, idx) => (
                <article className="case-card" key={cs.title}>
                  <div className="case-top">
                    <span className="case-badge">0{idx + 1}</span>
                    <h3>{cs.title}</h3>
                  </div>

                  <div className="case-body">
                    <div className="case-row">
                      <span className="case-label">Challenge:</span>
                      <p>{cs.challenge}</p>
                    </div>
                    <div className="case-row">
                      <span className="case-label">What we did:</span>
                      <p>{cs.whatWeDid}</p>
                    </div>
                    <div className="case-row">
                      <span className="case-label">Outcome:</span>
                      <p>{cs.outcome}</p>
                    </div>
                  </div>

                  <Link href={cs.href} className="case-link">
                    {CASE_STUDIES.linkLabel}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* --- SECTION 10: COMPLIANCE --- */}
        <section className="resp-modern">
          <div className="wrap resp-grid">
            <div className="resp-left">
              <h2>{COMPLIANCE_CONTENT.heading}</h2>
              <div className="resp-copy">
                {COMPLIANCE_CONTENT.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <p className="resp-note">{COMPLIANCE_CONTENT.disclaimer}</p>
              <Link href={COMPLIANCE_CONTENT.cta.href} className="resp-link">
                {COMPLIANCE_CONTENT.cta.label}
              </Link>
            </div>

            <div className="resp-right">
              <h3 className="resp-list-title">{COMPLIANCE_CONTENT.listHeading}</h3>
              <ul className="resp-list">
                {PRINCIPLES.map((p, idx) => (
                  <li className="resp-item" key={idx}>
                    <div className="resp-icon" aria-hidden="true">
                      <Check size={16} strokeWidth={3} />
                    </div>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* --- SECTION 11: TECHNOLOGY --- */}
        <section className="tech-modern">
          <div className="wrap">
            <div className="tech-head">
              <h2>{TECHNOLOGY_CONTENT.heading}</h2>
              <p>{TECHNOLOGY_CONTENT.lead}</p>
            </div>

            <div className="tech-grid">
              {TECHNOLOGY_CONTENT.items.map((item, idx) => (
                <article className="tech-card" key={idx}>
                  <span className="tech-num">0{idx + 1}</span>
                  <p>{item}</p>
                </article>
              ))}
            </div>

            <div className="tech-cta">
              <Link href={TECHNOLOGY_CONTENT.cta.href} className="btn-primary">
                {TECHNOLOGY_CONTENT.cta.label}
              </Link>
            </div>
          </div>
        </section>

        {/* --- SECTION 12: WHY CHOOSE US --- */}
        <section className="why-modern">
          <div className="wrap">
            <div className="split-header">
              <h2>Why choose Clearby Political?</h2>
            </div>
            <dl className="why-grid">
              {WHY.map(([t, d]) => (
                <div className="why-card" key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* --- SECTION 14: LOCAL PRESENCE --- */}
        <section className="local-modern">
          <div className="wrap local-grid">
            <div className="local-left">
              <h2>{LOCAL_PRESENCE.heading}</h2>
              <div className="local-copy">
                {LOCAL_PRESENCE.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <ul className="local-links">
                {LOCAL_PRESENCE.locations.map((loc) => (
                  <li key={loc.label}>
                    <Link href={loc.href}>{loc.label}</Link>
                  </li>
                ))}
              </ul>

              <div className="local-cta">
                <Link href={LOCAL_PRESENCE.cta.href} className="btn">
                  {LOCAL_PRESENCE.cta.label}
                </Link>
              </div>
            </div>

            <aside className="local-office-card">
              <div className="local-office-head">
                <span className="local-office-icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <h3>Maharashtra Office</h3>
              </div>

              <p className="local-office-address">{CONTACT.location}</p>

              <div className="local-office-meta">
                <div>
                  <span className="local-meta-label">Phone</span>
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
                </div>
                <div>
                  <span className="local-meta-label">Email</span>
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* --- SECTION 15: INSIGHTS --- */}
        <section className="insights-modern">
          <div className="wrap">
            <div className="insights-header-row">
              <div className="insights-head">
                <h2>{INSIGHTS_CONTENT.heading}</h2>
                <span className="insights-accent-bar" aria-hidden="true" />
                <p>{INSIGHTS_CONTENT.subhead}</p>
              </div>

              <div className="insights-nav" aria-label="Scroll insights">
                <button
                  type="button"
                  className="insights-nav-btn"
                  onClick={() => scrollInsights('prev')}
                  aria-label="Previous insight"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="insights-nav-btn"
                  onClick={() => scrollInsights('next')}
                  aria-label="Next insight"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div ref={insightsRef} className="insights-track no-scrollbar">
              {INSIGHTS_CONTENT.items.map((post, idx) => (
                <Link key={post.title} href={post.href} className="insight-card">
                  <div className="insight-thumb">
                    {post.image ? (
                      <img src={post.image} alt={post.title} loading="lazy" />
                    ) : (
                      <div className="insight-thumb-fallback">Guide 0{idx + 1}</div>
                    )}
                  </div>

                  <div className="insight-body">
                    <span className="insight-cat">{post.category || `GUIDE 0${idx + 1}`}</span>
                    <h3>{post.title}</h3>
                    {post.excerpt && <p>{post.excerpt}</p>}
                    <span className="insight-read">
                      READ ARTICLE <ArrowRight size={15} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="insights-cta">
              <Link href={INSIGHTS_CONTENT.cta.href} className="btn">
                {INSIGHTS_CONTENT.cta.label}
              </Link>
            </div>
          </div>
        </section>

        {/* --- SECTION 16: FAQ SECTION --- */}
        <FaqAccordion faqs={FAQ} />

        {/* --- SECTION 17: FINAL CTA & SHORT ENQUIRY FORM --- */}
        <section className="cta-modern cta-split-sec">
          <div className="cta-split-grid">
            {/* Left Column: Copy, Actions & Animated Campaign Hub */}
            <div className="cta-left">
              <h2>{FINAL_CTA.heading}</h2>
              <p className="cta-subhead">{FINAL_CTA.subhead}</p>

              <div className="cta-actions">
                <a
                  href={FINAL_CTA.whatsappCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-secondary-btn"
                >
                  <MessageCircle size={17} /> {FINAL_CTA.whatsappCta.label}
                </a>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`} className="cta-secondary-btn">
                  <Phone size={17} /> Call: {CONTACT.phone}
                </a>
              </div>

              {/* Animated Orbital Hub */}
              <div className="cta-orbit-stage" aria-hidden="true">
                <motion.div
                  className="cta-orbit-ring outer"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="cta-orbit-ring inner"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                />
                <motion.div
                  className="cta-orbit-core"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <span>STRATEGY</span>
                  <strong>CLEARBY</strong>
                  <span>EXECUTION</span>
                </motion.div>

                <motion.span
                  className="cta-orbit-node node-a"
                  animate={{ y: [-3, 3, -3] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Digital
                </motion.span>
                <motion.span
                  className="cta-orbit-node node-b"
                  animate={{ y: [3, -3, 3] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Ground
                </motion.span>
                <motion.span
                  className="cta-orbit-node node-c"
                  animate={{ y: [-2, 4, -2] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  MCMC
                </motion.span>
                <motion.span
                  className="cta-orbit-node node-d"
                  animate={{ y: [4, -2, 4] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  Tech
                </motion.span>
              </div>
            </div>

            {/* Right Column: Compact Animated Enquiry Form */}
            <motion.div
              className="cta-form-box"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {enquirySent ? (
                <div className="done cta-done">
                  <h3>Enquiry Received</h3>
                  <p>Thank you. Our team will get back to you shortly.</p>
                  <button
                    type="button"
                    className="btn-interactive"
                    onClick={() => setEnquirySent(false)}
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form className="cta-form" onSubmit={handleEnquirySubmit}>
                  <div className="grid2">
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
                  </div>

                  <div className="grid2">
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
                      <span>Services of interest</span>
                      <select
                        value={enquiry.service}
                        onChange={(e) => setEnquiry({ ...enquiry, service: e.target.value })}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </label>
                  </div>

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
                      rows={2}
                      value={enquiry.message}
                      onChange={(e) => setEnquiry({ ...enquiry, message: e.target.value })}
                      placeholder="Tell us about your campaign and timeline..."
                    />
                  </label>

                  {enquiryError && (
                    <p style={{ color: '#fca5a5', fontSize: '0.85rem', margin: 0 }}>
                      {enquiryError}
                    </p>
                  )}

                  <button type="submit" className="btn-interactive cta-submit-btn" disabled={submitting}>
                    {submitting ? 'Sending...' : FINAL_CTA.primaryCta.label} <ArrowRight size={18} strokeWidth={2.4} />
                  </button>
                </form>
              )}

              <p className="cta-privacy">{FINAL_CTA.privacyLine}</p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <ModalForm open={open} onClose={hideModal} />
      <BackToTop />
    </>
  );
}