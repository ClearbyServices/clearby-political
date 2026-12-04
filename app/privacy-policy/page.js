'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ModalForm from '../../components/ModalForm';
import BackToTop from '../../components/BackToTop';

const POLICY_SECTIONS = [
  { id: 'sec-1', label: '1. Two Kinds of Data We Handle' },
  { id: 'sec-2', label: '2. What We Collect' },
  { id: 'sec-3', label: '3. How We Collect It' },
  { id: 'sec-4', label: '4. Why We Use Data' },
  { id: 'sec-5', label: '5. Basis for Processing' },
  { id: 'sec-6', label: '6. Cookies and Analytics' },
  { id: 'sec-7', label: '7. Who We Share Data With' },
  { id: 'sec-8', label: '8. Transfers Outside India' },
  { id: 'sec-9', label: '9. How Long We Keep Data' },
  { id: 'sec-10', label: '10. How We Protect Data' },
  { id: 'sec-11', label: '11. Your Rights' },
  { id: 'sec-12', label: '12. Children' },
  { id: 'sec-13', label: '13. Voter and Survey Data: Our Commitments' },
  { id: 'sec-14', label: '14. Marketing Communications' },
  { id: 'sec-15', label: '15. Links to Other Sites' },
  { id: 'sec-16', label: '16. Changes to This Policy' },
  { id: 'sec-17', label: '17. Grievance Officer and Contact' },
];

