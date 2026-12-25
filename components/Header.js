'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  ArrowRight,
  Megaphone,
  MonitorSmartphone,
  PenTool,
  Printer,
  Compass,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { CONTACT } from '../app/data';
import { getSupabaseBrowserClient } from '../lib/supabase';

const FALLBACK_HUBS = [
  {
    slug: 'political-advertising',
    name: 'Political Advertising',
    services: [
      { slug: 'political-advertising-strategy', name: 'Political Advertising Strategy', short_description: 'Written plan linking voter research to message, media mix, budget and calendar.' },
      { slug: 'election-advertising', name: 'Election Advertising', short_description: 'Creatives, media buying, MCMC approvals and compliance log.' },
      { slug: 'google-ads-political-campaigns', name: 'Google Ads for Political Campaigns', short_description: 'Search, YouTube and Display ads with verification and pre-certification.' },
      { slug: 'facebook-ads-political-campaigns', name: 'Facebook & Instagram Ads', short_description: 'Meta ads with authorisation, Paid for by disclaimers and MCMC approvals.' },
      { slug: 'led-van-advertising', name: 'LED Van Advertising', short_description: 'Mobile LED screen vans with route planning, GPS tracking and proof of play.' },
      { slug: 'political-website-development', name: 'Political Website Development', short_description: 'Mobile-first multilingual campaign website with volunteer and grievance forms.' },
    ],
  },
  {
    slug: 'election-campaign-management',
    name: 'Election Campaign Management',
    services: [
      { slug: 'political-survey-opinion-research', name: 'Political Survey & Opinion Research', short_description: 'Full constituency surveys, vote-intent studies and booth-cluster analysis.' },
      { slug: 'booth-voter-management', name: 'Booth & Voter Management', short_description: 'Booth mapping, team formation, voter list management and worker training.' },
      { slug: 'social-media-war-room', name: 'Social Media War Room', short_description: 'Monitoring, triage, fact-checked rapid response and daily reporting.' },
      { slug: 'political-pr-image-building', name: 'Image Building & Political PR', short_description: 'Perception audit, leader positioning, media relations and speech coaching.' },
      { slug: 'election-management-software', name: 'Election Management Software', short_description: 'Voter and booth database, team task management, field app and dashboards.' },
      { slug: 'door-to-door-management', name: 'Door to Door Management', short_description: 'Area prioritisation, volunteer routes, scripts and grievance follow-up.' },
    ],
  },
  {
    slug: 'digital-political-campaigns',
    name: 'Digital Political Campaigns',
    services: [
      { slug: 'whatsapp-political-campaigns', name: 'WhatsApp Political Campaigns', short_description: 'Opt-in supporter networks, volunteer-led groups and verified content packs.' },
      { slug: 'political-ai-voice-video-production', name: 'AI Voice & Video Production', short_description: 'Campaign videos, multilingual dubbing with consent, explainers and subtitles.' },
      { slug: 'political-party-anthem-song-production', name: 'Political Party Anthem & Songs', short_description: 'Original anthems, campaign songs, jingles, recording and rights paperwork.' },
      { slug: 'political-candidate-biography-documentary', name: 'Candidate Biography & Documentary', short_description: 'Verified biographies, press kits, short films and documentaries.' },
    ],
  },
  {
    slug: 'election-campaign-printing',
    name: 'Election Campaign Printing',
    services: [
      { slug: 'vision-document-printing', name: 'Vision Document Printing', short_description: 'Structure, layout, translation, proofing and printing of vision documents.' },
      { slug: 'voter-slip-printer', name: 'Voter Slip Printer', short_description: 'Unofficial voter slips printed from roll data, sorted and bundled by booth.' },
    ],
  },
];

const NAV_ITEMS = [
  ['About', '/about'],
  ['Clients', '/#clients'],
  ['Work', '/work'],
  ['Contact', '/contact'],
];

const HUB_ICONS = [
  ['advertising', Megaphone],
  ['management', Compass],
  ['digital', MonitorSmartphone],
  ['printing', Printer],
];

function getHubIcon(slug) {
  const match = HUB_ICONS.find(([key]) => slug.includes(key));
  const Icon = match ? match[1] : PenTool;
  return <Icon size={16} />;
}

