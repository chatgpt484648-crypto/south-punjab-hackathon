import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
for (const [w,h,tag] of [[1440,900,'desktop'],[390,844,'mobile']]) {
  const p = await b.newPage();
  await p.setViewport({ width: w, height: h });
  await p.goto('http://localhost:3114/', { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 380));
  await p.screenshot({ path: `/tmp/i3_${tag}_early.png` });
  await new Promise(r => setTimeout(r, 1450));
  await p.screenshot({ path: `/tmp/i3_${tag}_rest.png` });
  const info = await p.evaluate(() => {
    const txt = document.querySelector('.intro-wordmark')?.getBoundingClientRect();
    const hs = [...document.querySelectorAll('.intro-pull circle')].map(c => { const r = c.getBoundingClientRect(); return Math.round(r.x + r.width/2); });
    return { text: txt ? [Math.round(txt.x), Math.round(txt.x + txt.width)] : null, hands: hs, w: innerWidth };
  });
  console.log(tag, JSON.stringify(info));
  await p.close();
}
await b.close();