export default function PrivacyPolicyPage() {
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
            <span className="policy-badge">Legal &amp; Data Protection</span>
            <h1>Privacy Policy</h1>
            <p className="policy-meta">Last updated: 26 Nov 2026</p>
            <p className="policy-intro">
              At Clearby Political, we respect your privacy. This policy explains what personal data we collect, why we collect it, how we use and protect it, and what choices and rights you have.
            </p>
            <p className="policy-intro">
              We aim to follow the Digital Personal Data Protection Act, 2023 and the rules under it as they come into force, together with the Information Technology Act, 2000 and rules made under it where they apply. Please read this policy together with our <Link href="/terms">Terms of Service</Link>.
            </p>
          </div>
        </section>

        <section className="policy-body-sec">
          <div className="wrap policy-layout">
            <aside className="policy-toc" aria-label="Privacy policy sections">
              <h2>Contents</h2>
              <nav>
                <ul>
                  {POLICY_SECTIONS.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <article className="policy-article">
              <section id="sec-1" className="policy-block">
                <h2>1. Two Kinds of Data We Handle</h2>
                <p>Our work involves two different roles. We explain them because they affect who is responsible for your data.</p>
                <p><strong>A. Our own data (we decide why and how it is used).</strong> This is data about visitors to our Website, people who contact us, prospective and current clients, job applicants and business contacts. For this data, we are the party that decides the purposes and means of processing (a &quot;Data Fiduciary&quot; under the Digital Personal Data Protection Act).</p>
                <p><strong>B. Campaign data (our client decides why it is used).</strong> This is data we handle on behalf of a political party, candidate or campaign team, such as voter lists, survey responses, volunteer and worker details, supporter sign-ups and grievance records. For this data, the client decides the purpose, and we act as a service provider (a &quot;Data Processor&quot;) on the client&apos;s written instructions. If you are a voter, survey respondent or volunteer, the party or candidate who asked us to process your data is mainly responsible for it. You may also write to us, and we will pass your request to them where appropriate.</p>
              </section>

              <section id="sec-2" className="policy-block">
                <h2>2. What We Collect</h2>
                <h3>From website visitors and enquiries</h3>
                <ul>
                  <li>Contact details you give us: name, email, phone number, organisation, constituency and message</li>
                  <li>Enquiry details: election date, services of interest, budget range</li>
                  <li>Technical data: IP address, browser type, device, pages visited, referring page and time of visit, collected through cookies and similar tools</li>
                  <li>Communications: emails, calls and messages you exchange with us</li>
                </ul>

                <h3>From clients</h3>
                <ul>
                  <li>Business and billing details: legal name, address, GSTIN, PAN, authorised signatories, payment records</li>
                  <li>Campaign materials: names, symbols, photographs, speeches, scripts and other content you give us</li>
                  <li>Account access details needed to run ads or pages for you, held securely and only as long as needed</li>
                </ul>

                <h3>Campaign data we process for clients</h3>
                <p>Depending on the service, this may include:</p>
                <ul>
                  <li>Electoral roll data: name, part and serial number, polling station, address</li>
                  <li>Survey responses: answers to questions on issues, candidates and media habits, with or without identifying details</li>
                  <li>Volunteer and worker details: name, phone number, area and role</li>
                  <li>Supporter and community data: phone numbers or social handles given by people who joined a network voluntarily</li>
                  <li>Field notes and grievance logs: issues voters raised during visits</li>
                </ul>
                <p>We do not knowingly collect special or sensitive information beyond what a client lawfully instructs us to handle for a campaign. We do not ask people to reveal how they actually voted.</p>
              </section>

              <section id="sec-3" className="policy-block">
                <h2>3. How We Collect It</h2>
                <ul>
                  <li>Directly from you through forms, calls, emails and meetings</li>
                  <li>Automatically through cookies and analytics on the Website</li>
                  <li>From clients, who provide campaign data</li>
                  <li>Through field teams and surveyors, who collect survey and sign-up data on a client&apos;s behalf, with information on who is asking and why</li>
                </ul>
              </section>

              <section id="sec-4" className="policy-block">
                <h2>4. Why We Use Data</h2>
                <h3>Our own data</h3>
                <ul>
                  <li>To respond to enquiries and prepare proposals</li>
                  <li>To provide services, manage contracts and process payments</li>
                  <li>To communicate about our services, including relevant updates (you can opt out at any time)</li>
                  <li>To keep our Website secure and improve it</li>
                  <li>To meet legal, tax and regulatory duties</li>
                  <li>To protect our rights and resolve disputes</li>
                </ul>

                <h3>Campaign data</h3>
                <p>Only to provide the services the client has instructed, for example to organise booth work, run surveys, print voter slips or report on a campaign. We do not use campaign data for our own marketing or for any other client.</p>
              </section>

              <section id="sec-5" className="policy-block">
                <h2>5. Basis for Processing</h2>
                <p>We process personal data based on your consent (for example when you submit a form or sign up), and for certain legitimate uses permitted by law, such as performing a contract, complying with legal obligations, responding to a request you made or protecting security. You can withdraw consent at any time as explained below. Withdrawal does not affect processing done before it.</p>
              </section>

              <section id="sec-6" className="policy-block">
                <h2>6. Cookies and Analytics</h2>
                <p>Our Website uses cookies and similar technologies to make the site work, understand how it is used and improve it. These may include Google Analytics and Google Tag Manager. Where required, we ask for your consent for non-essential cookies. You can change cookie settings in your browser at any time. Blocking some cookies may affect how the Website works.</p>
              </section>

              <section id="sec-7" className="policy-block">
                <h2>7. Who We Share Data With</h2>
                <p>We do not sell personal data. We share data only as needed:</p>
                <ul>
                  <li>Clients, for campaign data collected on their behalf</li>
                  <li>Service providers who help us run our business, such as hosting, cloud storage, email, analytics, payment, printing, courier and software vendors, under written terms that require them to protect the data</li>
                  <li>Advertising and communication platforms (for example Google or Meta), only on a client&apos;s instruction and in line with platform and election rules</li>
                  <li>Professional advisers, such as lawyers, auditors and insurers</li>
                  <li>Authorities, where required by law, court order or an Election Commission direction, or to protect rights and safety</li>
                  <li>Business successors, if we merge or are acquired, with notice where required</li>
                </ul>
              </section>

              <section id="sec-8" className="policy-block">
                <h2>8. Transfers Outside India</h2>
                <p>Some of our hosting, cloud database, analytics or email service providers may store or process data outside India. Where this happens, we take steps to protect the data and comply with the transfer rules under Indian law that apply at the time.</p>
              </section>

              <section id="sec-9" className="policy-block">
                <h2>9. How Long We Keep Data</h2>
                <p>We keep personal data only as long as needed for the purpose it was collected, or as the law requires.</p>
                <div className="policy-table-wrap">
                  <table className="policy-table">
                    <thead>
                      <tr>
                        <th>Data</th>
                        <th>Typical retention</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Website enquiries</td>
                        <td>Up to 24 months</td>
                      </tr>
                      <tr>
                        <td>Client contracts and invoices</td>
                        <td>8 years, for tax and legal compliance</td>
                      </tr>
                      <tr>
                        <td>Campaign data</td>
                        <td>Until the client ends the engagement, then returned or deleted within 30 to 60 days unless the law requires longer</td>
                      </tr>
                      <tr>
                        <td>Analytics data</td>
                        <td>As configured in our analytics tools (typically up to 14 months)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section id="sec-10" className="policy-block">
                <h2>10. How We Protect Data</h2>
                <p>We use reasonable technical and organisational safeguards, including role-based access controls, encryption in transit and at rest, secure cloud hosting, multi-factor authentication, staff confidentiality agreements, regular backups and secure deletion. Field teams and volunteers working with campaign data are instructed to keep it confidential and to use only approved tools. No system is completely secure, and we cannot guarantee absolute security.</p>
                <p>If a personal data breach occurs that affects you, we will notify you and the authorities as the law requires.</p>
              </section>

              <section id="sec-11" className="policy-block">
                <h2>11. Your Rights</h2>
                <p>Subject to applicable law, you can:</p>
                <ul>
                  <li>Ask for information about the personal data we hold and how it is processed</li>
                  <li>Ask us to correct or complete inaccurate or incomplete data</li>
                  <li>Ask us to erase data that is no longer needed or that you have withdrawn consent for</li>
                  <li>Withdraw consent at any time</li>
                  <li>Seek grievance redressal from us, and if unresolved, from the Data Protection Board of India</li>
                  <li>Nominate another person to exercise your rights if you die or become incapacitated</li>
                </ul>
                <p>To exercise a right, write to us at the address below. We may ask you to verify your identity. For campaign data, we may refer your request to the party or candidate who instructed us.</p>
              </section>

              <section id="sec-12" className="policy-block">
                <h2>12. Children</h2>
                <p>Our services are for adults and organisations. We do not knowingly collect personal data of anyone under 18 through the Website. If you believe a child has given us data, please contact us and we will take steps to delete it. Campaign work does not target children.</p>
              </section>

              <section id="sec-13" className="policy-block">
                <h2>13. Voter and Survey Data: Our Commitments</h2>
                <p>Because political data needs extra care, we commit to the following for campaign data:</p>
                <ul>
                  <li>We use it only for the client campaign it belongs to.</li>
                  <li>We do not sell, trade or share it with other clients.</li>
                  <li>We do not buy, scrape or build lists of phone numbers without consent.</li>
                  <li>We tell survey respondents who is asking and why, and keep answers separate from identifying details where possible.</li>
                  <li>We limit access to people who need it, and keep a log of access.</li>
                  <li>We do not use data to pressure, threaten or harass anyone.</li>
                  <li>We delete or return it when the engagement ends.</li>
                </ul>
              </section>

              <section id="sec-14" className="policy-block">
                <h2>14. Marketing Communications</h2>
                <p>If you give us your contact details, we may send you information about our services. You can opt out by using the unsubscribe link, replying &quot;stop&quot; or writing to us. We do not use campaign data for our own marketing.</p>
              </section>

              <section id="sec-15" className="policy-block">
                <h2>15. Links to Other Sites</h2>
                <p>Our Website may link to other sites. We are not responsible for their privacy practices. Please read their policies.</p>
              </section>

              <section id="sec-16" className="policy-block">
                <h2>16. Changes to This Policy</h2>
                <p>We may update this policy as our practices or the law change. The &quot;Last updated&quot; date shows the latest version. We will give notice of material changes where required.</p>
              </section>

              <section id="sec-17" className="policy-block">
                <h2>17. Grievance Officer and Contact</h2>
                <p>For questions, requests or complaints about personal data, please contact our Grievance Officer:</p>
                <ul>
                  <li><strong>Name:</strong> Milind Darekar</li>
                  <li><strong>Designation:</strong> CEO, Clearby Political</li>
                  <li><strong>Address:</strong> VJ Indilife, Sus-Pashan Road, Vardayani Society, Sutarwadi, Pashan, Pune, Maharashtra 411021, India</li>
                  <li><strong>Email:</strong> <a href="mailto:contact@clearbypolitical.com">contact@clearbypolitical.com</a></li>
                  <li><strong>Phone:</strong> <a href="tel:+917020112146">+91-7020112146</a></li>
                  <li><strong>Response time:</strong> We aim to acknowledge requests within 7 days and respond within 30 days.</li>
                </ul>
                <p>
                  You can also reach us through our <Link href="/contact">contact page</Link>.
                </p>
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