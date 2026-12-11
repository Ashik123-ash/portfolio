import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Regenerates public/ashik_resume.pdf from resume/ashik-resume.html.
 * Uses an installed Chrome/Edge browser in headless mode.
 *
 * Usage: npm run resume:pdf
 */

const root = resolve(process.cwd());
const sourceHtml = join(root, 'resume', 'ashik-resume.html');
const outputPdf = join(root, 'public', 'ashik_resume.pdf');

const candidates = {
  win32: [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ],
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ],
  linux: [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
  ],
};

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const list = candidates[process.platform] || [];
  return list.find((candidate) => existsSync(candidate));
}

const browser = findBrowser();

if (!browser) {
  console.error('No Chrome or Edge installation was found.');
  console.error('Set CHROME_PATH to your browser executable and try again, for example:');
  console.error('  Windows: set CHROME_PATH=C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe');
  console.error('  macOS/Linux: export CHROME_PATH=/path/to/chrome');
  process.exit(1);
}

if (!existsSync(sourceHtml)) {
  console.error(`Resume source not found: ${sourceHtml}`);
  process.exit(1);
}

mkdirSync(dirname(outputPdf), { recursive: true });

const sourceUrl = pathToFileURL(sourceHtml).href;
const result = spawnSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outputPdf}`,
    sourceUrl,
  ],
  { stdio: 'inherit' },
);

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

if (result.status !== 0 || !existsSync(outputPdf)) {
  console.error('PDF generation failed.');
  process.exit(1);
}

console.log(`Resume PDF generated: ${outputPdf} (${statSync(outputPdf).size} bytes)`);
