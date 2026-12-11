import { NextResponse } from 'next/server';

const SITE_URL = 'https://www.clearbypolitical.com';

const MARKDOWN_PAGES = {
  '/': `# Clearby Political

Political Digital Marketing & Election Campaign Agency in India.

## Quick Links
- Services: ${SITE_URL}/services/
- About: ${SITE_URL}/about/
- Work: ${SITE_URL}/work/
- Clients: ${SITE_URL}/clients/
- Contact: ${SITE_URL}/contact/
- Full directory: ${SITE_URL}/llms.txt
`,
  '/contact': `# Contact Clearby Political

- **Phone:** +91 7020112146
- **Email:** contact@clearbypolitical.com
- **Office:** VJ Indilife, Sus-Pashan Road, Vardayani Society, Sutarwadi, Pashan, Pune, Maharashtra 411021, India
- **Enquiry API:** POST ${SITE_URL}/api/enquiry
`,
};

export function middleware(request) {
  const accept = request.headers.get('accept') || '';
  if (!accept.includes('text/markdown')) {
    return NextResponse.next();
  }

  const pathname = request.nextUrl.pathname.replace(/\/+$/, '') || '/';
  const body =
    MARKDOWN_PAGES[pathname] ||
    `# Clearby Political (${pathname})\n\nView the full HTML page at ${SITE_URL}${pathname}/ or read the site overview at ${SITE_URL}/llms.txt.\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};