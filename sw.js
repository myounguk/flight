/* Flight Tracker — offline-first service worker.
   모든 자원을 설치 시 사전 캐시하고, 네트워크가 없어도 캐시만으로 동작한다.
   v16: 노선 없음(GPS 전용) 모드 — '노선 지우기' 또는 '+ 새 노선'으로 두 칸을 비우고 저장하면 노선·핀·진행률 없이 내 위치만 추적,
        노선이 없을 때 미리보기 토글은 안내 토스트로 막음 · app.js?v=16 캐시 버스팅,
        앱 셸(index.html·app.js)은 네트워크 우선 → 온라인에서는 항상 최신 파일, 오프라인은 캐시 폴백.
   v17: '노선 지우기'·'+ 새 노선' 시 항공편명 입력칸과 상태값도 함께 비움 — 노선 없는 LIVE GPS 모드에 옛 편명이 남지 않음 ·
        app.js?v=17 캐시 버스팅, flight-tracker- 접두사 캐시만 정리.
   v18: 탑승권 사진으로 항공편 자동 입력 — 로컬 바코드 디코더(vendor/zxing.min.js, IATA BCBP QR·PDF417·Aztec) +
        필요할 때만 동적 로드하는 OCR(tesseract.js) · 사진은 기기 밖으로 전송하지 않음 ·
        app.js?v=18 캐시 버스팅, vendor/zxing.min.js 사전 캐시, flight-tracker- 접두사 캐시만 정리.
   v19: 실시간 결항·지연 운항 현황(화면 틀) — 메인 카드 아래 컴팩트 '운항 현황' 배너 + 바텀시트(공항 칩·요약 4칸·출발/도착·지연결항만·편명 검색·항공편 카드),
        한국공항공사 실시간 항공기 운항정보(/info) 호출 · 인증키는 localStorage에만 저장 · 키 없음/코드 30이면 '미리보기 예시' ·
        app.js?v=19 캐시 버스팅, flight-tracker- 접두사 캐시만 정리.
   v20: KAC /info 실응답 호환 수정 — numOfRows 100(101 이상은 코드 04 HTTP_ERROR)으로 페이지당 100편,
        1페이지 totalCount 뒤 남은 페이지 병렬 수신 · 국내(D)+국제(I) 합산 · 실제 rmkKor 상태(수속중·마감예정·탑승중 등) 표시 ·
        app.js?v=20 캐시 버스팅, flight-tracker- 접두사 캐시만 정리.
   v21: 전체 | 국내선 | 국제선 구분 탭 추가 — 추가 API 호출 없이 캐시된 /info 응답의 line(국내/국제)으로 즉시 필터,
        상단 요약(전체·지연·결항)·목록 헤더·하단 안내 연동 · 전체 보기 카드에 국내/국제 배지 · '국내 N편 · 국제 M편' 표시 ·
        app.js?v=21 캐시 버스팅, flight-tracker- 접두사 캐시만 정리. */
const CACHE = 'flight-tracker-v21';
const ASSETS = [
  './',
  './index.html',
  './app.js?v=21',
  './mapdata.js?v=13',
  './vendor/zxing.min.js',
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
      // 같은 도메인(myounguk.github.io)의 다른 앱(DHCTOP 등) 캐시는 지우지 않고 flight 캐시만 정리한다.
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf('flight-tracker-') === 0 && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// 온라인에서는 HTTP 캐시를 재검증(no-cache)해 최신 파일을 받고, 받은 응답을 캐시에 저장한다.
// 오프라인이거나 네트워크 실패 시 캐시로 폴백한다.
function networkFirst(req, fallback) {
  return fetch(req, { cache: 'no-cache' })
    .then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy));
      }
      return res;
    })
    .catch(() => fallback());
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 페이지 이동은 네트워크 우선(새 버전 반영), 실패하면 캐시된 index.html (오프라인에서 바로 열림)
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req, () =>
      caches.match('./index.html').then((hit) => hit || caches.match('./'))
    ));
    return;
  }

  // app.js도 네트워크 우선 — 새 index.html과 이전 캐시 app.js가 섞여 실행되지 않게 한다.
  if (url.pathname.endsWith('/app.js')) {
    event.respondWith(networkFirst(req, () =>
      caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true }))
    ));
    return;
  }

  // 나머지(맵 데이터·아이콘·매니페스트)는 캐시 우선, 없으면 네트워크 → 캐시 저장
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
