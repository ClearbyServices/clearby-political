import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, ArrowRight, Check, Clock, Sparkles } from 'lucide-react';
import { getSupabaseServerClient } from '../../../lib/supabase';
import ServicePageShell from '../../../components/ServicePageShell';
import ServiceEnquiryForm from '../../../components/ServiceEnquiryForm';
import FaqAccordion from '../../../components/FaqAccordion';

export const revalidate = 3600; // re-read the database at most once an hour

const SITE_URL = 'https://www.clearbypolitical.com';

// The canonical_url values in the database use the final public paths
// (/political-advertising/strategy/ ...). This site currently serves pages at
// /services/[slug]. Keep this false until those routes exist, otherwise the
// canonical tag would point Google at URLs that return 404.
const USE_DB_CANONICAL = false;

/* ---------------------------------------------------------------- data --- */

const getPageData = cache(async (rawSlug) => {
  const slug = decodeURIComponent(rawSlug || '').trim();
  const supabase = getSupabaseServerClient();
  if (!supabase || !slug) return null;

  // One table: a row is either a category page or a service page.
  const { data: page, error } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) console.error('services lookup failed:', slug, error.message);
  if (!page) return null;

  // Category page: list the services in that category.
  if (page.page_type === 'category') {
    const { data: children } = await supabase
      .from('services')
      .select('slug, name, short_description, sort_order')
      .eq('page_type', 'service')
      .eq('category', page.category)
      .order('sort_order', { ascending: true });

    return { page, category: null, children: children || [], related: [] };
  }

  // Service page: its category row (for the breadcrumb) and related services.
  const relatedSlugs = Array.isArray(page.related_services) ? page.related_services : [];

  const [catRes, relRes] = await Promise.all([
    supabase
      .from('services')
      .select('slug, name, breadcrumb_label, canonical_url')
      .eq('page_type', 'category')
      .eq('category', page.category)
      .maybeSingle(),
    relatedSlugs.length > 0
      ? supabase
          .from('services')
          .select('slug, name, short_description')
          .in('slug', relatedSlugs)
      : Promise.resolve({ data: [] }),
  ]);

  // keep the order stored in related_services
  const order = new Map(relatedSlugs.map((s, i) => [s, i]));
  const related = (relRes.data || []).sort((a, b) => order.get(a.slug) - order.get(b.slug));

  return { page, category: catRes.data || null, children: [], related };
});

/* ------------------------------------------------------------- helpers --- */

const hrefFor = (slug) => `/services/${slug}`;

const pageUrl = (row) =>
  USE_DB_CANONICAL && row.canonical_url ? row.canonical_url : `${SITE_URL}${hrefFor(row.slug)}`;

const paragraphs = (text) =>
  (text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

function buildSchemas(page, category, faqs) {
  const url = pageUrl(page);
  const isCategory = page.page_type === 'category';

  const crumbs = [
    { name: 'Home', url: `${SITE_URL}/` },
    { name: 'Services', url: `${SITE_URL}/services` },
  ];
  if (!isCategory && category) {
    crumbs.push({ name: category.breadcrumb_label || category.name, url: pageUrl(category) });
  }
  crumbs.push({ name: page.breadcrumb_label || page.name, url });

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };

  const main = {
    '@context': 'https://schema.org',
    '@type': page.schema_type || (isCategory ? 'CollectionPage' : 'Service'),
    name: page.intro_title || page.name,
    description: page.meta_description || page.short_description || undefined,
    url,
    provider: { '@type': 'Organization', name: 'Clearby Political', url: SITE_URL },
    areaServed: { '@type': 'Country', name: 'India' },
    dateModified: page.updated_at || undefined,
    ...(page.schema_json && typeof page.schema_json === 'object' ? page.schema_json : {}),
  };

  const out = [breadcrumb, main];

  if (faqs.length > 0) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    });
  }
  return out;
}

/* ------------------------------------------------------------ metadata --- */

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getPageData(slug);
  if (!data) return { title: 'Page Not Found | Clearby Political' };

  const { page } = data;
  const title = page.meta_title || page.intro_title || `${page.name} | Clearby Political`;
  const description = page.meta_description || page.short_description || undefined;
  const url = pageUrl(page);
  const images = page.og_image ? [{ url: page.og_image }] : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: page.og_title || title,
      description: page.og_description || description,
      url,
      siteName: 'Clearby Political',
      type: page.og_type || 'website',
      images,
    },
    twitter: {
      card: page.twitter_card || 'summary_large_image',
      title: page.og_title || title,
      description: page.og_description || description,
      images: page.og_image ? [page.og_image] : undefined,
    },
  };
}

/* ---------------------------------------------------------- components --- */

