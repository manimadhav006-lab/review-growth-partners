import { handleCertificates } from './certificates';
import { createCloudCertificates, type CertD1 } from './certificates-cloud';
interface Env {
  CERTIFICATES_DB?: CertD1; CERT_ADMIN_PASSWORD?: string; CERT_SIGNING_KEY?: string; CERT_RATE_LIMITER?: { limit(input: {key:string}): Promise<{success:boolean}> };
  ASSETS: { fetch(request: Request): Promise<Response> };
  ENQUIRY_RATE_LIMITER: { limit(input: { key: string }): Promise<{ success: boolean }> };
  RESEND_API_KEY?: string;
  ENQUIRY_FROM_EMAIL?: string;
  ENQUIRY_TO_EMAIL?: string;
}

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
});
const clean = (value: unknown, max: number) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const configured = (env: Env) => Boolean(env.RESEND_API_KEY && env.ENQUIRY_FROM_EMAIL && env.ENQUIRY_TO_EMAIL);

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Missing body');
  const decoder = new TextDecoder();
  let bytes = 0, body = '';
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 32768) { await reader.cancel(); throw new Error('Body too large'); }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } finally { reader.releaseLock(); }
  const result = JSON.parse(body);
  if (!result || Array.isArray(result) || typeof result !== 'object') throw new Error('Invalid body');
  return result;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/certificates/')) {
      if (!env.CERTIFICATES_DB || !env.CERT_RATE_LIMITER) return json({error:'Certificate service is not configured.'},503);
      return handleCertificates(request, {store:createCloudCertificates(env.CERTIFICATES_DB),password:env.CERT_ADMIN_PASSWORD,signingKey:env.CERT_SIGNING_KEY,rate:async key=>(await env.CERT_RATE_LIMITER!.limit({key})).success});
    }
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    if (url.pathname === '/api/health' && request.method === 'GET') {
      return json({ ok: true, service: 'Review Growth Partners API', emailProviderConfigured: configured(env) });
    }
    if (url.pathname !== '/api/enquiries') return json({ error: 'Not found.' }, 404);
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);
    if (request.headers.get('Origin') && request.headers.get('Origin') !== url.origin) return json({ error: 'Forbidden.' }, 403);
    if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) return json({ error: 'Invalid content type.' }, 415);
    try {
      const rate = await env.ENQUIRY_RATE_LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') || 'unknown' });
      if (!rate.success) return json({ error: 'Too many requests. Please try again in a minute.' }, 429);
      let body: Record<string, unknown>;
      try { body = await readBody(request); } catch { return json({ error: 'Invalid enquiry.' }, 400); }
      if (clean(body.websiteHoneypot, 100)) return json({ ok: true, id: 'received' });
      const data = {
        fullName: clean(body.fullName, 120), businessName: clean(body.businessName, 160),
        email: clean(body.email, 160), phone: clean(body.phone, 40), service: clean(body.service, 160),
        budget: clean(body.budget, 100) || 'To be discussed', timeline: clean(body.timeline, 100) || 'Flexible',
        description: clean(body.description, 3000), contactPreference: clean(body.contactPreference, 60) || 'Email',
        source: body.source === 'quote' ? 'quote' : 'contact'
      };
      const fieldErrors: Record<string, string> = {};
      if (data.fullName.length < 2) fieldErrors.fullName = 'Enter your full name.';
      if (!/^[^\s@,;<>"()]+@[^\s@,;<>"()]+\.[^\s@,;<>"()]+$/.test(data.email)) fieldErrors.email = 'Enter a valid email address.';
      if (data.phone.replace(/\D/g, '').length < 7) fieldErrors.phone = 'Enter a valid phone number.';
      if (data.service.length < 2) fieldErrors.service = 'Select a service.';
      if (data.description.length < 10) fieldErrors.description = 'Enter at least 10 characters.';
      if (body.consent !== true) fieldErrors.consent = 'Consent is required.';
      if (Object.keys(fieldErrors).length) return json({ error: 'Please review the highlighted fields.', fieldErrors }, 400);
      if (!configured(env)) return json({ error: 'Online email delivery is not configured yet. Please email reviewgrowthpartners@gmail.com directly.' }, 503);
      const lines = Object.entries(data).map(([label, value]) => label + ': ' + value).join('\n');
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(data) + ':' + Math.floor(Date.now() / 60000)));
      const key = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json', 'Idempotency-Key': 'rgp-enquiry-' + key },
        body: JSON.stringify({ from: env.ENQUIRY_FROM_EMAIL, to: [env.ENQUIRY_TO_EMAIL], reply_to: data.email, subject: 'New RGP ' + data.source + ' enquiry', text: lines }),
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) {
        console.warn('Enquiry email provider status:', response.status);
        return json({ error: 'Unable to send your enquiry right now. Please try again later or email reviewgrowthpartners@gmail.com.' }, 502);
      }
      const receipt = await response.json() as { id?: string };
      return json({ ok: true, id: receipt.id || crypto.randomUUID(), createdAt: new Date().toISOString(), emailStatus: 'accepted', message: 'Thank you! Your enquiry has been received.' }, 201);
    } catch {
      return json({ error: 'Unable to send your enquiry right now. Please try again later or email reviewgrowthpartners@gmail.com.' }, 502);
    }
  }
};


