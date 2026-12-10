const { chromium } = require('playwright');
const fs = require('node:fs');

const BASE = process.env.TOLVIX_BASE_URL || 'http://127.0.0.1:4173';
const failures = [];
const results = [];

async function inspect(browser, url, label, viewport) {
  const page = await browser.newPage({ viewport, isMobile: viewport.width <= 430, hasTouch: viewport.width <= 430 });
  await page.addInitScript(() => localStorage.setItem('tolvix-analytics-consent-v1', 'rejected'));
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(e.message));
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(350);
    const data = await page.evaluate(() => {
      const nav = document.querySelector('header nav');
      const links = nav?.querySelector('.links');
      const rect = links?.getBoundingClientRect();
      return {
        status: document.readyState,
        title: document.title.trim(),
        h1: [...document.querySelectorAll('h1')].some(x => x.innerText.trim()),
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        navExists: !!nav,
        navLinks: links?.querySelectorAll('a').length || 0,
        navWidth: rect?.width || 0,
        navVisible: !!links && getComputedStyle(links).display !== 'none',
        menuButton: !!nav?.querySelector('.mobile-menu-toggle'),
      };
    });
    const issues = [];
    if (!response || response.status() !== 200) issues.push('HTTP ' + (response?.status() || 'no response'));
    if (!data.title) issues.push('missing title');
    if (!data.h1) issues.push('missing H1');
    if (!data.navExists || !data.navLinks) issues.push('missing primary navigation');
    if (data.documentWidth > data.viewportWidth + 2) issues.push('horizontal overflow ' + data.documentWidth + 'px > ' + data.viewportWidth + 'px');
    if (viewport.width <= 430 && !data.navVisible && !data.menuButton) issues.push('mobile navigation is hidden without a menu control');
    for (const error of pageErrors) issues.push('uncaught JS: ' + error);
    results.push({ page: label, viewport: viewport.width + 'x' + viewport.height, http: response?.status() || 0, ...data, pageErrors, issues });
    for (const issue of issues) failures.push(label + ' [' + viewport.width + 'px]: ' + issue);
  } catch (error) {
    failures.push(label + ' [' + viewport.width + 'px]: ' + error.message);
    results.push({ page: label, viewport: viewport.width + 'x' + viewport.height, issues: [error.message] });
  } finally {
    await page.close();
  }
}

(async () => {
  const sitemap = await fetch(BASE + '/sitemap.xml');
  if (!sitemap.ok) throw new Error('Sitemap HTTP ' + sitemap.status);
  const xml = await sitemap.text();
  const guideUrls = [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)]
    .map(m => new URL(m[1].trim(), BASE))
    .filter(u => u.pathname.startsWith('/guides/'))
    .map(u => BASE + u.pathname);
  if (guideUrls.length !== 39) throw new Error('Expected 39 sitemap guide URLs; found ' + guideUrls.length);
  const targets = [{ url: BASE + '/', label: 'homepage' }, ...guideUrls.map(url => ({ url, label: new URL(url).pathname }))];
  const browser = await chromium.launch({ headless: true });
  for (const target of targets) {
    await inspect(browser, target.url, target.label, { width: 1365, height: 900 });
    await inspect(browser, target.url, target.label, { width: 390, height: 844 });
  }
  const home = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await home.addInitScript(() => localStorage.setItem('tolvix-analytics-consent-v1', 'rejected'));
  try {
    await home.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const menu = home.locator('header nav .mobile-menu-toggle');
    if (await menu.count()) {
      await menu.click();
      const expanded = await menu.getAttribute('aria-expanded');
      const visible = await home.locator('header nav .links.is-open').isVisible();
      if (expanded !== 'true' || !visible) failures.push('homepage mobile menu did not open accessibly');
      const guideLink = home.locator('header nav .links a[href="#guides"]');
      if (await guideLink.count()) await guideLink.click();
      const closed = await menu.getAttribute('aria-expanded');
      if (closed !== 'false') failures.push('homepage mobile menu did not close after navigation');
    } else {
      failures.push('homepage mobile menu button was not injected');
    }
  } catch (e) {
    failures.push('homepage mobile menu interaction failed: ' + e.message);
  } finally {
    await home.close();
    await browser.close();
  }
  fs.mkdirSync('playwright-report', { recursive: true });
  fs.writeFileSync('playwright-report/content-mobile-results.json', JSON.stringify({
    testedAt: new Date().toISOString(), pages: targets.length, pageRuns: results.length,
    failures: failures.length, errors: failures, results
  }, null, 2));
  console.log('Homepage + ' + guideUrls.length + ' guides; desktop/mobile runs: ' + results.length + '; failures: ' + failures.length);
  if (failures.length) {
    console.error(failures.slice(0, 100).join('\n'));
    process.exitCode = 1;
  } else {
    console.log('PASS: homepage and all 39 guides passed desktop/mobile layout and navigation smoke checks.');
  }
})();
