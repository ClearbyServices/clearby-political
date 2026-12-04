'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModalForm from '../../components/ModalForm';
import BackToTop from '../../components/BackToTop';

const TERMS_SECTIONS = [
  { id: 'sec-1', label: '1. Who These Terms Cover' },
  { id: 'sec-2', label: '2. Our Services' },
  { id: 'sec-3', label: '3. Engagement and Scope' },
  { id: 'sec-4', label: '4. Client Responsibilities' },
  { id: 'sec-5', label: '5. Our Standards and Right to Refuse' },
  { id: 'sec-6', label: '6. No Guarantee of Results' },
  { id: 'sec-7', label: '7. Fees and Payment' },
  { id: 'sec-8', label: '8. Approvals, Pre-Certification and Delivery' },
  { id: 'sec-9', label: '9. Intellectual Property' },
  { id: 'sec-10', label: '10. AI-Generated and Synthetic Content' },
  { id: 'sec-11', label: '11. Confidentiality' },
  { id: 'sec-12', label: '12. Data Protection' },
  { id: 'sec-13', label: '13. Neutrality and Conflicts' },
  { id: 'sec-14', label: '14. Campaign Software and Tools' },
  { id: 'sec-15', label: '15. Website Use' },
  { id: 'sec-16', label: '16. Disclaimers' },
  { id: 'sec-17', label: '17. Limitation of Liability' },
  { id: 'sec-18', label: '18. Indemnity' },
  { id: 'sec-19', label: '19. Force Majeure' },
  { id: 'sec-20', label: '20. Term and Termination' },
  { id: 'sec-21', label: '21. Governing Law and Disputes' },
  { id: 'sec-22', label: '22. Changes to These Terms' },
  { id: 'sec-23', label: '23. General' },
  { id: 'sec-24', label: '24. Contact' },
];

