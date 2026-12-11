import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const DEFAULT_CONTACT_EMAIL = 'contact@clearbypolitical.com';

function getServiceSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

async function sendResendAlert(payload) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || 'Clearby Political <onboarding@resend.dev>';

  if (!apiKey) {
    console.error('Missing RESEND_API_KEY');
    return { sent: false, reason: 'missing_resend_api_key' };
  }

  const subject = `New Campaign Enquiry: ${payload.name} (${payload.constituency || 'Constituency N/A'})`;
  const text = [
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    payload.email ? `Email: ${payload.email}` : null,
    `Election & Constituency: ${payload.constituency || 'Not specified'}`,
    `Service of Interest: ${payload.service || 'Not specified'}`,
    `Preferred Language: ${payload.language || 'Not specified'}`,
    `Page / Source: ${payload.sourcePath || '/'}`,
    `Message: ${payload.message || 'None provided'}`,
  ]
    .filter(Boolean)
    .join('\n');

  const emailBody = {
    from: fromEmail,
    to: [toEmail],
    subject,
    text,
    ...(payload.email ? { reply_to: payload.email } : {}),
  };

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailBody),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      console.error('Resend alert failed:', res.status, errText);
      return { sent: false, reason: errText || `resend_http_${res.status}` };
    }

    return { sent: true, reason: null };
  } catch (err) {
    console.error('Resend fetch error:', err);
    return { sent: false, reason: 'resend_network_error' };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const constituency =
      typeof body?.constituency === 'string' && body.constituency.trim()
        ? body.constituency.trim()
        : typeof body?.organisation === 'string'
        ? body.organisation.trim()
        : '';
    const service = typeof body?.service === 'string' ? body.service.trim() : '';
    const language = typeof body?.language === 'string' && body.language.trim()
      ? body.language.trim()
      : 'Marathi';
    const message =
      typeof body?.message === 'string' && body.message.trim()
        ? body.message.trim()
        : typeof body?.requirements === 'string'
        ? body.requirements.trim()
        : '';
    const sourcePath = typeof body?.sourcePath === 'string' ? body.sourcePath.trim() : '/';

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: 'Name and phone number are required.' },
        { status: 400 }
      );
    }

    const supabase = getServiceSupabase();
    if (!supabase) {
      console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
      return NextResponse.json(
        { ok: false, error: 'Supabase server credentials are not configured.' },
        { status: 500 }
      );
    }

    const { data, error } = await supabase
      .from('campaign_enquiries')
      .insert({
        name,
        phone,
        constituency: constituency || null,
        service: service || null,
        language,
        message: message || null,
        source_path: sourcePath || '/',
      })
      .select('id, created_at')
      .single();

    if (error) {
      console.error('Supabase insert error:', error);
      return NextResponse.json(
        { ok: false, error: error.message || 'Failed to save enquiry.' },
        { status: 500 }
      );
    }

    const emailStatus = await sendResendAlert({
      name,
      phone,
      email,
      constituency,
      service,
      language,
      message,
      sourcePath,
    });

    return NextResponse.json(
      {
        ok: true,
        id: data?.id,
        createdAt: data?.created_at,
        emailSent: emailStatus.sent,
        emailReason: emailStatus.reason,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Enquiry API error:', err);
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}