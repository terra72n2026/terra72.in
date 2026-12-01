import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface ContactPayload {
  name?: string;
  email?: string;
  comments?: string;
  verify?: string;
  website?: string; // honeypot
}

// Simple per-IP in-memory rate limiter (5 requests / 10 minutes per runtime instance)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown';

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: 'Too many requests. Please wait a few minutes and try again.' },
      { status: 429 }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 });
  }

  // Honeypot spam check
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: 'Thank you. Your enquiry has been received.' });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const comments = (body.comments || '').trim();
  const verify = (body.verify || '').trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { ok: false, error: 'Please enter your full name (2–120 characters).' },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 160) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }

  if (comments.length < 10 || comments.length > 4000) {
    return NextResponse.json(
      { ok: false, error: 'Please share a brief project description (10–4000 characters).' },
      { status: 400 }
    );
  }

  if (verify !== '4') {
    return NextResponse.json(
      { ok: false, error: 'Captcha validation failed. Please enter the sum of 1 + 3.' },
      { status: 400 }
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'info@terra72.in';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Terra72 Enquiries <no-reply@terra72.in>';
  const subject = `New Project Enquiry from ${name} — Terra72.in`;
  const textBody = `New enquiry via Terra72.in\n\nName: ${name}\nEmail: ${email}\n\nProject Details:\n${comments}\n`;
  const htmlBody = `
    <h2>New Enquiry — Terra72.in</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Project Details:</strong></p>
    <p>${escapeHtml(comments).replace(/\n/g, '<br/>')}</p>
  `;

  // 1. Resend API delivery (if RESEND_API_KEY is configured)
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Resend delivery failed:', errText);
      return NextResponse.json(
        { ok: false, error: 'Email delivery failed. Please contact info@terra72.in directly.' },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      deliveredVia: 'resend',
      message: 'Thank you! Your enquiry has been sent to the Terra72 team.',
    });
  }

  // 2. Nodemailer SMTP delivery (if SMTP_HOST / SMTP_USER / SMTP_PASS are configured)
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpHost && smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number(process.env.SMTP_PORT || 465),
        secure: process.env.SMTP_SECURE !== 'false',
        auth: { user: smtpUser, pass: smtpPass },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      return NextResponse.json({
        ok: true,
        deliveredVia: 'smtp',
        message: 'Thank you! Your enquiry has been sent to the Terra72 team.',
      });
    } catch (err) {
      console.error('SMTP delivery failed:', err);
      return NextResponse.json(
        { ok: false, error: 'Email delivery failed. Please contact info@terra72.in directly.' },
        { status: 502 }
      );
    }
  }

  // 3. Fallback when no mail provider env vars are configured yet (e.g. local QA)
  console.info('[Terra72 Contact Enquiry - Mail Provider Not Configured]', {
    name,
    email,
    commentsLength: comments.length,
    ip,
  });

  return NextResponse.json({
    ok: true,
    deliveredVia: 'queued-unconfigured',
    message:
      'Thank you! Your enquiry was validated and logged. Note: configure RESEND_API_KEY or SMTP_* environment variables on Vercel to enable live email forwarding.',
  });
}
