import { createHash } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { Resend } from 'resend';

const AUTHORISED_RECIPIENT = 'terra72n@gmail.com';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  interest?: string;
  comments?: string;
  verify?: string;
  website?: string; // honeypot
  sourceUrl?: string;
  sourceLabel?: string;
  submittedAt?: string;
}

// Simple per-IP in-memory rate limiter (5 requests / 10 minutes per runtime instance)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

// Duplicate submission guard (prevents identical rapid retries within 2 minutes)
const DEDUPE_WINDOW_MS = 2 * 60 * 1000;
const recentSubmissions = new Map<string, number>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  bucket.count += 1;
  return true;
}

function buildSubmissionKey(email: string, phoneDigits: string, comments: string): string {
  return createHash('sha256')
    .update(`${email.toLowerCase()}|${phoneDigits}|${comments.trim().toLowerCase()}`)
    .digest('hex');
}

function isDuplicateSubmission(key: string): boolean {
  const now = Date.now();
  for (const [k, expiresAt] of recentSubmissions.entries()) {
    if (now > expiresAt) {
      recentSubmissions.delete(k);
    }
  }
  const existingExpiry = recentSubmissions.get(key);
  return typeof existingExpiry === 'number' && now <= existingExpiry;
}

function recordSubmission(key: string): void {
  recentSubmissions.set(key, Date.now() + DEDUPE_WINDOW_MS);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatIstTimestamp(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'Asia/Kolkata',
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      delivered: true,
      message: 'Thank you. Your enquiry has been received.',
    });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const phoneDigits = phone.replace(/\D/g, '');
  const subjectInput = (body.subject || 'New Project Consultation').trim();
  const interest = (body.interest || 'General Architecture / Interiors / PMC').trim();
  const comments = (body.comments || '').trim();
  const verify = (body.verify || '').trim();
  const sourceUrl =
    (body.sourceUrl || request.headers.get('referer') || 'https://terra72.in').trim().slice(0, 500);
  const sourceLabel = (body.sourceLabel || 'Website Enquiry Form').trim().slice(0, 120);
  const serverNow = new Date();
  const submittedAtIso =
    body.submittedAt && !Number.isNaN(Date.parse(body.submittedAt))
      ? new Date(body.submittedAt).toISOString()
      : serverNow.toISOString();
  const submittedAtIst = formatIstTimestamp(new Date(submittedAtIso));

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Please enter your full name (2–120 characters).' },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }

  if (phoneDigits.length < 8 || phoneDigits.length > 15 || !/^[+\d\s()-]{8,22}$/.test(phone)) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error: 'Please enter a valid mobile number (8–15 digits, e.g., +91 98765 43210).',
      },
      { status: 400 }
    );
  }

  if (subjectInput.length < 2 || subjectInput.length > 120) {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Please select or enter an enquiry subject.' },
      { status: 400 }
    );
  }

  if (interest.length > 160) {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Project or service of interest must be under 160 characters.' },
      { status: 400 }
    );
  }

  if (comments.length < 10 || comments.length > 4000) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error: 'Please share a brief project description (10–4000 characters).',
      },
      { status: 400 }
    );
  }

  if (verify !== '4') {
    return NextResponse.json(
      { ok: false, delivered: false, error: 'Captcha validation failed. Please enter the sum of 1 + 3.' },
      { status: 400 }
    );
  }

  const submissionKey = buildSubmissionKey(email, phoneDigits, comments);
  if (isDuplicateSubmission(submissionKey)) {
    return NextResponse.json(
      {
        ok: false,
        delivered: false,
        error:
          'A matching enquiry was already submitted moments ago. Please wait a couple of minutes before submitting again.',
      },
      { status: 409 }
    );
  }

  // Strictly enforce authorised Terra72 recipient
  const toEmail = AUTHORISED_RECIPIENT;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Terra72 Enquiries <no-reply@terra72.in>';
  const mailSubject = `[Terra72 Enquiry] ${subjectInput} — ${name}`;

  const textBody = [
    'New Customer Enquiry — Terra72.in',
    '',
    `Customer Name: ${name}`,
    `Email Address: ${email}`,
    `Mobile Number: ${phone}`,
    `Enquiry Type / Subject: ${subjectInput}`,
    `Project / Service of Interest: ${interest}`,
    `Source Entry Point: ${sourceLabel}`,
    `Source Page URL: ${sourceUrl}`,
    `Submitted At (IST): ${submittedAtIst}`,
    `Submitted At (UTC): ${submittedAtIso}`,
    '',
    'Message / Project Details:',
    comments,
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;color:#111827;line-height:1.5;">
      <h2 style="margin:0 0 16px;color:#0f172a;border-bottom:2px solid #d4af37;padding-bottom:8px;">
        New Customer Enquiry — Terra72.in
      </h2>
      <table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:14px;">
        <tbody>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;width:210px;">Customer Name</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Email Address</td><td style="padding:8px 10px;border:1px solid #e5e7eb;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Mobile Number</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(phone)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Enquiry Subject / Type</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(subjectInput)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Project / Service of Interest</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(interest)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Source Entry Point</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(sourceLabel)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Source Page URL</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(sourceUrl)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Submission Time (IST)</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(submittedAtIst)}</td></tr>
          <tr><td style="padding:8px 10px;border:1px solid #e5e7eb;font-weight:bold;">Submission Time (UTC)</td><td style="padding:8px 10px;border:1px solid #e5e7eb;">${escapeHtml(submittedAtIso)}</td></tr>
        </tbody>
      </table>
      <div style="padding:12px 14px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:6px;">
        <p style="margin:0 0 6px;font-weight:bold;">Message / Project Details:</p>
        <p style="margin:0;">${escapeHtml(comments).replace(/\n/g, '<br/>')}</p>
      </div>
    </div>
  `;

  // 1. Official Resend SDK delivery (if RESEND_API_KEY is configured)
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const { data, error } = await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: email,
        subject: mailSubject,
        text: textBody,
        html: htmlBody,
      });

      if (error || !data?.id) {
        console.error('Resend SDK delivery failed:', error ?? 'Missing message ID');
        return NextResponse.json(
          {
            ok: false,
            delivered: false,
            deliveredVia: 'resend',
            error: `Email delivery failed. Please email ${AUTHORISED_RECIPIENT} or call +91 93443 38841 directly.`,
          },
          { status: 502 }
        );
      }

      recordSubmission(submissionKey);
      return NextResponse.json({
        ok: true,
        delivered: true,
        deliveredVia: 'resend',
        messageId: data.id,
        recipient: toEmail,
        message: 'Thank you! Your enquiry has been sent to the Terra72 team.',
      });
    } catch (err) {
      console.error('Resend SDK unexpected error:', err);
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          deliveredVia: 'resend',
          error: `Unable to reach email service. Please email ${AUTHORISED_RECIPIENT} or call +91 93443 38841 directly.`,
        },
        { status: 502 }
      );
    }
  }

  // 2. Nodemailer SMTP delivery (if SMTP_HOST / SMTP_USER / SMTP_PASS are configured)
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== 'false',
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: process.env.CONTACT_FROM_EMAIL || smtpUser,
        to: toEmail,
        replyTo: email,
        subject: mailSubject,
        text: textBody,
        html: htmlBody,
      });

      recordSubmission(submissionKey);
      return NextResponse.json({
        ok: true,
        delivered: true,
        deliveredVia: 'smtp',
        recipient: toEmail,
        message: 'Thank you! Your enquiry has been sent to the Terra72 team.',
      });
    } catch (err) {
      console.error('SMTP delivery failed:', err);
      return NextResponse.json(
        {
          ok: false,
          delivered: false,
          error: `Email delivery failed. Please email ${AUTHORISED_RECIPIENT} or call +91 93443 38841 directly.`,
        },
        { status: 502 }
      );
    }
  }

  // 3. No mail provider configured — fail explicitly rather than fabricating success
  console.error('[Terra72 Contact Enquiry - Mail Provider Not Configured]', {
    recipient: toEmail,
    subject: subjectInput,
    interest,
    sourceLabel,
    sourceUrl,
    submittedAtIso,
  });

  return NextResponse.json(
    {
      ok: false,
      delivered: false,
      deliveredVia: 'unconfigured',
      error: `We could not deliver your enquiry automatically because email transport credentials are not configured on this server. Please email ${AUTHORISED_RECIPIENT} or call +91 93443 38841 directly.`,
    },
    { status: 503 }
  );
}
