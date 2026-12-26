import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const shotsDir = path.resolve('docs/transformation/screenshots/phase-13');
fs.mkdirSync(shotsDir, { recursive: true });

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(outDir, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath)) {
    filePath = path.join(outDir, '404.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const routes = ['/', '/work/', '/work/amrit-palace/', '/services/', '/services/video-editing/', '/about/', '/contact/'];

const SCENES = [
  { key: '01-hero', selector: "section[aria-labelledby='hero-heading']" },
  { key: '02-customer-journey', selector: "section[aria-labelledby='journey-heading']" },
  { key: '03-social-feed', selector: "section[aria-labelledby='social-scene-heading']" },
  { key: '04-brand-world', selector: "section[aria-labelledby='brand-world-heading']" },
  { key: '05-live-exhibition', selector: '#work' },
  { key: '06-connected-team', selector: "section[aria-labelledby='team-heading']" },
  { key: '07-closing', selector: '#contact' },
];

async function run() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const errors = [];

  for (const route of routes) {
    const page = await browser.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${route} console.error] ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`[${route} pageerror] ${e.message}`));

    for (const w of widths) {
      await page.setViewport({ width: w, height: 900 });
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0' });
      const res = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
        forms: document.querySelectorAll('form').length,
      }));
      if (res.scrollW > res.clientW + 1) errors.push(`[${route} @ ${w}px] overflow: ${res.scrollW} > ${res.clientW}`);
      if (res.forms > 0) errors.push(`[${route}] Unexpected <form>`);
    }
    await page.close();
  }

  // Capture 7 Desktop Scenes + Interactive checks
  const p = await browser.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 800));

  for (const sc of SCENES) {
    await p.evaluate((sel) => {
      document.querySelector(sel)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, sc.selector);
    await new Promise((r) => setTimeout(r, 600));
    await p.screenshot({ path: path.join(shotsDir, `${sc.key}-desktop.png`) });
  }

  // Complete full-page desktop (all lazy images already triggered from scrolling down!)
  await p.screenshot({ path: path.join(shotsDir, 'home-full-desktop.png'), fullPage: true });

  // Interactive Scene Verifications
  await p.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='journey-heading'] button[role='tab']"));
    btns[2]?.click();
  });
  await new Promise((r) => setTimeout(r, 300));

  await p.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='social-scene-heading'] button[role='tab']"));
    btns[0]?.click();
  });
  await new Promise((r) => setTimeout(r, 300));

  await p.evaluate(() => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    document.querySelector("button[aria-label='Next project']")?.click();
  });
  await new Promise((r) => setTimeout(r, 350));
  const okEx = await p.evaluate(() => document.body.innerText.includes('02 / 05'));
  if (!okEx) errors.push('Scene 05 Next failed');

  await p.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='team-heading'] button[role='tab']"));
    btns[0]?.click();
  });
  await new Promise((r) => setTimeout(r, 300));
  const okTeam = await p.evaluate(() => document.body.innerText.includes('accurate business details'));
  if (!okTeam) errors.push('Scene 06 Search node failed');

  // Services & About desktop screenshots
  await p.goto(`${baseUrl}/services/`, { waitUntil: 'networkidle0' });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: path.join(shotsDir, 'services-full-desktop.png'), fullPage: true });

  await p.goto(`${baseUrl}/about/`, { waitUntil: 'networkidle0' });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: path.join(shotsDir, 'about-full-desktop.png'), fullPage: true });

  // Capture 7 Mobile Scenes (390x844) + Mobile Full Page
  await p.setViewport({ width: 390, height: 844 });
  await p.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 600));

  for (const sc of SCENES) {
    await p.evaluate((sel) => {
      document.querySelector(sel)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, sc.selector);
    await new Promise((r) => setTimeout(r, 500));
    await p.screenshot({ path: path.join(shotsDir, `${sc.key}-mobile.png`) });
  }
  await p.screenshot({ path: path.join(shotsDir, 'home-full-mobile.png'), fullPage: true });

  await p.close();
  await browser.close();
  server.close();

  if (errors.length > 0) {
    console.error('ERRORS:\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log('ALL PHASE 13 CHECKS PASSED CLEANLY!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
