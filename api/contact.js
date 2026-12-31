// Vercel Serverless Function: POST /api/contact -> Brevo Transactional Email API
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Email service is not configured. Set BREVO_API_KEY in Vercel Environment Variables.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }

  const name = (body?.name || '').trim();
  const email = (body?.email || '').trim();
  const subject = (body?.subject || '').trim();
  const message = (body?.message || '').trim();

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ error: 'Please enter your name (2-80 characters).' });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (subject.length < 3 || subject.length > 150) {
    return res.status(400).json({ error: 'Please enter a subject (3-150 characters).' });
  }
  if (message.length < 10 || message.length > 2000) {
    return res.status(400).json({ error: 'Please enter a message (10-2000 characters).' });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'velr012006@gmail.com';
  const senderEmail = process.env.BREVO_SENDER_EMAIL || toEmail;
  const senderName = process.env.BREVO_SENDER_NAME || 'Vel Raj Portfolio';

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

  try {
    const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: toEmail, name: 'Vel Raj' }],
        replyTo: { email, name },
        subject: `Portfolio Contact: ${subject}`,
        htmlContent: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
            <h2 style="margin-top: 0; color: #0f172a;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
            <p style="line-height: 1.6; color: #334155;">${safeMessage}</p>
          </div>
        `,
        textContent: `New Portfolio Inquiry\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!brevoResponse.ok) {
      const errData = await brevoResponse.json().catch(() => ({}));
      console.error('Brevo API error:', brevoResponse.status, errData);
      return res.status(502).json({
        error: errData.message || 'Failed to send email through Brevo.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact endpoint error:', err);
    return res.status(500).json({ error: 'Unable to send message right now.' });
  }
};
