import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

/**
 * Applies the deployed site URL to SEO metadata and writes a sitemap.
 *
 * Usage:
 *   npm run set-url https://your-site.vercel.app
 */

const raw = process.argv[2];
if (!raw) {
  console.error('Usage: npm run set-url https://your-site.vercel.app');
  process.exit(1);
}

let siteUrl;
try {
  siteUrl = new URL(raw).origin;
} catch {
  console.error(`Invalid URL: ${raw}`);
  process.exit(1);
}

const root = resolve(process.cwd());
const indexPath = join(root, 'index.html');
const robotsPath = join(root, 'public', 'robots.txt');
const sitemapPath = join(root, 'public', 'sitemap.xml');

if (!existsSync(indexPath)) {
  console.error('index.html not found. Run this command from the project root.');
  process.exit(1);
}

let html = readFileSync(indexPath, 'utf8');

// Canonical link
if (/<link rel="canonical" href="[^"]*"\s*\/>/.test(html)) {
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${siteUrl}/" />`);
} else {
  html = html.replace('</head>', `    <link rel="canonical" href="${siteUrl}/" />\n  </head>`);
}

// Absolute social image URLs
html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${siteUrl}/og-image.png$2`);
html = html.replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${siteUrl}/og-image.png$2`);

// og:url
if (/<meta property="og:url" content="[^"]*"\s*\/>/.test(html)) {
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${siteUrl}/" />`);
} else {
  html = html.replace(
    '<meta property="og:site_name"',
    `<meta property="og:url" content="${siteUrl}/" />\n    <meta property="og:site_name"`,
  );
}

writeFileSync(indexPath, html, 'utf8');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;

mkdirSync(join(root, 'public'), { recursive: true });
writeFileSync(sitemapPath, sitemap, 'utf8');

let robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
if (existsSync(robotsPath)) {
  robots = readFileSync(robotsPath, 'utf8');
  if (/^Sitemap:.*$/m.test(robots)) {
    robots = robots.replace(/^Sitemap:.*$/m, `Sitemap: ${siteUrl}/sitemap.xml`);
  } else {
    robots = `${robots.trimEnd()}\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
  }
  robots = robots.replace(/^# Add your production sitemap.*$/m, '');
}
writeFileSync(robotsPath, robots.trimEnd() + '\n', 'utf8');

console.log(`SEO metadata updated for ${siteUrl}`);
console.log(`Sitemap written: public/sitemap.xml`);
console.log('Rebuild and redeploy for the changes to go live.');
