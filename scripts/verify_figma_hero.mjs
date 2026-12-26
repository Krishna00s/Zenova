import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const shotsDir = path.resolve('docs/transformation/screenshots/figma-hero');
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

  // 1. Desktop 1440x900
  await p.setViewport({ width: 1440, height: 900 });
  await p.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
  await p.mouse.move(720, 450);
  await new Promise((r) => setTimeout(r, 2000));

  const desktopCheck = await p.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    hasCanvas: Boolean(document.querySelector("section[aria-labelledby='hero-heading'] canvas")),
    canvasOpaque: (() => {
      const c = document.querySelector("section[aria-labelledby='hero-heading'] canvas");
      return c ? parseFloat(getComputedStyle(c).opacity) : 0;
    })(),
    stripCardsCount: document.querySelectorAll("[aria-label='Featured creative & website strip'] img").length,
  }));
  console.log('Desktop 1440 check:', desktopCheck);
  if (desktopCheck.scrollW > desktopCheck.clientW + 1) errors.push(`Desktop overflow: ${desktopCheck.scrollW} > ${desktopCheck.clientW}`);

  await p.screenshot({ path: path.join(shotsDir, 'hero-1440-default.png') });

  // Simulate cursor movement across the sculpture & near the left/right card strip
  await p.mouse.move(1050, 320);
  await new Promise((r) => setTimeout(r, 650));
  await p.screenshot({ path: path.join(shotsDir, 'hero-1440-cursor-right.png') });

  await p.mouse.move(260, 560);
  await new Promise((r) => setTimeout(r, 650));
  await p.screenshot({ path: path.join(shotsDir, 'hero-1440-cursor-strip-left.png') });

  // 2. Laptop 1280x800
  await p.setViewport({ width: 1280, height: 800 });
  await new Promise((r) => setTimeout(r, 500));
  await p.screenshot({ path: path.join(shotsDir, 'hero-1280.png') });

  // 3. Mobile 390x844 & 320x700 overflow check
  for (const w of [390, 375, 320]) {
    await p.setViewport({ width: w, height: 844 });
    await p.goto(`${baseUrl}/`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 900));
    const mobCheck = await p.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
    }));
    if (mobCheck.scrollW > mobCheck.clientW + 1) {
      errors.push(`Mobile ${w}px overflow: ${mobCheck.scrollW} > ${mobCheck.clientW}`);
    }
    if (w === 390) {
      await p.screenshot({ path: path.join(shotsDir, 'hero-mobile-390.png') });
    }
  }

  await p.close();
  await browser.close();
  server.close();

  if (errors.length > 0) {
    console.error('ERRORS:\n' + errors.join('\n'));
    process.exit(1);
  }
  console.log('FIGMA HERO CHECKS PASSED CLEANLY!');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
