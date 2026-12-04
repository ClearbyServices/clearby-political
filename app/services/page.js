'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICE_OPTIONS } from '../data';
import { getSupabaseBrowserClient } from '../../lib/supabase';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModalForm from '../../components/ModalForm';
import BackToTop from '../../components/BackToTop';

const FALLBACK_HUBS = [
  {
    slug: 'political-advertising',
    name: 'Political Advertising',
    intro: 'Reach voters through paid media planned around your constituency, budget and election-commission requirements.',
    sort_order: 1,
  },
  {
    slug: 'election-campaign-management',
    name: 'Election Campaign Management',
    intro: 'Turn strategy into daily, constituency-level action across surveys, booths, war rooms, PR, software and ground outreach.',
    sort_order: 2,
  },
  {
    slug: 'digital-political-campaigns',
    name: 'Digital Political Campaigns',
    intro: 'Build a steady, credible presence where voters spend their time across WhatsApp, video, audio and candidate storytelling.',
    sort_order: 3,
  },
  {
    slug: 'election-campaign-printing',
    name: 'Election Campaign Printing',
    intro: 'Field printing materials that match your campaign identity and follow election rules.',
    sort_order: 4,
  },
];

const FALLBACK_SERVICES = [
  {
    slug: 'political-advertising-strategy',
    name: 'Political Advertising Strategy',
    short_description: 'Written plan linking voter research to message, media mix, budget and calendar.',
    hub_slugs: ['political-advertising'],
    sort_order: 1,
  },
  {
    slug: 'election-advertising',
    name: 'Election Advertising',
    short_description: 'Creatives, media buying, MCMC approvals and compliance log.',
    hub_slugs: ['political-advertising'],
    sort_order: 2,
  },
  {
    slug: 'google-ads-political-campaigns',
    name: 'Google Ads for Political Campaigns',
    short_description: 'Search, YouTube and Display ads with Google election verification and pre-certification.',
    hub_slugs: ['political-advertising'],
    sort_order: 3,
  },
  {
    slug: 'facebook-ads-political-campaigns',
    name: 'Social Media Marketing (Facebook & Instagram Ads)',
    short_description: 'Meta ads with authorisation, Paid for by disclaimers and MCMC pre-certification.',
    hub_slugs: ['political-advertising', 'digital-political-campaigns'],
    sort_order: 4,
  },
  {
    slug: 'led-van-advertising',
    name: 'LED Van Advertising',
    short_description: 'Mobile LED screen vans with route planning, GPS tracking and proof of play.',
    hub_slugs: ['political-advertising'],
    sort_order: 5,
  },
  {
    slug: 'political-website-development',
    name: 'Political Website Development',
    short_description: 'Mobile-first multilingual campaign website with volunteer sign-up and grievance forms.',
    hub_slugs: ['political-advertising', 'digital-political-campaigns'],
    sort_order: 6,
  },
  {
    slug: 'political-survey',
    name: 'Political Survey',
    short_description: 'Surveys that feed messaging and media choices: baseline, awareness, message testing, tracking.',
    hub_slugs: ['political-advertising', 'election-campaign-management'],
    sort_order: 7,
  },
  {
    slug: 'poll-day-management',
    name: 'Poll Day Management',
    short_description: 'Polling agents, turnout monitoring, control room, issue logging, counting day support.',
    hub_slugs: ['political-advertising', 'election-campaign-management'],
    sort_order: 8,
  },
  {
    slug: 'political-survey-opinion-research',
    name: 'Political Survey and Opinion Research',
    short_description: 'Full constituency surveys, vote-intent studies, candidate image research and booth-cluster analysis.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 1,
  },
  {
    slug: 'booth-voter-management',
    name: 'Booth and Voter Management',
    short_description: 'Booth mapping and rating, booth team formation, voter list management, field coordination and worker training.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 2,
  },
  {
    slug: 'social-media-war-room',
    name: 'Social Media War Room',
    short_description: 'Monitoring, triage, fact-checked rapid response, takedown reporting and daily reporting for the campaign head.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 3,
  },
  {
    slug: 'political-pr-image-building',
    name: 'Image Building and Political PR',
    short_description: 'Perception audit, leader positioning, media relations, speech coaching, outreach and reputation management.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 4,
  },
  {
    slug: 'election-management-software',
    name: 'Election Management Software',
    short_description: 'Voter and booth database, team and task management, field app, grievance log and dashboards.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 5,
  },
  {
    slug: 'door-to-door-management',
    name: 'Door to Door Management',
    short_description: 'Area prioritisation, routes, volunteer teams, scripts, visit tracking and grievance follow-up.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 6,
  },
  {
    slug: 'street-play-nukkad-natak',
    name: 'Street Play (Nukkad Natak, Pathnatya)',
    short_description: 'Short local-language street performances on voter issues, candidate introduction and turnout, with permissions and reporting.',
    hub_slugs: ['election-campaign-management'],
    sort_order: 7,
  },
  {
    slug: 'whatsapp-political-campaigns',
    name: 'WhatsApp Political Campaigns',
    short_description: 'Opt-in supporter networks, volunteer-led groups, official channel setup, verified content packs and training. No bulk or automated sending.',
    hub_slugs: ['digital-political-campaigns'],
    sort_order: 2,
  },
  {
    slug: 'political-ai-voice-video-production',
    name: 'AI Voice and Video Production',
    short_description: 'Campaign videos, multilingual voice and dubbing with consent, explainers, audio spots, photography and subtitling, with AI labelling.',
    hub_slugs: ['digital-political-campaigns'],
    sort_order: 3,
  },
  {
    slug: 'political-party-anthem-song-production',
    name: 'Political Party Anthem and Song Production',
    short_description: 'Original anthems, campaign songs, jingles and hooks: lyrics, composition, recording, mixing and rights paperwork.',
    hub_slugs: ['digital-political-campaigns'],
    sort_order: 4,
  },
  {
    slug: 'political-candidate-biography-documentary',
    name: 'Candidate Biography and Documentary',
    short_description: 'Verified biographies, press kits, short films and documentaries built from interviews and records.',
    hub_slugs: ['digital-political-campaigns'],
    sort_order: 5,
  },
  {
    slug: 'vision-document-printing',
    name: 'Vision Document Printing',
    short_description: 'Structure, layout, translation, proofing and printing of long-term vision documents, with printer and publisher details.',
    hub_slugs: ['election-campaign-printing'],
    sort_order: 1,
  },
  {
    slug: 'voter-slip-printer',
    name: 'Voter Slip Printer',
    short_description: 'Unofficial voter slips printed from roll data, sorted and bundled by booth, following Election Commission content rules.',
    hub_slugs: ['election-campaign-printing'],
    sort_order: 4,
  },
];

