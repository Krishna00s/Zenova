import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const projectsDir = path.resolve('public/projects');
const entries = fs.readdirSync(projectsDir, { withFileTypes: true });

async function optimize() {
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(projectsDir, entry.name);
    const desktopSrc = fs.existsSync(path.join(dir, 'desktop-hero.png'))
      ? path.join(dir, 'desktop-hero.png')
      : fs.existsSync(path.join(dir, 'desktop.png'))
      ? path.join(dir, 'desktop.png')
      : null;

    const mobileSrc = fs.existsSync(path.join(dir, 'mobile-hero.png'))
      ? path.join(dir, 'mobile-hero.png')
      : fs.existsSync(path.join(dir, 'mobile.png'))
      ? path.join(dir, 'mobile.png')
      : null;

    if (desktopSrc) {
      await sharp(desktopSrc)
        .resize({ width: 1280, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(dir, 'desktop.webp'));

      await sharp(desktopSrc)
        .resize({ width: 768, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(path.join(dir, 'desktop-md.webp'));

      console.log(`✓ ${entry.name}: desktop.webp + desktop-md.webp`);
    }

    if (mobileSrc) {
      await sharp(mobileSrc)
        .resize({ width: 390, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(path.join(dir, 'mobile.webp'));

      console.log(`✓ ${entry.name}: mobile.webp`);
    }
  }
}

optimize().catch((err) => {
  console.error(err);
  process.exit(1);
});
