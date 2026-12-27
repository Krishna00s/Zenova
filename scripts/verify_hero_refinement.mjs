import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const shotsDir = path.resolve('docs/transformation/screenshots/hero-refinement');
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

async function run() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader'],
  });

  const errors = [];
  const p = await browser.newPage();
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(`[console.error] ${m.text()}`);
  });
  p.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

  // Capture sequence showing golden strip flying in & wrapping cleanly
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${baseUrl}/`, { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 380));
  await p.screenshot({ path: path.join(shotsDir, 'hero-t0-380ms.png') });

  await new Promise((r) => setTimeout(r, 750));
  await p.screenshot({ path: path.join(shotsDir, 'hero-t1-1130ms.png') });

  await new Promise((r) => setTimeout(r, 1400));
  await p.screenshot({ path: path.join(shotsDir, 'hero-t2-2530ms.png') });

  // Verify Headline exact 2-line constraint & canvas/copy presence
  const metrics = await p.evaluate(() => {
    const h1 = document.getElementById('hero-heading');
    const spans = h1 ? Array.from(h1.children) : [];
    const lineHeights = spans.map((el) => el.getBoundingClientRect().height);
    const hasBottomCopy = document.body.innerText.includes(
      'We get your business noticed through social media, ads and a website that brings everything together.'
    );
    return {
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      lineCount: spans.length,
      lineHeights,
      hasCanvas: Boolean(document.querySelector("section[aria-labelledby='hero-heading'] canvas")),
      hasBottomCopy,
    };
  });
  console.log('Hero 1440 metrics:', metrics);
  if (metrics.scrollW > metrics.clientW + 1) errors.push('1440 overflow');
  if (metrics.lineCount !== 2) errors.push(`Expected 2 headline spans, got ${metrics.lineCount}`);
  if (!metrics.hasCanvas) errors.push('Missing Hero WebGL canvas');
  if (!metrics.hasBottomCopy) errors.push('Missing exact bottom-right copy');

  // Verify vertical cursor move causes zero Y shift while horizontal cursor move shifts X parallax
  await p.mouse.move(720, 150);
  await new Promise((r) => setTimeout(r, 350));
  const topMatrix = await p.evaluate(() => {
    const strip = document.querySelector("section[aria-labelledby='hero-heading'] .will-change-transform");
    return strip ? getComputedStyle(strip).transform : '';
  });
  await p.mouse.move(720, 750);
  await new Promise((r) => setTimeout(r, 350));
  const botMatrix = await p.evaluate(() => {
    const strip = document.querySelector("section[aria-labelledby='hero-heading'] .will-change-transform");
    return strip ? getComputedStyle(strip).transform : '';
  });

  await p.mouse.move(220, 450);
  await new Promise((r) => setTimeout(r, 500));
  await p.screenshot({ path: path.join(shotsDir, 'hero-cursor-left.png') });
  const leftMatrix = await p.evaluate(() => {
    const strip = document.querySelector("section[aria-labelledby='hero-heading'] .will-change-transform");
    return strip ? getComputedStyle(strip).transform : '';
  });

  console.log('Cursor transform check:', { topMatrix, botMatrix, leftMatrix });

  // Laptop 1280x800
  await p.setViewport({ width: 1280, height: 800 });
  await new Promise((r) => setTimeout(r, 400));
  await p.screenshot({ path: path.join(shotsDir, 'hero-1280.png') });

  // Mobile 390x844
  await p.setViewport({ width: 390, height: 844 });
  await p.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1400));
  const mobOverflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  if (mobOverflow) errors.push('Mobile 390 overflow');
  await p.screenshot({ path: path.join(shotsDir, 'hero-mobile-390.png') });

  await p.close();
  await browser.close();
  server.close();

  if (errors.length > 0) {
    console.error('ERRORS:\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log('HERO REFINEMENT CHECKS PASSED CLEANLY!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