export default function ServicesDirectoryPage() {
  const [open, setOpen] = useState(false);
  const [hubs, setHubs] = useState(FALLBACK_HUBS);
  const [services, setServices] = useState(FALLBACK_SERVICES);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadFromSupabase() {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;

      try {
        const [hubsRes, svcRes, mapRes] = await Promise.all([
          supabase.from('hubs').select('*').order('sort_order', { ascending: true }),
          supabase.from('services').select('*').eq('status', 'published').order('sort_order', { ascending: true }),
          supabase.from('hub_services').select('hub_id, service_id'),
        ]);

        if (!active) return;

        const dbHubs = Array.isArray(hubsRes.data) ? hubsRes.data : [];
        const dbServices = Array.isArray(svcRes.data) ? svcRes.data : [];
        const dbMappings = Array.isArray(mapRes.data) ? mapRes.data : [];

        if (dbHubs.length > 0) setHubs(dbHubs);

        if (dbServices.length > 0) {
          const hubIdToSlug = new Map(dbHubs.map((h) => [h.id, h.slug]));
          const svcIdToHubSlugs = new Map();

          for (const m of dbMappings) {
            const hSlug = hubIdToSlug.get(m.hub_id);
            if (!hSlug) continue;
            const existing = svcIdToHubSlugs.get(m.service_id) || [];
            if (!existing.includes(hSlug)) existing.push(hSlug);
            svcIdToHubSlugs.set(m.service_id, existing);
          }

          setServices(
            dbServices.map((s) => ({
              ...s,
              hub_slugs: svcIdToHubSlugs.get(s.id) || [],
            }))
          );
        }
      } catch {
        // Keep fallback hubs and services
      }
    }

    loadFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const groupedByHub = useMemo(() => {
    return hubs.map((hub) => {
      const matching = services.filter(
        (s) => Array.isArray(s.hub_slugs) && s.hub_slugs.includes(hub.slug)
      );
      return {
        ...hub,
        services: matching.length > 0 ? matching : services,
      };
    });
  }, [hubs, services]);

  return (
    <>
      <Header onContactClick={() => setOpen(true)} />

      <main id="top">
        <section className="policy-hero">
          <div className="wrap">
            <span className="policy-badge">Campaign Services Directory</span>
            <h1>Political Marketing, Ground &amp; Digital Services</h1>
            <p className="policy-intro">
              Explore Clearby Political services across advertising, campaign management, digital outreach, and election printing—each linked to its dedicated service page.
            </p>
            <div className="about-hero-actions">
              <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
                Book a Campaign Consultation <ArrowRight size={18} />
              </button>
              <Link href="/contact" className="btn-secondary">
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>

        <section className="sec" style={{ background: 'var(--beige)' }}>
          <div className="wrap" style={{ display: 'grid', gap: '48px' }}>
            {groupedByHub.map((hub) => (
              <div key={hub.slug}>
                <div style={{ marginBottom: '20px' }}>
                  <h2 style={{ color: 'var(--navy)', margin: '0 0 8px' }}>
                    <Link href={`/services/${hub.slug}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {hub.name}
                    </Link>
                  </h2>
                  {hub.intro && (
                    <p style={{ margin: 0, color: 'var(--navy)', opacity: 0.82, maxWidth: '64ch' }}>
                      {hub.intro}
                    </p>
                  )}
                </div>

                <div
                  className="services-hub-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '20px',
                  }}
                >
                  {hub.services.map((svc) => (
                    <article
                      key={svc.slug}
                      className="about-card"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '16px',
                      }}
                    >
                      <div>
                        <h3 style={{ fontSize: '1.15rem', color: 'var(--navy)', margin: '0 0 8px' }}>
                          {svc.name}
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.94rem', lineHeight: 1.55, color: 'var(--navy)', opacity: 0.85 }}>
                          {svc.short_description}
                        </p>
                      </div>

                      <Link
                        href={`/services/${svc.slug}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          color: 'var(--orange)',
                          fontWeight: 700,
                          textDecoration: 'none',
                          fontSize: '0.92rem',
                        }}
                      >
                        View details <ArrowRight size={16} />
                      </Link>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <ModalForm open={open} onClose={() => setOpen(false)} defaultService={SERVICE_OPTIONS[0]} />
      <BackToTop />
    </>
  );
}