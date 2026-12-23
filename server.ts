import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const DEFAULT_RECIPIENT = 'reviewgrowthpartners@gmail.com';
const RESEND_ENDPOINT = 'https://api.resend.com/emails';

interface EnquiryRecord {
  id: string;
  createdAt: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  contactPreference: string;
  source: 'contact' | 'quote';
  consent: boolean;
  emailStatus: 'accepted';
  providerMessageId?: string;
}

function readEnquiries(): EnquiryRecord[] {
  try {
    if (!fs.existsSync(ENQUIRIES_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveEnquiry(record: EnquiryRecord): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const existing = readEnquiries();
  existing.unshift(record);
  fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

// Per-IP in-memory rate limiter for enquiry submissions
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
// Short duplicate-submission guard (same email + service + description within 60s)
const recentFingerprints = new Map<string, number>();

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt < now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) {
    return false;
  }
  entry.count += 1;
  return true;
}

function isDuplicateSubmission(fingerprint: string, windowMs = 60_000): boolean {
  const now = Date.now();
  for (const [k, exp] of recentFingerprints.entries()) {
    if (exp <= now) recentFingerprints.delete(k);
  }
  const existing = recentFingerprints.get(fingerprint);
  if (existing && existing > now) return true;
  recentFingerprints.set(fingerprint, now + windowMs);
  return false;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n\u0000]+/g, ' ').trim();
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\u0000/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 160) return false;
  if (/[\r\n\s,;<>"'()]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidSender(sender: string): boolean {
  if (!sender || /[\r\n\u0000]/.test(sender)) return false;
  const angleMatch = sender.match(/^[^<>"]{1,80}<([^<>]+)>$/);
  if (angleMatch) {
    return isValidEmail(angleMatch[1].trim());
  }
  return isValidEmail(sender.trim());
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getMailConfig(): { apiKey: string; from: string; to: string } | null {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const from = (process.env.ENQUIRY_FROM_EMAIL || '').trim();
  const configuredTo = (process.env.ENQUIRY_TO_EMAIL || '').trim();
  const to = configuredTo && isValidEmail(configuredTo) ? configuredTo : DEFAULT_RECIPIENT;

  if (!apiKey || !from || !isValidSender(from)) {
    return null;
  }
  return { apiKey, from, to };
}

async function sendEnquiryViaResend(
  config: { apiKey: string; from: string; to: string },
  payload: {
    id: string;
    createdAt: string;
    fullName: string;
    businessName: string;
    email: string;
    phone: string;
    service: string;
    budget: string;
    timeline: string;
    description: string;
    contactPreference: string;
    source: 'contact' | 'quote';
  }
): Promise<{ ok: true; messageId?: string } | { ok: false; status: number; reason: string }> {
  const subject = stripHeaderBreaks(
    `[RGP ${payload.source === 'quote' ? 'Quote' : 'Enquiry'}] ${payload.service} — ${payload.fullName} (${payload.id})`
  ).slice(0, 180);

  const textBody = [
    `New ${payload.source === 'quote' ? 'Quotation Request' : 'Contact Enquiry'} (${payload.id})`,
    `Received: ${payload.createdAt}`,
    '',
    `Full Name: ${payload.fullName}`,
    `Business Name: ${payload.businessName}`,
    `Email (Reply-To): ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Preferred Reply Channel: ${payload.contactPreference}`,
    `Interested Service: ${payload.service}`,
    `Scope / Budget: ${payload.budget}`,
    `Timeline: ${payload.timeline}`,
    '',
    'Project Details:',
    payload.description,
  ].join('\n');

  const rows: Array<[string, string]> = [
    ['Reference ID', payload.id],
    ['Form Source', payload.source === 'quote' ? 'Get a Quote Wizard' : 'Contact Us Form'],
    ['Submitted At', payload.createdAt],
    ['Full Name', payload.fullName],
    ['Business Name', payload.businessName],
    ['Email', payload.email],
    ['Phone', payload.phone],
    ['Preferred Channel', payload.contactPreference],
    ['Service', payload.service],
    ['Scope / Budget', payload.budget],
    ['Timeline', payload.timeline],
  ];

  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;font-weight:600;color:#0f172a;white-space:nowrap;">${escapeHtml(
          label
        )}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;color:#334155;">${escapeHtml(val)}</td></tr>`
    )
    .join('');

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <h2 style="margin:0 0 12px;color:#0f172a;">New RGP Website ${payload.source === 'quote' ? 'Quotation Request' : 'Enquiry'}</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;border:1px solid #e2e8f0;">${htmlRows}</table>
      <h3 style="margin:18px 0 8px;color:#0f172a;font-size:15px;">Project Details</h3>
      <p style="margin:0;padding:12px;background:#f4f8fc;border:1px solid #e2e8f0;border-radius:8px;white-space:pre-wrap;font-size:14px;color:#1e293b;">${escapeHtml(
        payload.description
      )}</p>
    </div>
  `.trim();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: payload.email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return { ok: false, status: response.status, reason: `Provider rejected request (HTTP ${response.status})` };
    }

    const result = (await response.json().catch(() => ({}))) as { id?: string };
    return { ok: true, messageId: typeof result.id === 'string' ? result.id : undefined };
  } catch (err) {
    const message = err instanceof Error && err.name === 'AbortError' ? 'timeout' : 'network_error';
    return { ok: false, status: 0, reason: message };
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      service: 'Review Growth Partners API',
      emailProviderConfigured: Boolean(getMailConfig()),
    });
  });

  // Enquiry & Quote submission endpoint with server-side validation, rate limit, honeypot,
  // duplicate guard, and real server-side email delivery via Resend.
  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(`enq:${ip}`, 15, 10 * 60 * 1000)) {
      res.status(429).json({
        error: 'Too many submissions from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
    // Spam honeypot field — silently accept without sending or storing if filled by bots
    if (typeof body.websiteHoneypot === 'string' && body.websiteHoneypot.trim().length > 0) {
      res.status(200).json({ ok: true, id: 'received' });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const businessName = sanitizeText(body.businessName, 160);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const service = sanitizeText(body.service, 160);
    const budget = sanitizeText(body.budget, 100) || 'To be discussed';
    const timeline = sanitizeText(body.timeline, 100) || 'Flexible';
    const description = sanitizeText(body.description, 3000);
    const contactPreference = sanitizeText(body.contactPreference, 60) || 'Email';
    const source = body.source === 'quote' ? 'quote' : 'contact';
    const consent = body.consent === true;

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
    if (!isValidEmail(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (phone.replace(/[^\d]/g, '').length < 7) fieldErrors.phone = 'Please enter a valid phone number.';
    if (service.length < 2) fieldErrors.service = 'Please select a service.';
    if (description.length < 10) {
      fieldErrors.description = 'Please share a brief description of your project (at least 10 characters).';
    }
    if (!consent) fieldErrors.consent = 'Please confirm consent so our team can contact you.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields.',
        fieldErrors,
      });
      return;
    }

    const fingerprint = crypto
      .createHash('sha256')
      .update(`${email.toLowerCase()}|${service}|${description}`)
      .digest('hex');

    if (isDuplicateSubmission(fingerprint)) {
      res.status(429).json({
        error: 'This exact enquiry was just submitted. Please wait a moment before sending again.',
      });
      return;
    }

    const mailConfig = getMailConfig();
    if (!mailConfig) {
      recentFingerprints.delete(fingerprint);
      res.status(503).json({
        error:
          'Online email delivery is not configured yet on this server. Please email reviewgrowthpartners@gmail.com directly until the mail provider is connected.',
        code: 'EMAIL_NOT_CONFIGURED',
      });
      return;
    }

    const id = `RGP-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const sendResult = await sendEnquiryViaResend(mailConfig, {
      id,
      createdAt,
      fullName,
      businessName: businessName || 'Independent / Not specified',
      email,
      phone,
      service,
      budget,
      timeline,
      description,
      contactPreference,
      source,
    });

    if (!sendResult.ok) {
      recentFingerprints.delete(fingerprint);
      console.error('Enquiry email provider delivery failed:', sendResult.reason);
      res.status(502).json({
        error:
          'Our email provider could not accept this message right now. Please retry shortly or email reviewgrowthpartners@gmail.com directly.',
        code: 'EMAIL_PROVIDER_FAILED',
      });
      return;
    }

    try {
      const record: EnquiryRecord = {
        id,
        createdAt,
        fullName,
        businessName: businessName || 'Independent / Not specified',
        email,
        phone,
        service,
        budget,
        timeline,
        description,
        contactPreference,
        source,
        consent,
        emailStatus: 'accepted',
        providerMessageId: sendResult.messageId,
      };
      saveEnquiry(record);
    } catch (err) {
      console.error('Enquiry accepted by email provider but local log write failed:', err);
    }

    res.status(201).json({
      ok: true,
      id,
      createdAt,
      emailStatus: 'accepted',
      message: 'Enquiry accepted by our email provider for delivery to Review Growth Partners.',
    });
  });

  if (isProduction) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get(/.*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Review Growth Partners server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
