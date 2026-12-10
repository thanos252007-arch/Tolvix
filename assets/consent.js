(() => {
  "use strict";
  const KEY = "tolvix-analytics-consent-v1";
  const GA_ID = "G-WH86KPZW58";
  let analyticsStarted = false;
  window['ga-disable-' + GA_ID] = true;

  function readChoice() {
    try { return localStorage.getItem(KEY); } catch (_) { return null; }
  }

  function saveChoice(choice) {
    try { localStorage.setItem(KEY, choice); } catch (_) {}
  }

  function loadAnalytics() {
    if (analyticsStarted) return;
    analyticsStarted = true;
    window['ga-disable-' + GA_ID] = false;
    window.dataLayer = window.dataLayer || [];
    // Do not replay interactions queued before consent; retain only tag setup commands.
    window.dataLayer = window.dataLayer.filter(command =>
      command && (command[0] === 'js' || command[0] === 'config' || command[0] === 'consent')
    );
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    script.onerror = () => { analyticsStarted = false; };
    document.head.appendChild(script);
  }

  const style = document.createElement("style");
  style.textContent = `
    #tolvix-consent-banner{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;max-width:760px;margin:0 auto;padding:20px;border:1px solid #cbd5e1;border-radius:16px;background:#fff;color:#111827;box-shadow:0 16px 48px rgba(0,0,0,.22);font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}
    #tolvix-consent-banner[hidden]{display:none}
    #tolvix-consent-banner h2{margin:0 0 7px;font-size:18px;line-height:1.3;color:#111827}
    #tolvix-consent-banner p{margin:0 0 14px;color:#374151}
    #tolvix-consent-banner a{color:#1d4ed8;text-decoration:underline}
    #tolvix-consent-actions{display:flex;flex-wrap:wrap;gap:9px}
    #tolvix-consent-actions button,#tolvix-privacy-settings{min-height:42px;padding:9px 14px;border:1px solid #9ca3af;border-radius:9px;background:#fff;color:#111827;font:600 14px system-ui;cursor:pointer}
    #tolvix-consent-actions button.primary{background:#111827;border-color:#111827;color:#fff}
    #tolvix-privacy-settings{position:fixed;z-index:2147482999;right:14px;bottom:14px;box-shadow:0 4px 16px rgba(0,0,0,.16)}
    #tolvix-privacy-settings:focus-visible,#tolvix-consent-actions button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
    @media(prefers-color-scheme:dark){#tolvix-consent-banner{background:#111827;color:#f9fafb;border-color:#475569}#tolvix-consent-banner h2{color:#f9fafb}#tolvix-consent-banner p{color:#d1d5db}#tolvix-consent-banner a{color:#93c5fd}#tolvix-consent-actions button,#tolvix-privacy-settings{background:#1f2937;color:#f9fafb;border-color:#64748b}#tolvix-consent-actions button.primary{background:#f9fafb;color:#111827}}
    @media(max-width:520px){#tolvix-consent-banner{left:10px;right:10px;bottom:10px;padding:16px}#tolvix-consent-actions button{flex:1 1 100%}#tolvix-privacy-settings{right:10px;bottom:10px}}
  `;
  document.head.appendChild(style);

  const banner = document.createElement("section");
  banner.id = "tolvix-consent-banner";
  banner.setAttribute("role", "dialog");
  banner.setAttribute("aria-modal", "false");
  banner.setAttribute("aria-labelledby", "tolvix-consent-title");
  banner.setAttribute("aria-describedby", "tolvix-consent-copy");
  banner.hidden = true;
  banner.innerHTML = `
    <h2 id="tolvix-consent-title">Your privacy choices</h2>
    <p id="tolvix-consent-copy">Tolvix uses Google Analytics to understand visits and improve the site. Analytics is optional. Choose whether to allow the Google Analytics tag to load. You can change this choice later in Privacy settings. Read our <a href="/privacy.html">Privacy Policy</a>.</p>
    <div id="tolvix-consent-actions">
      <button type="button" class="primary" data-choice="accepted">Allow analytics</button>
      <button type="button" data-choice="rejected">Reject analytics</button>
    </div>`;
  document.body.appendChild(banner);

  const settings = document.createElement("button");
  settings.id = "tolvix-privacy-settings";
  settings.type = "button";
  settings.textContent = "Privacy settings";
  settings.setAttribute("aria-label", "Open privacy and analytics consent settings");
  document.body.appendChild(settings);

  function showBanner() {
    banner.hidden = false;
    settings.hidden = true;
    const first = banner.querySelector("button");
    if (first) first.focus();
  }
  function hideBanner() {
    banner.hidden = true;
    settings.hidden = false;
  }
  function applyChoice(choice) {
    saveChoice(choice);
    if (choice === "accepted") {
      window['ga-disable-' + GA_ID] = false;
      loadAnalytics();
    } else {
      window['ga-disable-' + GA_ID] = true;
    }
    hideBanner();
    settings.textContent = choice === "accepted" ? "Privacy settings" : "Privacy settings";
  }

  banner.addEventListener("click", event => {
    const button = event.target.closest("button[data-choice]");
    if (button) applyChoice(button.dataset.choice);
  });
  settings.addEventListener("click", showBanner);

  const choice = readChoice();
  if (choice === "accepted") loadAnalytics();
  else if (choice === "rejected") {
    window['ga-disable-' + GA_ID] = true;
    hideBanner();
  } else showBanner();
})();