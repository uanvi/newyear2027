const allowedOrigin = 'https://uanvi.github.io';
const metrics = new Set(['murr_view', 'me_photo']);

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    const metric = path.startsWith('/event/') ? path.slice('/event/'.length) : '';
    if (!metrics.has(metric)) {
      return new Response(null, { status: 404 });
    }
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    if (request.headers.get('Origin') !== allowedOrigin) {
      return new Response(null, { status: 403 });
    }

    const headers = {
      'Access-Control-Allow-Origin': allowedOrigin,
      'Cache-Control': 'no-store',
    };
    // Trust only the country on Cloudflare's incoming request.
    const code = request.cf?.country;
    const country = typeof code === 'string' && /^[A-Z]{2}$/.test(code) ? code : 'XX';
    await env.STATS.batch([
      env.STATS.prepare('UPDATE totals SET total = total + 1 WHERE metric = ?')
        .bind(metric),
      env.STATS.prepare(`
        INSERT INTO country_totals (metric, country, total) VALUES (?, ?, 1)
        ON CONFLICT (metric, country) DO UPDATE SET total = total + 1
      `).bind(metric, country),
    ]);
    return new Response(null, { status: 204, headers });
  },
};
