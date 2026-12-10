const BASE = (process.env.TOLVIX_BASE_URL || 'https://tolvix.in').replace(/\\/$/, '');
const UA = 'TolvixConsentDeploymentCheck/1.0 (+https://tolvix.in)';

async function get(path) {
  const response = await fetch(BASE + path, {
    headers: { 'user-agent': UA, accept: 'text/html,application/javascript;q=0.9,*/*;q=0.8' },
    signal: AbortSignal.timeout(20000)
  });
  const body = await response.text();
  return { response, body };
}

(async () => {
  const failures = [];
  for (const path of ['/', '/privacy.html', '/tools/word.html']) {
    try {
      const { response, body } = await get(path);
      if (response.status !== 200) failures.push(path + ': HTTP ' + response.status);
      if (!String(response.headers.get('content-type')).includes('text/html')) failures.push(path + ': not HTML');
      if (!body.includes('/assets/consent.js')) failures.push(path + ': deployed Worker did not inject consent.js');
      if (/src=["']https:\\/\\/www\\.googletagmanager\\.com\\/gtag\\/js/i.test(body)) failures.push(path + ': Google tag script is present before consent');
      if (!/<title[ >]/i.test(body)) failures.push(path + ': missing document title');
    } catch (error) {
      failures.push(path + ': ' + error.message);
    }
  }

  try {
    const { response, body } = await get('/assets/consent.js');
    if (response.status !== 200) failures.push('consent.js: HTTP ' + response.status);
    for (const marker of ['tolvix-analytics-consent-v1', 'Allow analytics', 'Reject analytics', 'Privacy settings', 'G-WH86KPZW58']) {
      if (!body.includes(marker)) failures.push('consent.js missing marker: ' + marker);
    }
  } catch (error) {
    failures.push('consent.js: ' + error.message);
  }

  if (failures.length) {
    console.error('LIVE CONSENT CHECK FAILED:\\n' + failures.join('\\n'));
    process.exit(1);
  }
  console.log('PASS: production homepage, privacy page and word counter inject consent.js; GA4 loader is absent before a choice; deployed consent controller is current.');
})();