import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const address = 'http://127.0.0.1:4173';
const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { stdio: 'inherit' });
let browser;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function checkOverflow(page, label) {
  const result = await page.evaluate(() => ({
    viewport: window.innerWidth,
    body: document.documentElement.scrollWidth,
    hero: (() => { const heading = document.querySelector('.hh-hero-title h1'); const range = document.createRange(); range.selectNodeContents(heading); return range.getBoundingClientRect().right; })(),
  }));
  assert.ok(result.body <= result.viewport + 1, label + ' horizontal overflow: ' + JSON.stringify(result));
  assert.ok(result.hero <= result.viewport, label + ' hero title exceeds viewport: ' + JSON.stringify(result));
}

try {
  await mkdir('qa-screenshots', { recursive: true });
  let ready = false;
  for (let i = 0; i < 45; i++) {
    try { if ((await fetch(address)).ok) { ready = true; break; } } catch { /* wait */ }
    await sleep(500);
  }
  assert.ok(ready, 'Preview server did not start');
  browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  // Never send requests to the real backend from automated checks.
  await desktop.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== address) return route.abort();
    if (url.pathname === '/api/access-request') {
      const data = route.request().postDataJSON();
      assert.equal(data.name, 'QA Sample');
      assert.equal(data.email, 'qa@example.invalid');
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' });
    }
    return route.continue();
  });
  const page = await desktop.newPage();
  const runtimeErrors = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  await page.goto(address);
  await page.locator('.brand-loader').waitFor({ state: 'hidden', timeout: 8000 });
  assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
  await checkOverflow(page, 'Desktop');
  await page.screenshot({ path: 'qa-screenshots/desktop-hero.png' });
  await page.locator('#works').scrollIntoViewIfNeeded();
  assert.equal(await page.locator('.hh-work-card').count(), 5);
  await page.locator('.hh-work-card').first().scrollIntoViewIfNeeded();
  await sleep(300);
  await page.screenshot({ path: 'qa-screenshots/desktop-work.png' });
  await page.getByRole('button', { name: '汽车数字化', exact: true }).click();
  assert.equal(await page.locator('.hh-work-card').count(), 3);
  await page.getByRole('button', { name: '全部', exact: true }).click();
  assert.equal(await page.locator('.hh-work-card').count(), 5);
  await page.getByRole('button', { name: 'English', exact: true }).click();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  assert.equal(await page.locator('#works h2').textContent(), 'Selected Work');
  await page.reload();
  await page.locator('.brand-loader').waitFor({ state: 'hidden', timeout: 8000 });
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.getByRole('button', { name: '中文', exact: true }).click();
  await page.locator('#experiments').scrollIntoViewIfNeeded();
  await page.locator('.hh-experiment summary').first().click();
  assert.equal(await page.locator('.hh-experiment').first().getAttribute('open'), '');
  await page.locator('.hh-notes summary').first().click();
  assert.equal(await page.locator('.hh-notes details').first().getAttribute('open'), '');
  await page.locator('#about').evaluate((element) => element.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await page.locator('.hh-profile-signature').waitFor({ state: 'visible' });
  await sleep(250);
  assert.ok(await page.locator('.hh-profile-signature').isVisible());
  await page.screenshot({ path: 'qa-screenshots/desktop-about.png' });
  await page.locator('#experiments').evaluate((element) => element.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await sleep(250);
  await page.screenshot({ path: 'qa-screenshots/desktop-lab.png' });
  await page.locator('.hh-nav-access').click();
  await page.getByRole('button', { name: '提交申请', exact: true }).click();
  assert.ok(await page.getByText('请输入姓名或称呼。').isVisible());
  await page.getByLabel('姓名 / 称呼').fill('QA Sample');
  await page.locator('input[type=email]').fill('qa@example.invalid');
  await page.screenshot({ path: 'qa-screenshots/access-modal.png' });
  await page.getByRole('button', { name: '提交申请', exact: true }).click();
  await page.getByRole('heading', { name: '申请已提交，等待审核' }).waitFor();
  await page.getByRole('button', { name: '继续浏览' }).click();
  assert.ok(await page.getByRole('button', { name: '审核中', exact: true }).isVisible());
  await page.locator('.hh-work-image').first().click();
  await page.getByRole('heading', { name: '申请已提交，等待审核' }).waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  assert.deepEqual(runtimeErrors, [], 'Uncaught browser runtime errors');
  console.log('Desktop: filters, language persistence, notes, lab, validation and mocked access request passed.');

  const mobile = await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, deviceScaleFactor: 1, reducedMotion: 'reduce', hasTouch: true });
  await mobile.route('**/*', (route) => new URL(route.request().url()).origin === address ? route.continue() : route.abort());
  const phone = await mobile.newPage();
  await phone.goto(address);
  await phone.locator('.brand-loader').waitFor({ state: 'hidden', timeout: 8000 });
  await checkOverflow(phone, 'Mobile');
  await phone.screenshot({ path: 'qa-screenshots/mobile-hero.png' });
  await phone.getByRole('button', { name: '打开菜单' }).click();
  await phone.locator('#hh-mobile-nav').getByRole('link', { name: '精选作品', exact: true }).click();
  assert.equal(await phone.locator('#hh-mobile-nav').count(), 0);
  await phone.locator('.hh-work-card').first().scrollIntoViewIfNeeded();
  await sleep(300);
  await phone.screenshot({ path: 'qa-screenshots/mobile-work.png' });
  await phone.getByRole('button', { name: 'English', exact: true }).click();
  assert.equal(await phone.locator('html').getAttribute('lang'), 'en');
  await checkOverflow(phone, 'Mobile English');
  console.log('Mobile 375 × 812: menu, language switch and horizontal overflow checks passed.');
  const basic = await browser.newContext({viewport: {width: 390,height: 844}, reducedMotion: 'no-preference'});
  await basic.route('**/*', (route) => new URL(route.request().url()).origin === address ? route.continue() : route.abort());
  await basic.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
      return String(kind).includes('webgl') ? null : original.call(this, kind, ...args);
    };
  });
  const fallback = await basic.newPage();
  const errors = [];
  fallback.on('pageerror', err => errors.push(err.message));
  await fallback.goto(address);
  await fallback.locator('.hh-gridscan').waitFor({state:'attached'});
  await fallback.locator('.brand-loader').waitFor({state:'hidden',timeout:8000});
  await sleep(900);
  await fallback.getByRole('button',{name:'申请完整作品',exact:true}).click({timeout:6000});
  await fallback.getByRole('dialog').waitFor({timeout:5000});
  assert.deepEqual(errors, []);
  console.log('WebGL disabled: homepage and request dialog passed.');
} finally {
  await browser?.close();
  server.kill('SIGTERM');
}