function Article({ markdown }) {
  return (
    <div className="svc-article">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          table: (props) => (
            <div className="compare-table-wrap">
              <table className="compare-table" {...props} />
            </div>
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

function RelatedSection({ related }) {
  if (!related.length) return null;
  return (
    <section className="svc-related-sec">
      <div className="wrap">
        <h2>Related Campaign Services</h2>
        <div className="svc-related-grid">
          {related.map((rel) => (
            <Link key={rel.slug} href={hrefFor(rel.slug)} className="svc-related-card">
              <div>
                <h3>{rel.name}</h3>
                <p>{rel.short_description}</p>
              </div>
              <span className="svc-related-link">
                Explore service <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function BottomCtaSection({ cta, serviceName, slug }) {
  const heading = cta?.heading || `Start Your ${serviceName}`;
  const description =
    cta?.text ||
    'Tell us your goals, languages, constituency and election date. We will reply with a clear scope and timeline.';

  return (
    <section className="svc-bottom-cta-sec" id="enquiry">
      <div className="wrap">
        <div className="svc-bottom-cta-grid">
          <div className="svc-bottom-cta-copy">
            <span className="policy-badge">Get Started</span>
            <h2>{heading}</h2>
            <p>{description}</p>
          </div>
          <div className="svc-bottom-cta-form">
            <ServiceEnquiryForm serviceName={serviceName} slug={slug} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- page --- */

export default async function ServiceSlugPage({ params }) {
  const { slug } = await params;
  const data = await getPageData(slug);
  if (!data) notFound();

  const { page, category, children, related } = data;
  const isCategory = page.page_type === 'category';

  const faqs = Array.isArray(page.faqs) ? page.faqs : [];
  const formattedFaqs = faqs.map((f) => [f.question, f.answer]);
  const highlights = Array.isArray(page.content?.highlights) ? page.content.highlights : [];

  const introParas = paragraphs(page.intro_description);
  if (introParas.length === 0 && page.short_description) introParas.push(page.short_description);

  const categoryName = isCategory ? page.name : category?.name || page.category;
  const schemas = buildSchemas(page, category, faqs);

  return (
    <ServicePageShell defaultService={page.name}>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(s) }} />
      ))}

      <main id="top">
        {/* 1. Breadcrumb + intro title + intro description */}
        <section className="policy-hero">
          <div className="wrap">
            <nav className="svc-breadcrumb" aria-label="Breadcrumb">
              <Link href="/services">
                <ArrowLeft size={15} /> All Services
              </Link>
              {isCategory ? (
                <>
                  <span>/</span>
                  <span>{page.breadcrumb_label || page.name}</span>
                </>
              ) : (
                <>
                  {category && (
                    <>
                      <span>/</span>
                      <Link href={hrefFor(category.slug)}>{category.breadcrumb_label || category.name}</Link>
                    </>
                  )}
                  <span>/</span>
                  <span>{page.breadcrumb_label || page.name}</span>
                </>
              )}
            </nav>

            
            <h1>{page.intro_title || page.name}</h1>
            {introParas.map((p, i) => (
              <p key={i} className="policy-intro">{p}</p>
            ))}

            {!isCategory && (page.best_for || page.typical_start) && (
              <div className="svc-meta-pills">
                {page.best_for && (
                  <div className="svc-meta-pill">
                    <Sparkles size={16} />
                    <span><strong>Best for:</strong> {page.best_for}</span>
                  </div>
                )}
                {page.typical_start && (
                  <div className="svc-meta-pill">
                    <Clock size={16} />
                    <span><strong>Typical start:</strong> {page.typical_start}</span>
                  </div>
                )}
              </div>
            )}

            <div className="about-hero-actions">
              <a href="#enquiry" className="btn-primary">
                Book a Campaign Consultation <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* 2. Category page: its services, then the article */}
        {isCategory && (
          <section className="svc-detail-sec">
            <div className="wrap">
              <h2 style={{ fontFamily: 'var(--display)', color: 'var(--navy)', margin: '0 0 24px' }}>
                Services under {page.name}
              </h2>
              <div className="svc-related-grid">
                {children.map((svc) => (
                  <Link key={svc.slug} href={hrefFor(svc.slug)} className="svc-related-card">
                    <div>
                      <h3>{svc.name}</h3>
                      <p>{svc.short_description}</p>
                    </div>
                    <span className="svc-related-link">
                      View details <ArrowRight size={16} />
                    </span>
                  </Link>
                ))}
              </div>

              {page.body_md && (
                <div className="svc-detail-card" style={{ marginTop: '40px' }}>
                  <Article markdown={page.body_md} />
                </div>
              )}
            </div>
          </section>
        )}

        {/* 2. Service page: full-width article */}
        {!isCategory && (
          <section className="svc-detail-sec">
            <div className="wrap">
              {page.body_md ? (
                <div className="svc-detail-card">
                  <Article markdown={page.body_md} />
                </div>
              ) : (
                highlights.length > 0 && (
                  <div className="svc-detail-card">
                    <h2>How {page.name} Works</h2>
                    <ul className="svc-highlights-list">
                      {highlights.map((point, idx) => (
                        <li key={idx}>
                          <Check size={18} strokeWidth={3} color="var(--orange)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>
          </section>
        )}

        {/* 3. Related Campaign Services */}
        <RelatedSection related={related} />

        {/* 4. FAQ */}
        {formattedFaqs.length > 0 && <FaqAccordion faqs={formattedFaqs} />}

        {/* 5. Bottom CTA (Title + Description + Enquiry Form) */}
        <BottomCtaSection
          cta={page.content?.cta}
          serviceName={page.name}
          slug={page.slug}
        />
      </main>
    </ServicePageShell>
  );
}