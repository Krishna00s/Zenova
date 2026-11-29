import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const outDir = path.resolve('out');
const lhDir = path.resolve('docs/transformation/lighthouse/phase-12');
fs.mkdirSync(lhDir, { recursive: true });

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

const compressible = new Set(['.html', '.js', '.css', '.svg', '.json', '.xml', '.txt']);

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(outDir, urlPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  } else if (!fs.existsSync(filePath)) {
    filePath = path.join(outDir, '404.html');
  }
  const ext = path.extname(filePath);
  const headers = {
    'Content-Type': mimeTypes[ext] || 'application/octet-stream',
    'Cache-Control': urlPath.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
  };
  const acceptGzip = (req.headers['accept-encoding'] || '').includes('gzip');
  if (acceptGzip && compressible.has(ext)) {
    headers['Content-Encoding'] = 'gzip';
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
  } else {
    res.writeHead(200, headers);
    fs.createReadStream(filePath).pipe(res);
  }
});

async function runAudit(url, outFile, preset) {
  const args = [
    '--yes',
    'lighthouse',
    url,
    '--output=json',
    `--output-path=${outFile}`,
    '--chrome-flags=--headless --no-sandbox --disable-gpu',
    '--quiet',
  ];
  if (preset === 'desktop') args.push('--preset=desktop');
  await execFileAsync('npx.cmd', args, {
    env: { ...process.env, CHROME_PATH: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
    maxBuffer: 1024 * 1024 * 20,
    shell: true,
  });
  const d = JSON.parse(fs.readFileSync(outFile, 'utf8'));
  const c = d.categories;
  const a = d.audits;
  return {
    perf: Math.round((c.performance?.score || 0) * 100),
    a11y: Math.round((c.accessibility?.score || 0) * 100),
    bp: Math.round((c['best-practices']?.score || 0) * 100),
    seo: Math.round((c.seo?.score || 0) * 100),
    fcpMs: Math.round(a['first-contentful-paint']?.numericValue || 0),
    lcpMs: Math.round(a['largest-contentful-paint']?.numericValue || 0),
    tbtMs: Math.round(a['total-blocking-time']?.numericValue || 0),
    cls: a['cumulative-layout-shift']?.numericValue || 0,
    kb: Math.round((a['total-byte-weight']?.numericValue || 0) / 1024),
  };
}

async function run() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  const results = [];

  const routes = [
    { name: 'home', path: '/' },
    { name: 'work', path: '/work/' },
    { name: 'work-amrit-palace', path: '/work/amrit-palace/' },
    { name: 'services', path: '/services/' },
    { name: 'about', path: '/about/' },
    { name: 'contact', path: '/contact/' },
  ];

  for (const r of routes) {
    const mobile = await runAudit(`${baseUrl}${r.path}`, path.join(lhDir, `${r.name}-mobile.json`), 'mobile');
    console.log(`[mobile] ${r.name}:`, mobile);
    const desktop = await runAudit(`${baseUrl}${r.path}`, path.join(lhDir, `${r.name}-desktop.json`), 'desktop');
    console.log(`[desktop] ${r.name}:`, desktop);
    results.push({ route: r.name, path: r.path, mobile, desktop });
  }

  fs.writeFileSync(path.join(lhDir, 'summary.json'), JSON.stringify(results, null, 2));
  console.log('PHASE 12 LIGHTHOUSE SUMMARY:', JSON.stringify(results, null, 2));
  server.close();
}

run().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