export default function Header({ onContactClick }) {
  const headerRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hubs, setHubs] = useState(FALLBACK_HUBS);
  const [activeHubSlug, setActiveHubSlug] = useState(FALLBACK_HUBS[0].slug);

  useEffect(() => {
    let active = true;

    async function loadMenuData() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;

      try {
        const [hubsRes, svcRes, mapRes] = await Promise.all([
          supabase.from('hubs').select('id, slug, name, sort_order').order('sort_order', { ascending: true }),
          supabase.from('services').select('id, slug, name, short_description, sort_order').eq('status', 'published').order('sort_order', { ascending: true }),
          supabase.from('hub_services').select('hub_id, service_id, sort_order').order('sort_order', { ascending: true }),
        ]);

        if (!active) return;

        const dbHubs = Array.isArray(hubsRes.data) ? hubsRes.data : [];
        const dbServices = Array.isArray(svcRes.data) ? svcRes.data : [];
        const dbMappings = Array.isArray(mapRes.data) ? mapRes.data : [];

        if (dbHubs.length && dbServices.length && dbMappings.length) {
          const svcById = new Map(dbServices.map((s) => [s.id, s]));
          const builtHubs = dbHubs.map((hub) => {
            const linked = dbMappings
              .filter((m) => m.hub_id === hub.id)
              .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
              .map((m) => svcById.get(m.service_id))
              .filter(Boolean);
            const fallback = FALLBACK_HUBS.find((f) => f.slug === hub.slug);
            return { slug: hub.slug, name: hub.name, services: linked.length ? linked : (fallback?.services || []) };
          });

          setHubs(builtHubs);
          setActiveHubSlug((prev) => (builtHubs.some((h) => h.slug === prev) ? prev : builtHubs[0].slug));
        }
      } catch {
        // Keep FALLBACK_HUBS on error
      }
    }

    loadMenuData();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileMenuOpen(false);
      }
    }
    function handlePointerDown(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  const activeHub = useMemo(
    () => hubs.find((h) => h.slug === activeHubSlug) || hubs[0],
    [hubs, activeHubSlug]
  );

  const closeAll = () => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header ref={headerRef} className="custom-header">
      <div className="main-nav">
        <Link href="/" className="logo-box" onClick={closeAll}>
          <img src="/lightmode-logo cl.png" alt="Clearby Political Logo" className="logo-img" />
          <div className="logo-text">
            <span className="title">Clearby <span>Political</span></span>
            <span className="sub">Digital &amp; Campaign Agency</span>
          </div>
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <div
            className="mega-trigger"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <Link
              href="/services"
              className="nav-link"
              aria-expanded={megaOpen}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                setMegaOpen((prev) => !prev);
              }}
            >
              Services <ChevronDown size={14} />
            </Link>

            <div className={`mega-dropdown ${megaOpen ? 'is-open' : ''}`} role="region" aria-label="Campaign Services Menu">
              <div className="mega-col-1">
                <h3>Campaign Services</h3>
                <div className="mega-subtitle">Integrated political communication</div>
                {hubs.map((hub) => (
                  <button
                    key={hub.slug}
                    type="button"
                    onMouseEnter={() => setActiveHubSlug(hub.slug)}
                    onClick={() => setActiveHubSlug(hub.slug)}
                    className={`cat-btn ${activeHub?.slug === hub.slug ? 'active' : ''}`}
                  >
                    {getHubIcon(hub.slug)} {hub.name}
                  </button>
                ))}
              </div>

              <div className="mega-col-2">
                <div className="mega-panel-head">
                  <span className="mega-panel-kicker">{activeHub?.name || 'SOLUTIONS'}</span>
                  {activeHub?.slug && (
                    <Link href={`/services/${activeHub.slug}`} className="mega-view-all" onClick={closeAll}>
                      View category <ArrowRight size={13} />
                    </Link>
                  )}
                </div>

                <div className="sol-grid">
                  {(activeHub?.services || []).slice(0, 6).map((srv) => (
                    <Link key={srv.slug} href={`/services/${srv.slug}`} className="sol-item" onClick={closeAll}>
                      <h4>{srv.name}</h4>
                      <p>{srv.short_description}</p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mega-col-3">
                <div>
                  <h3>Why Clearby?</h3>
                  <div className="mega-subtitle">Consistent and clear messaging.</div>
                  <div className="feature-item">
                    <CheckCircle2 size={18} />
                    <div>
                      <h4>Integrated Execution</h4>
                      <p>Digital, creative, and tech under one roof.</p>
                    </div>
                  </div>
                  <div className="feature-item">
                    <Megaphone size={18} />
                    <div>
                      <h4>Responsible Campaigning</h4>
                      <p>ECI guidelines and platform policies.</p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => { closeAll(); onContactClick?.(); }}
                  className="cta-btn"
                >
                  Start a Conversation <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {NAV_ITEMS.map(([label, href]) => (
            <Link key={href} href={href} className="nav-link" onClick={closeAll}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" onClick={onContactClick} className="main-btn">
            Get in touch
          </button>

          <a
            href="https://clearbyservices.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="main-btn outline-btn animated-services-btn"
          >
            Clearby Services <ExternalLink size={14} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((o) => !o)}
          className="mobile-toggle"
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <button
            type="button"
            onClick={() => setOpenSection(openSection === 'services' ? null : 'services')}
            className="mob-btn"
          >
            Our Services
            <ChevronDown
              size={16}
              style={{ transform: openSection === 'services' ? 'rotate(180deg)' : 'none', transition: '0.2s' }}
            />
          </button>

          {openSection === 'services' && (
            <div className="mob-sub">
              {hubs.map((hub) => (
                <div key={hub.slug}>
                  <Link href={`/services/${hub.slug}`} onClick={closeAll} className="mob-cat-title">
                    {hub.name}
                  </Link>
                  {(hub.services || []).map((srv) => (
                    <Link key={srv.slug} href={`/services/${srv.slug}`} onClick={closeAll} className="mob-sol">
                      <span>{srv.name}</span>
                      <span>
                        {srv.short_description && srv.short_description.length > 60
                          ? `${srv.short_description.substring(0, 60)}...`
                          : srv.short_description}
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}

          {NAV_ITEMS.map(([label, href]) => (
            <Link key={href} href={href} onClick={closeAll} className="mob-link">
              {label}
            </Link>
          ))}

          <div className="mob-actions">
            <button
              type="button"
              onClick={() => { closeAll(); onContactClick?.(); }}
              className="cta-btn mob-cta-primary"
            >
              Get in touch <ArrowRight size={16} />
            </button>
            <a
              href="https://clearbyservices.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn mob-cta-outline animated-services-btn"
            >
              Clearby Services <ExternalLink size={16} />
            </a>
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
              className="cta-btn mob-cta-muted"
            >
              <PhoneCall size={16} color="var(--orange)" /> Call: {CONTACT.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}