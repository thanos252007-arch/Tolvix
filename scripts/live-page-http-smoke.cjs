const fs = require('node:fs');
const path = require('node:path');

const BASE = (process.env.TOLVIX_BASE_URL || 'https://tolvix.in').replace(/\/$/, '');
const USER_AGENT = 'TolvixProductionSmoke/1.0 (+https://tolvix.in)';
const CONCURRENCY = 6;

async function fetchText(url) {
  return fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(30000),
    headers: {
      'User-Agent': USER_AGENT,
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
  });
}

async function main() {
  const sitemapResponse = await fetchText(BASE + '/sitemap.xml');
  if (!sitemapResponse.ok) throw new Error('Production sitemap returned HTTP ' + sitemapResponse.status);
  const sitemap = await sitemapResponse.text();
  const urls = [...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)]
    .map(match => {
      const parsed = new URL(match[1].trim(), BASE);
      return BASE + parsed.pathname + parsed.search;
    });
  if (!urls.length) throw new Error('No URLs found in production sitemap.');

  const results = [];
  const failures = [];
  let next = 0;
  async function worker() {
    while (true) {
      const index = next++;
      if (index >= urls.length) return;
      const url = urls[index];
      try {
        const response = await fetchText(url);
        const contentType = response.headers.get('content-type') || '';
        const body = await response.text();
        const title = (body.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [,''])[1]
          .replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        const issues = [];
        if (response.status !== 200) issues.push('HTTP ' + response.status);
        if (!contentType.toLowerCase().includes('text/html')) issues.push('unexpected content-type: ' + contentType);
        if (body.length < 300) issues.push('response body too small (' + body.length + ' bytes)');
        if (!title) issues.push('missing document title');
        const result = { url, status: response.status, finalUrl: response.url, contentType, bytes: body.length, title, issues };
        results.push(result);
        if (issues.length) failures.push(url + ': ' + issues.join(', '));
      } catch (error) {
        const result = { url, status: 0, bytes: 0, issues: [error.message] };
        results.push(result);
        failures.push(url + ': ' + error.message);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, urls.length) }, worker));
  results.sort((a, b) => a.url.localeCompare(b.url));
  fs.mkdirSync('playwright-report', { recursive: true });
  fs.writeFileSync(path.join('playwright-report', 'live-http-smoke.json'), JSON.stringify({
    checkedAt: new Date().toISOString(),
    baseUrl: BASE,
    userAgent: USER_AGENT,
    discoveredUrls: urls.length,
    checkedUrls: results.length,
    failures: failures.length,
    results,
    errors: failures,
  }, null, 2));
  console.log('Production HTTP verification: ' + results.length + ' URLs checked; ' + failures.length + ' failures.');
  console.log('Cloudflare security was not changed. Requests use an identified, descriptive QA User-Agent.');
  if (failures.length) {
    console.error(failures.slice(0, 100).join('\n'));
    process.exitCode = 1;
  } else {
    console.log('PASS: all sitemap pages returned HTTP 200 with HTML content and a document title.');
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
