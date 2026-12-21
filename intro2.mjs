import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://localhost:3113/', { waitUntil: 'domcontentloaded' });
const t0 = Date.now();
for (const ms of [300, 700, 1100, 1500, 1900, 2500]) {
  const wait = ms - (Date.now() - t0);
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  const st = await p.evaluate(() => {
    const pull = document.querySelector('.intro-pull');
    const txt = document.querySelector('.intro-wordmark');
    const hands = [...document.querySelectorAll('.intro-pull circle')].map(c => { const r = c.getBoundingClientRect(); return Math.round(r.x + r.width/2); });
    const tr = txt ? txt.getBoundingClientRect() : null;
    return {
      pull: pull ? getComputedStyle(pull).transform : null,
      textLeft: tr ? Math.round(tr.x) : null,
      textRight: tr ? Math.round(tr.x + tr.width) : null,
      hands,
      overlay: !!document.querySelector('.intro-overlay'),
    };
  });
  console.log(ms + 'ms', JSON.stringify(st));
  await p.screenshot({ path: `/tmp/i2_${ms}.png` });
}
// alignment check at rest
const align = await p.evaluate(() => {
  const txt = document.querySelector('.intro-wordmark').getBoundingClientRect();
  const hs = [...document.querySelectorAll('.intro-pull circle')].map(c => { const r = c.getBoundingClientRect(); return { x: Math.round(r.x + r.width/2), y: Math.round(r.y + r.height/2) }; });
  return { text: { l: Math.round(txt.x), r: Math.round(txt.x + txt.width), cy: Math.round(txt.y + txt.height/2) }, hands: hs };
});
console.log('alignment:', JSON.stringify(align));
await b.close();
