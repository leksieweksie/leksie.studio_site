import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire('file:///C:/Users/User/AppData/Local/Temp/puppeteer-test/package.json');
const puppeteer = require('puppeteer');

const url   = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';

const dir = path.join(__dirname, 'temporary screenshots');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

let n = 1, filename;
do {
  filename = path.join(dir, label ? `screenshot-${n}-${label}.png` : `screenshot-${n}.png`);
  n++;
} while (fs.existsSync(filename));

const browser = await puppeteer.launch({
  executablePath: 'C:/Users/User/.cache/puppeteer/chrome/win64-149.0.7827.22/chrome-win64/chrome.exe',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 15000 });
await new Promise(r => setTimeout(r, 600));

// Force all CSS animations/transitions to complete instantly so screenshots show final states
await page.addStyleTag({ content: '*, *::before, *::after { animation-duration: 0.001ms !important; animation-delay: 0.001ms !important; transition-duration: 0.001ms !important; transition-delay: 0ms !important; }' });
await new Promise(r => setTimeout(r, 150));

// Scroll through the page to trigger IntersectionObserver reveals
const pageHeight = await page.evaluate(() => document.body.scrollHeight);
let scrollY = 0;
while (scrollY < pageHeight) {
  scrollY += 400;
  await page.evaluate(y => window.scrollTo(0, y), scrollY);
  await new Promise(r => setTimeout(r, 180));
}
await new Promise(r => setTimeout(r, 600));
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise(r => setTimeout(r, 500));

await page.screenshot({ path: filename, fullPage: true });
await browser.close();
console.log('Saved:', path.relative(process.cwd(), filename));
