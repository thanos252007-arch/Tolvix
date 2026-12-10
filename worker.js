export default {
 async fetch(request, env) {
  const url = new URL(request.url);

  // Consolidate the temporary workers.dev hostname onto Tolvix's official domain.
  if (url.hostname.endsWith(".workers.dev")) {
   const canonicalUrl = new URL(url.pathname + url.search, "https://tolvix.in");
   return Response.redirect(canonicalUrl.toString(), 301);
  }

  // Keep the former URL Encoder path working after the tool was renamed.
  if (url.pathname === "/tools/url-encoder.html") {
   url.pathname = "/tools/url-encoder-decoder.html";
   return Response.redirect(url.toString(), 301);
  }

  const response = await env.ASSETS.fetch(request);
  const contentType = response.headers.get("content-type") || "";
  if (request.method !== "GET" || !contentType.includes("text/html")) return response;

  // GA4 tags are held back on every HTML page until a visitor explicitly opts in.
  // The inline gtag configuration on the static pages only queues commands locally;
  // consent.js loads the Google tag after the visitor accepts analytics.
  return new HTMLRewriter()
   .on('script[src*="googletagmanager.com/gtag/js"]', {
    element(element) { element.remove(); }
   })
   .on("body", {
    element(element) {
     element.append('<script src="/assets/consent.js" defer></script>', { html: true });
    }
   })
   .transform(response);
 }
};
