import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  company: z.string().optional() // honeypot
});

const rate = new Map<string, { count: number; ts: number }>();

function checkRateLimit(ip: string) {
  const now = Date.now();
  const current = rate.get(ip);
  if (!current || now - current.ts > 60_000) {
    rate.set(ip, { count: 1, ts: now });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}

async function sendWithResend({ name, email, message }: { name: string; email: string; message: string }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.FROM_EMAIL || 'onboarding@resend.dev';

  if (!apiKey || !to) return { sent: false, reason: 'missing_config' };

  const html = `
    <h2>Nuevo contacto web</h2>
    <p><strong>Nombre:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Mensaje:</strong><br/>${message.replace(/\n/g, '<br/>')}</p>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Nuevo lead web: ${name}`,
      html,
      reply_to: email
    })
  });

  if (!res.ok) {
    const text = await res.text();
    return { sent: false, reason: text };
  }

  return { sent: true };
}

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'unknown';
  if (!checkRateLimit(ip)) {
    return Response.json({ ok: false, error: 'Too many requests' }, { status: 429 });
  }

  const contentType = req.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await req.json()
    : Object.fromEntries((await req.formData()).entries());

  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    return Response.json({ ok: false, error: 'Invalid payload' }, { status: 400 });
  }

  if (parsed.data.company) return Response.json({ ok: true });

  const mail = await sendWithResend(parsed.data);
  return Response.json({ ok: true, mail });
}
