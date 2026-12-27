import nodemailer from 'nodemailer';

const INQUIRY_LABELS = {
  'ev-charging': 'EV Charging Installation',
  'solar-residential': 'Home Solar Solutions',
  'solar-commercial': 'Commercial Solar Projects',
  'bess': 'Battery Energy Storage Systems (BESS)',
  'dealership': 'Dealership Inquiry',
};

let cachedTransporter = null;
let cachedKey = '';

// Reuse one pooled connection between submissions so the TLS + login handshake
// (the slowest part of sending) is not repeated for every email.
function getTransporter() {
  const key = [process.env.SMTP_HOST, process.env.SMTP_PORT, process.env.SMTP_EMAIL, process.env.SMTP_PASSWORD].join('|');
  if (!cachedTransporter || key !== cachedKey) {
    cachedTransporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtpout.secureserver.net',
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      pool: true,
      maxConnections: 2,
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });
    cachedKey = key;
  }
  return cachedTransporter;
}

function escapeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>');
}

function prepareContactEmail({ name, email, inquiryType, message }) {
  const cleanName = String(name || '').trim();
  const cleanEmail = String(email || '').trim();
  const cleanMessage = String(message || '').trim();
  const inquiryLabel = INQUIRY_LABELS[inquiryType] || inquiryType || 'General Inquiry';

  if (!cleanName || !cleanEmail || !cleanMessage) {
    const error = new Error('Name, email, and message are required.');
    error.code = 'MISSING_FIELDS';
    throw error;
  }

  const smtpEmail = process.env.SMTP_EMAIL;
  const smtpPassword = process.env.SMTP_PASSWORD;

  if (!smtpEmail || !smtpPassword) {
    const error = new Error('SMTP credentials are not configured.');
    error.code = 'MISSING_SMTP_CONFIG';
    throw error;
  }

  return () => sendPreparedEmails({ cleanName, cleanEmail, cleanMessage, inquiryLabel, smtpEmail });
}

async function sendPreparedEmails({ cleanName, cleanEmail, cleanMessage, inquiryLabel, smtpEmail }) {
  const transporter = getTransporter();

  // Email to INDIGOST team (sent at the same time as the customer reply, not after it)
  const teamMail = transporter.sendMail({
    from: `"INDIGOST Website" <${smtpEmail}>`,
    to: smtpEmail,
    replyTo: cleanEmail,
    subject: `New Inquiry: ${inquiryLabel} from ${cleanName}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e0e0e0;border-radius:8px;">
        <h2 style="color:#1e1b4b;border-bottom:2px solid #10b981;padding-bottom:12px;">New Contact Inquiry</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;font-weight:bold;color:#374151;width:140px;">Name:</td><td style="padding:8px 0;color:#111827;">${escapeHtml(cleanName)}</td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#374151;">Email:</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color:#4f46e5;">${escapeHtml(cleanEmail)}</a></td></tr>
          <tr><td style="padding:8px 0;font-weight:bold;color:#374151;">Inquiry Type:</td><td style="padding:8px 0;color:#111827;">${escapeHtml(inquiryLabel)}</td></tr>
        </table>
        <div style="margin-top:16px;">
          <p style="font-weight:bold;color:#374151;margin-bottom:8px;">Message:</p>
          <div style="background:#f9fafb;padding:16px;border-radius:6px;color:#111827;line-height:1.6;">${escapeHtml(cleanMessage)}</div>
        </div>
        <p style="margin-top:20px;font-size:12px;color:#9ca3af;">This inquiry was submitted via the INDIGOST website contact form.</p>
      </div>
    `,
  });

  // Auto-reply to customer. A failed auto-reply (e.g. a mistyped customer address)
  // must not make the form report an error, because the team still gets the inquiry.
  const customerMail = transporter.sendMail({
    from: `"INDIGOST Group" <${smtpEmail}>`,
    to: cleanEmail,
    subject: `Thank you for contacting INDIGOST Group`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e0e0e0;border-radius:8px;">
        <h2 style="color:#1e1b4b;margin-top:0;">Dear ${escapeHtml(cleanName)},</h2>
        <p style="color:#374151;line-height:1.6;">Thank you for contacting INDIGOST Group. We have received your inquiry, and a member of our team will review it and get back to you <strong>shortly</strong>.</p>
        <div style="background:#f0fdf4;border-left:4px solid #10b981;padding:16px;border-radius:4px;margin:20px 0;">
          <p style="margin:0;font-weight:bold;color:#374151;">Your Inquiry Summary</p>
          <p style="margin:8px 0 0;color:#374151;"><strong>Type:</strong> ${escapeHtml(inquiryLabel)}</p>
          <p style="margin:8px 0 0;color:#374151;"><strong>Message:</strong></p>
          <p style="margin:8px 0 0;color:#374151;">${escapeHtml(cleanMessage)}</p>
        </div>
        <p style="color:#374151;line-height:1.6;">If your request is urgent, please feel free to reach us directly:</p>
        <ul style="color:#374151;line-height:2;">
          <li>Phone / WhatsApp: <strong>+92 300 9358751</strong></li>
          <li>Email: <strong>${smtpEmail}</strong></li>
        </ul>
        <p style="color:#374151;line-height:1.6;margin-bottom:0;">Kind regards,<br><strong>INDIGOST Group Team</strong></p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;">
        <p style="color:#9ca3af;font-size:12px;margin:0;">INDIGOST Group Pakistan &mdash; Leading EV Charging &amp; Solar Solutions</p>
      </div>
    `,
  });

  const [teamResult, customerResult] = await Promise.allSettled([teamMail, customerMail]);

  const summarize = (label, result) =>
    result.status === 'fulfilled'
      ? `${label}: accepted=${JSON.stringify(result.value.accepted)} rejected=${JSON.stringify(result.value.rejected)}`
      : `${label}: FAILED (${result.reason?.responseCode || result.reason?.code || 'error'} ${result.reason?.message})`;
  console.log(`[contact-email] ${summarize('team', teamResult)} | ${summarize('customer', customerResult)}`);

  if (teamResult.status === 'rejected') {
    throw teamResult.reason;
  }

  if (customerResult.status === 'rejected') {
    console.warn('Contact auto-reply could not be sent:', customerResult.reason?.message);
  }
}

/**
 * Validates the form, then starts sending in the background and returns right away.
 * The mail server itself needs about 3-4 seconds per message, so the visitor should not wait for it.
 * Returns { delivery } - a promise that never rejects; failures are logged. Hosts that stop work
 * when the response is sent (Vercel) should keep the function alive with waitUntil(delivery).
 */
export function queueContactEmail(data) {
  const deliver = prepareContactEmail(data);
  const delivery = deliver().catch((error) => {
    console.error('Contact email delivery failed:', error);
  });
  return { delivery };
}

// Waits for delivery and throws on failure (used by tests and scripts).
export async function sendContactEmail(data) {
  await prepareContactEmail(data)();
}
