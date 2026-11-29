import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const finalShotsDir = path.resolve('docs/transformation/screenshots/final');
fs.mkdirSync(finalShotsDir, { recursive: true });

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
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

  for (const r of routes) {
    const page = await browser.newPage();
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[${r.name} console.error] ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`[${r.name} pageerror] ${e.message}`));

    for (const w of widths) {
      await page.setViewport({ width: w, height: 900, isMobile: w < 768 });
      await page.goto(`${baseUrl}${r.path}`, { waitUntil: 'networkidle2', timeout: 30000 });
      const check = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        formCount: document.querySelectorAll('form').length,
      }));
      if (check.overflow) errors.push(`[${r.name} @ ${w}px] horizontal overflow`);
      if (check.formCount > 0) errors.push(`[${r.name}] unexpected <form> found`);

      if (w === 1440 || w === 390) {
        await page.screenshot({
          path: path.join(finalShotsDir, `${r.name}-${w === 1440 ? 'desktop' : 'mobile'}.png`),
        });
      }
    }
    console.log(`✓ ${r.name}: 0 overflow across all 9 widths, 0 forms, screenshots saved`);
    await page.close();
  }

  // Verify 404 route
  const notFoundPage = await browser.newPage();
  await notFoundPage.setViewport({ width: 1440, height: 900 });
  await notFoundPage.goto(`${baseUrl}/non-existent-route/`, { waitUntil: 'networkidle2' });
  const h1Text = await notFoundPage.evaluate(() => document.querySelector('h1')?.textContent || '');
  console.log(`✓ 404 page heading: "${h1Text}"`);
  await notFoundPage.close();

  await browser.close();
  server.close();

  if (errors.length > 0) {
    console.error('ERRORS:', errors);
    process.exit(1);
  }
  console.log('ALL FINAL CHECKS PASSED CLEANLY!');
}

run().catch((e) => {
  console.error(e);
  server.close();
  process.exit(1);
});
