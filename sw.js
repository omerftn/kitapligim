var AD = 'kitapligim-1';
var DOSYA = ['./', 'index.html', 'manifest.json', 'pdf.min.js', 'pdf.worker.min.js', 'qr.js', 'ikon-192.png', 'ikon-180.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(AD).then(function (c) { return c.addAll(DOSYA); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (l) { return Promise.all(l.map(function (k) { return k.indexOf('kitapligim-') === 0 && k !== AD ? caches.delete(k) : null; })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { /* yeni sürüm varsa onu, internet yoksa saklananı aç */
    e.respondWith(Promise.race([fetch(e.request), new Promise(function (_, r) { setTimeout(r, 3500); })]).then(function (y) {
      if (y.ok) { var k = y.clone(); caches.open(AD).then(function (c) { c.put('./', k); }); }
      return y;
    }).catch(function () { return caches.open(AD).then(function (c) { return c.match('./'); }); }));
    return;
  }
  e.respondWith(caches.open(AD).then(function (c) { return c.match(e.request, { ignoreSearch: true }).then(function (y) { return y || fetch(e.request); }); }));
});
