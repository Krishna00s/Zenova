import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer-core';

const outDir = path.resolve('out');
const shotsDir = path.resolve('docs/phase03_screenshots');
fs.mkdirSync(shotsDir, { recursive: true });

const mimeTypes = {
  '.html': 'text/html',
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

const routes = [
  { slug: 'home', path: '/' },
  { slug: 'work', path: '/work/' },
  { slug: 'work-detail', path: '/work/amrit-palace/' },
  { slug: 'services', path: '/services/' },
  { slug: 'service-detail', path: '/services/web-development/' },
  { slug: 'about', path: '/about/' },
  { slug: 'contact', path: '/contact/' },
];

async function run() {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;
  console.log(`Serving out/ at ${baseUrl}`);

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
  });

  const errors = [];

  for (const r of routes) {
    const page = await browser.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`[${r.slug} console.error] ${msg.text()}`);
    });
    page.on('pageerror', (err) => {
      errors.push(`[${r.slug} pageerror] ${err.message}`);
    });

    // Desktop 1440px
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(`${baseUrl}${r.path}`, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise((res) => setTimeout(res, 500));
    await page.screenshot({ path: path.join(shotsDir, `${r.slug}-desktop.png`) });

    // Scroll through page instantly so lazy-loaded images load before checking brokenImgs
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 150));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((res) => setTimeout(res, 600));

    const desktopCheck = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      const brokenImgs = Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0
      ).map((img) => img.src);
      return { overflow, brokenImgs };
    });

    console.log(
      `DESKTOP ${r.slug}: overflow=${desktopCheck.overflow}, brokenImgs=${desktopCheck.brokenImgs.length}`
    );
    if (desktopCheck.brokenImgs.length > 0) {
      errors.push(`[${r.slug} desktop broken imgs] ${desktopCheck.brokenImgs.join(', ')}`);
    }
    if (desktopCheck.overflow) {
      errors.push(`[${r.slug} desktop horizontal overflow]`);
    }

    // Mobile 390px
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.reload({ waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise((res) => setTimeout(res, 600));

    const mobileCheck = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      return { overflow };
    });

    await page.screenshot({ path: path.join(shotsDir, `${r.slug}-mobile.png`) });
    console.log(`MOBILE  ${r.slug}: overflow=${mobileCheck.overflow}`);
    if (mobileCheck.overflow) {
      errors.push(`[${r.slug} mobile horizontal overflow]`);
    }

    await page.close();
  }

  await browser.close();
  server.close();

  if (errors.length > 0) {
    console.error('\nISSUES DETECTED:\n', errors.join('\n'));
    process.exit(1);
  }
  console.log('\nALL ROUTES VERIFIED CLEANLY: 0 errors, 0 broken images, 0 horizontal overflow.');
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
