import { origin } from './community.js';
import { render, routes } from './views.js';
import { wrappedPath } from './wrapped.js';

const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  // GitHub builds include the public commit prefix for release verification.
  ...(typeof SITE_REVISION === 'string' ? { 'X-Site-Revision': SITE_REVISION } : {}),
  // Keep the HTML free of automatic third-party script injection at the edge.
  'Cache-Control': 'public, no-transform, max-age=0, must-revalidate',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': "default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'",
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export default {
  fetch(request) {
    const url = new URL(request.url);
    const { pathname, search } = url;
    if (url.hostname === 'www.codexsg.org' ||
       (url.hostname === 'codexsg.org' && url.protocol !== 'https:')) {
      return Response.redirect(origin + pathname + search, 308);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {status: 405, headers: { Allow: 'GET, HEAD' }});
    }
    if (pathname === '/wrapped' || pathname === '/wrapped/') {
      // The short link can point at a different edition next year.
      return Response.redirect(url.origin + wrappedPath + search, 302);
    }
    if (routes.includes(pathname + '/')) {
      return Response.redirect(url.origin + pathname + '/' + search, 308);
    }
    const head = request.method === 'HEAD';
    if (pathname === '/sitemap.xml') {
      const list = routes.map(path => `<url><loc>${origin}${path}</loc></url>`).join('');
      return new Response(head ? null : `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${list}</urlset>`,
        { headers: { 'Content-Type':'application/xml; charset=utf-8' } });
    }
    const found = routes.includes(pathname);
    return new Response(head ? null : render(found ? pathname : '/404/'), {
      status: found ? 200 : 404, headers,
    });
  },
};
