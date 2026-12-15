import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const site = new URL(process.env.PORTFOLIO_ORIGIN?.trim() || 'https://taransh.vercel.app');
if (site.protocol !== 'https:' || site.pathname !== '/' || site.search || site.hash || site.username || site.password) {
  throw new Error('PORTFOLIO_ORIGIN must be an HTTPS origin with no path, query, or fragment.');
}

const homepage = site.href;
const socialImage = new URL('assets/social-preview.jpg', site).href;
const preview = process.env.VERCEL_ENV === 'preview';
const metadata = [
  '<link rel="canonical" href="' + homepage + '">',
  '<meta property="og:url" content="' + homepage + '">',
  '<meta property="og:image" content="' + socialImage + '">',
  '<meta name="twitter:image" content="' + socialImage + '">',
];
if (preview) metadata.push('<meta name="robots" content="noindex, nofollow">');

const source = await readFile('index.html', 'utf8');
const markup = source.replace(
  '<meta property="og:image" content="assets/social-preview.jpg">',
  metadata.join('\n  ')
);
const robots = preview ? 'User-agent: *\nDisallow: /\n' :
  'User-agent: *\nAllow: /\nSitemap: ' + new URL('sitemap.xml', site).href + '\n';
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  '  <url><loc>' + homepage + '</loc></url>\n' +
  '</urlset>\n';

await mkdir('dist', { recursive: true });
await Promise.all([
  writeFile('dist/index.html', markup),
  writeFile('dist/robots.txt', robots),
  writeFile('dist/sitemap.xml', sitemap),
  cp('style.css', 'dist/style.css'),
  cp('script.js', 'dist/script.js'),
  cp('assets', 'dist/assets', { recursive: true }),
]);
