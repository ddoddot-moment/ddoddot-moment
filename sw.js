/* 또똣모먼트(DDODDOT MOMENT) v6.6.10 — 최소 Service Worker
 * · 홈 화면에 추가(PWA standalone) 가능하게 하는 최소 구성
 * · HTML 내비게이션만 네트워크 우선 + 오프라인 폴백 (영상·음악·이미지는 브라우저 기본 처리)
 * · v6.6.10: 캐시 키 ddoddot-moment-v6610 — 하단 1단계 메뉴바 A안(한 줄 반투명 유리 바 · 문구 숨김 · 3칩+▾ 한 줄 · 모바일/패드/PC 동시) 반영 · 구버전 캐시 잔존 방지
 * · v6.6.9: 캐시 키 ddoddot-moment-v669 — 감귤밭(W) 머그컵 김을 v6.6.8 SVG에서 이전 공통 `.steam-box` 4줄 CSS 형태로 복구(blur 4px · 크림 .68 · width 5.2% · height 13.2%) · 구버전 캐시 잔존 방지
 * · v6.6.8: 캐시 키 ddoddot-moment-v668 — 감귤밭(W) 파도 독립 레이어(assets/wave_W_loop.mp4 · assets/wave_W_mask.png) + 머그컵 김 B(SVG) 반영 · 구버전 캐시 잔존 방지
 * · v6.6.7: 캐시 키 ddoddot-moment-v667 — 감귤밭(W) v2 clean 영상·첫 프레임 + 머그컵 CSS 김 + 드로어 두들 v2 아이콘 12종(assets/icons/doodle-*.png) 반영 · 구버전 캐시 잔존 방지
 * · v6.6.6: 캐시 키 ddoddot-moment-v666 — 공간 설정 드로어 개편(헤더 넓게 보기 · 장소/소리 네모 박스 · 창문 열림 기본 · 이모지 0) 반영 · 구버전 캐시 잔존 방지
 * · v6.6.5: 캐시 키 ddoddot-moment-v665 — 입장 영상 복구 · 한 방향 바다 루프(원본 순방향 구간) · 쉐어 테이블 가로 v13·분리 커튼·찻잔 김 · 완료 카드 중복 버튼 제거 · footer 가독성 반영 · 구버전 캐시 잔존 방지
 * · v6.6.4: 캐시 키 ddoddot-moment-v664 — 창가·야외·쉐어 영상 순방향 루프(핑퐁 제거) · 청보리 닫힘 자연 움직임 · 공간 설정 아이콘/명조 타이포 · 인트로 다시 보기 · 넓게 보기 반영 · 구버전 캐시 잔존 방지
 * · v6.6.3: 캐시 키 ddoddot-moment-v663 — 헤더 통합 로고(assets/logo-badge.png) · 세로 스택 카드덱 · 연한 하단 카피라이트 반영 · 구버전 캐시 잔존 방지
 * · v6.6.2: 캐시 키 ddoddot-moment-v662 — 청보리(wM) 닫힘 영상 v6.4 잔잔한 버전 복구 반영
 * · v6.6.1: 쉐어 테이블 세로 v13 fountain(756×1344) 한 장 + 깨끗한 좌우 커튼 레이어(상하 확장 tall 제거) · 대문 자체 호스팅 폰트(assets/fonts/*.woff2 4종) 프리캐시 */
const CACHE = 'ddoddot-moment-v6610';
const APP_SCOPE = './';
const PRECACHE = [
  APP_SCOPE,
  'manifest.json?v=661',
  'icon-192.png?v=661',
  'icon-512.png?v=661',
  'icon-maskable-192.png?v=661',
  'icon-maskable-512.png?v=661',
  'apple-touch-icon-180.png?v=661',
  'favicon-32.png?v=661',
  'favicon-16.png?v=661',
  'assets/logo-badge.png?v=663',
  'assets/window_share_vert.jpg',
  'assets/window_share_vert_curtain_l.png',
  'assets/window_share_vert_curtain_r.png',
  'assets/window_share.jpg?v=6610',
  'assets/window_share_wide_curtain_l.png?v=6610',
  'assets/window_share_wide_curtain_r.png?v=6610',
  'assets/icons/doodle-bgm.png?v=6610',
  'assets/icons/doodle-wind.png?v=6610',
  'assets/icons/doodle-rain.png?v=6610',
  'assets/icons/doodle-birds.png?v=6610',
  'assets/icons/doodle-pencil.png?v=6610',
  'assets/icons/doodle-bowl.png?v=6610',
  'assets/icons/doodle-tangerine.png?v=6610',
  'assets/icons/doodle-sea.png?v=6610',
  'assets/icons/doodle-stonewall.png?v=6610',
  'assets/icons/doodle-barley.png?v=6610',
  'assets/icons/doodle-canola.png?v=6610',
  'assets/icons/doodle-mug.png?v=6610',
  'assets/wave_W_loop.mp4?v=6610',
  'assets/wave_W_mask.png?v=6610',
  'assets/fonts/hahmlet-300.woff2',
  'assets/fonts/gowun-batang-400.woff2',
  'assets/fonts/gowun-batang-700.woff2',
  'assets/fonts/playfair-display-italic-600.woff2'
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
  if (req.mode !== 'navigate') {
    /* v6.6.1 : 자체 호스팅 폰트·쉐어 테이블 세로 에셋은 캐시 우선(실패 시 네트워크) — 외부 CDN 차단·오프라인에도 글꼴·구도 유지
     * v6.6.3 : 헤더 통합 로고(assets/logo-badge.png)도 캐시 우선 */
    try {
      const u = new URL(req.url);
      if (u.origin === self.location.origin && (/\/assets\/fonts\//.test(u.pathname) || /window_share_vert/.test(u.pathname) || /\/assets\/logo-badge\.png$/.test(u.pathname))) {
        e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || fetch(req); }));
      }
    } catch (err) {}
    return;
  }
  e.respondWith(fetch(req).catch(function () { return caches.match(APP_SCOPE); }));
});
