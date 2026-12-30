/* 또똣모먼트(DDODDOT MOMENT) v6.4 — 최소 Service Worker
 * · 홈 화면에 추가(PWA standalone) 가능하게 하는 최소 구성
 * · HTML 내비게이션만 네트워크 우선 + 오프라인 폴백 (영상·음악·이미지는 브라우저 기본 처리)
 * · v6.4: 캐시 키 ddoddot-moment-v64 — 구버전 CSS·HTML 캐시 잔존 방지 */
const CACHE = 'ddoddot-moment-v64';
const APP_SCOPE = './';
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll([APP_SCOPE]); }).catch(function () {}));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode !== 'navigate') return;
  e.respondWith(fetch(req).catch(function () { return caches.match(APP_SCOPE); }));
});
