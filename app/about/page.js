'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModalForm from '../../components/ModalForm';
import FaqAccordion from '../../components/FaqAccordion';
import BackToTop from '../../components/BackToTop';

const MISSION_POINTS = [
  'Replace guesswork with evidence, through surveys, booth data and field feedback',
  'Make professional campaign support available to first-time and local candidates, not only large parties',
  'Keep compliance part of the plan from day one',
  'Report openly on what was done, what it cost and what it achieved',
];

const WHAT_WE_DO_ROWS = [
  {
    area: 'Political advertising',
    covers: 'Strategy, election ads, Google and Meta ads, LED vans, websites, surveys, poll day support',
    href: '/services/political-advertising',
    label: 'Political advertising',
  },
  {
    area: 'Election campaign management',
    covers: 'Opinion research, booth and voter management, war room, PR, software, door to door, street play',
    href: '/services/election-campaign-management',
    label: 'Election campaign management',
  },
  {
    area: 'Digital political campaigns',
    covers: 'Social media, WhatsApp networks, AI video and voice, anthems, candidate biographies',
    href: '/services/digital-political-campaigns',
    label: 'Digital political campaigns',
  },
  {
    area: 'Election printing materials',
    covers: 'Vision documents, manifestos, inland letters, voter slips and more',
    href: '/services/election-campaign-printing',
    label: 'Election printing materials',
  },
];

const JOURNEY_ITEMS = [
  {
    title: 'How we began.',
    desc: '[Who founded Clearby Political, when, and what problem they saw in Indian campaigns. For example: scattered teams, no data, last-minute approvals.]',
  },
  {
    title: 'What we learned.',
    desc: '[Two or three honest lessons from early campaigns that shaped how you work today. For example: start research earlier, plan approvals, build booth teams before ads.]',
  },
  {
    title: 'Where we are now.',
    desc: '[Current scale in plain facts: number of states served, services offered, team size, elections supported. Only include numbers you can show.]',
  },
];

const TIMELINE_ROWS = [
  ['[Year]', '[Company founded, first client engagement or first campaign supported]'],
  ['[Year]', '[First state or region served]'],
  ['[Year]', '[Launch of a new service, for example election management software]'],
  ['[Year]', '[First municipal or local body campaign]'],
  ['[Year]', '[Team or office expansion]'],
  ['[Year]', '[Certification, partnership or recognition, if any]'],
  ['[Year]', '[Today: services, states and team size]'],
];

const PRINCIPLES_LIST = [
  {
    title: 'Evidence before opinion',
    desc: 'We recommend what the data supports, and tell you when it does not.',
  },
  {
    title: 'Compliance as part of the plan',
    desc: 'Pre-certification, labelling of AI content, printer and publisher details, expenditure records: these are planned from the start, not fixed at the end.',
    linkLabel: 'See our political ad compliance guide',
    linkHref: '/services/election-advertising',
  },
  {
    title: 'Honesty with voters',
    desc: 'We do not create fake accounts, bots, doctored media or false claims. We do not offer money, gifts or favours for votes.',
  },
  {
    title: 'Respect for voter data',
    desc: 'Voter and survey data is collected with care, used only for the campaign it belongs to, and protected.',
    linkLabel: 'Read our privacy policy',
    linkHref: '/#top',
  },
  {
    title: 'Transparency with clients',
    desc: 'You see the plan, the spend and the results. Costs are itemised. Limits are stated.',
  },
  {
    title: 'Confidentiality',
    desc: 'Your strategy, data and plans are yours. We do not share them.',
  },
];

const WORK_STEPS = [
  ['Listen.', 'We start with your seat, goals, budget and timeline.'],
  ['Diagnose.', 'We review data, past results, rivals and your organisation.'],
  ['Plan.', 'You receive a written plan with roles, calendar and budget.'],
  ['Deliver.', 'Our teams run research, media, field and digital work under one plan.'],
  ['Report.', 'Weekly reviews and clear records.'],
  ['Learn.', 'After polling, we document what worked.'],
];

