export default {
 async fetch(request, env) {
  const url = new URL(request.url);

  // Consolidate the temporary workers.dev hostname onto Tolvix's official domain.
  // Preserve the requested path and query string so existing links keep working.
  if (url.hostname.endsWith(".workers.dev")) {
   const canonicalUrl = new URL(url.pathname + url.search, "https://tolvix.in");
   return Response.redirect(canonicalUrl.toString(), 301);
  }

  // Keep the former URL Encoder path working after the tool was renamed.
  if (url.pathname === "/tools/url-encoder.html") {
   url.pathname = "/tools/url-encoder-decoder.html";
   return Response.redirect(url.toString(), 301);
  }

  // This project uses Cloudflare Workers Static Assets for all other requests.
  return env.ASSETS.fetch(request);
 }
};
