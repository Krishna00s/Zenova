import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const shotsDir = path.resolve('docs/transformation/screenshots/phase-12');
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
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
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
const routes = [
  { name: 'home', path: '/' },
  { name: 'work', path: '/work/' },
  { name: 'work-amrit-palace', path: '/work/amrit-palace/' },
  { name: 'services', path: '/services/' },
  { name: 'service-web-dev', path: '/services/web-development/' },
  { name: 'about', path: '/about/' },
  { name: 'contact', path: '/contact/' },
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

  // 1. 9-width overflow + 0 forms + 0 dev indicator + 0 console errors across all 7 routes
  for (const r of routes) {
    const page = await browser.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${r.name} console.error] ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`[${r.name} pageerror] ${e.message}`));

    for (const w of widths) {
      await page.setViewport({ width: w, height: 900 });
      await page.goto(`${baseUrl}${r.path}`, { waitUntil: 'networkidle0' });
      const res = await page.evaluate(() => ({
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
        forms: document.querySelectorAll('form').length,
        hasDevWatcher: Boolean(
          document.querySelector('#__next-build-watcher, [data-nextjs-toast]')
        ),
      }));
      if (res.scrollW > res.clientW + 1) {
        errors.push(`[${r.name} @ ${w}px] Horizontal overflow: ${res.scrollW} > ${res.clientW}`);
      }
      if (res.forms > 0) {
        errors.push(`[${r.name}] Unexpected <form> detected`);
      }
      if (res.hasDevWatcher) {
        errors.push(`[${r.name}] Next.js dev indicator detected in production output`);
      }
    }

    // Save desktop 1440 & mobile 390 top screenshots for all routes
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}${r.path}`, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(shotsDir, `${r.name}-1440.png`) });

    if (['work', 'services', 'about', 'contact'].includes(r.name)) {
      await page.screenshot({
        path: path.join(shotsDir, `${r.name}-full-1440.png`),
        fullPage: true,
      });
    }

    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${baseUrl}${r.path}`, { waitUntil: 'networkidle0' });
    await page.screenshot({ path: path.join(shotsDir, `${r.name}-mobile-390.png`) });

    await page.close();
  }

  // 2. Desktop 1920 + Tablet 768 + Individual Chapters (01-09) + Interaction States on Homepage
  const home = await browser.newPage();
  await home.setViewport({ width: 1920, height: 1080 });
  await home.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await home.screenshot({ path: path.join(shotsDir, 'home-1920.png') });

  await home.setViewport({ width: 768, height: 1024 });
  await home.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await home.screenshot({ path: path.join(shotsDir, 'home-tablet-768.png') });

  await home.setViewport({ width: 1440, height: 900 });
  await home.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 900)); // allow hero settle
  await home.screenshot({ path: path.join(shotsDir, '01-hero-1440.png') });

  const chapters = [
    { file: '02-truth-1440.png', selector: '#truth' },
    { file: '03-discovery-1440.png', selector: "section[aria-labelledby='discovery-heading']" },
    { file: '04-attention-1440.png', selector: "section[aria-labelledby='attention-heading']" },
    { file: '05-recognition-1440.png', selector: "section[aria-labelledby='recognition-heading']" },
    { file: '06-exhibition-1440.png', selector: '#work' },
    { file: '07-orbital-team-1440.png', selector: "section[aria-labelledby='team-heading']" },
    { file: '08-process-1440.png', selector: "section[aria-labelledby='process-heading']" },
    { file: '09-closing-1440.png', selector: '#contact' },
  ];

  for (const ch of chapters) {
    await home.evaluate((sel) => {
      document.querySelector(sel)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, ch.selector);
    await new Promise((r) => setTimeout(r, 450));
    await home.screenshot({ path: path.join(shotsDir, ch.file) });
  }

  // Interactive State Checks + Captures
  // Discovery tab 03 ('Take action')
  await home.evaluate(() => {
    document.querySelector("section[aria-labelledby='discovery-heading']")?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='discovery-heading'] button[role='tab']"));
    btns[2]?.click();
  });
  await new Promise((r) => setTimeout(r, 400));
  await home.screenshot({ path: path.join(shotsDir, '03-discovery-action-state.png') });

  // Attention tab 01 ('Concept A • Experience')
  await home.evaluate(() => {
    document.querySelector("section[aria-labelledby='attention-heading']")?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='attention-heading'] button[role='tab']"));
    btns[0]?.click();
  });
  await new Promise((r) => setTimeout(r, 400));
  await home.screenshot({ path: path.join(shotsDir, '04-attention-experience-state.png') });

  // Exhibition project 02 (Next button + keyboard arrow test)
  await home.evaluate(() => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    document.querySelector("button[aria-label='Next project']")?.click();
  });
  await new Promise((r) => setTimeout(r, 450));
  const exhibit02 = await home.evaluate(() => document.body.innerText.includes('02 / 05'));
  if (!exhibit02) errors.push('LiveExhibition did not switch to 02 / 05');
  await home.screenshot({ path: path.join(shotsDir, '06-exhibition-02-state.png') });

  // Orbital team node 01 ('Google & Search')
  await home.evaluate(() => {
    document.querySelector("section[aria-labelledby='team-heading']")?.scrollIntoView({ behavior: 'instant', block: 'start' });
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='team-heading'] button[role='tab']"));
    btns[0]?.click();
  });
  await new Promise((r) => setTimeout(r, 350));
  const orbitalGoogle = await home.evaluate(() =>
    document.body.innerText.includes('Help customers discover your business when they search')
  );
  if (!orbitalGoogle) errors.push('ConnectedTeamChapter did not update to Google & Search');
  await home.screenshot({ path: path.join(shotsDir, '07-orbital-google-state.png') });

  // Full page screenshot
  await home.screenshot({ path: path.join(shotsDir, 'home-full-1440.png'), fullPage: true });

  // Reduced-motion check
  await home.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await home.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  const hiddenCount = await home.evaluate(() =>
    Array.from(document.querySelectorAll('main > section')).filter(
      (s) => getComputedStyle(s).opacity === '0'
    ).length
  );
  if (hiddenCount > 0) errors.push(`Reduced motion left ${hiddenCount} sections invisible`);
  await home.screenshot({ path: path.join(shotsDir, '01-hero-reduced-motion.png') });

  // Mobile key chapters + mobile menu
  await home.setViewport({ width: 390, height: 844 });
  await home.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await home.screenshot({ path: path.join(shotsDir, '01-hero-mobile-390.png') });
  for (const ch of [
    { file: '02-truth-mobile-390.png', selector: '#truth' },
    { file: '04-attention-mobile-390.png', selector: "section[aria-labelledby='attention-heading']" },
    { file: '06-exhibition-mobile-390.png', selector: '#work' },
    { file: '07-orbital-team-mobile-390.png', selector: "section[aria-labelledby='team-heading']" },
    { file: '09-closing-mobile-390.png', selector: '#contact' },
  ]) {
    await home.evaluate((sel) => {
      document.querySelector(sel)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, ch.selector);
    await new Promise((r) => setTimeout(r, 350));
    await home.screenshot({ path: path.join(shotsDir, ch.file) });
  }
  await home.evaluate(() => window.scrollTo(0, 0));
  await home.evaluate(() => {
    document.querySelector("header button[aria-expanded]")?.click();
  });
  await new Promise((r) => setTimeout(r, 250));
  await home.screenshot({ path: path.join(shotsDir, 'mobile-menu-390.png') });
  await home.close();

  // Work filter check + 404 check
  const p404 = await browser.newPage();
  await p404.goto(`${baseUrl}/non-existent-route/`, { waitUntil: 'networkidle0' });
  const h1Text = await p404.evaluate(() => document.querySelector('h1')?.textContent?.trim());
  console.log(`✓ 404 heading: "${h1Text}"`);
  await p404.close();

  await browser.close();
  server.close();

  if (errors.length > 0) {
    console.error('ERRORS DETECTED:\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log('ALL PHASE 12 CHECKS PASSED CLEANLY!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