const TEAM_MEMBERS = [
  {
    name: '[Name]',
    role: '[Founder / Managing Director]',
    background: '[Experience in campaigns, research, media or technology]',
  },
  {
    name: '[Name]',
    role: '[Head of Strategy and Research]',
    background: '[Experience]',
  },
  {
    name: '[Name]',
    role: '[Head of Field Operations]',
    background: '[Experience]',
  },
  {
    name: '[Name]',
    role: '[Head of Digital and Creative]',
    background: '[Experience]',
  },
  {
    name: '[Name]',
    role: '[Head of Compliance]',
    background: '[Experience]',
  },
  {
    name: '[Name]',
    role: '[Head of Technology]',
    background: '[Experience]',
  },
];

const CASE_STUDIES_PLACEHOLDERS = [
  {
    title: '[For example, "Ward campaign for a first-time municipal candidate"]',
    clientType: '[Candidate or party, level, year; or anonymised]',
    challenge: '[One or two lines]',
    whatWeDid: '[Services used, with links to the relevant service pages]',
    result:
      '[A verified, specific outcome, for example "covered all 142 booths with named in-charges within six weeks". Avoid claiming credit for winning; many factors decide elections.]',
    href: '/case-studies/',
  },
];

const CLIENT_TESTIMONIALS_PLACEHOLDERS = [
  {
    quote: '"[Real client quote about planning, transparency, compliance or support.]"',
    author: '— [Name, role, place]',
  },
  {
    quote: '"[Second real quote.]"',
    author: '— [Name, role, place]',
  },
  {
    quote: '"[Third real quote.]"',
    author: '— [Name, role, place]',
  },
];

const ABOUT_FAQS = [
  [
    'What is Clearby Political?',
    'Clearby Political is a political campaign agency in India that provides research, advertising, field operations, digital campaigns and election printing for parties and candidates.',
  ],
  [
    'Do you work for all political parties?',
    'We are non-partisan and apply the same standards to every client. We do not work for competing clients in the same constituency.',
  ],
  [
    'Where do you work?',
    'We are based in Pune, Maharashtra, and serve clients across Maharashtra, Gujarat, Goa, Uttar Pradesh and other states across India.',
  ],
  [
    'Do you guarantee that a candidate will win?',
    'No. No honest agency can. We provide planning, execution and reporting. Results depend on many factors outside any agency’s control.',
  ],
  [
    'How do you handle voter data?',
    'With consent, limited access and secure storage, and only for the client campaign it belongs to.',
  ],
  [
    'How do I start?',
    'Share your constituency, election date and budget on our contact page. We will reply with a clear scope and timeline.',
  ],
];

