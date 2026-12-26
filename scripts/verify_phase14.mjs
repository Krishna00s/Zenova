import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const shotsDir = path.resolve('docs/transformation/screenshots/phase-14');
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
  { key: '02-compare', selector: "section[aria-labelledby='compare-heading']" },
  { key: '03-walkthrough', selector: "section[aria-labelledby='walkthrough-heading']" },
  { key: '04-social-feed', selector: "section[aria-labelledby='social-scene-heading']" },
  { key: '05-brand-world', selector: "section[aria-labelledby='brand-world-heading']" },
  { key: '06-live-exhibition', selector: '#work' },
  { key: '07-connected-team', selector: "section[aria-labelledby='team-heading']" },
  { key: '08-closing', selector: '#contact' },
];

async function run() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader'],
  });

  const errors = [];

  // 1. Multi-viewport layout & zero-form audit across all routes
  for (const route of routes) {
    const page = await browser.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${route} console.error] ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`[${route} pageerror] ${e.message}`));

    for (const w of widths) {
      await page.setViewport({ width: w, height: 900 });
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'load', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 150));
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

  // 2. 404 check & prefers-reduced-motion check
  const pMisc = await browser.newPage();
  await pMisc.setViewport({ width: 1440, height: 900 });
  await pMisc.goto(`${baseUrl}/non-existent-route-phase14`, { waitUntil: 'networkidle0' });
  const has404Heading = await pMisc.evaluate(() => document.body.innerText.includes('Page not found') || document.body.innerText.includes('404'));
  if (!has404Heading) errors.push('404 page missing expected not-found text');

  await pMisc.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await pMisc.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  const h1Opacity = await pMisc.evaluate(() => {
    const h1 = document.querySelector('h1');
    return h1 ? parseFloat(getComputedStyle(h1).opacity) : 0;
  });
  if (h1Opacity < 0.99) errors.push(`Hero h1 opacity under reduced motion is ${h1Opacity}`);
  await pMisc.close();

  // 3. Desktop 1440x900 Screenshots & Interactive Scene Verification
  const p = await browser.newPage();
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 800));

  for (const sc of SCENES) {
    await p.evaluate((sel) => {
      document.querySelector(sel)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }, sc.selector);
    await new Promise((r) => setTimeout(r, 550));
    await p.screenshot({ path: path.join(shotsDir, `${sc.key}-desktop.png`) });
  }
  await p.screenshot({ path: path.join(shotsDir, 'home-full-desktop.png'), fullPage: true });

  // Verify Scene 02: Search comparison toggle
  await p.evaluate(() => {
    document.querySelector("section[aria-labelledby='compare-heading']")?.scrollIntoView({ behavior: 'instant', block: 'center' });
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='compare-heading'] button[role='tab']"));
    btns[0]?.click();
  });
  await new Promise((r) => setTimeout(r, 250));
  if (!(await p.evaluate(() => document.body.innerText.includes('No photos added')))) {
    errors.push('Scene 02 Without toggle did not update panel');
  }
  await p.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='compare-heading'] button[role='tab']"));
    btns[1]?.click();
  });

  // Verify Scene 03: Amrit Palace 3-step walkthrough & naturalWidth of experiences/enquiry images
  await p.evaluate(() => {
    document.querySelector("section[aria-labelledby='walkthrough-heading']")?.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  for (let i = 1; i <= 2; i++) {
    await p.evaluate((idx) => {
      const btns = Array.from(document.querySelectorAll("section[aria-labelledby='walkthrough-heading'] button[role='tab']"));
      btns[idx]?.click();
    }, i);
    await new Promise((r) => setTimeout(r, 600));
    const imgOk = await p.evaluate(() => {
      const img = document.querySelector("section[aria-labelledby='walkthrough-heading'] img");
      return Boolean(img && img.complete && img.naturalWidth > 0);
    });
    if (!imgOk) errors.push(`Scene 03 step ${i + 1} image failed to load`);
  }

  // Verify Scene 04: Weekly social feed switcher
  await p.evaluate(() => {
    document.querySelector("section[aria-labelledby='social-scene-heading']")?.scrollIntoView({ behavior: 'instant', block: 'center' });
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='social-scene-heading'] button[role='tab']"));
    btns[1]?.click();
  });
  await new Promise((r) => setTimeout(r, 250));
  if (!(await p.evaluate(() => document.body.innerText.includes('Tasting bags')))) {
    errors.push('Scene 04 Wednesday feed tab failed');
  }

  // Verify Scene 05: Generic look vs Recognizable brand toggle
  await p.evaluate(() => {
    document.querySelector("section[aria-labelledby='brand-world-heading']")?.scrollIntoView({ behavior: 'instant', block: 'center' });
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='brand-world-heading'] button[role='tab']"));
    btns[0]?.click();
  });
  await new Promise((r) => setTimeout(r, 250));
  if (!(await p.evaluate(() => document.body.innerText.includes('Template #402')))) {
    errors.push('Scene 05 Generic look toggle failed');
  }
  await p.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='brand-world-heading'] button[role='tab']"));
    btns[1]?.click();
  });

  // Verify Scene 06: LiveExhibition Next project
  await p.evaluate(() => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    document.querySelector("button[aria-label='Next project']")?.click();
  });
  await new Promise((r) => setTimeout(r, 350));
  if (!(await p.evaluate(() => document.body.innerText.includes('02 / 05')))) {
    errors.push('Scene 06 Next project failed');
  }

  // Verify Scene 07: ConnectedTeam orbital selection
  await p.evaluate(() => {
    const btns = Array.from(document.querySelectorAll("section[aria-labelledby='team-heading'] button[role='tab']"));
    btns[1]?.click();
  });
  await new Promise((r) => setTimeout(r, 250));
  if (!(await p.evaluate(() => document.body.innerText.includes('People see what you offer and contact you easily.')))) {
    errors.push('Scene 07 orbital selection failed');
  }

  // Interior Desktop full screenshots
  await p.goto(`${baseUrl}/services/`, { waitUntil: 'networkidle0' });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: path.join(shotsDir, 'services-full-desktop.png'), fullPage: true });

  await p.goto(`${baseUrl}/about/`, { waitUntil: 'networkidle0' });
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: path.join(shotsDir, 'about-full-desktop.png'), fullPage: true });

  // 4. Mobile 390x844 Screenshots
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
  console.log('ALL PHASE 14 CHECKS PASSED CLEANLY!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
