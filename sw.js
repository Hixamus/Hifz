const CACHE = "hifz-v4";
self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(["./", "manifest.json", "icon-192.png", "icon-512.png", "noor-hi.webp", "noor-read.webp", "noor-joy.webp", "noor-fire.webp"]))));
// الإنترنت أولا (لتصلك التحديثات)، وإلا النسخة المحفوظة
self.addEventListener("fetch", e => {
  if(e.request.headers.has("range")) return;   // الفيديو يُجلب مباشرة
  if(e.request.method != "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if(r.ok){ const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