export default function TermsOfServicePage() {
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
            <span className="policy-badge">Legal &amp; Engagement Terms</span>
            <h1>Terms of Service</h1>
            <p className="policy-meta">Last updated: 26 Nov 2026</p>
            <p className="policy-intro">
              These Terms of Service (&quot;Terms&quot;) apply to your use of the website [domain] (the &quot;Website&quot;) and to any services we provide to you. They form a binding agreement between you and [Legal entity name], a [company type] incorporated in India, with its registered office at [address] (&quot;Clearby Political&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;).
            </p>
            <p className="policy-intro">
              By using the Website or engaging us, you agree to these Terms. If you do not agree, please do not use the Website or our services. If you sign a separate service agreement or statement of work (&quot;SOW&quot;) with us, that document applies together with these Terms. If they conflict, the SOW prevails for that engagement.
            </p>
          </div>
        </section>

        <section className="policy-body-sec">
          <div className="wrap policy-layout">
            <aside className="policy-toc" aria-label="Terms of service sections">
              <h2>Contents</h2>
              <nav>
                <ul>
                  {TERMS_SECTIONS.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <article className="policy-article">
              <section id="sec-1" className="policy-block">
                <h2>1. Who These Terms Cover</h2>
                <ul>
                  <li>Visitors who browse the Website or send us an enquiry.</li>
                  <li>Clients: any political party, candidate, campaign committee, elected representative, organisation or individual who engages us for services.</li>
                  <li>Software users: people given access to any campaign software or tools we provide.</li>
                </ul>
              </section>

              <section id="sec-2" className="policy-block">
                <h2>2. Our Services</h2>
                <p>We provide political campaign services, which may include political advertising and strategy, election campaign management, digital political campaigns and election printing materials, as described on the Website and in each SOW. The exact scope, deliverables, timelines and fees for each engagement are set out in the SOW or written proposal you accept.</p>
                <p>We may change the descriptions of services on the Website from time to time. Descriptions on the Website are general and do not form an offer.</p>
              </section>

              <section id="sec-3" className="policy-block">
                <h2>3. Engagement and Scope</h2>
                <ul>
                  <li>An engagement begins when both parties sign or accept in writing a proposal or SOW.</li>
                  <li>Work outside the agreed scope needs written agreement and may be charged separately.</li>
                  <li>Timelines depend on you providing content, approvals, data and payments on time. Delay on your side may delay delivery.</li>
                  <li>Election dates are fixed by the authorities. If you give approval late, we cannot guarantee delivery before polling.</li>
                </ul>
              </section>

              <section id="sec-4" className="policy-block">
                <h2>4. Client Responsibilities</h2>
                <p>You agree that you will:</p>
                <ul>
                  <li>Provide accurate information and keep us informed of material changes.</li>
                  <li>Confirm your authority. You warrant that you are authorised to engage us and, for a party or candidate, to use the name, symbol, image and material you give us.</li>
                  <li>Approve content in writing. You are responsible for the content you approve for release, including its accuracy.</li>
                  <li>Comply with election law. You are responsible for compliance with the Representation of the People Act, 1951, the Model Code of Conduct, directions of the Election Commission of India or the relevant State Election Commission, and any other applicable law. This includes pre-certification of political advertisements by the Media Certification and Monitoring Committee where required, declaration of social media accounts, and recording and reporting election expenditure.</li>
                  <li>Hold the right accounts and permissions. Where platforms require advertiser verification, authorisation or disclaimers (for example, on Google or Meta), you will complete them or authorise us to do so on your behalf, and give us accurate documents.</li>
                  <li>Obtain consents for any voice, image, likeness or personal data you ask us to use.</li>
                  <li>Pay third-party costs such as media spend, platform fees, printing, venue, transport and permissions, unless the SOW says otherwise.</li>
                </ul>
                <p>We help with planning and preparation. We do not give legal advice. We recommend you take advice from your own legal adviser or election agent on compliance.</p>
              </section>

              <section id="sec-5" className="policy-block">
                <h2>5. Our Standards and Right to Refuse</h2>
                <p>We will not, and you must not ask us to:</p>
                <ul>
                  <li>Create or spread false, misleading, defamatory or hateful content</li>
                  <li>Make appeals to votes on grounds of religion, caste, community or language that the law prohibits</li>
                  <li>Offer or arrange money, gifts, free transport of voters or other inducements for votes</li>
                  <li>Create fake accounts, bots, paid troll networks or send unsolicited bulk or automated messages in breach of platform rules</li>
                  <li>Create deepfakes or synthetic content that misleads voters, or use anyone&apos;s voice or likeness without consent</li>
                  <li>Collect, buy, scrape or misuse personal data unlawfully</li>
                  <li>Print or publish material without the printer and publisher details the law requires</li>
                </ul>
                <p>We may refuse, pause or stop any work that we reasonably believe is unlawful, unsafe, misleading or in breach of platform or election rules, without liability. Fees for work done up to that point remain payable.</p>
              </section>

              <section id="sec-6" className="policy-block">
                <h2>6. No Guarantee of Results</h2>
                <p>Elections depend on many factors that no agency controls. We do not guarantee that any candidate or party will win, that any particular number of votes, followers, views, leads or sign-ups will be achieved, or that any content will be approved by a regulator or platform. Any examples, case studies or estimates on the Website or in proposals are illustrative and do not promise a result.</p>
              </section>

              <section id="sec-7" className="policy-block">
                <h2>7. Fees and Payment</h2>
                <ul>
                  <li>Fees are stated in the SOW or proposal and are exclusive of GST and other taxes unless stated otherwise.</li>
                  <li>Unless the SOW says otherwise: [for example, X% advance on signing, balance in instalments or on delivery].</li>
                  <li>Invoices are payable within [number] days. Late payment may attract interest at [rate] per month and may lead us to suspend work.</li>
                  <li>Media spend and third-party costs are paid by you directly or advanced by us against an invoice, as agreed.</li>
                  <li>Because election campaigns run to fixed dates, fees for work already performed, booked media and printing already ordered are non-refundable. [Edit refund policy to match your practice.]</li>
                </ul>
              </section>

              <section id="sec-8" className="policy-block">
                <h2>8. Approvals, Pre-Certification and Delivery</h2>
                <p>Where political advertisements need pre-certification or permission, we may prepare and submit applications on your behalf, but approval is decided by the authorities. We are not responsible for delays, rejections or conditions imposed by any authority or platform.</p>
              </section>

              <section id="sec-9" className="policy-block">
                <h2>9. Intellectual Property</h2>
                <ul>
                  <li><strong>Your materials.</strong> You keep ownership of the names, symbols, photographs, text and data you give us. You give us a licence to use them solely to provide the services.</li>
                  <li><strong>Our deliverables.</strong> On full payment, you receive [ownership / an exclusive, perpetual licence] of the final creative deliverables made specifically for you, such as designs, videos, songs, scripts and printed material, subject to this section. [Choose one; confirm with your lawyer.]</li>
                  <li><strong>Our tools.</strong> We keep ownership of our pre-existing methods, templates, software, processes and know-how, and of any tools we provide. We license them to you only as described in the SOW.</li>
                  <li><strong>Third-party material.</strong> Stock, fonts, music, software and platform content remain subject to their own licences. We will tell you of any restrictions we know about.</li>
                  <li><strong>Portfolio use.</strong> We will not name you as a client or publish your campaign as a case study without your written consent.</li>
                </ul>
              </section>

              <section id="sec-10" className="policy-block">
                <h2>10. AI-Generated and Synthetic Content</h2>
                <p>Where we use AI tools for any deliverable, we aim to label it as the Election Commission&apos;s advisories require and to keep records. You agree to keep labels in place when you publish the content, not to remove or obscure them and not to use deliverables to mislead voters. Voice or likeness cloning is only done with the written consent of the person concerned.</p>
              </section>

              <section id="sec-11" className="policy-block">
                <h2>11. Confidentiality</h2>
                <p>Both parties will keep the other&apos;s confidential information private and use it only for the engagement. This covers strategy, research, voter and survey data, budgets, drafts and unreleased material. It does not cover information that is public, already known to the recipient, independently developed or required to be disclosed by law or by a court or authority. Obligations continue for [number] years after the engagement ends.</p>
              </section>

              <section id="sec-12" className="policy-block">
                <h2>12. Data Protection</h2>
                <p>We handle personal data as described in our <Link href="/privacy-policy">Privacy Policy</Link>. For campaign data you give us (for example voter lists, volunteer details and survey data), you are responsible for having a lawful basis and consents to share it with us, and we process it on your instructions and for the campaign only.</p>
              </section>

              <section id="sec-13" className="policy-block">
                <h2>13. Neutrality and Conflicts</h2>
                <p>We are a non-partisan service provider. [State Clearby&apos;s policy on competing clients here. For example: &quot;We do not work for competing candidates in the same constituency during the same election.&quot;] We do not use one client&apos;s confidential information for another.</p>
              </section>

              <section id="sec-14" className="policy-block">
                <h2>14. Campaign Software and Tools</h2>
                <p>If we give you access to campaign software:</p>
                <ul>
                  <li>Access is personal and non-transferable, and for your campaign only.</li>
                  <li>You must keep login details secure and are responsible for activity under your accounts.</li>
                  <li>You must not copy, resell, reverse engineer or misuse the software or its data, or load unlawfully obtained data into it.</li>
                  <li>We may suspend access for security reasons or breach of these Terms.</li>
                  <li>On termination, we will [return or delete] your data as agreed.</li>
                </ul>
              </section>

              <section id="sec-15" className="policy-block">
                <h2>15. Website Use</h2>
                <p>You agree not to misuse the Website, attempt unauthorised access, introduce harmful code, scrape it in bulk or use it for unlawful purposes. Content on the Website, including text, design and logos, belongs to us or our licensors. You may view and share it for personal and business information, but not copy or republish it as your own.</p>
              </section>

              <section id="sec-16" className="policy-block">
                <h2>16. Disclaimers</h2>
                <p>The Website and our materials are provided for general information. Rules for political campaigning change often. Nothing on the Website is legal advice. To the extent the law allows, we disclaim implied warranties, including those of fitness for a particular purpose.</p>
              </section>

              <section id="sec-17" className="policy-block">
                <h2>17. Limitation of Liability</h2>
                <p>To the extent permitted by law:</p>
                <ul>
                  <li>We are not liable for indirect, incidental or consequential loss, or for loss of votes, an election, reputation, profit or opportunity.</li>
                  <li>Our total liability for any claim arising from an engagement is limited to the fees you paid us for the services giving rise to the claim in the [three] months before the claim. [Confirm figure with your lawyer.]</li>
                  <li>Nothing in these Terms limits liability that cannot lawfully be limited.</li>
                </ul>
              </section>

              <section id="sec-18" className="policy-block">
                <h2>18. Indemnity</h2>
                <p>You agree to indemnify us against claims, losses and costs arising from content, data or instructions you provide, your breach of these Terms or applicable law, or your use of deliverables in breach of law. [Review scope with your lawyer.]</p>
              </section>

              <section id="sec-19" className="policy-block">
                <h2>19. Force Majeure</h2>
                <p>Neither party is liable for delay or failure caused by events beyond reasonable control, including election postponement or cancellation, orders of the Election Commission or other authorities, internet or platform outages, natural disasters, strikes, curfews and civil disturbance. Where possible, the affected party will tell the other promptly.</p>
              </section>

              <section id="sec-20" className="policy-block">
                <h2>20. Term and Termination</h2>
                <ul>
                  <li>An engagement continues until the end date in the SOW, or the day after polling and counting where none is stated.</li>
                  <li>Either party may end an engagement with [number] days&apos; written notice. Either party may end it immediately for material breach that is not fixed within [number] days of notice.</li>
                  <li>On termination, you pay for work done, bookings made and costs committed up to that date.</li>
                  <li>Sections that by nature should continue (payment, IP, confidentiality, liability, indemnity, disputes) survive.</li>
                </ul>
              </section>

              <section id="sec-21" className="policy-block">
                <h2>21. Governing Law and Disputes</h2>
                <p>These Terms are governed by the laws of India. The parties will first try to resolve disputes through good-faith discussion for [number] days. If not resolved, disputes will be referred to arbitration under the Arbitration and Conciliation Act, 1996, before [a sole arbitrator] appointed [by mutual agreement]. The seat and venue will be [city], and the language will be English. Subject to this, the courts at [city] have exclusive jurisdiction. [Confirm with your lawyer.]</p>
              </section>

              <section id="sec-22" className="policy-block">
                <h2>22. Changes to These Terms</h2>
                <p>We may update these Terms from time to time. The &quot;Last updated&quot; date shows the latest version. If you have an active engagement, changes apply to it only if you agree in writing, except where required by law.</p>
              </section>

              <section id="sec-23" className="policy-block">
                <h2>23. General</h2>
                <ul>
                  <li><strong>Entire agreement.</strong> These Terms, the SOW and the Privacy Policy are the full agreement on their subjects.</li>
                  <li><strong>Severability.</strong> If any part is held unenforceable, the rest continues.</li>
                  <li><strong>No waiver.</strong> Delay in enforcing a right is not a waiver.</li>
                  <li><strong>Assignment.</strong> You may not assign your rights without our written consent.</li>
                  <li><strong>Notices.</strong> Notices to us go to [email] and [address]. Notices to you go to the contact details in the SOW.</li>
                </ul>
              </section>

              <section id="sec-24" className="policy-block">
                <h2>24. Contact</h2>
                <p>[Legal entity name] [Registered address] [GSTIN / CIN, if you wish to include] Email: [email] Phone: [phone]</p>
                <p>Questions about these Terms? <Link href="/contact">Visit our contact page.</Link></p>
              </section>
            </article>
          </div>
        </section>
      </main>

      <Footer />
      <ModalForm open={open} onClose={() => setOpen(false)} />
      <BackToTop />
    </>
  );
}