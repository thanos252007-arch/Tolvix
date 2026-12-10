const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  const googleTagRequests = [];
  await page.route(/https:\/\/(www\.googletagmanager\.com|www\.google-analytics\.com|region1\.google-analytics\.com)\//, async route => {
    googleTagRequests.push(route.request().url());
    await route.abort();
  });

  const failures = [];
  const check = (condition, message) => { if (!condition) failures.push(message); };
  try {
    await page.goto(process.env.TOLVIX_BASE_URL || 'http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
    await page.locator('#tolvix-consent-banner').waitFor({ state: 'visible', timeout: 10000 });
    await page.waitForTimeout(500);
    check(googleTagRequests.length === 0, 'Google Analytics request occurred before a choice');

    await page.getByRole('button', { name: 'Reject analytics' }).click();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    check(await page.locator('#tolvix-consent-banner').isHidden(), 'Rejected choice was not remembered');
    check(googleTagRequests.length === 0, 'Google Analytics request occurred after rejection');

    await page.getByRole('button', { name: 'Open privacy and analytics consent settings' }).click();
    check(await page.locator('#tolvix-consent-banner').isVisible(), 'Privacy settings did not reopen the banner');
    await page.getByRole('button', { name: 'Allow analytics' }).click();
    await page.waitForTimeout(700);
    check(googleTagRequests.some(url => url.includes('googletagmanager.com/gtag/js')), 'Analytics tag did not load after acceptance');
    check(await page.evaluate(() => localStorage.getItem('tolvix-analytics-consent-v1')) === 'accepted', 'Accepted choice was not saved');

    const requestsAfterAccept = googleTagRequests.length;
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(700);
    check(await page.locator('#tolvix-consent-banner').isHidden(), 'Accepted choice was not remembered after reload');
    check(googleTagRequests.length > requestsAfterAccept, 'Saved acceptance did not load analytics on the next page view');

    await page.getByRole('button', { name: 'Open privacy and analytics consent settings' }).click();
    await page.getByRole('button', { name: 'Reject analytics' }).click();
    check(await page.evaluate(() => localStorage.getItem('tolvix-analytics-consent-v1')) === 'rejected', 'Visitor could not revoke analytics consent');
    check(await page.evaluate(() => window['ga-disable-G-WH86KPZW58'] === true), 'Analytics disable flag was not set after revocation');

    const requestsAfterReject = googleTagRequests.length;
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(500);
    check(await page.locator('#tolvix-consent-banner').isHidden(), 'Rejected choice was not remembered after revocation');
    check(googleTagRequests.length === requestsAfterReject, 'Analytics tag loaded again after revocation');
  } catch (error) {
    failures.push(error.message);
  } finally {
    await browser.close();
  }

  if (failures.length) {
    console.error('CONSENT TEST FAILED:\n' + failures.join('\n'));
    process.exit(1);
  }
  console.log('PASS: GA4 stays blocked until opt-in; reject, saved choice, settings reopen and withdrawal all work.');
})();