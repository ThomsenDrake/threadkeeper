interface Env {
  WAITLIST: {
    prepare(sql: string): {
      bind(email: string, name: string | null, role: string | null): {
        run(): Promise<{ success: boolean }>;
      };
    };
  };
}

const MAX_FORM_BYTES = 4096;
const roles = new Set(['developer', 'team', 'power-user']);
const signupMessage = 'You’re on the waitlist. Thanks for joining.';

function reply(request: Request, status: number, message: string, headers?: HeadersInit) {
  const responseHeaders = new Headers(headers);
  responseHeaders.set('Cache-Control', 'no-store');
  responseHeaders.set('Vary', 'Accept');
  if (request.headers.get('Accept')?.includes('text/html')) {
    responseHeaders.set('Content-Type', 'text/html; charset=utf-8');
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Threadkeeper waitlist</title><main><h1>Threadkeeper waitlist</h1><p>${message}</p><a href="/#waitlist">Back to Threadkeeper</a></main></html>`, { status, headers: responseHeaders });
  }
  return Response.json({ message }, { status, headers: responseHeaders });
}

async function readForm(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return new URLSearchParams();
  let size = 0;
  let text = '';
  const decoder = new TextDecoder();
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return new URLSearchParams(text + decoder.decode());
    size += value.byteLength;
    if (size > MAX_FORM_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

function isEmail(email: string) {
  if (email.length > 254) return false;
  const parts = email.split('@');
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  return local.length <= 64
    && /^[a-z0-9!#$%&'*+/=?^`{|}~_-]+(?:\.[a-z0-9!#$%&'*+/=?^`{|}~_-]+)*$/.test(local)
    && domain.includes('.')
    && domain.split('.').every((label) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label));
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/waitlist') return reply(request, 404, 'Not found.');
    if (request.method !== 'POST') return reply(request, 405, 'Use POST to join the waitlist.', { Allow: 'POST' });
    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return reply(request, 403, 'Use the waitlist form on this site.');
    if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/x-www-form-urlencoded') {
      return reply(request, 415, 'Use the waitlist form on this site.');
    }

    let form: URLSearchParams | null;
    try {
      form = await readForm(request);
    } catch {
      return reply(request, 400, 'Could not read the form. Please try again.');
    }
    if (!form) return reply(request, 413, 'This submission is too large.');
    if (form.getAll('website').some((value) => value.trim())) return reply(request, 200, signupMessage);

    const email = (form.get('email') ?? '').trim().toLowerCase();
    const name = (form.get('name') ?? '').trim();
    const role = (form.get('role') ?? '').trim();
    if (!isEmail(email)) return reply(request, 400, 'Enter a valid email address.');
    if (name.length > 100 || (role && !roles.has(role))) {
      return reply(request, 400, 'Check the name and role, then try again.');
    }

    try {
      const result = await env.WAITLIST.prepare(
        'INSERT INTO waitlist (email, name, role) VALUES (?, ?, ?) ON CONFLICT (email) DO NOTHING',
      ).bind(email, name || null, role || null).run();
      if (!result.success) throw new Error('Waitlist write failed');
    } catch {
      return reply(request, 503, 'Could not submit right now. Please try again.');
    }
    return reply(request, 200, signupMessage);
  },
};
