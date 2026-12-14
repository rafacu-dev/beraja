import { allRoutes } from '../data/content';
import { absoluteUrl, type Alternates } from '../data/site';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const link = (hreflang: string, path: string) =>
  `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(absoluteUrl(path))}" />`;

const urlEntry = (path: string, alternates: Alternates, lastmod: string) =>
  [
    '  <url>',
    `    <loc>${escapeXml(absoluteUrl(path))}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    link('en', alternates.en),
    link('es', alternates.es),
    link('x-default', alternates.en),
    '  </url>',
  ].join('\n');

export function GET() {
  // Pages are rebuilt together, so the build date is the last-modified date.
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = allRoutes().map((route) => urlEntry(route.path, route.alternates, lastmod));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
