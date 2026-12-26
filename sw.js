/* IB DP 통합 가이드북 — 오프라인 지원 서비스 워커 */
const CACHE = 'ib-dp-guide-v19';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/v2.css',
  './assets/bank.js',
  './data/exam-1.js',
  './data/exam-2.js',
  './data/rq.js',
  './vendor/katex/katex.css',
  './vendor/katex/katex.min.js',
  './icon-192-v2.png',
  './icon-512-v2.png',
  './icon-maskable-512-v2.png',
  './apple-touch-icon-v2.png',
  './favicon-32-v2.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.allSettled(ASSETS.map((a) => c.add(a))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 앱 셸은 캐시 우선, 네트워크로 조용히 갱신합니다.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  // 화면 코드와 문항 데이터는 항상 새 것을 먼저 받고, 오프라인일 때만 저장본을 씁니다.
  // (새 index.html과 옛 스크립트가 섞이는 것을 막습니다)
  if (/\.(js|css)$/.test(url.pathname) && !url.pathname.includes('/vendor/')) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy));
        return res;
      }).catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
