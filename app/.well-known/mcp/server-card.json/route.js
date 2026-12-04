import { NextResponse } from 'next/server';

export const dynamic = 'force-static';

const SITE_URL = 'https://clearbypolitical.com';

export async function GET() {
  const serverCard = {
    name: 'clearby-political',
    version: '1.0.0',
    description:
      'Clearby Political public campaign services catalog and consultation enquiry endpoints.',
    endpoint: `${SITE_URL}/api`,
    documentation: `${SITE_URL}/llms.txt`,
    capabilities: {
      tools: true,
      resources: true,
      prompts: false,
    },
    tools: [
      {
        name: 'list_campaign_services',
        description: 'Retrieve Clearby Political services, portfolio work, clients, and contact info.',
        endpoint: `${SITE_URL}/api?resource=services`,
        method: 'GET',
      },
      {
        name: 'submit_campaign_enquiry',
        description: 'Submit a political campaign consultation enquiry.',
        endpoint: `${SITE_URL}/api/enquiry`,
        method: 'POST',
      },
    ],
  };

  return NextResponse.json(serverCard, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}