import { getSupabaseServerClient } from '../lib/supabase';

const SITE_URL = 'https://www.clearbypolitical.com';

const STATIC_ROUTES = [
  '/',
  '/about/',
  '/services/',
  '/work/',
  '/clients/',
  '/contact/',
  '/privacy-policy/',
  '/terms/',
];

export default async function sitemap() {
  const now = new Date();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route === '/services/' ? 0.9 : 0.7,
  }));

  const supabase = getSupabaseServerClient();
  if (!supabase) return staticEntries;

  const { data: rows } = await supabase
    .from('services')
    .select('slug, page_type, updated_at')
    .order('sort_order', { ascending: true });

  const dynamicEntries = (rows || [])
    .filter((row) => row?.slug)
    .map((row) => ({
      url: `${SITE_URL}/services/${row.slug}/`,
      lastModified: row.updated_at ? new Date(row.updated_at) : now,
      changeFrequency: 'weekly',
      priority: row.page_type === 'category' ? 0.85 : 0.8,
    }));

  return [...staticEntries, ...dynamicEntries];
}