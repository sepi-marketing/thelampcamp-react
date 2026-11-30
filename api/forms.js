const subjects = new Map([
  ['contact', 'Website inquiry'],
  ['newsletter', 'Newsletter signup request'],
  ['host', 'Camp host application'],
]);

export default {
  async fetch(request) {
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    const url = new URL(request.url);
    const type = url.searchParams.get('type');
    if (!subjects.has(type)) return new Response(null, { status: 404 });
    const origin = request.headers.get('origin');
    if (origin && origin !== url.origin) return new Response(null, { status: 403 });

    let entries;
    try {
      entries = type === 'host'
        ? [...(await request.formData()).entries()]
        : Object.entries(await request.json());
    } catch {
      return new Response(null, { status: 400 });
    }
    const fields = new Map();
    const attachments = [];
    for (const [key, value] of entries) {
      if (key === '_subject') continue;
      if (typeof value === 'string') {
        if (key.length > 100 || value.length > 20000 || fields.size >= 60) return new Response(null, { status: 400 });
        fields.set(key, value.trim());
      } else {
        if (type !== 'host' || !['resume', 'cover_letter'].includes(key) || fields.has(key) ||
            !value.size || !/\.(pdf|docx?|rtf|txt|odt)$/i.test(value.name)) return new Response(null, { status: 400 });
        fields.set(key, value.name);
        attachments.push({ filename: value.name, content: Buffer.from(await value.arrayBuffer()).toString('base64') });
      }
    }
    const email = fields.get(type === 'newsletter' ? 'email' : 'Email') || '';
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || email.length > 254) return new Response(null, { status: 400 });
    if (type === 'contact' && !(fields.get('Name') && fields.get('Message'))) return new Response(null, { status: 400 });
    if (type === 'host' && (!fields.get('Full Name') || attachments.length !== 2)) return new Response(null, { status: 400 });

    const key = process.env.the_lamp_camp_resend;
    if (!key) return new Response(null, { status: 503 });
    const payload = {
      from: 'The Lamp Camp Website <website@thelampcamp.com>',
      to: ['david@thelampcamp.com'],
      reply_to: email,
      subject: 'The Lamp Camp | ' + subjects.get(type),
      text: [...fields].map(([name, value]) => name + ': ' + value).join('\n\n'),
      ...(attachments.length ? { attachments } : {}),
    };
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!result.ok) {
      console.error('Resend rejected form notification', type, result.status);
      return new Response(null, { status: 502 });
    }
    return Response.json({ sent: true });
  },
};
