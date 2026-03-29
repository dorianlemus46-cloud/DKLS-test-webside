import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const puppeteer = require('C:\\Users\\Dorian\\AppData\\Local\\Temp\\puppeteer-test\\node_modules\\puppeteer');
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise(r => setTimeout(r, 2000));

  // Hero
  await page.screenshot({ path: path.join(dir, 'final-hero.png') });

  // Editorial grid + statement
  await page.evaluate(() => window.scrollTo(0, 1100));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(dir, 'final-editorial.png') });

  // Catalog grid top
  await page.evaluate(() => {
    const el = document.getElementById('catalogo');
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(dir, 'final-catalog.png') });

  // Catalog grid scrolled
  await page.evaluate(() => window.scrollBy(0, 600));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(dir, 'final-catalog2.png') });

  // About section
  await page.evaluate(() => {
    const el = document.getElementById('nosotros');
    if (el) el.scrollIntoView();
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(dir, 'final-about.png') });

  // Footer
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(dir, 'final-footer.png') });

  console.log('Final screenshots saved');
  await browser.close();
})();
