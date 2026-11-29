// Renderiza index.html quadro a quadro e monta o MP4 com ffmpeg.
// Uso: node render.js <pasta_de_quadros> <arquivo_saida.mp4>
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const FPS = 30;
const DURATION = 80;
const framesDir = process.argv[2];
const out = process.argv[3];

(async () => {
  fs.mkdirSync(framesDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.resolve(__dirname, 'index.html'));
  const total = FPS * DURATION;
  for (let i = 0; i < total; i++) {
    const t = i / FPS;
    await page.evaluate(`setT(${t})`);
    const file = path.join(framesDir, String(i).padStart(5, '0') + '.jpg');
    await page.screenshot({ path: file, type: 'jpeg', quality: 92 });
  }
  await browser.close();
  execFileSync('ffmpeg', [
    '-y', '-framerate', String(FPS), '-i', path.join(framesDir, '%05d.jpg'),
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', out,
  ], { stdio: 'inherit' });
  console.log('OK', out);
})().catch(e => { console.error(e); process.exit(1); });
