/* Phase 7A responsive browser smoke test.
 * Run: node tests/smoke.js
 * Requires Playwright (local npx install is fine).
 */
'use strict';
const assert = require('assert');
const BASE = process.env.CRAPS_BASE || 'http://127.0.0.1:8808/craps-lab';

function loadPlaywright(){
  try { return require('playwright'); }
  catch (e) {
    return require('/root/.npm/_npx/e41f203b7505f1fb/node_modules/playwright');
  }
}

(async () => {
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch({ args: ['--no-sandbox'] });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });

  await page.goto(BASE + '/simulator.html', { waitUntil: 'load' });
  await page.waitForTimeout(400);

  assert.ok((await page.title()).includes('Craps'), 'page title');
  assert.strictEqual(await page.locator('#ct-modebar .ct-modebtn').count(), 3, 'three explicit modes');
  assert.strictEqual(await page.locator('#ct-modebar .ct-modebtn.active').innerText(), 'Standard 3-4-5×');
  assert.ok((await page.locator('#ct-rules').innerText()).includes('Standard'), 'rules text visible');
  assert.strictEqual(await page.locator('.ct-numbox').count(), 6, 'standard has six place numbers');
  assert.strictEqual(await page.locator('.ct-dontcome').count(), 1, 'standard has dark side');

  // Sticky chip + line bet + ROLL.
  await page.locator('.ct-chipbtn[data-chip="25"]').click();
  await page.locator('.ct-pass').click();
  await page.waitForTimeout(100);
  assert.ok((await page.locator('#betlist').innerText()).includes('pass'), 'pass line placed');
  await page.locator('.ct-rollbtn').click();
  await page.waitForTimeout(200);
  assert.ok((await page.locator('#ct-ticker .ct-tick').count()) >= 1, 'roll ticker records a roll');
  assert.strictEqual(await page.locator('#ct-dist .ct-distcol').count(), 11, 'distribution has 2-12 buckets');

  // Place a number, then remove it with right-click.
  await page.locator('.ct-num[data-bet="place"][data-number="6"]').click();
  await page.waitForTimeout(100);
  assert.ok((await page.locator('#betlist').innerText()).includes('place'), 'place 6 placed');
  await page.locator('.ct-num[data-bet="place"][data-number="6"]').click({ button: 'right' });
  await page.waitForTimeout(100);
  assert.ok(!(await page.locator('#betlist').innerText()).includes('place'), 'right-click removes place 6');

  // Accessible remove mode toggle.
  await page.locator('#ct-removebtn').click();
  assert.strictEqual(await page.locator('#ct-removebtn').getAttribute('aria-pressed'), 'true');
  await page.locator('#ct-removebtn').click();
  assert.strictEqual(await page.locator('#ct-removebtn').getAttribute('aria-pressed'), 'false');

  // Add odds on an eligible active Pass/Come if a point is up. Re-place the
  // line after a come-out natural/craps removes it, then keep rolling.
  let oddsAdded = false;
  for (let i = 0; i < 12 && !oddsAdded; i++){
    const btn = page.locator('.ct-oddsbtn').first();
    if (await btn.count()){
      await btn.click();
      await page.waitForTimeout(100);
      oddsAdded = (await page.locator('#betlist').innerText()).includes('odds');
    } else {
      const passZone = page.locator('.ct-pass');
      if (await passZone.count()) await passZone.click();
      await page.locator('.ct-rollbtn').click();
      await page.waitForTimeout(120);
    }
  }
  assert.ok(oddsAdded, 'Add odds appears for an eligible active line bet');

  // Mode switching: crapless removes dark side and adds 2/3/11/12.
  await page.locator('.ct-modebtn[data-mode="crapless"]').click();
  await page.waitForTimeout(400);
  assert.strictEqual(await page.locator('.ct-modebtn.active').innerText(), 'Crapless');
  assert.strictEqual(await page.locator('.ct-numbox').count(), 10, 'crapless has ten place numbers');
  assert.strictEqual(await page.locator('.ct-dontcome').count(), 0, 'crapless hides dark side');
  assert.ok((await page.locator('#ct-rules').innerText()).includes('Crapless'), 'crapless rules visible');

  // Bubble: standard numbers, dark side present, bonus buttons hidden.
  await page.locator('.ct-modebtn[data-mode="bubble"]').click();
  await page.waitForTimeout(400);
  assert.strictEqual(await page.locator('.ct-modebtn.active').innerText(), 'Bubble');
  assert.strictEqual(await page.locator('.ct-numbox').count(), 6, 'bubble has six place numbers');
  assert.strictEqual(await page.locator('.ct-dontcome').count(), 1, 'bubble keeps dark side');
  assert.ok((await page.locator('#ct-rules').innerText()).includes('Bubble'), 'bubble rules visible');
  assert.strictEqual(await page.locator('#betbtns button', { hasText: 'ATS All' }).count(), 0, 'bubble hides ATS');

  // Back to standard for a clean final state.
  await page.locator('.ct-modebtn[data-mode="standard"]').click();
  await page.waitForTimeout(300);

  // Desktop screenshot for visual review.
  await page.screenshot({ path: '/tmp/phase7a-desktop.png', fullPage: true });

  // Mobile: no page-level horizontal overflow; table scrolls inside its own pane.
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  mobile.on('pageerror', e => errors.push('mobile pageerror: ' + e.message));
  await mobile.goto(BASE + '/simulator.html', { waitUntil: 'load' });
  await mobile.waitForTimeout(400);
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  assert.strictEqual(overflow, false, 'mobile page has no horizontal overflow');
  const scrollable = await mobile.evaluate(() => {
    const el = document.querySelector('.ct-tablescroll');
    return !!el && el.scrollWidth > el.clientWidth;
  });
  assert.strictEqual(scrollable, true, 'mobile felt scrolls inside its own pane');
  await mobile.locator('.ct-modebtn[data-mode="crapless"]').click();
  await mobile.waitForTimeout(300);
  assert.strictEqual(await mobile.locator('.ct-numbox').count(), 10, 'mobile mode switch works');
  await mobile.screenshot({ path: '/tmp/phase7a-mobile.png', fullPage: true });

  assert.deepStrictEqual(errors, [], 'no browser console/page errors');
  await browser.close();
  console.log('smoke ok: desktop + mobile, modes, chips, roll ticker, distribution, odds, remove');
})().catch(err => { console.error(err); process.exit(1); });
