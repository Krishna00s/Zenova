import http from 'http';
import fs from 'fs';
import path from 'path';
import { execFile } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
const outDir = path.resolve('out');
const lhDir = path.resolve('docs/transformation/lighthouse');
fs.mkdirSync(lhDir, { recursive: true });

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
  '.xml': 'application/xml',
  '.txt': 'text/plain',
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
  { name: 'home', path: '/' },
  { name: 'services', path: '/services/' },
  { name: 'work', path: '/work/' },
  { name: 'about', path: '/about/' },
  { name: 'contact', path: '/contact/' },
  { name: 'work-amrit-palace', path: '/work/amrit-palace/' },
  { name: 'service-web-dev', path: '/services/web-development/' },
];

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
  if (preset === 'desktop') {
    args.push('--preset=desktop');
  }
  await execFileAsync('npx.cmd', args, {
    env: { ...process.env, CHROME_PATH: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' },
    maxBuffer: 1024 * 1024 * 20,
    shell: true,
  });
  const data = JSON.parse(fs.readFileSync(outFile, 'utf8'));
  const c = data.categories;
  const a = data.audits;
  return {
    perf: Math.round((c.performance?.score || 0) * 100),
    a11y: Math.round((c.accessibility?.score || 0) * 100),
    bp: Math.round((c['best-practices']?.score || 0) * 100),
    seo: Math.round((c.seo?.score || 0) * 100),
    lcp: a['largest-contentful-paint']?.displayValue || 'n/a',
    fcp: a['first-contentful-paint']?.displayValue || 'n/a',
    cls: a['cumulative-layout-shift']?.displayValue || 'n/a',
    tbt: a['total-blocking-time']?.displayValue || 'n/a',
    bytes: a['total-byte-weight']?.numericValue || 0,
  };
}

async function main() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  console.log(`Serving out/ at ${baseUrl}`);

  const summary = [];
  for (const r of routes) {
    for (const preset of ['mobile', 'desktop']) {
      const outFile = path.join(lhDir, `${r.name}-${preset}.json`);
      console.log(`Auditing ${r.name} (${preset})...`);
      const res = await runAudit(`${baseUrl}${r.path}`, outFile, preset);
      console.log(
        `  ${r.name} [${preset}]: Perf=${res.perf} A11y=${res.a11y} BP=${res.bp} SEO=${res.seo} | LCP=${res.lcp} FCP=${res.fcp} CLS=${res.cls} TBT=${res.tbt} Bytes=${Math.round(res.bytes / 1024)}KB`
      );
      summary.push({ route: r.path, preset, ...res });
    }
  }

  fs.writeFileSync(path.join(lhDir, 'summary.json'), JSON.stringify(summary, null, 2));
  server.close();
  console.log('Lighthouse audits complete!');
}

main().catch((err) => {
  console.error(err);
  server.close();
  process.exit(1);
});
