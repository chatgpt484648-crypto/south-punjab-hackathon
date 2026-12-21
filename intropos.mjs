import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://localhost:3112/', { waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 1600));
const m = await p.evaluate(() => {
  const wm = document.querySelector('.intro-wordmark-inner').getBoundingClientRect();
  const circles = [...document.querySelectorAll('.intro-person circle')];
  const hands = circles.slice(-2).map(c => { const r = c.getBoundingClientRect(); return { x: Math.round(r.x + r.width/2), y: Math.round(r.y + r.height/2), r: Math.round(r.width/2) }; });
  const head = circles[0].getBoundingClientRect();
  return { wordmark: { x: Math.round(wm.x), y: Math.round(wm.y), w: Math.round(wm.width), h: Math.round(wm.height) }, hands, headY: Math.round(head.y), headH: Math.round(head.height) };
});
console.log(JSON.stringify(m, null, 1));
await p.screenshot({ path: '/tmp/intro_settled.png' });
await b.close();
