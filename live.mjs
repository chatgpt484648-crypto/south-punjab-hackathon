import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox','--disable-gpu','--hide-scrollbars'] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 1000 });
await p.goto('https://muzaffargarh-hackathon.vercel.app/register', { waitUntil: 'networkidle0' });
const inputs = await p.$$('input[type="text"], input[type="email"], input[type="tel"], input:not([type])');
const vals = ['Live Check','livecheck@example.com','03001112223','NFC IET','React'];
let i = 0;
for (const el of inputs) { if (i < vals.length) { await el.type(vals[i]); i++; } }
await p.evaluate(() => [...document.querySelectorAll('button')].find(x => x.textContent.includes('Continue to payment')).click());
await new Promise(r => setTimeout(r, 800));
const txt = await p.evaluate(() => document.body.innerText);
console.log('jazzcash shown:', txt.includes('0327-1181717'));
console.log('easypaisa config:', txt.includes('JazzCash'));
await p.screenshot({ path: '/tmp/live_step2.png' });
// switch to easypaisa
await p.evaluate(() => [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Easypaisa').click());
await new Promise(r => setTimeout(r, 500));
const t2 = await p.evaluate(() => document.body.innerText);
console.log('easypaisa shown:', t2.includes('0344-3041789'));
await p.screenshot({ path: '/tmp/live_step2_ep.png' });
await b.close();
