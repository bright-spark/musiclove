/**
 * Vercel Web Analytics loader for this static (no-bundler) site.
 * Loads the first-party script Vercel serves at /_vercel/insights/script.js.
 * Off Vercel (local dev) that path 404s, so we fall back to the CDN debug
 * script, which logs events to the console without sending them.
 */
(function () {
  if (window.__vercelAnalyticsLoaded) return;
  window.__vercelAnalyticsLoaded = true;

  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };

  window.va('beforeSend', function (event) {
    if (event.url.includes('/private')) {
      return null;
    }
    return event;
  });

  function load(src, onError) {
    var script = document.createElement('script');
    script.defer = true;
    script.src = src;
    if (onError) script.onerror = onError;
    document.head.appendChild(script);
  }

  load('/_vercel/insights/script.js', function () {
    load('https://cdn.vercel-insights.com/v1/script.debug.js');
  });
})();
