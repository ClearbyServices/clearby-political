import { NextResponse } from 'next/server';
import {
  CONTACT,
  SERVICES,
  WORK,
  WORK_FILTERS,
  CLIENT_REVIEWS,
  PARTY_LOGOS,
} from '../data';

export { POST } from './enquiry/route';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const resource = searchParams.get('resource') || 'all';

  const payload = {
    status: 'ok',
    service: 'clearby-political-api',
    timestamp: new Date().toISOString(),
  };

  if (resource === 'services') {
    payload.services = SERVICES;
  } else if (resource === 'work') {
    payload.workFilters = WORK_FILTERS;
    payload.work = WORK;
  } else if (resource === 'clients') {
    payload.clientReviews = CLIENT_REVIEWS;
    payload.partyLogos = PARTY_LOGOS;
  } else if (resource === 'contact') {
    payload.contact = CONTACT;
  } else {
    payload.contact = CONTACT;
    payload.services = SERVICES;
    payload.workFilters = WORK_FILTERS;
    payload.work = WORK;
    payload.clientReviews = CLIENT_REVIEWS;
    payload.partyLogos = PARTY_LOGOS;
  }

  return NextResponse.json(payload, { status: 200 });
}