export default function AboutPage() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Header onContactClick={() => setOpen(true)} />

      <main id="top">
        {/* Hero */}
        <section className="policy-hero">
          <div className="wrap">
            <span className="policy-badge">Political Marketing &amp; Communication Agency in India</span>
            <h1>
              About Clearby Political: A Campaign Partner Built on Evidence, Transparency and Respect for Voters
            </h1>
            <p className="policy-intro">
              Elections are one of the few moments when millions of people are asked a direct question about their future. Campaigns that respect that moment tend to be clear, honest and well organised.
            </p>
            <p className="policy-intro">
              Clearby Political is a political campaign agency that helps parties, candidates and campaign teams across India plan and run those campaigns. We combine research, media, field operations, digital work and print under one plan, and we do it inside the rules set by the Election Commission of India and the law.
            </p>
            <p className="policy-intro">
              We work with people who want to win fairly. We do not promise outcomes. We promise a clear plan, honest advice, careful compliance and transparent reporting.
            </p>
            <div className="about-hero-actions">
              <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
                Book a Campaign Consultation <ArrowRight size={18} />
              </button>
              <Link href="/services" className="btn-secondary">
                Explore Our Services
              </Link>
            </div>
          </div>
        </section>

        {/* Who We Are, Vision & Mission */}
        <section className="about-modern">
          <div className="wrap">
            <div className="about-left">
              <h2>Who We Are</h2>
              <p className="about-body">
                Clearby Political is a Political Advertising agency based in Pune, Maharashtra, serving clients across Maharashtra, Gujarat, Goa, Uttar Pradesh and many more. Our team brings together 15 plus years of experience in political research, field organisation, media, digital marketing, design and production.
              </p>
              <p className="about-body">
                We are a non-partisan service provider. We apply the same method, standards and confidentiality to every client.
              </p>
              <div className="about-cta">
                <Link href="/contact" className="btn">
                  Start a Conversation <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="about-right">
              <div className="about-beliefs-list">
                <div className="about-card">
                  <span className="about-num">01</span>
                  <div>
                    <strong>Our Vision</strong>
                    <p>
                      A democracy where every campaign is run honestly, every voter is informed, and every candidate, big or small, can reach people on fair terms.
                    </p>
                  </div>
                </div>

                <div className="about-card">
                  <span className="about-num">02</span>
                  <div>
                    <strong>Our Mission</strong>
                    <p>
                      To give parties and candidates the research, tools and discipline they need to communicate clearly with voters, while keeping every campaign lawful, accurate and respectful.
                    </p>
                  </div>
                </div>
              </div>

              <div className="about-discipline-box" style={{ marginTop: '24px' }}>
                <h3>In practice, this means we aim to:</h3>
                <ul className="about-discipline-list">
                  {MISSION_POINTS.map((point) => (
                    <li key={point}>
                      <Check
                        size={18}
                        strokeWidth={3}
                        color="var(--orange)"
                        style={{ flexShrink: 0, marginTop: '2px' }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="compare-modern">
          <div className="wrap">
            <div className="compare-head">
              <h2>What We Do</h2>
              <p style={{ marginTop: '12px', color: 'var(--navy)', opacity: 0.82 }}>
                We organise our work into four areas, each with its own services.
              </p>
            </div>

            <div className="compare-table-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th scope="col" className="compare-col-aspect">Area</th>
                    <th scope="col">What it covers</th>
                    <th scope="col" className="is-highlight">Learn more</th>
                  </tr>
                </thead>
                <tbody>
                  {WHAT_WE_DO_ROWS.map((row) => (
                    <tr key={row.area}>
                      <th scope="row"><strong>{row.area}</strong></th>
                      <td>{row.covers}</td>
                      <td className="is-highlight">
                        <Link
                          href={row.href}
                          style={{
                            color: 'var(--orange)',
                            fontWeight: 700,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                          }}
                        >
                          {row.label} <ArrowRight size={15} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p style={{ marginTop: '20px', textAlign: 'center', color: 'var(--navy)', opacity: 0.86 }}>
              We also work on local body polls, including municipal corporation election campaigns, and serve clients in Maharashtra, including Pune and Mumbai.
            </p>
          </div>
        </section>

        {/* Our Journey */}
        <section className="about-modern">
          <div className="wrap">
            <div className="about-left">
              <h2>Our Journey</h2>
              <p className="about-body">
                [Replace with your real story. A strong About page tells it in three short paragraphs: why you started, what you learned, where you are now. Prompts below.]
              </p>
            </div>

            <div className="about-right">
              <div className="about-beliefs-list">
                {JOURNEY_ITEMS.map((item, idx) => (
                  <div className="about-card" key={item.title}>
                    <span className="about-num">0{idx + 1}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Timeline */}
        <section className="compare-modern">
          <div className="wrap">
            <div className="compare-head">
              <h2>Our Timeline</h2>
              <p style={{ marginTop: '12px', color: 'var(--navy)', opacity: 0.82 }}>
                [Add 5 to 8 verified milestones. Delete any you cannot support. Keep each to one line.]
              </p>
            </div>

            <div className="compare-table-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th scope="col" className="compare-col-aspect">Year</th>
                    <th scope="col">Milestone</th>
                  </tr>
                </thead>
                <tbody>
                  {TIMELINE_ROWS.map(([year, milestone], idx) => (
                    <tr key={idx}>
                      <th scope="row"><strong>{year}</strong></th>
                      <td>{milestone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Principles We Work By */}
        <section className="who-modern">
          <div className="wrap">
            <div className="who-head">
              <h2>Principles We Work By</h2>
            </div>

            <div className="team-grid">
              {PRINCIPLES_LIST.map((item, idx) => (
                <article className="team-card" key={item.title}>
                  <span className="who-badge">0{idx + 1}</span>
                  <h3>{item.title}</h3>
                  <p className="team-bio">{item.desc}</p>
                  {item.linkHref && (
                    <Link href={item.linkHref} className="about-case-link">
                      {item.linkLabel} <ArrowRight size={14} />
                    </Link>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work With You */}
        <section className="process-modern">
          <div className="wrap">
            <div className="process-head">
              <h2>How We Work With You</h2>
              <p>
                Where helpful, we also work as a specialist: one service at a time, such as a political survey, booth management or election advertising.
              </p>
            </div>

            <div className="process-timeline">
              {WORK_STEPS.map(([title, desc]) => (
                <div className="process-step" key={title}>
                  <div className="step-indicator" aria-hidden="true"></div>
                  <div className="step-content">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Team */}
        <section className="who-modern">
          <div className="wrap">
            <div className="who-head">
              <h2>Our Team</h2>
              <p style={{ marginTop: '12px', color: 'var(--navy)', opacity: 0.82 }}>
                [Add real people only. For each: photo, name, role, two lines of relevant experience. Add LinkedIn links where the person agrees. Leadership first, then department heads. Suggested layout: a grid of cards.]
              </p>
            </div>

            <div className="team-grid">
              {TEAM_MEMBERS.map((member, idx) => (
                <article className="team-card" key={idx}>
                  <span className="who-badge">0{idx + 1}</span>
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.background}</p>
                </article>
              ))}
            </div>

            <div className="about-discipline-box">
              <p style={{ margin: '0 0 12px', color: 'var(--navy)', lineHeight: 1.65 }}>
                [Add a line about your wider team: for example, &quot;A network of [number] field coordinators, surveyors, designers, editors and language specialists across [states]&quot;. Use only true numbers.]
              </p>
              <p style={{ margin: 0, color: 'var(--navy)', lineHeight: 1.65 }}>
                <strong>A note on non-partisanship.</strong> Our people may hold personal political views. Our work for any client follows the same professional standards and is kept confidential. [Edit to match your actual policy.]
              </p>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="compare-modern">
          <div className="wrap">
            <div className="compare-head">
              <h2>Case Studies</h2>
              <p style={{ marginTop: '12px', color: 'var(--navy)', opacity: 0.82 }}>
                [Feature three to six real campaigns, with client permission. Political work is sensitive, so you can anonymise by region and election type if the client prefers. Never publish results you cannot document. Link to the full list at /case-studies/.]
              </p>
            </div>

            <div className="about-cases-grid">
              {CASE_STUDIES_PLACEHOLDERS.map((cs, idx) => (
                <article className="about-case-card" key={idx}>
                  <div className="about-case-header">
                    <span className="who-badge">0{idx + 1}</span>
                    <h3>Title: {cs.title}</h3>
                  </div>
                  <p>
                    <strong>Client type and election:</strong> {cs.clientType}
                  </p>
                  <p>
                    <strong>Challenge:</strong> {cs.challenge}
                  </p>
                  <p>
                    <strong>What we did:</strong> {cs.whatWeDid}
                  </p>
                  <p>
                    <strong>Result:</strong> {cs.result}
                  </p>
                  <Link href={cs.href} className="about-case-link">
                    Read more: [Link to the full case study] <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>

            <p style={{ marginTop: '24px', textAlign: 'center' }}>
              <Link
                href="/case-studies/"
                style={{
                  color: 'var(--orange)',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                See all case studies <ArrowRight size={15} />
              </Link>
            </p>
          </div>
        </section>

        {/* What Clients Say */}
        <section className="who-modern">
          <div className="wrap">
            <div className="who-head">
              <h2>What Clients Say</h2>
              <p style={{ marginTop: '12px', color: 'var(--navy)', opacity: 0.82 }}>
                [Add real testimonials only, with the client&apos;s written permission. Name, role and constituency or party where allowed; otherwise a descriptor such as &quot;Municipal candidate, Maharashtra&quot;. Do not edit the meaning of a quote. Indian rules on misleading endorsements require that testimonials be genuine and reflect real experience.]
              </p>
            </div>

            <div className="team-grid">
              {CLIENT_TESTIMONIALS_PLACEHOLDERS.map((t, idx) => (
                <article className="team-card" key={idx}>
                  <span className="who-badge">0{idx + 1}</span>
                  <p className="team-bio" style={{ fontStyle: 'italic' }}>{t.quote}</p>
                  <p style={{ margin: 'auto 0 0', fontWeight: 700, color: 'var(--navy)', paddingTop: '8px' }}>
                    {t.author}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Credentials and Recognition */}
        <section className="svc-detail-sec" style={{ paddingTop: '56px', paddingBottom: '24px' }}>
          <div className="wrap">
            <div className="svc-detail-card">
              <h2>Credentials and Recognition</h2>
              <p style={{ margin: 0, color: 'var(--navy)', lineHeight: 1.65 }}>
                [Add only what is true and checkable: registered company details, GST registration, memberships (for example industry bodies), data-security practices or certifications, press mentions, partnerships with platforms or technology providers. Remove this section if you have nothing to show yet.]
              </p>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions (Same as Home Page) */}
        <FaqAccordion faqs={ABOUT_FAQS} />

        {/* Work With Clearby Political (Visual CTA) */}
        <section className="about-visual-cta-sec">
          <div className="wrap">
            <div className="about-visual-cta-card">
              <div className="about-visual-cta-copy">
                <span className="about-visual-eyebrow">Work With Clearby Political</span>
                <h2>Tell us about your seat, your timeline and what you need</h2>
                <p>
                  We will return with a plan, an honest view and a clear quote. Contact us or explore our services across{' '}
                  <Link href="/services/political-advertising" style={{ color: 'var(--orange)', fontWeight: 700 }}>
                    political advertising
                  </Link>,{' '}
                  <Link href="/services/election-campaign-management" style={{ color: 'var(--orange)', fontWeight: 700 }}>
                    election campaign management
                  </Link>,{' '}
                  <Link href="/services/digital-political-campaigns" style={{ color: 'var(--orange)', fontWeight: 700 }}>
                    digital political campaigns
                  </Link>{' '}
                  and{' '}
                  <Link href="/services/election-campaign-printing" style={{ color: 'var(--orange)', fontWeight: 700 }}>
                    election printing materials
                  </Link>.
                </p>
                <div className="about-visual-cta-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setOpen(true)}
                  >
                    Contact Us <ArrowRight size={18} />
                  </button>
                  <Link href="/services" className="btn-secondary">
                    Explore Services
                  </Link>
                </div>
              </div>

              <div className="about-visual-cta-media">
                <img
                  src="/aboutcta.png"
                  alt="Clearby Political campaign strategy hub connecting outreach, digital channels, and field operations"
                  className="about-visual-cta-img"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <ModalForm open={open} onClose={() => setOpen(false)} />
      <BackToTop />
    </>
  );
}