/* 또똣모먼트(DDODDOT MOMENT) v6.5.1 — 최소 Service Worker
 * · 홈 화면에 추가(PWA standalone) 가능하게 하는 최소 구성
 * · HTML 내비게이션만 네트워크 우선 + 오프라인 폴백 (영상·음악·이미지는 브라우저 기본 처리)
 * · v6.5.1: 캐시 키 ddoddot-moment-v651 — 구버전 CSS·HTML 캐시 잔존 방지
 * · v6.5.1: 앱 아이콘 세트(any 192/512 · maskable 192/512 · apple-touch 180 · favicon 32/16) 프리캐시 */
const CACHE = 'ddoddot-moment-v651';
const APP_SCOPE = './';
const PRECACHE = [
  APP_SCOPE,
  'manifest.json?v=651',
  'icon-192.png?v=651',
  'icon-512.png?v=651',
  'icon-maskable-192.png?v=651',
  'icon-maskable-512.png?v=651',
  'apple-touch-icon-180.png?v=651',
  'favicon-32.png?v=651',
  'favicon-16.png?v=651'
];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(PRECACHE.map(function (u) { return c.add(u).catch(function () {}); }));
  }).catch(function () {}));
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
