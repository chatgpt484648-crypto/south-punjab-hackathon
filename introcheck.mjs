import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });

const shots = [[220,'a'],[520,'b'],[900,'c'],[1400,'d'],[1900,'e'],[2600,'f']];
await p.goto('http://localhost:3112/', { waitUntil: 'domcontentloaded' });
const t0 = Date.now();
for (const [ms, tag] of shots) {
  const wait = ms - (Date.now() - t0);
  if (wait > 0) await new Promise(r => setTimeout(r, wait));
  const state = await p.evaluate(() => {
    const ov = document.querySelector('.intro-overlay');
    const wm = document.querySelector('.intro-wordmark');
    const armL = document.querySelector('.intro-arm-left');
    const hero = document.querySelector('.rise');
    return {
      overlay: !!ov,
      overlayOpacity: ov ? getComputedStyle(ov).opacity : null,
      wordmarkScale: wm ? getComputedStyle(wm).transform : null,
      armScale: armL ? getComputedStyle(armL).transform : null,
      heroAnim: hero ? getComputedStyle(hero).opacity : null,
      bodyOverflow: document.body.style.overflow,
    };
  });
  console.log(tag, ms + 'ms', JSON.stringify(state));
  await p.screenshot({ path: `/tmp/intro_${tag}.png` });
}

// second load in the same session should skip
await p.reload({ waitUntil: 'domcontentloaded' });
await new Promise(r => setTimeout(r, 400));
const second = await p.evaluate(() => !!document.querySelector('.intro-overlay'));
console.log('second load overlay present:', second);
await b.close();
