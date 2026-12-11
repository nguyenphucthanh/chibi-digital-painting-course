// Gate every request behind HTTP Basic auth, then serve static assets.
// Credentials come from env: BASIC_USER (plain var or secret), BASIC_PASS (secret).

const encoder = new TextEncoder();

async function safeEqual(a, b) {
  // Hash both sides so comparison is constant-length and constant-time.
  const [ha, hb] = await Promise.all(
    [a, b].map(async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', encoder.encode(s)))),
  );
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i] ^ hb[i];
  return diff === 0;
}

function unauthorized() {
  return new Response('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Chibi course", charset="UTF-8"' },
  });
}

export default {
  async fetch(request, env) {
    if (!env.BASIC_USER || !env.BASIC_PASS) {
      return new Response('Auth not configured', { status: 500 });
    }

    const header = request.headers.get('Authorization') || '';
    const [scheme, encoded] = header.split(' ');
    if (scheme !== 'Basic' || !encoded) return unauthorized();

    let decoded;
    try {
      decoded = new TextDecoder().decode(Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)));
    } catch {
      return unauthorized();
    }
    const i = decoded.indexOf(':');
    if (i < 0) return unauthorized();

    const okUser = await safeEqual(decoded.slice(0, i), env.BASIC_USER);
    const okPass = await safeEqual(decoded.slice(i + 1), env.BASIC_PASS);
    if (!(okUser && okPass)) return unauthorized();

    return env.ASSETS.fetch(request);
  },
};
