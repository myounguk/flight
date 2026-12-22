/* Flight Tracker — offline-first service worker.
   모든 자원을 설치 시 사전 캐시하고, 네트워크가 없어도 캐시만으로 동작한다.
   v9: 자동 따라가기(◎ 활성 글로우·드래그 시 해제) + 지도 방향 전환(북쪽 고정 ↔ 진행 방향 위, 라벨 항상 바르게). */
const CACHE = 'flight-tracker-v9';
const ASSETS = [
  './',
  './index.html',
  './app.js',
  './mapdata.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

// HTTP 캐시(GitHub Pages는 HTML을 최대 10분 캐시)를 건너뛰고 항상 새 파일을 받아 캐시한다.
// 이렇게 해야 새 버전을 올렸을 때 기존 사용자의 캐시가 옛 파일로 채워지지 않는다.
const REQUESTS = ASSETS.map((url) => new Request(url, { cache: 'reload' }));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(REQUESTS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 페이지 이동은 네트워크 우선(새 버전 반영), 실패하면 캐시된 index.html (오프라인에서 바로 열림)
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
        }
        return res;
      }).catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // 캐시 우선, 없으면 네트워크 → 캐시 저장
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
