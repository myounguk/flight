/* Flight Tracker — 오프라인 비행 트래커 (단일 파일, 외부 의존 없음) */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   *  데이터: 공항 · 도시 · 내장 지도
   * ------------------------------------------------------------------ */
  var AIRPORTS = [
    // 국내 주요 공항
    { iata: 'GMP', name: '김포국제공항', city: '서울', lat: 37.5583, lon: 126.7906, grp: 'dom' },
    { iata: 'ICN', name: '인천국제공항', city: '인천', lat: 37.4602, lon: 126.4407, grp: 'dom' },
    { iata: 'CJU', name: '제주국제공항', city: '제주', lat: 33.5113, lon: 126.4930, grp: 'dom' },
    { iata: 'PUS', name: '김해국제공항', city: '부산', lat: 35.1795, lon: 128.9382, grp: 'dom' },
    { iata: 'TAE', name: '대구국제공항', city: '대구', lat: 35.8941, lon: 128.6589, grp: 'dom' },
    { iata: 'CJJ', name: '청주국제공항', city: '청주', lat: 36.7166, lon: 127.4991, grp: 'dom' },
    { iata: 'KWJ', name: '광주공항', city: '광주', lat: 35.1264, lon: 126.8089, grp: 'dom' },
    { iata: 'RSU', name: '여수공항', city: '여수', lat: 34.8423, lon: 127.6169, grp: 'dom' },
    { iata: 'USN', name: '울산공항', city: '울산', lat: 35.5935, lon: 129.3520, grp: 'dom' },
    { iata: 'POH', name: '포항경주공항', city: '포항', lat: 35.9879, lon: 129.4204, grp: 'dom' },
    { iata: 'KUV', name: '군산공항', city: '군산', lat: 35.9038, lon: 126.6160, grp: 'dom' },
    { iata: 'WJU', name: '원주공항', city: '원주', lat: 37.4381, lon: 127.9603, grp: 'dom' },
    { iata: 'YNY', name: '양양국제공항', city: '양양', lat: 38.0611, lon: 128.6690, grp: 'dom' },
    { iata: 'MWX', name: '무안국제공항', city: '무안', lat: 34.9914, lon: 126.3828, grp: 'dom' },
    { iata: 'HIN', name: '사천공항', city: '진주', lat: 35.0886, lon: 128.0706, grp: 'dom' },
    { iata: 'KAG', name: '강릉공항', city: '강릉', lat: 37.7536, lon: 128.9439, grp: 'dom' },
    // 대표 근거리 국제공항
    { iata: 'NRT', name: '나리타국제공항', city: '도쿄', lat: 35.7720, lon: 140.3929, grp: 'int' },
    { iata: 'HND', name: '하네다공항', city: '도쿄', lat: 35.5494, lon: 139.7798, grp: 'int' },
    { iata: 'KIX', name: '간사이국제공항', city: '오사카', lat: 34.4347, lon: 135.2440, grp: 'int' },
    { iata: 'FUK', name: '후쿠오카공항', city: '후쿠오카', lat: 33.5859, lon: 130.4505, grp: 'int' },
    { iata: 'OKA', name: '나하공항', city: '오키나와', lat: 26.1958, lon: 127.6459, grp: 'int' },
    { iata: 'TPE', name: '타오위안국제공항', city: '타이베이', lat: 25.0777, lon: 121.2328, grp: 'int' },
    { iata: 'PVG', name: '푸둥국제공항', city: '상하이', lat: 31.1443, lon: 121.8083, grp: 'int' },
    { iata: 'HKG', name: '홍콩국제공항', city: '홍콩', lat: 22.3080, lon: 113.9185, grp: 'int' },
    { iata: 'BKK', name: '수완나품국제공항', city: '방콕', lat: 13.6900, lon: 100.7501, grp: 'int' },
    { iata: 'DAD', name: '다낭국제공항', city: '다낭', lat: 16.0439, lon: 108.1994, grp: 'int' },
    { iata: 'CTS', name: '신치토세공항', city: '삿포로', lat: 42.7752, lon: 141.6923, grp: 'int' },
    { iata: 'KMJ', name: '구마모토공항', city: '구마모토', lat: 32.8373, lon: 130.8551, grp: 'int' },
    { iata: 'KHH', name: '가오슝국제공항', city: '가오슝', lat: 22.5771, lon: 120.3500, grp: 'int' },
    { iata: 'MNL', name: '니노이아키노국제공항', city: '마닐라', lat: 14.5086, lon: 121.0198, grp: 'int' },
    { iata: 'SGN', name: '떤선녓국제공항', city: '호찌민', lat: 10.8188, lon: 106.6519, grp: 'int' },
    { iata: 'SIN', name: '창이국제공항', city: '싱가포르', lat: 1.3644, lon: 103.9915, grp: 'int' },
    { iata: 'PEK', name: '베이징 서우두공항', city: '베이징', lat: 40.0799, lon: 116.6031, grp: 'int' },
    // 다이빙 여행지 국제공항
    { iata: 'TAG', name: '보홀 팡라오국제공항', city: '보홀', lat: 9.5639, lon: 123.7706, grp: 'int' },
    { iata: 'CEB', name: '막탄 세부국제공항', city: '세부', lat: 10.3075, lon: 123.9794, grp: 'int' },
    { iata: 'DPS', name: '응우라라이국제공항', city: '발리', lat: -8.7482, lon: 115.1672, grp: 'int' }
  ];
  var AP_BY_CODE = {};
  AIRPORTS.forEach(function (a) { AP_BY_CODE[a.iata] = a; });

  // [lon, lat, 이름, 등급(1=대도시, 2=중도시, 3=소도시)]
  // 대한민국 시·군·읍·면 지명은 mapdata.js(FLIGHT_MAP.cities / towns)에서 불러온다.
  var CITIES = [
    [125.7625, 39.0392, '평양', 1], [127.4414, 39.1525, '원산', 3], [127.5364, 39.9183, '함흥', 3],
    [129.7754, 41.7956, '청진', 3], [124.4052, 40.1006, '신의주', 3], [126.5546, 37.9709, '개성', 3],
    [130.4017, 33.5904, '후쿠오카', 1], [130.2988, 33.2494, '사가', 3], [129.8777, 32.7503, '나가사키', 2],
    [130.7079, 32.8031, '구마모토', 2], [130.5571, 31.5966, '가고시마', 2], [131.6126, 33.2382, '오이타', 3],
    [131.4202, 31.9077, '미야자키', 3], [132.7657, 33.8392, '마쓰야마', 3], [132.4553, 34.3853, '히로시마', 2],
    [133.9195, 34.6551, '오카야마', 2], [133.5311, 33.5597, '고치', 3], [134.5548, 34.0703, '도쿠시마', 3],
    [134.2377, 35.5039, '돗토리', 3], [133.0505, 35.4723, '마쓰에', 3], [131.4714, 34.1858, '야마구치', 3],
    [129.7155, 33.1799, '사세보', 3], [135.5023, 34.6937, '오사카', 1], [135.7681, 35.0116, '교토', 2],
    [136.9066, 35.1815, '나고야', 1], [139.6503, 35.6762, '도쿄', 1],
    [136.6562, 36.5613, '가나자와', 3], [139.0364, 37.9161, '니가타', 2], [140.8694, 38.2682, '센다이', 2],
    [141.3545, 43.0618, '삿포로', 1], [140.7288, 41.7687, '하코다테', 3], [127.6809, 26.2124, '나하', 1],
    [120.3826, 36.0671, '칭다오', 2], [121.6147, 38.914, '다롄', 2], [121.4479, 37.4638, '옌타이', 3],
    [122.1204, 37.5128, '웨이하이', 3], [121.4737, 31.2304, '상하이', 1], [118.7969, 32.0603, '난징', 2],
    [120.1551, 30.2741, '항저우', 2], [121.544, 29.8683, '닝보', 3], [119.2965, 26.0745, '푸저우', 2],
    [118.0894, 24.4798, '샤먼', 2], [113.2644, 23.1291, '광저우', 1], [114.0579, 22.5431, '선전', 2],
    [114.1694, 22.3193, '홍콩', 1], [121.5654, 25.033, '타이베이', 1], [120.3014, 22.6273, '가오슝', 2],
    [116.4074, 39.9042, '베이징', 1], [117.3616, 39.3434, '톈진', 2], [123.4315, 41.8057, '선양', 2],
    [125.3235, 43.8171, '창춘', 2], [126.5349, 45.8038, '하얼빈', 2], [129.5078, 42.9048, '옌지', 3],
    [105.8542, 21.0285, '하노이', 1], [108.2022, 16.0544, '다낭', 2], [106.6297, 10.8231, '호찌민', 1],
    [100.5018, 13.7563, '방콕', 1], [98.9853, 18.7883, '치앙마이', 2], [120.9842, 14.5995, '마닐라', 1],
    [123.8854, 10.3157, '세부', 2], [103.8198, 1.3521, '싱가포르', 1], [101.6869, 3.139, '쿠알라룸푸르', 1],
    [104.9282, 11.5564, '프놈펜', 2], [102.6331, 17.9757, '비엔티안', 2], [96.1951, 16.8661, '양곤', 2],
    [131.8855, 43.1155, '블라디보스토크', 2], [142.738, 46.9591, '유즈노사할린스크', 3]
  ];

  var LAND = window.FLIGHT_LAND || [];
  var MAP = window.FLIGHT_MAP || {};
  var ROAD_ENC = MAP.roads || {};
  var GREEN_RAW = MAP.green || [];
  var PLACES = MAP.cities || [];
  var TOWNS = MAP.towns || [];
  var $ = function (id) { return document.getElementById(id); };

  // mapdata.js 경량 폴리라인 디코더 (base64 알파벳 varint, 델타 좌표)
  var B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  var B64LUT = (function () { var a = new Int8Array(128); for (var i = 0; i < 128; i++) a[i] = -1; for (i = 0; i < 64; i++) a[B64.charCodeAt(i)] = i; return a; })();
  function decodeLine(str, prec) {
    var out = [], i = 0, n = str.length, lon = 0, lat = 0, inv = 1 / Math.pow(10, prec || 4);
    while (i < n) {
      var b, shift = 0, res = 0;
      do { b = B64LUT[str.charCodeAt(i++)]; res |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lon += (res & 1) ? ~(res >> 1) : (res >> 1);
      shift = 0; res = 0;
      do { b = B64LUT[str.charCodeAt(i++)]; res |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
      lat += (res & 1) ? ~(res >> 1) : (res >> 1);
      out.push(lon * inv, lat * inv);
    }
    return out;
  }

  /* ------------------------------------------------------------------ *
   *  투영 (Web Mercator) · 지오데식 유틸
   * ------------------------------------------------------------------ */
  var D2R = Math.PI / 180, R2D = 180 / Math.PI;
  function rad(d) { return d * D2R; }
  function mercX(lon) { return (lon + 180) / 360; }
  function mercY(lat) { var s = Math.sin(lat * D2R); return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI); }
  function invMercLon(x) { return x * 360 - 180; }
  function invMercLat(y) { return R2D * (2 * Math.atan(Math.exp((0.5 - y) * 2 * Math.PI)) - Math.PI / 2); }

  var EARTH_R = 6371.0088;
  function haversineKm(a, b) {
    var p1 = rad(a.lat), p2 = rad(b.lat), dp = p2 - p1, dl = rad(b.lon - a.lon);
    var h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    return 2 * EARTH_R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function bearingDeg(a, b) {
    var p1 = rad(a.lat), p2 = rad(b.lat), dl = rad(b.lon - a.lon);
    var y = Math.sin(dl) * Math.cos(p2);
    var x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
    return (Math.atan2(y, x) * R2D + 360) % 360;
  }
  // 대권 항로 위의 f(0~1) 지점 (구면 선형 보간)
  function gcInterp(a, b, f) {
    var p1 = rad(a.lat), l1 = rad(a.lon), p2 = rad(b.lat), l2 = rad(b.lon);
    var dp = p2 - p1, dl = l2 - l1;
    var h = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
    var d = 2 * Math.asin(Math.min(1, Math.sqrt(h)));
    if (d < 1e-9) return { lat: a.lat, lon: a.lon };
    var A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
    var x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
    var y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
    var z = A * Math.sin(p1) + B * Math.sin(p2);
    return { lat: R2D * Math.atan2(z, Math.sqrt(x * x + y * y)), lon: R2D * Math.atan2(y, x) };
  }

  /* ------------------------------------------------------------------ *
   *  상태
   * ------------------------------------------------------------------ */
  var STORE_KEY = 'flightTracker.v1';
  var DEFAULTS = { flight: '7C106', from: 'CJU', to: 'GMP', memo: '' };
  function loadSettings() {
    var s = {};
    try { s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { s = {}; }
    var out = Object.assign({}, DEFAULTS, s);
    // 노선 없음(GPS 전용) 모드: from·to가 모두 빈 문자열이면 노선 없이 내 위치만 보는 상태로 저장·유지한다.
    // 한쪽만 비었거나 모르는 코드면 기본 노선(CJU → GMP)으로 되돌린다.
    if (out.from === '' && out.to === '') { out.from = ''; out.to = ''; }
    else if (!AP_BY_CODE[out.from] || !AP_BY_CODE[out.to]) { out.from = DEFAULTS.from; out.to = DEFAULTS.to; }
    out.flight = String(out.flight || '');
    out.memo = String(out.memo || '');
    return out;
  }
  function saveSettings() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch (e) { /* 저장소 막혀도 동작 */ }
  }
  var settings = loadSettings();

  // 접기/펼치기 UI 상태 (항공편 설정과 별도 키로 저장)
  var UI_KEY = 'flightTracker.ui.v1';
  var collapsed = false;
  function loadUiState() {
    try {
      var u = JSON.parse(localStorage.getItem(UI_KEY) || '{}') || {};
      collapsed = u.collapsed === true;
    } catch (e) { collapsed = false; }
  }
  function saveUiState() {
    try { localStorage.setItem(UI_KEY, JSON.stringify({ collapsed: collapsed })); } catch (e) { /* 저장소 막혀도 동작 */ }
  }
  loadUiState();

  // 화면 모드 (다크 / 라이트) — 항공편 설정과 별도 키로 저장, 기본값 다크
  var THEME_KEY = 'flightTracker.theme.v1';
  var THEME_META = { dark: '#04101c', light: '#f1f5f9' };
  var theme = 'dark';
  function loadTheme() {
    try { theme = localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark'; } catch (e) { theme = 'dark'; }
  }
  function saveTheme() {
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* 저장소 막혀도 동작 */ }
  }
  function applyTheme() {
    var light = theme === 'light';
    document.body.classList.toggle('theme-light', light);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', light ? THEME_META.light : THEME_META.dark);
    var sb = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (sb) sb.setAttribute('content', light ? 'default' : 'black-translucent');
    var bd = $('themeDark'), bl = $('themeLight');
    if (bd) bd.setAttribute('aria-pressed', light ? 'false' : 'true');
    if (bl) bl.setAttribute('aria-pressed', light ? 'true' : 'false');
  }
  function setTheme(v) {
    theme = v === 'light' ? 'light' : 'dark';
    saveTheme();
    applyTheme();
  }
  loadTheme();

  // 자주 가는 노선(즐겨찾기) — 항공편 설정과 별도 키로 저장
  var FAV_KEY = 'flightTracker.favorites.v1';
  var FAV_MAX = 12;
  var favorites = [];
  function loadFavorites() {
    try {
      var raw = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      if (!Array.isArray(raw)) raw = [];
      favorites = raw.filter(function (f) {
        return f && AP_BY_CODE[f.from] && AP_BY_CODE[f.to] && f.from !== f.to;
      }).map(function (f) {
        return { flight: String(f.flight || '').toUpperCase().replace(/\s+/g, ''), from: f.from, to: f.to, ts: Number(f.ts) || 0 };
      });
    } catch (e) { favorites = []; }
  }
  function saveFavorites() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)); } catch (e) { /* 저장소 막혀도 동작 */ }
  }
  loadFavorites();
  var toastTimer = 0;

  var view = { cx: 0, cy: 0, scale: 360 * 48 };
  var MIN_SCALE_K = 3.2, MAX_SCALE = 360 * 900, FOLLOW_K = 62; // FOLLOW_K: 1도 = 62px
  // 최소 축소 한계: 화면보다 작게 세계를 그리지 않는다(가로·세로 모두 채움).
  // 휴대폰(390×844)에서는 k=3.2로 동아시아·동남아·호주·태평양이 한 화면에 들어오고,
  // 넓은 화면에서는 화면 폭/높이에 맞춰 한계가 올라가 빈 바깥 영역이 보이지 않는다.
  function minScale() { return Math.max(360 * MIN_SCALE_K, W, H); }
  var follow = true;
  var userPanned = false; // 사용자가 지도를 직접 끌었는지 (첫 GPS 수신 때 강제 재중앙 방지)

  // 지도 방향 모드 (북쪽 고정 / 진행 방향 위) — localStorage 유지, 기본값 북쪽 고정
  var ORIENT_KEY = 'flightTracker.orient.v1';
  var orient = 'north';   // 'north' | 'track'
  var mapRot = 0;         // 현재 지도 회전(rad, 시계방향 +). 진행 방향 위이면 -heading
  var mapRotDeg = 0;
  var trackHdg = null;    // 진행 방향 위 모드에서 보간 중인 진행 방향(도)
  var lastNeedleTenths = 1e9;
  function loadOrient() { try { orient = localStorage.getItem(ORIENT_KEY) === 'track' ? 'track' : 'north'; } catch (e) { orient = 'north'; } }
  function saveOrient() { try { localStorage.setItem(ORIENT_KEY, orient); } catch (e) { /* 저장소 막혀도 동작 */ } }
  loadOrient();

  var capture = false;
  var sim = { on: false, t: 0.34, speedKph: 516, altFt: 6381 };
  var gps = { status: 'idle', lat: null, lon: null, speedKph: null, altM: null, hdg: null, acc: null, ts: 0, prev: null, moved: false, mock: false };
  /* 지상/비행 판정 (실제 GPS 전용 · 미리보기는 항상 비행기)
     - 비행 진입: 속도 ≥ 150 KPH 또는 고도 ≥ 1,500 ft
     - 지상 복귀: 속도 < 120 KPH 이고 고도 < 1,300 ft (히스테리시스)
     - 전환은 2.5초 이상 유지될 때만 반영해 이륙·착륙 중 깜빡임 방지 */
  var AIR = { enterKph: 150, exitKph: 120, enterAltFt: 1500, exitAltFt: 1300, holdMs: 2500 };
  var phase = 'air'; // 'air' | 'ground'
  var phaseInit = false;
  var phasePending = null;
  var phaseSince = 0;
  var route = { from: null, to: null, pts: [], totalKm: 0 };
  var pickerFor = 'from';
  var pickerFlow = 'single';   // 'single': 출발/도착 개별 수정 · 'new': + 새 노선 (출발 → 도착 연속 선택)
  var newRouteFrom = null;     // 새 노선 흐름에서 먼저 고른 출발 공항 코드
  // '+ 새 노선' 초안 상태: null이면 저장된 설정(settings)을 직접 편집,
  // 객체면 { from: 코드|null, to: 코드|null } 로 시트의 출발·도착 칸만 편집하고 저장 시 반영한다.
  var draft = null;

  /* ------------------------------------------------------------------ *
   *  지도 색상 팔레트 (다크 / 라이트)
   * ------------------------------------------------------------------ */
  var PALETTES = {
    dark: {
      sea: ['#071a2d', '#051422', '#030c16'],
      glow: ['rgba(36,86,128,.26)', 'rgba(10,30,50,0)'],
      grid: 'rgba(120,175,220,.06)',
      land: '#1b364d', landStroke: 'rgba(80,135,178,.72)',
      green: 'rgba(108,132,90,.52)',
      roadNt: 'rgba(234,179,8,.5)', roadJe: 'rgba(234,179,8,.72)', roadUr: 'rgba(234,179,8,.74)',
      roadMvCasing: 'rgba(5,16,28,.5)', roadMv: 'rgba(234,179,8,.86)',
      cityDot: 'rgba(185,212,235,.78)', cityHalo: 'rgba(4,15,27,.82)',
      cityFillBig: 'rgba(205,224,242,.9)', cityFill: 'rgba(158,186,210,.8)',
      placeDotBig: 'rgba(214,232,248,.94)', placeDotStroke: 'rgba(190,216,238,.88)',
      placeHalo: 'rgba(4,15,27,.86)',
      placeFill1: 'rgba(228,241,252,.96)', placeFill2: 'rgba(205,224,242,.92)', placeFill3: 'rgba(176,202,225,.86)',
      townDotStroke: 'rgba(170,198,222,.8)', townHalo: 'rgba(4,15,27,.82)', townFill: 'rgba(158,186,210,.84)',
      apDot: 'rgba(140,195,235,.62)', apHalo: 'rgba(4,15,27,.8)', apText: 'rgba(150,192,224,.82)',
      selRing: 'rgba(62,166,255,.35)', selDot: '#6cc0ff', selHalo: 'rgba(4,15,27,.85)', selText: '#cfe8ff', selCity: 'rgba(185,214,238,.9)',
      routeDash: 'rgba(130,195,250,.52)', routeDone: 'rgba(108,192,255,.9)', routeGlow: 'rgba(62,166,255,.8)',
      planeOutline: '#ffffff', planeTop: '#5fb8ff', planeBottom: '#2a86e0', planeShadow: 'rgba(62,166,255,.9)',
      dotPulse: '62,166,255', dotShadow: 'rgba(62,166,255,.95)', dotCone: ['rgba(86,176,255,.46)', 'rgba(86,176,255,0)'],
      dotTop: '#7cc8ff', dotMid: '#3898f2', dotBottom: '#1a72d8'
    },
    light: {
      sea: ['#dbeafe', '#dcebf7', '#e3eff9'],
      glow: ['rgba(255,255,255,.4)', 'rgba(255,255,255,0)'],
      grid: 'rgba(100,116,139,.16)',
      land: '#f8fafc', landStroke: '#94a3b8',
      green: 'rgba(187,247,208,.78)',
      roadNt: 'rgba(245,158,11,.6)', roadJe: 'rgba(245,158,11,.78)', roadUr: 'rgba(245,158,11,.82)',
      roadMvCasing: 'rgba(146,64,14,.28)', roadMv: '#f59e0b',
      cityDot: '#64748b', cityHalo: '#ffffff',
      cityFillBig: '#0f172a', cityFill: '#475569',
      placeDotBig: '#0f172a', placeDotStroke: '#475569',
      placeHalo: '#ffffff',
      placeFill1: '#0f172a', placeFill2: '#1e293b', placeFill3: '#334155',
      townDotStroke: '#64748b', townHalo: '#ffffff', townFill: '#475569',
      apDot: '#64748b', apHalo: '#ffffff', apText: '#475569',
      selRing: 'rgba(37,99,235,.35)', selDot: '#2563eb', selHalo: '#ffffff', selText: '#1d4ed8', selCity: '#334155',
      routeDash: 'rgba(37,99,235,.55)', routeDone: '#1d4ed8', routeGlow: 'rgba(37,99,235,.45)',
      planeOutline: '#ffffff', planeTop: '#3b82f6', planeBottom: '#1d4ed8', planeShadow: 'rgba(37,99,235,.55)',
      dotPulse: '37,99,235', dotShadow: 'rgba(37,99,235,.55)', dotCone: ['rgba(37,99,235,.32)', 'rgba(37,99,235,0)'],
      dotTop: '#60a5fa', dotMid: '#2563eb', dotBottom: '#1d4ed8'
    }
  };
  function palette() { return theme === 'light' ? PALETTES.light : PALETTES.dark; }

  /* ------------------------------------------------------------------ *
   *  캔버스 · 지도
   * ------------------------------------------------------------------ */
  var canvas = $('map');
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, DPR = 1;

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 3);
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  }

  // 육지 폴리곤을 월드 좌표 Path2D로 미리 만들어 둔다
  // LAND 항목 형식: ① 링 하나 [[lon,lat],...] ② 외곽링 + 구멍(호수) 링 목록 [[[lon,lat],...], ...]
  var landPaths = [];
  (function buildLand() {
    for (var i = 0; i < LAND.length; i++) {
      var poly = LAND[i]; if (!poly || !poly.length || !poly[0]) continue;
      var rings = (typeof poly[0][0] === 'number') ? [poly] : poly;
      var p = new Path2D(), minx = 2, maxx = -1, miny = 2, maxy = -1, pts = 0;
      for (var r = 0; r < rings.length; r++) {
        var ring = rings[r]; if (!ring || ring.length < 3) continue;
        pts += ring.length;
        for (var j = 0; j < ring.length; j++) {
          var x = mercX(ring[j][0]), y = mercY(ring[j][1]);
          if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y;
          if (j === 0) p.moveTo(x, y); else p.lineTo(x, y);
        }
        p.closePath();
      }
      if (pts < 3) continue;
      landPaths.push({ path: p, minx: minx, maxx: maxx, miny: miny, maxy: maxy, holes: rings.length > 1 });
    }
  })();

  // 도로망: 체인별 Path2D를 만든 뒤 월드 타일(1/512)로 묶어 그려, 뷰포트 밖은 통째로 건너뛴다.
  var TILE = 1 / 512;
  function buildRoadTiles(encList) {
    var tiles = {}, list = [];
    for (var i = 0; i < encList.length; i++) {
      var flat = decodeLine(encList[i], 4);
      if (flat.length < 4) continue;
      var p = new Path2D(), minx = 2, maxx = -1, miny = 2, maxy = -1;
      for (var j = 0; j < flat.length; j += 2) {
        var x = mercX(flat[j]), y = mercY(flat[j + 1]);
        if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y;
        if (j === 0) p.moveTo(x, y); else p.lineTo(x, y);
      }
      var key = Math.floor((minx + maxx) / 2 / TILE) + ':' + Math.floor((miny + maxy) / 2 / TILE);
      var t = tiles[key];
      if (!t) { t = tiles[key] = { path: new Path2D(), minx: 2, maxx: -1, miny: 2, maxy: -1, chains: 0 }; list.push(t); }
      t.path.addPath(p); t.chains++;
      if (minx < t.minx) t.minx = minx; if (maxx > t.maxx) t.maxx = maxx;
      if (miny < t.miny) t.miny = miny; if (maxy > t.maxy) t.maxy = maxy;
    }
    return list;
  }
  var roadTiles = {
    mv: buildRoadTiles(ROAD_ENC.mv || []),   // 고속도로
    ur: buildRoadTiles(ROAD_ENC.ur || []),   // 도시고속도로
    nt: buildRoadTiles(ROAD_ENC.nt || []),   // 일반국도
    je: buildRoadTiles(ROAD_ENC.je || [])    // 제주 간선(일주도로·평화로·1100로 등)
  };
  var roadChainCount = { mv: (ROAD_ENC.mv || []).length, ur: (ROAD_ENC.ur || []).length, nt: (ROAD_ENC.nt || []).length, je: (ROAD_ENC.je || []).length };

  // 녹지(산림·공원) 폴리곤: 링 여러 개를 evenodd 로 채운다.
  var greenPolys = [];
  (function buildGreen() {
    for (var i = 0; i < GREEN_RAW.length; i++) {
      var g = GREEN_RAW[i]; if (!g || g.length < 2) continue;
      var p = new Path2D(), minx = 2, maxx = -1, miny = 2, maxy = -1;
      for (var r = 1; r < g.length; r++) {
        var flat = decodeLine(g[r], 3);
        for (var j = 0; j < flat.length; j += 2) {
          var x = mercX(flat[j]), y = mercY(flat[j + 1]);
          if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y;
          if (j === 0) p.moveTo(x, y); else p.lineTo(x, y);
        }
        p.closePath();
      }
      if (maxx < minx) continue;
      greenPolys.push({ path: p, minK: g[0] || 60, minx: minx, maxx: maxx, miny: miny, maxy: maxy });
    }
  })();

  // 월드(머케이터) → 화면. mapRot만큼 화면 중심을 축으로 회전한다.
  function toScreen(lat, lon) { return worldToScreen(mercX(lon), mercY(lat)); }
  function worldToScreen(wx, wy) {
    var dx = (wx - view.cx) * view.scale, dy = (wy - view.cy) * view.scale;
    if (mapRot) {
      var c = Math.cos(mapRot), s = Math.sin(mapRot);
      return [dx * c - dy * s + W / 2, dx * s + dy * c + H / 2];
    }
    return [dx + W / 2, dy + H / 2];
  }
  function screenToWorld(px, py) {
    var dx = px - W / 2, dy = py - H / 2;
    if (mapRot) {
      var c = Math.cos(mapRot), s = Math.sin(mapRot);
      var rx = dx * c + dy * s, ry = -dx * s + dy * c;
      dx = rx; dy = ry;
    }
    return [view.cx + dx / view.scale, view.cy + dy / view.scale];
  }
  // 현재 보이는 월드 영역의 바운딩 박스 (회전을 포함한 보수적 범위)
  function viewWorldBounds() {
    var c = Math.abs(Math.cos(mapRot)), s = Math.abs(Math.sin(mapRot));
    var ex = (c * W / 2 + s * H / 2) / view.scale;
    var ey = (s * W / 2 + c * H / 2) / view.scale;
    return [view.cx - ex, view.cy - ey, view.cx + ex, view.cy + ey];
  }
  // 캔버스를 월드 좌표계로 — 회전(mapRot)까지 포함해 육지·녹지·도로·격자를 그린다.
  function applyWorldTransform() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.translate(W / 2, H / 2);
    if (mapRot) ctx.rotate(mapRot);
    ctx.scale(view.scale, view.scale);
    ctx.translate(-view.cx, -view.cy);
  }
  function inView(px, py, m) { m = m || 0; return px > -m && px < W + m && py > -m && py < H + m; }

  function fromAp() { return AP_BY_CODE[settings.from]; }
  function toAp() { return AP_BY_CODE[settings.to]; }
  // 노선 없음(GPS 전용) 모드 여부 — 출발·도착이 모두 비어 있을 때
  function noRoute() { return settings.from === '' && settings.to === ''; }
  function hasRoute() { return !!(AP_BY_CODE[settings.from] && AP_BY_CODE[settings.to]); }

  function buildRoute() {
    var a = fromAp(), b = toAp();
    if (!a || !b) { route.from = null; route.to = null; route.totalKm = 0; route.pts = []; return; }
    route.from = a; route.to = b;
    route.totalKm = haversineKm(a, b);
    route.pts = [];
    var N = 96;
    for (var i = 0; i <= N; i++) route.pts.push(gcInterp(a, b, i / N));
  }

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function fitRoute() {
    var a = fromAp(), b = toAp();
    // 노선이 없으면 대한민국 중심을 기본 화면으로 잡는다(GPS가 들어오면 추적 위치로 이동).
    if (!a || !b) { view.scale = 360 * FOLLOW_K; centerOn(36.2, 127.7); return; }
    var ax = mercX(a.lon), bx = mercX(b.lon), ay = mercY(a.lat), by = mercY(b.lat);
    var dx = Math.max(Math.abs(bx - ax), 0.02), dy = Math.max(Math.abs(by - ay), 0.02);
    var availW = W - 90, availH = Math.max(220, H - 400);
    var k = Math.min(availW / (dx * 360), availH / (dy * 360));
    k = clamp(k, minScale() / 360, 360); // 경로가 짧아도 과하게 확대하지 않음
    view.scale = k * 360;
    view.cx = (ax + bx) / 2;
    view.cy = (ay + by) / 2 - (capture ? 0 : (availH > 0 ? 55 : 0)) / view.scale;
  }

  /* ---------- 렌더링 ---------- */
  var planePathCache = null;
  function drawPlane(size) {
    // 100 유닛 기준 기체(위쪽이 정면)
    var PAL = palette();
    var s = size / 100;
    ctx.save();
    ctx.scale(s, s);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.shadowColor = PAL.planeShadow;
    ctx.shadowBlur = (theme === 'light' ? 12 : 17) / s;
    var shapes = [
      [[-4, -46], [4, -46], [6.5, -12], [6.5, 40], [2.2, 47], [-2.2, 47], [-6.5, 40], [-6.5, -12]],
      [[-6, -8], [-46, 13], [-46, 20], [-6, 11]],
      [[6, -8], [46, 13], [46, 20], [6, 11]],
      [[-3.2, 33], [-21, 43], [-21, 46.5], [-2.8, 42]],
      [[3.2, 33], [21, 43], [21, 46.5], [2.8, 42]]
    ];
    ctx.strokeStyle = PAL.planeOutline; ctx.lineWidth = 6.6;
    shapes.forEach(function (sh) {
      ctx.beginPath();
      sh.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath(); ctx.stroke();
    });
    ctx.shadowBlur = 0;
    var g = ctx.createLinearGradient(0, -46, 0, 46);
    g.addColorStop(0, PAL.planeTop); g.addColorStop(1, PAL.planeBottom);
    ctx.fillStyle = g;
    shapes.forEach(function (sh) {
      ctx.beginPath();
      sh.forEach(function (p, i) { if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); });
      ctx.closePath(); ctx.fill();
    });
    ctx.strokeStyle = 'rgba(255,255,255,.86)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.lineTo(0, 40); ctx.stroke();
    ctx.restore();
  }

  function drawGroundDot(now, hdg, size) {
    // iOS/나의 찾기 스타일 파란 점: 흰 테두리 + 은은한 파란 글로우 + 퍼지는 펄스 링 (+ 방향 콘)
    var PAL = palette();
    var s = size / 32;
    if (hdg != null && isFinite(hdg)) {
      ctx.save();
      ctx.rotate(rad(hdg));
      var cone = ctx.createLinearGradient(0, 0, 0, -46 * s);
      cone.addColorStop(0, PAL.dotCone[0]);
      cone.addColorStop(1, PAL.dotCone[1]);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 46 * s, -Math.PI / 2 - 0.46, -Math.PI / 2 + 0.46);
      ctx.closePath();
      ctx.fillStyle = cone;
      ctx.fill();
      ctx.restore();
    }
    var ph = (now % 2000) / 2000;
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, (11 + ph * 20) * s, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + PAL.dotPulse + ',' + (0.34 * (1 - ph)).toFixed(3) + ')';
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.shadowColor = PAL.dotShadow;
    ctx.shadowBlur = 16 * s;
    ctx.beginPath();
    ctx.arc(0, 0, 10.5 * s, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
    ctx.save();
    var g = ctx.createRadialGradient(-2.6 * s, -3.2 * s, 1 * s, 0, 0, 8.2 * s);
    g.addColorStop(0, PAL.dotTop);
    g.addColorStop(0.55, PAL.dotMid);
    g.addColorStop(1, PAL.dotBottom);
    ctx.beginPath();
    ctx.arc(0, 0, 7.8 * s, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }

  var stat = { k: 0, renderedAt: 0 };
  var routeLineVisible = false; // 마지막 렌더에서 항로 경로선을 그렸는지 (미리보기 전용)
  function render(now) {
    var k = view.scale / 360; // 1도 경도 = k px
    var i, x, y;
    var groundPhase = updatePhase(now) === 'ground';
    var PAL = palette();

    // 배경 (심해)
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, PAL.sea[0]); bg.addColorStop(0.55, PAL.sea[1]); bg.addColorStop(1, PAL.sea[2]);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    var glow = ctx.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, Math.max(W, H) * 0.75);
    glow.addColorStop(0, PAL.glow[0]); glow.addColorStop(1, PAL.glow[1]);
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);

    // 보이는 월드 영역 (회전을 포함한 바운딩 박스)
    var bnd = viewWorldBounds();
    var x0 = bnd[0], y0 = bnd[1], x1 = bnd[2], y1 = bnd[3];
    var lonMin = invMercLon(x0), lonMax = invMercLon(x1);
    var latMax = invMercLat(y0), latMin = invMercLat(y1);

    // 경위선 (지도와 함께 회전)
    var step = k > 220 ? 0.25 : k > 90 ? 0.5 : k > 30 ? 1 : k > 10 ? 2 : 5;
    ctx.save();
    applyWorldTransform();
    ctx.strokeStyle = PAL.grid; ctx.lineWidth = 1 / view.scale;
    ctx.beginPath();
    for (var lo = Math.ceil(lonMin / step) * step; lo <= lonMax; lo += step) {
      var glx = mercX(lo);
      ctx.moveTo(glx, y0); ctx.lineTo(glx, y1);
    }
    for (var la = Math.ceil(latMin / step) * step; la <= latMax; la += step) {
      var gly = mercY(la);
      ctx.moveTo(x0, gly); ctx.lineTo(x1, gly);
    }
    ctx.stroke();
    ctx.restore();

    // 육지 폴리곤 (월드 좌표 변환으로 그려 확대/축소를 빠르게)
    ctx.save();
    applyWorldTransform();
    ctx.fillStyle = PAL.land;
    for (i = 0; i < landPaths.length; i++) {
      var L = landPaths[i];
      if (L.maxx < x0 || L.minx > x1 || L.maxy < y0 || L.miny > y1) continue;
      ctx.fill(L.path, 'evenodd');
    }
    ctx.lineJoin = 'round';
    ctx.strokeStyle = PAL.landStroke; ctx.lineWidth = (theme === 'light' ? 1.25 : 1.1) / view.scale;
    for (i = 0; i < landPaths.length; i++) {
      var L2 = landPaths[i];
      if (L2.maxx < x0 || L2.minx > x1 || L2.maxy < y0 || L2.miny > y1) continue;
      ctx.stroke(L2.path);
    }
    ctx.restore();

    // 녹지(산림·공원) — 확대할수록 큰 산지부터 차례로 나타난다.
    if (k >= 10 && greenPolys.length) {
      ctx.save();
      applyWorldTransform();
      ctx.fillStyle = PAL.green;
      for (i = 0; i < greenPolys.length; i++) {
        var G = greenPolys[i];
        if (k < G.minK) continue;
        if (G.maxx < x0 || G.minx > x1 || G.maxy < y0 || G.miny > y1) continue;
        ctx.fill(G.path, 'evenodd');
      }
      ctx.restore();
    }

    // 도로망 (금색): 국도 → 도시고속 → 고속도로 → 제주 간선 순으로 겹쳐 그린다.
    var roadsOn = k >= 9;
    if (roadsOn) {
      ctx.save();
      applyWorldTransform();
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      var lw = clamp(k * 0.0022 + 0.35, 0.55, 1.15);   // 일반국도
      if (k >= 26) {
        ctx.lineWidth = lw / view.scale; ctx.strokeStyle = PAL.roadNt;
        for (i = 0; i < roadTiles.nt.length; i++) {
          var TN = roadTiles.nt[i];
          if (TN.maxx < x0 || TN.minx > x1 || TN.maxy < y0 || TN.miny > y1) continue;
          ctx.stroke(TN.path);
        }
      }
      if (k >= 20) {
        ctx.lineWidth = clamp(k * 0.0022 + 0.4, 0.7, 1.3) / view.scale; ctx.strokeStyle = PAL.roadJe;
        for (i = 0; i < roadTiles.je.length; i++) {
          var TJ = roadTiles.je[i];
          if (TJ.maxx < x0 || TJ.minx > x1 || TJ.maxy < y0 || TJ.miny > y1) continue;
          ctx.stroke(TJ.path);
        }
        ctx.lineWidth = clamp(k * 0.0022 + 0.4, 0.75, 1.35) / view.scale; ctx.strokeStyle = PAL.roadUr;
        for (i = 0; i < roadTiles.ur.length; i++) {
          var TU = roadTiles.ur[i];
          if (TU.maxx < x0 || TU.minx > x1 || TU.maxy < y0 || TU.miny > y1) continue;
          ctx.stroke(TU.path);
        }
      }
      // 고속도로: 어두운 테두리 위에 밝은 금색 본선
      var mLw = clamp(k * 0.0026 + 0.45, 0.8, 1.9);
      if (k >= 40) {
        ctx.lineWidth = (mLw + 1.6) / view.scale; ctx.strokeStyle = PAL.roadMvCasing;
        for (i = 0; i < roadTiles.mv.length; i++) {
          var TM = roadTiles.mv[i];
          if (TM.maxx < x0 || TM.minx > x1 || TM.maxy < y0 || TM.miny > y1) continue;
          ctx.stroke(TM.path);
        }
      }
      ctx.lineWidth = mLw / view.scale; ctx.strokeStyle = PAL.roadMv;
      for (i = 0; i < roadTiles.mv.length; i++) {
        var TM2 = roadTiles.mv[i];
        if (TM2.maxx < x0 || TM2.minx > x1 || TM2.maxy < y0 || TM2.miny > y1) continue;
        ctx.stroke(TM2.path);
      }
      ctx.restore();
    }

    // ---- 지명 라벨 (겹침 방지: 이미 그린 라벨의 바운딩 박스와 비교) ----
    ctx.textBaseline = 'middle';
    var boxes = [];
    // 공항 마커·코드 라벨 자리를 먼저 선점해, 지명이 공항 이름을 가리지 않게 한다.
    var fromA = fromAp(), toA = toAp();
    if (fromA && toA) {
      for (i = 0; i < 2; i++) {
        var apS = i === 0 ? fromA : toA;
        var apP = toScreen(apS.lat, apS.lon);
        if (!inView(apP[0], apP[1], 40)) continue;
        ctx.font = '800 14px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
        var aw1 = ctx.measureText(apS.iata).width;
        ctx.font = '600 11px ' + '-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
        var aw2 = ctx.measureText(apS.city).width;
        boxes.push([apP[0] - 14, apP[1] - 15, apP[0] + 14 + Math.max(aw1, aw2), apP[1] + 19]);
      }
    }
    if (k >= 22) {
      ctx.font = '600 9.5px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
      for (i = 0; i < AIRPORTS.length; i++) {
        var apX = AIRPORTS[i];
        if ((fromA && apX.iata === fromA.iata) || (toA && apX.iata === toA.iata)) continue;
        var apXP = toScreen(apX.lat, apX.lon);
        if (!inView(apXP[0], apXP[1], 20)) continue;
        boxes.push([apXP[0] - 3, apXP[1] - 6, apXP[0] + 9 + ctx.measureText(apX.iata).width, apXP[1] + 7]);
      }
    }
    function boxFree(bx, by, bw, bh) {
      for (var q = 0; q < boxes.length; q++) {
        var b = boxes[q];
        if (bx < b[2] && bx + bw > b[0] && by < b[3] && by + bh > b[1]) return false;
      }
      return true;
    }
    var FONT_KR = '-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';

    // 세계 지명(평양·일본·중국·동남아 등)
    for (i = 0; i < CITIES.length; i++) {
      var c = CITIES[i], rank = c[3];
      if (rank === 1 && k < 9) continue;
      if (rank === 2 && k < 24) continue;
      if (rank === 3 && k < 52) continue;
      var p = toScreen(c[1], c[0]);
      if (!inView(p[0], p[1], 30)) continue;
      var isBig = rank === 1;
      ctx.font = (isBig ? '600 12px ' : '500 11px ') + FONT_KR;
      var cw = ctx.measureText(c[2]).width;
      if (!boxFree(p[0] + 5, p[1] - 8, cw + 8, 16)) continue;
      boxes.push([p[0] + 5, p[1] - 8, p[0] + 13 + cw, p[1] + 8]);
      ctx.beginPath();
      ctx.arc(p[0], p[1], isBig ? 2.1 : 1.6, 0, Math.PI * 2);
      ctx.fillStyle = PAL.cityDot; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = PAL.cityHalo;
      ctx.strokeText(c[2], p[0] + 6, p[1] - 0.5);
      ctx.fillStyle = isBig ? PAL.cityFillBig : PAL.cityFill;
      ctx.fillText(c[2], p[0] + 6, p[1] - 0.5);
    }

    // 대한민국 시·군 (등급별 최소 확대 수준: 1=광역시·대도시 2=중도시 3=소도시 4=군·소규모)
    for (i = 0; i < PLACES.length; i++) {
      var pl = PLACES[i], prk = pl[3];
      var pmk = prk === 1 ? 8 : prk === 2 ? 22 : prk === 3 ? 50 : 80;
      if (k < pmk) continue;
      var sp = toScreen(pl[1], pl[0]);
      if (!inView(sp[0], sp[1], 40)) continue;
      ctx.font = (prk === 1 ? '700 13px ' : prk === 2 ? '600 12px ' : prk === 3 ? '500 11.5px ' : '500 11px ') + FONT_KR;
      var pw = ctx.measureText(pl[2]).width;
      if (!boxFree(sp[0] - 5, sp[1] - 8, pw + 19, 16)) continue;
      boxes.push([sp[0] - 5, sp[1] - 8, sp[0] + 14 + pw, sp[1] + 8]);
      ctx.beginPath(); ctx.arc(sp[0], sp[1], prk === 1 ? 2.8 : 2.1, 0, Math.PI * 2);
      if (prk === 1) { ctx.fillStyle = PAL.placeDotBig; ctx.fill(); }
      else { ctx.lineWidth = 1.5; ctx.strokeStyle = PAL.placeDotStroke; ctx.stroke(); }
      ctx.lineWidth = 3; ctx.strokeStyle = PAL.placeHalo;
      ctx.strokeText(pl[2], sp[0] + 6, sp[1] - 0.5);
      ctx.fillStyle = prk === 1 ? PAL.placeFill1 : prk === 2 ? PAL.placeFill2 : PAL.placeFill3;
      ctx.fillText(pl[2], sp[0] + 6, sp[1] - 0.5);
    }

    // 대한민국 읍·면 (읍을 먼저, 더 가까이 확대하면 면까지)
    if (k >= 190) {
      ctx.font = '500 10.5px ' + FONT_KR;
      for (i = 0; i < TOWNS.length; i++) {
        var tw = TOWNS[i];
        if (!tw[3] && k < 260) continue;
        var tp = toScreen(tw[1], tw[0]);
        if (!inView(tp[0], tp[1], 20)) continue;
        var twW = ctx.measureText(tw[2]).width;
        if (!boxFree(tp[0] - 4, tp[1] - 7, twW + 17, 14)) continue;
        boxes.push([tp[0] - 4, tp[1] - 7, tp[0] + 13 + twW, tp[1] + 7]);
        ctx.beginPath(); ctx.arc(tp[0], tp[1], 1.9, 0, Math.PI * 2);
        ctx.lineWidth = 1.3; ctx.strokeStyle = PAL.townDotStroke; ctx.stroke();
        ctx.lineWidth = 2.6; ctx.strokeStyle = PAL.townHalo;
        ctx.strokeText(tw[2], tp[0] + 5, tp[1] - 0.5);
        ctx.fillStyle = PAL.townFill;
        ctx.fillText(tw[2], tp[0] + 5, tp[1] - 0.5);
      }
    }

    // 공항 마커 (노선 없음 모드에서는 출발/도착 핀 없이 배경 공항 점만 유지)
    var from = fromAp(), to = toAp();
    for (i = 0; i < AIRPORTS.length; i++) {
      var a = AIRPORTS[i];
      var sp = toScreen(a.lat, a.lon);
      if (!inView(sp[0], sp[1], 20)) continue;
      var sel = !!((from && a.iata === from.iata) || (to && a.iata === to.iata));
      if (!sel) {
        ctx.beginPath(); ctx.arc(sp[0], sp[1], Math.max(2.2, Math.min(3.2, k * 0.06)), 0, Math.PI * 2);
        ctx.fillStyle = PAL.apDot; ctx.fill();
        if (k >= 22) {
          ctx.font = '600 9.5px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
          ctx.lineWidth = 3; ctx.strokeStyle = PAL.apHalo;
          ctx.strokeText(a.iata, sp[0] + 6, sp[1] + 0.5);
          ctx.fillStyle = PAL.apText; ctx.fillText(a.iata, sp[0] + 6, sp[1] + 0.5);
        }
      }
    }
    if (from && to) for (i = 0; i < 2; i++) {
      var aa = i === 0 ? from : to;
      var ss = toScreen(aa.lat, aa.lon);
      if (!inView(ss[0], ss[1], 40)) continue;
      ctx.beginPath(); ctx.arc(ss[0], ss[1], 13, 0, Math.PI * 2);
      ctx.strokeStyle = PAL.selRing; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(ss[0], ss[1], 4.2, 0, Math.PI * 2);
      ctx.fillStyle = PAL.selDot; ctx.fill();
      ctx.lineWidth = 3.5; ctx.strokeStyle = PAL.selHalo;
      ctx.font = '800 14px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
      ctx.strokeText(aa.iata, ss[0] + 10, ss[1] - 5);
      ctx.fillStyle = PAL.selText; ctx.fillText(aa.iata, ss[0] + 10, ss[1] - 5);
      ctx.font = '600 11px -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",sans-serif';
      ctx.strokeText(aa.city, ss[0] + 10, ss[1] + 10);
      ctx.fillStyle = PAL.selCity; ctx.fillText(aa.city, ss[0] + 10, ss[1] + 10);
    }

    // 항로 (대권) 점선 — 비행 미리보기(미리보기 ON)일 때만 그린다.
    // 일반 모드(LIVE GPS · 지상/비행 중)에서는 출발~도착 예정 경로선을 숨겨 지도를 깔끔하게 유지한다.
    routeLineVisible = !!(sim.on && route.pts.length > 1);
    if (routeLineVisible) {
      ctx.save();
      ctx.beginPath();
      for (i = 0; i < route.pts.length; i++) {
        var rp = toScreen(route.pts[i].lat, route.pts[i].lon);
        if (i === 0) ctx.moveTo(rp[0], rp[1]); else ctx.lineTo(rp[0], rp[1]);
      }
      ctx.setLineDash([k > 45 ? 7 : 5, k > 45 ? 8 : 6]);
      ctx.lineCap = 'round';
      ctx.lineWidth = 1.8; ctx.strokeStyle = PAL.routeDash;
      ctx.stroke();

      // 진행한 구간 강조
      var cur = activePos();
      if (cur && route.totalKm > 0) {
        var frac = cur.frac != null ? cur.frac : clamp(progressOf(cur), 0, 100) / 100;
        var n = Math.max(1, Math.round(frac * (route.pts.length - 1)));
        ctx.setLineDash([]);
        ctx.beginPath();
        for (i = 0; i <= n; i++) {
          var q = toScreen(route.pts[i].lat, route.pts[i].lon);
          if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]);
        }
        ctx.lineWidth = 2.6; ctx.strokeStyle = PAL.routeDone;
        ctx.shadowColor = PAL.routeGlow; ctx.shadowBlur = 10;
        ctx.stroke();
      }
      ctx.restore();
    }

    // 현재 위치 마커 — 미리보기·비행 중: 비행기 / 실제 GPS 지상: 파란 동그라미
    var pos = activePos();
    if (pos) {
      var pp = toScreen(pos.lat, pos.lon);
      var hdg = pos.hdg;
      var size = capture ? 40 : 32;
      var onGround = groundPhase && pos.src === 'gps';
      // 화면 기준 방위 = 실제 방위 + 지도 회전각. 진행 방향 위이면 heading + (-heading) = 0 → 위쪽
      var hasHdg = hdg != null && isFinite(hdg);
      var screenHdg = (hasHdg ? hdg : 0) + mapRotDeg;
      ctx.save();
      ctx.translate(pp[0], pp[1]);
      if (onGround) {
        drawGroundDot(now, hasHdg ? screenHdg : null, size);
      } else {
        ctx.rotate(rad(screenHdg));
        drawPlane(size);
      }
      ctx.restore();
    }
  }

  /* ------------------------------------------------------------------ *
   *  비행 상태 계산
   * ------------------------------------------------------------------ */
  function activePos() {
    if (sim.on) {
      var p = gcInterp(route.from, route.to, sim.t);
      var p0 = gcInterp(route.from, route.to, Math.max(0, sim.t - 0.006));
      var p1 = gcInterp(route.from, route.to, Math.min(1, sim.t + 0.006));
      return { lat: p.lat, lon: p.lon, speedKph: sim.speedKph, altM: sim.altFt * 0.3048, hdg: bearingDeg(p0, p1), frac: sim.t, src: 'sim' };
    }
    if (gps.lat != null) {
      return { lat: gps.lat, lon: gps.lon, speedKph: gps.speedKph, altM: gps.altM, hdg: gps.hdg, src: 'gps' };
    }
    return null;
  }
  function phaseWant(pos) {
    if (pos.src !== 'gps') return 'air';
    var spd = (pos.speedKph != null && isFinite(pos.speedKph)) ? pos.speedKph : null;
    var altFt = (pos.altM != null && isFinite(pos.altM)) ? pos.altM / 0.3048 : null;
    if (phase === 'air') {
      var slow = (spd == null) || spd < AIR.exitKph;
      var low = (altFt == null) || altFt < AIR.exitAltFt;
      return (slow && low) ? 'ground' : 'air';
    }
    var fast = spd != null && spd >= AIR.enterKph;
    var high = altFt != null && altFt >= AIR.enterAltFt;
    return (fast || high) ? 'air' : 'ground';
  }

  function updatePhase(now) {
    var prev = phase;
    var pos = activePos();
    if (!pos || pos.src !== 'gps') {
      phaseInit = false; phasePending = null; phase = 'air';
      if (phase !== prev) updateBadge();
      return phase;
    }
    var want = phaseWant(pos);
    if (!phaseInit) { phaseInit = true; phase = want; phasePending = null; }
    else if (want === phase) { phasePending = null; }
    else if (phasePending !== want) { phasePending = want; phaseSince = now; }
    else if (now - phaseSince >= AIR.holdMs) { phase = want; phasePending = null; }
    if (phase !== prev) updateBadge();
    return phase;
  }

  function progressOf(pos) {
    if (!pos || !route.totalKm || !route.to) return 0;
    var rem = haversineKm(pos, route.to);
    return clamp((route.totalKm - rem) / route.totalKm * 100, 0, 100);
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function fmtInt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function fmtDur(minutes) {
    var m = Math.max(0, Math.round(minutes));
    if (m >= 60) return Math.floor(m / 60) + 'h ' + pad2(m % 60) + 'm';
    return m + 'm';
  }

  /* ------------------------------------------------------------------ *
   *  DOM 갱신
   * ------------------------------------------------------------------ */
  var lastUi = 0;
  function updateHeader() {
    var f = fromAp(), t = toAp();
    var gpsOnly = noRoute();
    $('card').classList.toggle('gps-only', gpsOnly);
    if (gpsOnly) {
      // 노선 없음 모드: 노선 문구·진행률 대신 LIVE GPS / 현재 위치 추적 중
      $('flightNo').textContent = 'LIVE GPS';
      $('routeCode').textContent = '현재 위치 추적 중';
      $('routeCode').classList.add('gps-now');
    } else {
      $('flightNo').textContent = settings.flight || 'FLIGHT';
      $('routeCode').innerHTML = f.iata + '<span>→</span>' + t.iata;
      $('routeCode').classList.remove('gps-now');
    }
    $('cardMeta').textContent = settings.memo || '';
    $('cardTip').textContent = '';
    $('cardTip').classList.remove('show');
    updateCompact();
  }

  /* 접힌 상태의 한 줄 요약: 편명·노선 / 남은시간·속도 */
  function updateCompact() {
    if (noRoute()) {
      $('compactFlight').textContent = 'LIVE GPS';
      $('compactRoute').textContent = '현재 위치 추적 중';
      var spdOnly = $('valSpeed').textContent;
      $('compactStat').textContent = (spdOnly && spdOnly !== '---') ? spdOnly + ' KPH' : '---';
      return;
    }
    var f = fromAp(), t = toAp();
    $('compactFlight').textContent = settings.flight || 'FLIGHT';
    $('compactRoute').innerHTML = f.iata + '<span>→</span>' + t.iata;
    var remain = $('valRemain').textContent, spd = $('valSpeed').textContent;
    var parts = [];
    if (remain && remain !== '----') parts.push(remain);
    if (spd && spd !== '---') parts.push(spd + ' KPH');
    $('compactStat').textContent = parts.length ? parts.join(' · ') : '---';
  }

  function applyCollapse() {
    var btn = $('btnCollapse');
    $('card').classList.toggle('collapsed', collapsed);
    btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    btn.setAttribute('aria-label', collapsed ? '항공편 정보 펼치기' : '항공편 정보 접기');
    btn.title = collapsed ? '펼치기' : '접기';
    $('compactRow').setAttribute('aria-hidden', collapsed ? 'false' : 'true');
    $('cardBody').setAttribute('aria-hidden', collapsed ? 'true' : 'false');
    updateCompact();
  }
  function setCollapsed(v) {
    collapsed = !!v;
    saveUiState();
    applyCollapse();
  }

  function updateBadge() {
    var b = $('modeBadge'), tx = $('modeText');
    b.className = 'badge';
    if (sim.on) { b.classList.add('sim'); tx.textContent = 'SIM · 미리보기'; }
    else if (gps.status === 'live') {
      if (phase === 'ground') { b.classList.add('live', 'gnd'); tx.textContent = 'LIVE GPS · 지상'; }
      else { b.classList.add('live'); tx.textContent = 'LIVE GPS · 비행 중'; }
    }
    else if (gps.status === 'denied') { b.classList.add('wait'); tx.textContent = 'GPS 권한 필요'; }
    else if (gps.status === 'unavailable' || gps.status === 'unsupported') { b.classList.add('wait'); tx.textContent = 'GPS 사용 불가'; }
    else { b.classList.add('wait'); tx.textContent = 'GPS 대기'; }

    var hint = $('hint');
    var msg = '';
    if (!sim.on) {
      if (gps.status === 'live') msg = '';
      else if (gps.status === 'denied') msg = noRoute() ? '위치 권한을 허용하면 실제 GPS로 내 위치를 추적해요' : '위치 권한을 허용하면 실제 GPS로 추적해요 · ✈️ 미리보기로 먼저 볼 수 있어요';
      else if (gps.status === 'unavailable' || gps.status === 'unsupported') msg = noRoute() ? '이 기기에서 GPS를 쓸 수 없어요' : '이 기기에서 GPS를 쓸 수 없어요 · ✈️ 미리보기로 화면을 볼 수 있어요';
      else msg = noRoute() ? 'GPS 위치를 받는 중…' : 'GPS 위치를 받는 중… ✈️ 비행 미리보기로 먼저 볼 수 있어요';
    }
    if (msg) { hint.textContent = msg; hint.classList.add('show'); } else hint.classList.remove('show');
  }

  function updateTelemetry(now) {
    if (now - lastUi < 120) return;
    lastUi = now;
    var pos = activePos();
    var gpsOnly = noRoute();
    if (!pos) {
      if (!gpsOnly) {
        $('valRemain').textContent = '----';
        $('valEta').textContent = '----';
        $('valPct').textContent = '0%';
        $('progBar').style.width = '0%';
      }
      $('valSpeed').textContent = '---';
      $('valAlt').textContent = '----';
      $('valAltM').textContent = '';
      $('valHdg').textContent = '---°';
      updateCompact();
      return;
    }
    var spd = (pos.speedKph != null && isFinite(pos.speedKph)) ? pos.speedKph : null;

    $('valSpeed').textContent = spd != null ? fmtInt(spd) : '---';
    if (pos.altM != null && isFinite(pos.altM)) {
      $('valAlt').textContent = fmtInt(pos.altM / 0.3048);
      $('valAltM').textContent = ' (' + fmtInt(pos.altM) + ' m)';
    } else {
      $('valAlt').textContent = '----';
      $('valAltM').textContent = '';
    }
    if (pos.hdg != null && isFinite(pos.hdg)) {
      var h = Math.round(pos.hdg) % 360; if (h < 0) h += 360;
      $('valHdg').textContent = ('00' + h).slice(-3) + '°';
    } else {
      $('valHdg').textContent = '---°';
    }
    if (!gpsOnly) {
      var remaining = haversineKm(pos, route.to);
      var prog = progressOf(pos);
      $('progBar').style.width = prog.toFixed(1) + '%';
      $('valPct').textContent = Math.round(prog) + '%';

      if (spd != null && spd > 8 && remaining < 9000) {
        var hrs = remaining / spd;
        $('valRemain').textContent = fmtDur(hrs * 60);
        var eta = new Date(Date.now() + hrs * 3600 * 1000);
        $('valEta').textContent = pad2(eta.getHours()) + ':' + pad2(eta.getMinutes());
      } else {
        $('valRemain').textContent = '----';
        $('valEta').textContent = '----';
      }
    }
    updateCompact();
  }

  /* ------------------------------------------------------------------ *
   *  시뮬레이션 · 따라가기
   * ------------------------------------------------------------------ */
  function centerOn(lat, lon) { view.cx = mercX(lon); view.cy = mercY(lat); }

  // 자동 따라가기 상태를 ◎ 버튼에 반영 — 켜져 있고 위치가 있을 때만 파란 글로우
  function syncFollowBtn() {
    var b = $('btnFollow'); if (!b) return;
    var on = follow && !!activePos();
    b.classList.toggle('follow-on', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.title = on ? '자동 따라가기 ON — 탭하면 현재 위치로' : '현재 위치로 따라가기';
    b.setAttribute('aria-label', on ? '자동 따라가기 켜짐 — 현재 위치로 가운데 정렬' : '자동 따라가기 — 현재 위치로 가운데 정렬');
  }
  function setFollow(on) { follow = !!on; syncFollowBtn(); }

  /* ---- 지도 방향 모드 (북쪽 고정 ↔ 진행 방향 위) ---- */
  function updateCompassUI() {
    var btn = $('btnOrient'); if (!btn) return;
    var track = orient === 'track';
    btn.classList.toggle('track-on', track);
    btn.setAttribute('aria-pressed', track ? 'true' : 'false');
    btn.title = track ? '지도 방향: 진행 방향 위 — 탭하면 북쪽 고정' : '지도 방향: 북쪽 고정 — 탭하면 진행 방향 위';
    btn.setAttribute('aria-label', btn.title);
  }
  function setNeedle(deg) {
    var nd = document.querySelector('#btnOrient .needle');
    if (nd) nd.setAttribute('transform', 'rotate(' + deg.toFixed(1) + ' 50 50)');
  }
  function setOrient(mode, silent) {
    orient = mode === 'track' ? 'track' : 'north';
    saveOrient();
    if (orient === 'north') trackHdg = null;
    updateCompassUI();
    if (!silent) showToast(orient === 'track' ? '지도 방향 · 진행 방향 위' : '지도 방향 · 북쪽 고정 (N↑)');
  }
  function toggleOrient() { setOrient(orient === 'track' ? 'north' : 'track'); }

  /* 프레임마다 지도 회전각을 보간한다.
     - 진행 방향 위: 현재 heading(시뮬레이션 경로 bearing · GPS heading/연속 좌표)을 위쪽으로 → mapRot = -heading
     - 정지/저속(< 2 km/h)이나 heading 없음: 직전에 쓰던 heading 유지, 위치 자체가 없으면 북쪽(0)으로 복귀
     - 359°↔1° 래핑은 최단 각도 차이로 처리해 급회전을 막는다. */
  function updateOrientation(dt) {
    var target = 0;
    if (orient === 'track') {
      var pos = activePos();
      if (pos) {
        var h = pos.hdg, spd = pos.speedKph;
        var moving = pos.src === 'sim' || (spd != null && isFinite(spd) && spd >= 2);
        if (h != null && isFinite(h) && moving) {
          var hRaw = ((h % 360) + 360) % 360;
          if (trackHdg == null) trackHdg = hRaw;
          else {
            var dh = hRaw - trackHdg;
            while (dh > 180) dh -= 360; while (dh < -180) dh += 360;
            trackHdg = ((trackHdg + dh * Math.min(1, dt * 5)) % 360 + 360) % 360;
          }
        }
        if (trackHdg != null) target = -trackHdg;
      } else {
        trackHdg = null;
      }
    }
    var d = target - mapRotDeg;
    while (d > 180) d -= 360; while (d < -180) d += 360;
    var a = dt > 0 ? Math.min(1, dt * 4.5) : 1;
    mapRotDeg += d * a;
    if (Math.abs(mapRotDeg) < 0.02 && target === 0) mapRotDeg = 0;
    mapRot = mapRotDeg * D2R;
    var tenths = Math.round(mapRotDeg * 10);
    if (tenths !== lastNeedleTenths) { lastNeedleTenths = tenths; setNeedle(mapRotDeg); }
  }

  function setSim(on) {
    var btn = $('btnSim');
    // 노선이 없는(GPS 전용) 상태에서는 미리보기를 켤 수 없다 — 안내 토스트 후 토글 OFF 유지
    if (on && noRoute()) {
      sim.on = false;
      btn.classList.remove('sim-on');
      btn.setAttribute('aria-pressed', 'false');
      showToast('먼저 설정에서 노선을 선택해 주세요');
      return;
    }
    sim.on = !!on;
    sim.t = 0.34;
    btn.classList.toggle('sim-on', sim.on);
    btn.setAttribute('aria-pressed', sim.on ? 'true' : 'false');
    if (sim.on) {
      follow = true; userPanned = false;
      view.scale = 360 * FOLLOW_K;
      var p = gcInterp(route.from, route.to, sim.t);
      centerOn(p.lat, p.lon);
    } else {
      follow = false;
      fitRoute();
    }
    syncFollowBtn();
    updateBadge();
    lastUi = 0;
  }

  /* ------------------------------------------------------------------ *
   *  GPS
   * ------------------------------------------------------------------ */
  var watchId = null;
  function startGps() {
    if (!('geolocation' in navigator)) { gps.status = 'unsupported'; updateBadge(); return; }
    gps.status = 'waiting';
    updateBadge();
    try {
      watchId = navigator.geolocation.watchPosition(onGpsPos, onGpsErr, {
        enableHighAccuracy: true, maximumAge: 1000, timeout: 20000
      });
    } catch (e) { gps.status = 'unavailable'; updateBadge(); }
  }
  function onGpsPos(p, isMock) {
    if (gps.mock && !isMock) return;
    var c = p.coords, now = p.timestamp || Date.now();
    var prev = gps.prev;
    var speedMs = (typeof c.speed === 'number' && isFinite(c.speed) && c.speed >= 0) ? c.speed : null;
    var hdg = (typeof c.heading === 'number' && isFinite(c.heading) && !(c.speed != null && c.speed < 0.5 && c.heading === 0)) ? c.heading : null;
    if (prev && now - prev.ts > 400) {
      var distM = haversineKm(prev, c) * 1000;
      var dt = (now - prev.ts) / 1000;
      if (speedMs == null) speedMs = dt > 0 ? Math.max(0, distM / dt) : null;
      if (hdg == null && distM > 3) hdg = bearingDeg(prev, c);
    }
    if (hdg == null) hdg = gps.hdg;
    gps.prev = { lat: c.latitude, lon: c.longitude, ts: now };
    gps.lat = c.latitude; gps.lon = c.longitude;
    gps.speedKph = speedMs != null ? speedMs * 3.6 : null;
    gps.altM = (typeof c.altitude === 'number' && isFinite(c.altitude)) ? c.altitude : null;
    gps.hdg = hdg;
    gps.acc = c.accuracy;
    gps.ts = now;
    gps.status = 'live';

    if (!gps.moved) {
      gps.moved = true;
      if (!sim.on && !userPanned) {
        follow = true;
        if (view.scale < 360 * 20) view.scale = 360 * FOLLOW_K;
        centerOn(gps.lat, gps.lon);
      }
    }
    syncFollowBtn();
    updatePhase(performance.now());
    updateBadge();
    lastUi = 0;
  }
  function onGpsErr(err) {
    if (gps.mock) return;
    if (err && err.code === 1) gps.status = 'denied';
    else if (!gps.lat) gps.status = 'unavailable';
    updateBadge();
  }

  /* ------------------------------------------------------------------ *
   *  설정 시트 · 공항 선택
   * ------------------------------------------------------------------ */
  /* ---- 자주 가는 노선 (즐겨찾기) — 노선 바로 아래 칩으로 표시 ---- */
  function favLabel(f) { return (f.flight ? f.flight + ' · ' : '') + f.from + ' → ' + f.to; }
  function favKey(f) { return f.flight + '|' + f.from + '|' + f.to; }
  function showToast(msg, ms) {
    var t = $('toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    t.classList.toggle('wrap', String(msg || '').length > 26);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, ms || 1800);
  }
  function toggleQuickRoute() {
    draft = null;
    if (settings.from === 'CJU' && settings.to === 'GMP') { settings.from = 'GMP'; settings.to = 'CJU'; }
    else { settings.from = 'CJU'; settings.to = 'GMP'; }
    renderSettings(); onRouteChange();
  }
  function newRouteButton() {
    var nb = document.createElement('button'); nb.type = 'button'; nb.className = 'chip-new'; nb.id = 'btnNewRoute';
    nb.setAttribute('aria-label', '새 노선 추가'); nb.textContent = '+ 새 노선';
    nb.addEventListener('click', startNewRoute);
    return nb;
  }
  // 항공편명 입력칸과 저장된 상태값을 함께 비운다 — '노선 지우기'·'+ 새 노선' 때 옛 편명이 남지 않도록.
  function clearFlightNo() {
    var inf = $('inFlight'); if (inf) inf.value = '';
    settings.flight = '';
    saveSettings();
    updateHeader();
  }
  // 노선 지우기: 출발·도착 두 칸과 항공편명을 빈 초안으로 비운다. 시트에서 '저장'을 누르면 노선 없이 내 위치(GPS)만 보는 모드가 된다.
  function clearRouteDraft() {
    draft = { from: null, to: null };
    pickerFlow = 'single'; newRouteFrom = null;
    if ($('picker').classList.contains('show')) closePicker();
    clearFlightNo();
    renderRouteSlots();
    showToast('노선과 편명을 비웠어요 · 저장을 누르면 내 위치(GPS)만 보여요');
  }
  function clearRouteButton() {
    var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'chip-clear'; cb.id = 'btnClearRoute';
    cb.setAttribute('aria-label', '노선 지우기'); cb.textContent = '노선 지우기';
    cb.addEventListener('click', clearRouteDraft);
    return cb;
  }
  // 칩 줄 끝 버튼: + 새 노선(항상) + 노선 지우기(보여줄 노선이 있을 때만)
  function appendRouteButtons(box) {
    box.appendChild(newRouteButton());
    var showClear = draft ? !!(draft.from || draft.to) : hasRoute();
    if (showClear) box.appendChild(clearRouteButton());
  }
  function renderFavorites() {
    var box = $('favChips'); if (!box) return;
    box.innerHTML = '';
    var hint = $('favHint');
    if (!favorites.length) {
      if (hint) hint.style.display = '';
      var q = document.createElement('button'); q.type = 'button'; q.className = 'chip'; q.id = 'btnQuick';
      q.textContent = 'CJU ⇄ GMP 자주 쓰는 노선';
      q.addEventListener('click', toggleQuickRoute);
      box.appendChild(q);
      appendRouteButtons(box);
      return;
    }
    if (hint) hint.style.display = 'none';
    favorites.forEach(function (fav, idx) {
      var label = favLabel(fav);
      var chip = document.createElement('div'); chip.className = 'fav-chip';
      var apply = document.createElement('button'); apply.type = 'button'; apply.className = 'fav-chip-apply';
      apply.setAttribute('aria-label', label + ' 적용'); apply.textContent = label;
      apply.addEventListener('click', function () { applyFavorite(idx); });
      var del = document.createElement('button'); del.type = 'button'; del.className = 'fav-chip-del';
      del.setAttribute('aria-label', label + ' 삭제'); del.title = '삭제'; del.textContent = '×';
      del.addEventListener('click', function (ev) { ev.stopPropagation(); removeFavorite(idx); });
      chip.appendChild(apply); chip.appendChild(del); box.appendChild(chip);
    });
    appendRouteButtons(box);
  }
  // + 새 노선: 출발·도착 칸과 항공편명을 빈 초안 상태로 비우고 출발 공항 선택 → 도착 공항 선택으로 이어지는 연속 흐름
  function startNewRoute() {
    draft = { from: null, to: null };
    pickerFlow = 'new'; newRouteFrom = null;
    clearFlightNo();
    renderRouteSlots();
    openPicker('from');
  }
  function updatePickerHead() {
    var t = $('pickerTitle'), sub = $('pickerSub');
    if (!t) return;
    if (pickerFlow === 'new' && pickerFor === 'to' && newRouteFrom) {
      t.textContent = '출발: ' + newRouteFrom + ' → 도착 공항 선택';
      if (sub) { sub.textContent = '2단계 · 도착 공항을 고르면 새 노선이 완성돼요'; sub.hidden = false; }
    } else if (pickerFlow === 'new') {
      t.textContent = '새 노선 · 출발 공항 선택';
      if (sub) { sub.textContent = '1단계 · 출발 공항을 고르면 도착 공항 선택으로 이어집니다'; sub.hidden = false; }
    } else {
      t.textContent = pickerFor === 'from' ? '출발 공항 선택' : '도착 공항 선택';
      if (sub) { sub.textContent = ''; sub.hidden = true; }
    }
  }
  // 자주 가는 노선에 추가 — 같은 편명+노선이 있으면 맨 앞으로 갱신
  function addFavorite(flight, from, to) {
    if (!AP_BY_CODE[from] || !AP_BY_CODE[to] || from === to) return false;
    var fav = {
      flight: String(flight || '').trim().toUpperCase().replace(/\s+/g, ''),
      from: from, to: to, ts: Date.now()
    };
    var key = favKey(fav);
    favorites = favorites.filter(function (f) { return favKey(f) !== key; });
    favorites.unshift(fav);
    if (favorites.length > FAV_MAX) favorites.length = FAV_MAX;
    saveFavorites();
    renderFavorites();
    return true;
  }
  function applyFavorite(idx) {
    var fav = favorites[idx]; if (!fav) return;
    draft = null;
    settings.flight = fav.flight || '';
    settings.from = fav.from; settings.to = fav.to;
    saveSettings();
    renderSettings();
    onRouteChange();
    closeSheet();
    showToast(favLabel(fav) + ' 적용');
  }
  function removeFavorite(idx) {
    var fav = favorites[idx]; if (!fav) return;
    favorites.splice(idx, 1);
    saveFavorites();
    renderFavorites();
    showToast(favLabel(fav) + ' 삭제됨');
  }

  // 시트의 출발·도착 칸 표시: 초안(draft)이 있으면 초안 값을, 없으면 저장된 설정 값을 보여준다.
  // 초안에서 아직 고르지 않은 칸은 코드 '---' 와 흐린 안내문구(placeholder)로 표시한다.
  // 칩 줄(+ 새 노선 / 노선 지우기)도 초안·노선 상태에 맞게 함께 다시 그린다.
  function renderRouteSlots() {
    var f = draft ? (draft.from ? AP_BY_CODE[draft.from] : null) : fromAp();
    var t = draft ? (draft.to ? AP_BY_CODE[draft.to] : null) : toAp();
    $('fromIata').textContent = f ? f.iata : '---';
    $('fromName').textContent = f ? f.name : '출발 공항 선택';
    $('toIata').textContent = t ? t.iata : '---';
    $('toName').textContent = t ? t.name : '도착 공항 선택';
    $('pickFrom').classList.toggle('is-empty', !f);
    $('pickTo').classList.toggle('is-empty', !t);
    renderFavorites();
  }
  function renderSettings() {
    $('inFlight').value = settings.flight;
    $('inMemo').value = settings.memo;
    renderRouteSlots();
  }
  function openSheet() {
    renderSettings(); $('sheet').classList.add('show'); $('backdrop').classList.add('show');
    // 탑승권 자동 입력용 로컬 바코드 디코더를 미리 데워 둔다 — Service Worker가 미리 캐시해 둔 vendor/zxing.min.js를
    // 시트를 열 때 메모리로 읽어 두면 비행기 모드에서도 첫 탑승권 사진이 바로 읽힌다. (실패해도 조용히 무시)
    if (typeof window.BarcodeDetector !== 'function') bpLoadZXing().catch(function () { /* 오프라인 첫 실행 등은 무시 */ });
  }
  function closeSheet() {
    $('sheet').classList.remove('show'); $('backdrop').classList.remove('show'); $('inFlight').blur(); $('inMemo').blur();
    draft = null; // 저장하지 않은 초안은 버리고 다음에 열 때 저장된 설정을 보여준다
  }

  function onRouteChange() {
    if (settings.from === settings.to && settings.from !== '') return;
    var wasNoRoute = route.pts.length === 0;
    saveSettings();
    if (noRoute()) {
      // 노선 없음(GPS 전용) 모드: 경로·진행률·핀 없이 내 위치만 따라간다.
      if (sim.on) {
        sim.on = false;
        var sb = $('btnSim'); sb.classList.remove('sim-on'); sb.setAttribute('aria-pressed', 'false');
      }
      route.from = null; route.to = null; route.totalKm = 0; route.pts = [];
      follow = true; userPanned = false;
      if (gps.lat != null) {
        if (view.scale < 360 * 20) view.scale = 360 * FOLLOW_K;
        centerOn(gps.lat, gps.lon);
      } else {
        view.scale = 360 * FOLLOW_K; centerOn(36.2, 127.7);
      }
      syncFollowBtn();
      updateHeader();
      updateBadge();
      lastUi = 0;
      return;
    }
    buildRoute();
    sim.t = 0.34;
    updateHeader();
    if (sim.on) { var p = gcInterp(route.from, route.to, sim.t); if (follow) centerOn(p.lat, p.lon); }
    else if (wasNoRoute) { follow = false; fitRoute(); syncFollowBtn(); } // GPS 전용 → 노선 모드 복귀: 항로 전체가 보이게
    else if (!follow) fitRoute();
    else { /* GPS 따라가는 중이면 유지 */ }
    updateBadge();
    lastUi = 0;
  }

  function renderPicker() {
    var q = ($('pickerSearch').value || '').trim().toLowerCase();
    var list = $('pickerList');
    list.innerHTML = '';
    var groups = [['dom', '국내 공항'], ['int', '국제 공항 (근거리)']];
    var any = false;
    groups.forEach(function (g) {
      var items = AIRPORTS.filter(function (a) {
        if (a.grp !== g[0]) return false;
        if (!q) return true;
        return (a.iata + ' ' + a.name + ' ' + a.city).toLowerCase().indexOf(q) >= 0;
      });
      if (!items.length) return;
      any = true;
      var h = document.createElement('div'); h.className = 'picker-group'; h.textContent = g[1]; list.appendChild(h);
      items.forEach(function (a) {
        var curCode = draft ? (pickerFor === 'from' ? draft.from : draft.to) : (pickerFor === 'from' ? settings.from : settings.to);
        var cur = pickerFlow === 'new' ? null : curCode;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'ap-row' + (a.iata === cur ? ' sel' : '');
        b.innerHTML = '<span class="code"></span><span class="nm"><b></b><small></small></span><span class="chk"></span>';
        b.querySelector('.code').textContent = a.iata;
        b.querySelector('b').textContent = a.name;
        b.querySelector('small').textContent = a.city + ' · ' + a.lat.toFixed(2) + '°, ' + a.lon.toFixed(2) + '°';
        b.querySelector('.chk').textContent = a.iata === cur ? '✓' : '';
        b.addEventListener('click', function () { applyPick(a.iata); });
        list.appendChild(b);
      });
    });
    if (!any) {
      var e = document.createElement('div'); e.className = 'picker-group'; e.style.textAlign = 'center'; e.style.paddingTop = '32px';
      e.textContent = '검색 결과가 없습니다'; list.appendChild(e);
    }
  }
  function openPicker(which) {
    pickerFor = which;
    updatePickerHead();
    $('pickerSearch').value = '';
    renderPicker();
    $('picker').classList.add('show');
    $('pickerList').scrollTop = 0;
  }
  function closePicker() {
    $('picker').classList.remove('show'); $('pickerSearch').blur();
    pickerFlow = 'single'; newRouteFrom = null;
  }
  function applyPick(code) {
    if (pickerFlow === 'new') {
      if (pickerFor === 'from') {
        // 출발 공항 선택 → 왼쪽 칸만 즉시 채우고, 같은 피커에서 도착 공항 선택으로 이어짐
        newRouteFrom = code;
        if (draft) { draft.from = code; renderRouteSlots(); }
        pickerFor = 'to';
        $('pickerSearch').value = '';
        updatePickerHead(); renderPicker();
        $('pickerList').scrollTop = 0;
        return;
      }
      if (code === newRouteFrom) {
        showToast('출발 공항과 다른 공항을 선택해 주세요');
        return;
      }
      // 도착 공항 선택 → 오른쪽 칸을 채우고 피커를 닫는다. 설정 반영은 '저장'을 누를 때.
      if (draft) draft.to = code;
      pickerFlow = 'single'; newRouteFrom = null;
      closePicker();
      renderRouteSlots();
      showToast('새 노선 ' + draft.from + ' → ' + draft.to + ' · 저장을 누르면 즐겨찾기에 등록돼요');
      return;
    }
    if (draft) {
      // 초안 상태에서 출발/도착 칸을 직접 탭해 한쪽만 바꾸는 경우
      var other = pickerFor === 'from' ? draft.to : draft.from;
      if (code === other) { showToast('출발 공항과 다른 공항을 선택해 주세요'); return; }
      if (pickerFor === 'from') draft.from = code; else draft.to = code;
      closePicker();
      renderRouteSlots();
      return;
    }
    var prevFrom = settings.from, prevTo = settings.to;
    if (noRoute()) {
      // 노선이 없을 때 칸을 직접 탭해 공항을 고르면 한쪽만 저장되지 않도록 초안에 모은다(다른 칸을 고르고 저장).
      draft = { from: null, to: null };
      if (pickerFor === 'from') draft.from = code; else draft.to = code;
      closePicker();
      renderRouteSlots();
      return;
    }
    if (pickerFor === 'from') {
      if (code === settings.to) settings.to = prevFrom;
      settings.from = code;
    } else {
      if (code === settings.from) settings.from = prevTo;
      settings.to = code;
    }
    closePicker();
    renderSettings();
    onRouteChange();
  }

  /* ------------------------------------------------------------------ *
   *  탑승권 사진 자동 입력 (v18) — 모든 처리는 기기 안에서만 (외부 전송 없음)
   *   1순위: 바코드(QR · PDF417 · Aztec · DataMatrix — IATA BCBP) 로컬 디코딩
   *          · window.BarcodeDetector -> 있으면 먼저, 없거나 실패하면 vendor/zxing.min.js
   *   2순위: 바코드가 없거나 읽히지 않으면 OCR(tesseract.js, 그때만 CDN에서 동적 로드)
   * ------------------------------------------------------------------ */
  var BP_TOAST_FAIL = '탑승권 정보를 자동으로 읽지 못했어요. 바코드가 선명한 캡처로 다시 시도하거나 직접 입력해 주세요.';
  var BP_ZXING_URL = './vendor/zxing.min.js';
  var BP_TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  var BP_AIRLINES = ('7C KE OZ TW LJ BX ZE RS 9C CA MU CZ HU MF 3U ZH FM KN NH JL MM GK 6J IJ VZ DD XJ FD TR SQ TG MH AK D7 QZ PR 5J 2P Z2 DG CI BR IT JX LH AF KL BA EK QR TK UA DL AA AC QF NZ VN GA ID PG BI KQ ET MS SA SV').split(' ');
  var BP_AIRLINE_SET = BP_AIRLINES.reduce(function (o, c) { o[c] = 1; return o; }, {});
  var BP_MONTHS = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
  // 공항 코드 자리에 흔히 나오는 일반 영단어(OCR 오인식 방지)
  var BP_WORD_SKIP = ('THE AND FOR YOU ARE ALL NEW SEE GATE SEAT ROW BAG FLT FLIGHT FROM DATE TIME ZONE CLASS NAME PASS PORT DEST ORIG TERM DEPT ARRV BOARD TICKET ECONOMY PASSENGER DEPARTURE ARRIVAL AIRLINE NUMBER YOUR THIS THAT WITH HAVE WILL CANNOT').split(' ').reduce(function (o, w) { o[w] = 1; return o; }, {});
  var bpBusy = false;
  var bpZxingPromise = null;
  var bpTessPromise = null;

  function bpPad2(n) { return n < 10 ? '0' + n : '' + n; }

  // 줄리안 일자(1~366) -> 날짜. 오늘보다 7일 넘게 지난 날짜면 다음 해 탑승권으로 본다(연말에 찍은 1월 탑승권 등).
  function bpJulianToDate(julian) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var y = now.getFullYear();
    var d = new Date(Date.UTC(y, 0, 1));
    d.setUTCDate(julian);
    if (d.getTime() < today.getTime() - 7 * 86400000) {
      y += 1;
      d = new Date(Date.UTC(y, 0, 1));
      d.setUTCDate(julian);
    }
    return d.getUTCFullYear() + '.' + bpPad2(d.getUTCMonth() + 1) + '.' + bpPad2(d.getUTCDate());
  }

  // IATA BCBP(2D 바코드) 문자열에서 출발·도착·편명·줄리안 날짜·좌석 추출 — 필드는 모두 고정폭(0-indexed)
  //  M1 + 이름(20) + E + PNR(7) + 출발(3) + 도착(3) + 항공사2+접미1 + 편명(5) + 줄리안(3) + 등급(1) + 좌석(4) + 순번(4)...
  function parseBCBP(raw) {
    var s = String(raw || '').replace(/[\u0000-\u001f\u007f]/g, '');
    var m = s.match(/M[1-9]/);
    if (m && m.index > 0 && m.index < 8) s = s.slice(m.index);
    if (s.length < 50 || s.charAt(0) !== 'M') return null;
    var from = s.substr(30, 3).toUpperCase();
    var to = s.substr(33, 3).toUpperCase();
    var carrier = s.substr(36, 2).toUpperCase();
    var fnum = s.substr(39, 5).replace(/\D/g, '');
    var julianTxt = s.substr(44, 3).replace(/\D/g, '');
    var seatRaw = s.substr(48, 4).toUpperCase().replace(/\s+/g, '');
    if (!/^[A-Z]{3}$/.test(from) || !/^[A-Z]{3}$/.test(to)) return null;
    if (!/^[A-Z0-9]{2}$/.test(carrier) || !fnum) return null;
    var julian = parseInt(julianTxt, 10);
    var date = (julianTxt.length === 3 && julian >= 1 && julian <= 366) ? bpJulianToDate(julian) : '';
    var seat = /^0*\d{1,3}[A-Z]?$/.test(seatRaw) ? seatRaw.replace(/^0+(?=\d)/, '') : '';
    return {
      from: from, to: to,
      flight: carrier + String(parseInt(fnum, 10)),
      date: date, seat: seat, source: 'barcode'
    };
  }

  function bpValidDate(y, mo, d) {
    if (!(y >= 2000 && y <= 2099) || !(mo >= 1 && mo <= 12) || !(d >= 1 && d <= 31)) return '';
    var dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return '';
    return y + '.' + bpPad2(mo) + '.' + bpPad2(d);
  }

  // OCR 글자에서 편명·공항 코드·날짜·좌석 추출 (영어 eng 모델 기준)
  function parseOcrText(raw) {
    var t = String(raw || '').toUpperCase().replace(/\|/g, ' ');
    var out = { from: null, to: null, flight: null, date: '', seat: '', source: 'ocr' };
    // 편명: 알려진 항공사 코드 2자리 + 숫자 2~4자리 (예: 7C1704, 7C 1704, KE1205)
    var reFlight = /\b([A-Z0-9]{2})\s?(\d{2,4})\b/g;
    var best = null, m;
    while ((m = reFlight.exec(t))) {
      if (!BP_AIRLINE_SET[m[1]]) continue;
      var ls = t.lastIndexOf('\n', m.index) + 1;
      var le = t.indexOf('\n', m.index); if (le < 0) le = t.length;
      var line = t.slice(ls, le);
      var score = /FLIGHT|FLT|\bFN\b/.test(line) ? 2 : 1;
      if (!best || score > best.score) best = { flight: m[1] + String(parseInt(m[2], 10)), score: score };
      if (score === 2) break;
    }
    if (best) out.flight = best.flight;
    // 공항 코드 3자리 — 목록(AIRPORTS)에 있는 코드만 채택해 오인식을 막는다
    var reCode = /\b([A-Z]{3})\b/g;
    var known = [];
    while ((m = reCode.exec(t))) {
      var c = m[1];
      if (BP_WORD_SKIP[c]) continue;
      if (AP_BY_CODE[c] && known.indexOf(c) < 0) known.push(c);
    }
    if (known.length >= 2) { out.from = known[0]; out.to = known[1]; }
    else if (known.length === 1) { out.from = known[0]; }
    // 날짜: 04JUN24 / 04 JUN 2024 / 2026-12-23 / 2026.12.23
    var dm = t.match(/\b(\d{1,2})\s?(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\s?(\d{2,4})\b/);
    if (dm) {
      var yy = parseInt(dm[3], 10); if (yy < 100) yy += 2000;
      out.date = bpValidDate(yy, BP_MONTHS[dm[2]], parseInt(dm[1], 10));
    }
    if (!out.date) {
      var dm2 = t.match(/\b(20\d{2})\s*[.\-\/]\s*(\d{1,2})\s*[.\-\/]\s*(\d{1,2})\b/);
      if (dm2) out.date = bpValidDate(parseInt(dm2[1], 10), parseInt(dm2[2], 10), parseInt(dm2[3], 10));
    }
    // 좌석: SEAT 12A
    var sm = t.match(/\bSEAT\s*:?\s*(\d{1,3})\s?([A-Z])\b/);
    if (sm) out.seat = sm[1] + sm[2];
    if (!out.flight && !out.from && !out.to && !out.date) return null;
    return out;
  }

  // 파싱 결과를 설정 시트 입력칸에 반영한다.
  //  - 두 공항 모두 목록에 있으면 노선까지 바로 적용(피커에서 고른 것과 같은 동작)
  //  - 모르는 공항 코드는 빈칸(---)으로 두고, 직접 고르도록 초안(draft) 상태로 남긴다
  function bpApplyResult(data) {
    var knownFrom = data.from && AP_BY_CODE[data.from] ? data.from : null;
    var knownTo = data.to && AP_BY_CODE[data.to] ? data.to : null;
    var missing = [];
    if (data.from && !knownFrom) missing.push(data.from);
    if (data.to && !knownTo) missing.push(data.to);
    if (knownFrom && knownTo && knownFrom === knownTo) knownTo = null;
    var memo = data.memo || '';
    if (!memo && data.date) memo = data.date + (data.seat ? ' · 좌석 ' + data.seat : '');
    if (data.flight) { settings.flight = data.flight; $('inFlight').value = data.flight; }
    if (memo) { settings.memo = memo; $('inMemo').value = memo; }
    var routeOk = !!(knownFrom && knownTo);
    if (routeOk) {
      draft = null;
      settings.from = knownFrom; settings.to = knownTo;
    } else {
      draft = { from: knownFrom, to: knownTo };
    }
    saveSettings();
    renderSettings();
    if (routeOk) onRouteChange();
    updateHeader();
    if (missing.length) {
      showToast(missing.join(', ') + ' 공항은 아직 목록에 없어요 · 직접 선택해 주세요', 3600);
      return;
    }
    if (!routeOk) {
      var left = [];
      if (data.flight) left.push(data.flight);
      if (knownFrom) left.push(knownFrom);
      var side = (knownFrom && !knownTo) ? '도착' : (knownTo && !knownFrom) ? '출발' : '노선';
      showToast('탑승권에서 ' + (left.length ? left.join(' · ') + ' ' : '') + '자동 입력했어요 · ' + side + ' 공항을 선택해 주세요', 3600);
      return;
    }
    var parts = [];
    if (data.flight) parts.push(data.flight);
    parts.push(knownFrom + ' → ' + knownTo);
    showToast('탑승권에서 ' + parts.join(' · ') + ' 자동 입력했어요', 3000);
  }

  function bpSetBusy(on, msg) {
    var b = $('btnBoarding'); if (!b) return;
    b.disabled = !!on;
    b.textContent = on ? '⏳ ' + (msg || '탑승권 읽는 중…') : '📷 탑승권 사진으로 자동 입력';
  }

  function bpFileToCanvas(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        try {
          var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
          var long = Math.max(w, h);
          // 작은 바코드 캡처는 읽기 좋게 키우고, 큰 사진은 기기에서 감당할 크기로 줄인다
          var k = long < 500 ? 4 : (long < 1000 ? 2 : 1);
          var w2 = w * k, h2 = h * k;
          var maxSide = 2200;
          if (Math.max(w2, h2) > maxSide) { var f = maxSide / Math.max(w2, h2); w2 *= f; h2 *= f; }
          var c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(w2)); c.height = Math.max(1, Math.round(h2));
          var ctx = c.getContext('2d');
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, c.width, c.height);
          ctx.imageSmoothingEnabled = k === 1;
          ctx.drawImage(img, 0, 0, c.width, c.height);
          URL.revokeObjectURL(url);
          resolve(c);
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('이미지를 열 수 없어요')); };
      img.src = url;
    });
  }

  // 1순위-a: 기기 내장 BarcodeDetector (지원 기기에서 가장 빠름)
  function bpDetectNative(canvas) {
    if (typeof window.BarcodeDetector !== 'function') return Promise.resolve(null);
    var wanted = ['qr_code', 'pdf417', 'aztec', 'data_matrix'];
    return Promise.resolve().then(function () {
      if (typeof window.BarcodeDetector.getSupportedFormats !== 'function') return wanted;
      return window.BarcodeDetector.getSupportedFormats().then(function (list) {
        return wanted.filter(function (f) { return list.indexOf(f) >= 0; });
      });
    }).then(function (formats) {
      if (!formats.length) return null;
      var det = new window.BarcodeDetector({ formats: formats });
      return det.detect(canvas);
    }).then(function (codes) {
      for (var i = 0; codes && i < codes.length; i++) {
        if (codes[i] && codes[i].rawValue) return String(codes[i].rawValue);
      }
      return null;
    }).catch(function () { return null; });
  }

  // 1순위-b: 로컬 vendor/zxing.min.js (iOS Safari 등 BarcodeDetector가 없는 기기)
  function bpLoadZXing() {
    if (window.ZXing && window.ZXing.MultiFormatReader) return Promise.resolve(window.ZXing);
    if (bpZxingPromise) return bpZxingPromise;
    bpZxingPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = BP_ZXING_URL; s.async = true;
      s.onload = function () {
        if (window.ZXing && window.ZXing.MultiFormatReader) resolve(window.ZXing);
        else { bpZxingPromise = null; reject(new Error('ZXing 없음')); }
      };
      s.onerror = function () { bpZxingPromise = null; reject(new Error('ZXing 로드 실패')); };
      document.head.appendChild(s);
    });
    return bpZxingPromise;
  }

  function bpScaleCanvas(src, maxDim) {
    var long = Math.max(src.width, src.height);
    if (long <= maxDim) return src;
    var f = maxDim / long;
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(src.width * f)); c.height = Math.max(1, Math.round(src.height * f));
    var ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(src, 0, 0, c.width, c.height);
    return c;
  }

  function bpDecodeZXing(ZXing, canvas) {
    var FM = ZXing.BarcodeFormat;
    var hints = new Map();
    hints.set(ZXing.DecodeHintType.TRY_HARDER, true);
    hints.set(ZXing.DecodeHintType.POSSIBLE_FORMATS, [FM.QR_CODE, FM.PDF_417, FM.AZTEC, FM.DATA_MATRIX]);
    var variants = [canvas];
    if (Math.max(canvas.width, canvas.height) > 1400) variants.push(bpScaleCanvas(canvas, 1100));
    for (var vi = 0; vi < variants.length; vi++) {
      var lum = new ZXing.HTMLCanvasElementLuminanceSource(variants[vi]);
      var bitmaps = [
        function () { return new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(lum)); },
        function () { return new ZXing.BinaryBitmap(new ZXing.GlobalHistogramBinarizer(lum)); },
        function () { return new ZXing.BinaryBitmap(new ZXing.HybridBinarizer(new ZXing.InvertedLuminanceSource(lum))); }
      ];
      for (var bi = 0; bi < bitmaps.length; bi++) {
        try {
          var reader = new ZXing.MultiFormatReader();
          var res = reader.decode(bitmaps[bi](), hints);
          if (res && res.getText()) return res.getText();
        } catch (e) { /* 이 조합에서는 못 읽음 -> 다음 시도 */ }
      }
    }
    return null;
  }

  // 2순위: OCR — 필요할 때만 tesseract.js를 CDN에서 동적으로 불러온다
  function bpLoadTesseract() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (bpTessPromise) return bpTessPromise;
    bpTessPromise = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = BP_TESS_URL; s.async = true;
      var timer = setTimeout(function () { bpTessPromise = null; reject(new Error('OCR 로드 시간 초과')); }, 15000);
      s.onload = function () {
        clearTimeout(timer);
        if (window.Tesseract) resolve(window.Tesseract);
        else { bpTessPromise = null; reject(new Error('Tesseract 없음')); }
      };
      s.onerror = function () { clearTimeout(timer); bpTessPromise = null; reject(new Error('OCR 로드 실패')); };
      document.head.appendChild(s);
    });
    return bpTessPromise;
  }

  function bpWithTimeout(promise, ms) {
    return new Promise(function (resolve) {
      var settled = false;
      var t = setTimeout(function () { if (!settled) { settled = true; resolve(null); } }, ms);
      promise.then(function (v) { if (!settled) { settled = true; clearTimeout(t); resolve(v); } },
                   function () { if (!settled) { settled = true; clearTimeout(t); resolve(null); } });
    });
  }

  function bpRunOcr(canvas) {
    // 오프라인이면 CDN의 OCR을 받을 수 없으니 시도하지 않는다(바코드도 못 읽은 상태)
    if (navigator.onLine === false) return Promise.resolve(null);
    bpSetBusy(true, '글자 인식(OCR) 중…');
    return bpWithTimeout(
      bpLoadTesseract().then(function (T) {
        return T.recognize(canvas, 'eng');
      }).then(function (res) {
        var text = res && res.data ? res.data.text : '';
        var parsed = parseOcrText(text);
        if (parsed) parsed.source = 'ocr';
        return parsed;
      }),
      25000
    );
  }

  function bpHandleFile(file) {
    if (!file || bpBusy) return;
    if (file.type && file.type.indexOf('image/') !== 0) {
      showToast('사진 파일을 선택해 주세요', 2400);
      return;
    }
    bpBusy = true;
    bpSetBusy(true, '탑승권 읽는 중…');
    bpFileToCanvas(file).then(function (canvas) {
      // 1순위 — 바코드(기기 내장 BarcodeDetector -> 로컬 ZXing)
      return bpDetectNative(canvas).then(function (nativeText) {
        if (nativeText) return nativeText;
        return bpLoadZXing().then(function (ZXing) {
          return bpDecodeZXing(ZXing, canvas);
        }).catch(function () { return null; });
      }).then(function (bcText) {
        if (bcText) {
          var parsed = parseBCBP(bcText) || parseOcrText(bcText);
          if (parsed) { parsed.source = 'barcode'; return parsed; }
        }
        // 2순위 — 바코드가 없거나 읽히지 않을 때만 OCR
        return bpRunOcr(canvas);
      });
    }).then(function (parsed) {
      bpBusy = false; bpSetBusy(false);
      if (!parsed) { showToast(BP_TOAST_FAIL, 4200); return; }
      bpApplyResult(parsed);
    }).catch(function () {
      bpBusy = false; bpSetBusy(false);
      showToast(BP_TOAST_FAIL, 4200);
    });
  }

  /* ------------------------------------------------------------------ *
   *  캡처 모드
   * ------------------------------------------------------------------ */
  function enterCapture() {
    capture = true;
    document.body.classList.add('capture');
  }
  function exitCapture() {
    capture = false;
    document.body.classList.remove('capture');
  }

  /* ------------------------------------------------------------------ *
   *  포인터 · 휠 조작
   * ------------------------------------------------------------------ */
  var pointers = new Map();
  var dragMoved = 0, downAt = 0, pinchDist = 0;

  function zoomAt(px, py, factor) {
    var ns = clamp(view.scale * factor, minScale(), MAX_SCALE);
    if (follow) { view.scale = ns; return; }
    var w = screenToWorld(px, py);
    view.scale = ns;
    // 회전 상태에서도 손가락 아래 월드 좌표가 같은 자리에 머물도록 중심 보정
    var dx = px - W / 2, dy = py - H / 2;
    var c = Math.cos(mapRot), s = Math.sin(mapRot);
    var rx = dx * c + dy * s, ry = -dx * s + dy * c;
    view.cx = w[0] - rx / ns;
    view.cy = w[1] - ry / ns;
  }
  function userPan() {
    userPanned = true;
    if (follow) {
      follow = false; syncFollowBtn();
      showToast('자동 따라가기 해제 · ◎ 를 누르면 다시 켜져요');
    }
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (err) {} }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragMoved = 0; downAt = performance.now();
    if (pointers.size === 2) {
      var arr = Array.from(pointers.values());
      pinchDist = Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y);
    }
  });
  canvas.addEventListener('pointermove', function (e) {
    var p = pointers.get(e.pointerId); if (!p) return;
    var dx = e.clientX - p.x, dy = e.clientY - p.y;
    p.x = e.clientX; p.y = e.clientY;
    if (pointers.size === 2) {
      var arr = Array.from(pointers.values());
      var dist = Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y);
      var mx = (arr[0].x + arr[1].x) / 2, my = (arr[0].y + arr[1].y) / 2;
      if (pinchDist > 0) { zoomAt(mx, my, dist / pinchDist); }
      pinchDist = dist; dragMoved += Math.abs(dx) + Math.abs(dy);
      return;
    }
    if (pointers.size === 1) {
      dragMoved += Math.abs(dx) + Math.abs(dy);
      if (dragMoved > 4) {
        // 회전된 지도에서도 손가락을 따라가도록 화면 이동량을 지도 회전만큼 되돌린다
        var mc = Math.cos(mapRot), ms = Math.sin(mapRot);
        view.cx -= (dx * mc + dy * ms) / view.scale;
        view.cy -= (-dx * ms + dy * mc) / view.scale;
        userPan();
      }
    }
  });
  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchDist = 0;
    if (pointers.size === 0) {
      var dt = performance.now() - downAt;
      if (capture && dragMoved < 8 && dt < 500) exitCapture();
    }
  }
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);
  canvas.addEventListener('wheel', function (e) {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.0015));
  }, { passive: false });
  canvas.addEventListener('dblclick', function (e) { zoomAt(e.clientX, e.clientY, 1.8); });

  /* ------------------------------------------------------------------ *
   *  실시간 결항·지연 운항 현황 (v19 → v21)
   *  · v21: 전체 | 국내선 | 국제선 구분 탭 — 추가 API 호출 없이 이미 받아 둔 행의 line(국내/국제)으로 즉시 필터.
   *    상단 요약(전체·지연·결항)·목록 헤더·하단 안내가 선택한 구분에 맞춰 바뀌고,
   *    전체 보기에서는 카드마다 작은 국내/국제 배지를 붙이고 탭 아래에 '국내 N편 · 국제 M편'을 표시한다.
   *  · API: 한국공항공사 실시간 항공기 운항정보 (data.go.kr 15158625)
   *    GET https://apis.data.go.kr/B551178/flight-status/info
   *      ?serviceKey=...&schLineType=D|I&schIOType=O(출발)|I(도착)
   *      &schAirCode=CJU&schStTime=0000&schEdTime=2359&numOfRows=100&pageNo=1&type=json
   *    (같은 서비스에 /arrival · /depart 도착·출발 결항지연 조회가 있고, /info는 게이트·항공사명·한글 상태까지 준다)
   *  · v20 실응답 대응: 실측 2026-12-25 — numOfRows는 100까지만 정상(00), 101 이상은 코드 04(HTTP_ERROR),
   *    생략하면 10편만 온다. → 페이지당 100편으로 1페이지에서 totalCount를 받고 남은 페이지를 병렬로 이어 받는다.
   *    국내선(D)·국제선(I)을 함께 모아 전체·지연·결항을 집계한다(하루치 제주 출발 296편 = 4회 호출, 약 1.5~2초).
   *  · 인증키는 공개 저장소·코드에 넣지 않고 이 기기의 localStorage에만 저장한다.
   *  · 키가 없거나 아직 반영 전(코드 30)이면 '미리보기 예시' 데이터로 화면을 보여 준다.
   * ------------------------------------------------------------------ */
  var OPS_API_BASE = 'https://apis.data.go.kr/B551178/flight-status';
  var OPS_KEY_STORE = 'flightTracker.dataGoKrKey.v1';
  var OPS_SITES = { CJU: 'jeju', GMP: 'gimpo', PUS: 'gimhae', TAE: 'daegu', CJJ: 'cheongju', KWJ: 'gwangju', RSU: 'yeosu', USN: 'ulsan', POH: 'pohang', KUV: 'gunsan', WJU: 'wonju', YNY: 'yangyang', MWX: 'muan', HIN: 'sacheon' };
  // 한국공항공사가 관리하는 국내 14개 공항(인천·강릉 제외)
  var OPS_KAC = ['CJU', 'GMP', 'PUS', 'TAE', 'CJJ', 'KWJ', 'RSU', 'USN', 'POH', 'KUV', 'WJU', 'YNY', 'MWX', 'HIN'].map(function (code) {
    var ap = AP_BY_CODE[code];
    var full = ap ? ap.name : code;
    return { code: code, full: full, short: full.replace(/(국제)?공항$/, ''), site: 'https://www.airport.co.kr/' + OPS_SITES[code] + '/main.do' };
  });
  var OPS_BY_CODE = {};
  OPS_KAC.forEach(function (a) { OPS_BY_CODE[a.code] = a; });
  var OPS_STATUS_LABEL = { ontime: '정시', delay: '지연', cancel: '결항', divert: '회항', departed: '출발', arrived: '도착', sched: '예정' };
  var OPS_PREVIEW_TIME = '14:28';
  // 미리보기 예시 — 2026-12-25 14:28 기준 제주공항 실제 수치(출발 283편·지연 81·결항 1 / 도착 261편·지연 20·결항 2)와
  // 실제 편명 몇 개(KE1711 청주→제주, 7C702 제주→대구, KE1208 제주→김포)를 바탕으로 만든 화면용 목록.
  // [편명, 항공사, 상대공항코드, 상대공항명, 예정(HHMM), 변경(HHMM), 탑승구, 상태]
  var OPS_PREVIEW_CJU = {
    dep: {
      total: 283, delay: 81, cancel: 1,
      lines: { D: { total: 271, delay: 79, cancel: 1 }, I: { total: 12, delay: 2, cancel: 0 } },
      rows: [
        ['7C106', '제주항공', 'GMP', '김포', '1405', '1500', '12', 'delay'],
        ['ZE218', '이스타항공', 'GMP', '김포', '1410', '1410', '9', 'departed'],
        ['7C702', '제주항공', 'TAE', '대구', '1415', '1505', '14', 'delay'],
        ['LJ306', '진에어', 'GMP', '김포', '1420', '1422', '7', 'departed'],
        ['KE1208', '대한항공', 'GMP', '김포', '1420', '1515', '4', 'delay'],
        ['KE1206', '대한항공', 'GMP', '김포', '1430', '1430', '5', 'ontime'],
        ['TW716', '티웨이항공', 'GMP', '김포', '1435', '1505', '6', 'delay'],
        ['7C504', '제주항공', 'KWJ', '광주', '1450', '1450', '11', 'ontime'],
        ['RS904', '에어서울', 'GMP', '김포', '1455', '1535', '13', 'delay'],
        ['BX8104', '에어부산', 'PUS', '부산', '1500', '1500', '15', 'ontime'],
        ['ZE984', '이스타항공', 'CJJ', '청주', '1510', '', '', 'cancel'],
        ['7C136', '제주항공', 'GMP', '김포', '1520', '1545', '16', 'delay'],
        ['TW996', '티웨이항공', 'PUS', '부산', '1530', '1530', '17', 'ontime'],
        ['LJ438', '진에어', 'TAE', '대구', '1540', '1540', '18', 'ontime'],
        ['7C1301', '제주항공', 'KIX', '오사카', '1510', '1510', '22', 'ontime', 'I'],
        ['LJ201', '진에어', 'NRT', '도쿄(나리타)', '1600', '1640', '23', 'delay', 'I'],
        ['TW301', '티웨이항공', 'TPE', '타이베이', '1625', '1625', '24', 'ontime', 'I']
      ]
    },
    arr: {
      total: 261, delay: 20, cancel: 2,
      lines: { D: { total: 249, delay: 18, cancel: 2 }, I: { total: 12, delay: 2, cancel: 0 } },
      rows: [
        ['BX8101', '에어부산', 'PUS', '부산', '1350', '1355', '3', 'arrived'],
        ['7C502', '제주항공', 'KWJ', '광주', '1410', '1410', '4', 'arrived'],
        ['KE1711', '대한항공', 'CJJ', '청주', '1415', '1510', '3', 'delay'],
        ['ZE201', '이스타항공', 'GMP', '김포', '1420', '1420', '4', 'arrived'],
        ['KE1209', '대한항공', 'GMP', '김포', '1425', '1427', '5', 'arrived'],
        ['OZ8960', '아시아나항공', 'GMP', '김포', '1435', '1510', '2', 'delay'],
        ['LJ310', '진에어', 'GMP', '김포', '1450', '', '', 'cancel'],
        ['TW706', '티웨이항공', 'GMP', '김포', '1500', '1545', '6', 'delay'],
        ['7C104', '제주항공', 'GMP', '김포', '1520', '', '', 'cancel'],
        ['RS921', '에어서울', 'GMP', '김포', '1530', '', '1', 'divert'],
        ['TW722', '티웨이항공', 'TAE', '대구', '1540', '1540', '1', 'ontime'],
        ['ZE224', '이스타항공', 'CJJ', '청주', '1550', '1550', '4', 'ontime'],
        ['7C1302', '제주항공', 'KIX', '오사카', '1440', '1440', '5', 'arrived', 'I'],
        ['LJ202', '진에어', 'NRT', '도쿄(나리타)', '1505', '1535', '4', 'delay', 'I'],
        ['TW302', '티웨이항공', 'TPE', '타이베이', '1530', '1530', '6', 'ontime', 'I']
      ]
    }
  };
  var OPS_PREVIEW_POOL = [
    ['KE1201', '대한항공'], ['7C121', '제주항공'], ['TW711', '티웨이항공'], ['LJ321', '진에어'],
    ['ZE211', '이스타항공'], ['BX8102', '에어부산'], ['OZ8901', '아시아나항공'], ['RS903', '에어서울']
  ];
  // 국제선이 있는 공항의 미리보기용 국제선 예시 [편명, 항공사, 상대공항코드, 상대공항명]
  var OPS_PREVIEW_INTL_POOL = [
    ['7C1201', '제주항공', 'NRT', '도쿄(나리타)'],
    ['LJ203', '진에어', 'KIX', '오사카']
  ];
  var OPS_PREVIEW_INTL_AIRPORTS = ['CJU', 'GMP', 'PUS', 'TAE', 'CJJ', 'KWJ', 'MWX'];

  var opsState = {
    airport: 'CJU', dir: 'dep', line: 'all', onlyIssues: false, query: '',
    view: 'preview', loading: false, sysCode: '', errMsg: '',
    rows: [], total: 0, delay: 0, cancel: 0, previewLines: null, ts: OPS_PREVIEW_TIME
  };
  var opsReqId = 0;

  function opsEscape(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function opsPad2(n) { return n < 10 ? '0' + n : '' + n; }
  function opsFmtTime(hhmm) {
    var d = String(hhmm || '').replace(/[^0-9]/g, '');
    if (d.length < 4) return '--:--';
    return d.slice(0, 2) + ':' + d.slice(2, 4);
  }
  function opsFmtClock(dt) {
    var d = dt instanceof Date ? dt : new Date(dt);
    return opsPad2(d.getHours()) + ':' + opsPad2(d.getMinutes());
  }
  function opsDiffMin(a, b) {
    var x = String(a || '').replace(/[^0-9]/g, ''), y = String(b || '').replace(/[^0-9]/g, '');
    if (x.length < 4 || y.length < 4) return null;
    var m1 = parseInt(x.slice(0, 2), 10) * 60 + parseInt(x.slice(2, 4), 10);
    var m2 = parseInt(y.slice(0, 2), 10) * 60 + parseInt(y.slice(2, 4), 10);
    var d = m2 - m1;
    if (d < -720) d += 1440;
    return d;
  }
  // rmkKor/rmkEng 실제 값(2026-12-25 실측): 출발·DEPARTED, 도착·ARRIVED, 착륙·LANDING, 지연·DELAY,
  //   결항·CANCELED(사전결항 포함), 마감예정·FINAL CALL, 수속중·PROCESSING, 수속중단·HOLD, 탑승중·BOARDING,
  //   탑승구 변경, 탑승장 입장, 수하물 투입 중, 또는 비어 있음(예정 편)
  function opsStatusFrom(rmkKor, rmkEng, std, etd) {
    var k = String(rmkKor || '') + ' ' + String(rmkEng || '');
    if (/결항|취소|CANCEL/i.test(k)) return 'cancel';
    if (/회항|DIVERT/i.test(k)) return 'divert';
    if (/지연|DELAY/i.test(k)) return 'delay';
    if (/출발|DEPART/i.test(k)) return 'departed';
    if (/도착|착륙|ARRIV|LAND/i.test(k)) return 'arrived';
    // 수속중·마감예정·탑승중·수속중단·탑승구 변경 등 출발 전 상태는 배지에 rmkKor 원문을 그대로 보여 준다
    if (String(rmkKor || '').trim()) return 'sched';
    // 상태가 비어 있는 예정 편: 변경·실제 시각이 예정보다 15분 이상 늦으면 지연으로 본다
    var d = opsDiffMin(std, etd);
    if (d != null && d >= 15) return 'delay';
    return 'sched';
  }
  function opsLoadKey() { try { return String(localStorage.getItem(OPS_KEY_STORE) || ''); } catch (e) { return ''; } }
  function opsSaveKey(v) { try { localStorage.setItem(OPS_KEY_STORE, v); } catch (e) { /* 저장소 막혀도 동작 */ } }
  function opsClearKey() { try { localStorage.removeItem(OPS_KEY_STORE); } catch (e) { /* 무시 */ } }
  function opsMaskKey(k) {
    var s = String(k || '');
    if (s.length <= 10) return s.slice(0, 2) + '••••';
    return s.slice(0, 4) + '••••••' + s.slice(-4);
  }
  function opsAutoAirport() {
    if (OPS_BY_CODE[settings.from]) return settings.from;
    if (OPS_BY_CODE[settings.to]) return settings.to;
    return 'CJU';
  }
  function opsPreviewOther(code, dir) {
    var ap = OPS_BY_CODE[code] || OPS_KAC[0];
    var hubs = ['GMP', 'CJU', 'PUS', 'TAE', 'CJJ'].filter(function (c) { return c !== code; });
    var stMin = dir === 'dep'
      ? ['departed', 'delay', 'ontime', 'delay', 'ontime', 'cancel', 'ontime', 'delay']
      : ['arrived', 'delay', 'arrived', 'delay', 'arrived', 'cancel', 'ontime', 'divert'];
    var sched = ['0910', '0940', '1015', '1045', '1120', '1150', '1220', '1250'];
    var est = dir === 'dep'
      ? ['0910', '1015', '1015', '1130', '1120', '1150', '1220', '1310']
      : ['0910', '1020', '1015', '1135', '1122', '1150', '1230', '1250'];
    var gate = ['3', '5', '', '7', '9', '2', '', '4'];
    var rows = [], delay = 0, cancel = 0;
    for (var i = 0; i < OPS_PREVIEW_POOL.length; i++) {
      var hub = OPS_BY_CODE[hubs[i % hubs.length]];
      rows.push({
        flight: OPS_PREVIEW_POOL[i][0], airline: OPS_PREVIEW_POOL[i][1],
        from: dir === 'dep' ? { code: ap.code, name: ap.short } : { code: hub.code, name: hub.short },
        to: dir === 'dep' ? { code: hub.code, name: hub.short } : { code: ap.code, name: ap.short },
        sched: sched[i], est: est[i], gate: gate[i], status: stMin[i], line: 'D'
      });
      if (stMin[i] === 'delay') delay++;
      if (stMin[i] === 'cancel') cancel++;
    }
    // 국제선이 있는 공항이면 국제선 예시 2편을 섞어 국내선·국제선 구분 탭을 미리 볼 수 있게 한다
    if (OPS_PREVIEW_INTL_AIRPORTS.indexOf(code) >= 0) {
      var intlSt = dir === 'dep' ? ['ontime', 'delay'] : ['arrived', 'delay'];
      var intlSched = ['1110', '1340'];
      var intlEst = dir === 'dep' ? ['1110', '1415'] : ['1110', '1355'];
      for (var k = 0; k < OPS_PREVIEW_INTL_POOL.length; k++) {
        var ip = OPS_PREVIEW_INTL_POOL[k];
        rows.push({
          flight: ip[0], airline: ip[1],
          from: dir === 'dep' ? { code: ap.code, name: ap.short } : { code: ip[2], name: ip[3] },
          to: dir === 'dep' ? { code: ip[2], name: ip[3] } : { code: ap.code, name: ap.short },
          sched: intlSched[k], est: intlEst[k], gate: k === 0 ? '21' : '22', status: intlSt[k], line: 'I'
        });
        if (intlSt[k] === 'delay') delay++;
        if (intlSt[k] === 'cancel') cancel++;
      }
    }
    var domRows = rows.filter(function (r) { return r.line !== 'I'; });
    var intlRows = rows.filter(function (r) { return r.line === 'I'; });
    function cnt(arr) {
      var d = 0, c = 0;
      arr.forEach(function (r) { if (r.status === 'delay') d++; else if (r.status === 'cancel') c++; });
      return { total: arr.length, delay: d, cancel: c };
    }
    return { rows: rows, total: rows.length, delay: delay, cancel: cancel, lines: { D: cnt(domRows), I: cnt(intlRows) } };
  }
  function opsPreviewData(code, dir) {
    if (code === 'CJU') {
      var f = OPS_PREVIEW_CJU[dir];
      var rows = f.rows.map(function (r) {
        return {
          flight: r[0], airline: r[1],
          from: dir === 'dep' ? { code: 'CJU', name: '제주' } : { code: r[2], name: r[3] },
          to: dir === 'dep' ? { code: r[2], name: r[3] } : { code: 'CJU', name: '제주' },
          sched: r[4], est: r[5], gate: r[6], status: r[7], line: r[8] || 'D'
        };
      });
      return { rows: rows, total: f.total, delay: f.delay, cancel: f.cancel, lines: f.lines };
    }
    return opsPreviewOther(code, dir);
  }
  function opsUsePreview(code, dir) {
    var d = opsPreviewData(code, dir);
    opsState.view = 'preview';
    opsState.rows = d.rows; opsState.total = d.total; opsState.delay = d.delay; opsState.cancel = d.cancel;
    opsState.previewLines = d.lines || null;
    opsState.ts = OPS_PREVIEW_TIME;
  }
  // 응답 item → 화면 공통 형식
  //  · /info 필드: airFln · std · etd · gate · rmkKor/rmkEng · airlineKorean · boardingKor/arrivedKor · city(상대 공항 코드) · airport(기준 공항 코드)
  //  · /depart · /arrival 필드(flightid · scheduledatetime · estimateddatetime · airline · depAirportCode · arrAirportCode)도 받아 준다
  function opsHHMM(v) {
    var d = String(v == null ? '' : v).replace(/[^0-9]/g, '');
    if (d.length >= 12) return d.slice(8, 12); // YYYYMMDDHHMM
    return d.slice(0, 4);
  }
  function opsNormInfo(it) {
    var io = String(it.io || '').toUpperCase();
    var rmkKor = it.rmkKor == null ? '' : String(it.rmkKor).trim();
    var rmkEng = it.rmkEng == null ? '' : String(it.rmkEng).trim();
    var sched = opsHHMM(it.std != null ? it.std : it.scheduledatetime);
    var est = opsHHMM(it.etd != null ? it.etd : it.estimateddatetime);
    var from, to;
    if (it.airport || it.city) {
      var my = String(it.airport || '').toUpperCase();
      var other = String(it.city || '').toUpperCase();
      from = io === 'O' ? { code: my, name: String(it.boardingKor || my) } : { code: other, name: String(it.boardingKor || other) };
      to = io === 'O' ? { code: other, name: String(it.arrivedKor || other) } : { code: my, name: String(it.arrivedKor || my) };
    } else {
      var dcode = String(it.depAirportCode || '').toUpperCase(), acode = String(it.arrAirportCode || '').toUpperCase();
      from = { code: dcode, name: String(it.depAirport || dcode) };
      to = { code: acode, name: String(it.arrAirport || acode) };
    }
    // 국내/국제 구분 — 실제 /info 응답의 line 필드는 '국내' 또는 '국제'(실측 2026-12-26).
    // 요청 파라미터 값(D/I)으로 오는 경우도 함께 받아 주고, 없으면 두 공항 코드로 추정한다.
    var lineRaw = String(it.line == null ? '' : it.line).trim().toUpperCase();
    var line;
    if (lineRaw === 'I' || lineRaw === '국제' || lineRaw === 'INTL' || lineRaw === 'INTERNATIONAL') line = 'I';
    else if (lineRaw === 'D' || lineRaw === '국내' || lineRaw === 'DOMESTIC') line = 'D';
    else {
      var fa = AP_BY_CODE[from.code], ta = AP_BY_CODE[to.code];
      line = (fa && ta && fa.grp !== 'int' && ta.grp !== 'int') ? 'D' : 'I';
    }
    return {
      flight: String(it.airFln || it.flightid || '').trim(),
      airline: String(it.airlineKorean || it.airline || '').trim(),
      from: from, to: to,
      sched: sched, est: est,
      gate: String(it.gate == null ? '' : it.gate).trim(),
      rmk: rmkKor,
      status: opsStatusFrom(rmkKor, rmkEng, sched, est),
      line: line
    };
  }
  // 실제 API 호출 — 브라우저 직접 호출(CORS 허용: https://myounguk.github.io)
  //  실측 2026-12-25: /info · /depart · /arrival 모두 numOfRows 100까지 정상(resultCode 00), 101 이상(200·300·500)은
  //  returnReasonCode 04(HTTP_ERROR)로 거절된다. numOfRows를 빼면 10편만 온다.
  //  · /depart · /arrival은 같은 조건에서 totalCount가 같고 게이트가 없으며 더 느려서(1.5~1.9초) 쓰지 않는다.
  //  · 한 페이지 100편으로 1페이지에서 totalCount를 확인한 뒤 남은 페이지를 병렬로 이어 받는다.
  //    하루치(0000~2359) 국내+국제선: 제주 출발 296편 = 4회 호출(약 1.5~2초), 작은 공항은 1~2회.
  var OPS_PAGE_ROWS = 100;
  var OPS_MAX_PAGES = 10;      // 안전 상한: 100편 × 10장 = 1,000편
  var OPS_LINES = ['D', 'I'];  // 국내선 + 국제선

  function opsBuildUrl(code, dir, line, pageNo) {
    var key = opsLoadKey();
    // data.go.kr '일반 인증키'는 이미 URL 인코딩된 형태라 %가 들어 있으면 그대로 쓴다
    var sk = key.indexOf('%') >= 0 ? key : encodeURIComponent(key);
    return OPS_API_BASE + '/info?serviceKey=' + sk + '&schLineType=' + line
      + '&schIOType=' + (dir === 'dep' ? 'O' : 'I')
      + '&schAirCode=' + encodeURIComponent(code) + '&schStTime=0000&schEdTime=2359'
      + '&numOfRows=' + OPS_PAGE_ROWS + '&pageNo=' + pageNo + '&type=json';
  }
  function opsGetJson(url) {
    return fetch(url, { method: 'GET' }).then(function (res) {
      return res.text().then(function (txt) {
        var json = null;
        try { json = JSON.parse(txt); } catch (e) { json = null; }
        return { status: res.status, json: json };
      });
    });
  }
  // 네트워크 오류는 1회만 다시 시도한다
  function opsGetPage(url) {
    return opsGetJson(url).catch(function () { return opsGetJson(url); });
  }
  function opsReadPage(r) {
    if (!r.json) return { ok: false, code: 'PARSE', msg: '응답을 읽지 못했어요 (HTTP ' + r.status + ')' };
    var svc = r.json.OpenAPI_ServiceResponse;
    if (svc) {
      var h = svc.cmmMsgHeader || {};
      return { ok: false, sysCode: String(h.returnReasonCode || ''), msg: String(h.returnAuthMsg || h.errMsg || ''), httpStatus: r.status };
    }
    var resp = r.json.response || {};
    var hdr = resp.header || {};
    if (String(hdr.resultCode) !== '00') {
      return { ok: false, sysCode: String(hdr.resultCode == null ? '' : hdr.resultCode), msg: String(hdr.resultMsg || ''), httpStatus: r.status };
    }
    var body = resp.body || {};
    var raw = body.items && body.items.item ? body.items.item : [];
    if (!Array.isArray(raw)) raw = raw && (raw.airFln || raw.flightid) ? [raw] : [];
    return { ok: true, raw: raw, total: Number(body.totalCount) || raw.length };
  }
  // 한 노선(국내 또는 국제)의 하루치를 페이지 단위로 모은다
  function opsFetchLine(code, dir, line) {
    return opsGetPage(opsBuildUrl(code, dir, line, 1)).then(function (r1) {
      var p1 = opsReadPage(r1);
      if (!p1.ok) return { ok: false, error: p1 };
      var rows = p1.raw.slice();
      var total = p1.total;
      var pages = Math.min(OPS_MAX_PAGES, Math.ceil(total / OPS_PAGE_ROWS));
      if (pages <= 1) return { ok: true, rows: rows, total: Math.max(total, rows.length) };
      var jobs = [];
      for (var p = 2; p <= pages; p++) {
        jobs.push(opsGetPage(opsBuildUrl(code, dir, line, p)).then(opsReadPage, function (err) {
          return { ok: false, code: 'NETWORK', msg: String((err && err.message) || err || '') };
        }));
      }
      return Promise.all(jobs).then(function (arr) {
        for (var i = 0; i < arr.length; i++) {
          if (!arr[i].ok) continue; // 한 장이 실패해도 받은 것만으로 계속
          for (var j = 0; j < arr[i].raw.length; j++) rows.push(arr[i].raw[j]);
        }
        return { ok: true, rows: rows, total: Math.max(total, rows.length) };
      });
    });
  }
  function opsFetchLive(code, dir, done) {
    Promise.all(OPS_LINES.map(function (line) { return opsFetchLine(code, dir, line); })).then(function (parts) {
      var okParts = parts.filter(function (x) { return x.ok; });
      if (!okParts.length) {
        var e = (parts[0] && parts[0].error) || {};
        done({ ok: false, sysCode: e.sysCode || e.code || '', msg: e.msg || '', httpStatus: e.httpStatus });
        return;
      }
      var seen = {}, rows = [], apiTotal = 0, rawCount = 0;
      okParts.forEach(function (part) {
        apiTotal += part.total;
        rawCount += part.rows.length;
        part.rows.forEach(function (it) {
          var nr = opsNormInfo(it);
          var k = nr.flight + '|' + nr.airline + '|' + nr.sched + '|' + nr.from.code + '|' + nr.to.code;
          if (seen[k]) return; // API가 같은 편을 두 번 보내거나 페이지를 넘겨 받는 사이 데이터가 바뀐 경우 한 번만 표시
          seen[k] = 1; rows.push(nr);
        });
      });
      // 전부 받아 왔으면 실제 표시 편수(중복 제거 후)를 전체로, 일부 페이지가 실패했으면 API의 totalCount 합을 전체로 둔다
      var total = rawCount >= apiTotal ? rows.length : Math.max(apiTotal, rows.length);
      done({ ok: true, rows: rows, total: total, ts: new Date() });
    }).catch(function (err) {
      done({ ok: false, code: 'NETWORK', msg: String((err && err.message) || err || '') });
    });
  }
  function opsRefresh(manual) {
    var code = opsState.airport, dir = opsState.dir;
    opsState.errMsg = ''; opsState.sysCode = '';
    var key = opsLoadKey();
    if (!key) {
      opsReqId++;
      opsState.loading = false;
      opsUsePreview(code, dir);
      renderOps(); updateOpsBanner();
      if (manual) showToast('미리보기 예시를 다시 불러왔어요');
      return;
    }
    var reqId = ++opsReqId;
    opsState.loading = true;
    renderOps();
    opsFetchLive(code, dir, function (res) {
      if (reqId !== opsReqId) return; // 그사이 다른 공항·방향을 눌렀으면 무시
      opsState.loading = false;
      if (res.ok) {
        var d = 0, c = 0;
        res.rows.forEach(function (r) { if (r.status === 'delay') d++; else if (r.status === 'cancel') c++; });
        opsState.view = 'live'; opsState.rows = res.rows; opsState.total = res.total;
        opsState.delay = d; opsState.cancel = c; opsState.previewLines = null; opsState.ts = res.ts;
      } else {
        opsState.sysCode = res.sysCode || res.code || '';
        opsState.errMsg = res.msg || '';
        opsUsePreview(code, dir);
      }
      renderOps(); updateOpsBanner();
      if (manual) {
        if (opsState.view === 'live') showToast('실시간 운항정보를 불러왔어요');
        else if (opsState.sysCode === '30') showToast('인증키 반영 대기 중이에요 · 지금은 예시로 표시');
        else showToast('불러오지 못해 미리보기 예시로 표시해요');
      }
    });
  }
  function renderOpsChips() {
    var chips = document.querySelectorAll('#opsChips .ops-chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute('aria-pressed', chips[i].getAttribute('data-code') === opsState.airport ? 'true' : 'false');
    }
  }
  function opsSetAirport(code) {
    if (!OPS_BY_CODE[code] || opsState.airport === code) return;
    opsState.airport = code;
    renderOpsChips();
    opsRefresh(false);
  }
  function opsSetDir(dir) {
    if (opsState.dir === dir) return;
    opsState.dir = dir;
    opsRefresh(false);
  }
  // v21: 전체 | 국내선 | 국제선 — 이미 받아 둔 데이터에서 즉시 걸러낸다(추가 API 호출 없음)
  function opsSetLine(line) {
    var next = (line === 'D' || line === 'I') ? line : 'all';
    if (opsState.line === next) return;
    opsState.line = next;
    renderOps();
  }
  function opsCount(rows) {
    var d = 0, c = 0;
    rows.forEach(function (r) { if (r.status === 'delay') d++; else if (r.status === 'cancel') c++; });
    return { rows: rows, total: rows.length, delay: d, cancel: c };
  }
  function opsViewStats() {
    var dom = [], intl = [];
    opsState.rows.forEach(function (r) { (r.line === 'I' ? intl : dom).push(r); });
    var st = {
      dom: dom.length, intl: intl.length,
      D: opsCount(dom), I: opsCount(intl),
      all: { rows: opsState.rows, total: opsState.total, delay: opsState.delay, cancel: opsState.cancel }
    };
    // 미리보기 예시는 화면용 전체 수치에 맞춰 국내·국제 배분도 예시 수치로 보여 준다
    if (opsState.view === 'preview' && opsState.previewLines) {
      st.D = { rows: dom, total: opsState.previewLines.D.total, delay: opsState.previewLines.D.delay, cancel: opsState.previewLines.D.cancel };
      st.I = { rows: intl, total: opsState.previewLines.I.total, delay: opsState.previewLines.I.delay, cancel: opsState.previewLines.I.cancel };
      st.dom = opsState.previewLines.D.total; st.intl = opsState.previewLines.I.total;
    }
    return st;
  }
  function opsCurrentLineStats(st) {
    if (opsState.line === 'D') return st.D;
    if (opsState.line === 'I') return st.I;
    return st.all;
  }
  function renderOpsList() {
    var box = $('opsList');
    var q = String(opsState.query || '').trim().toUpperCase().replace(/\s+/g, '');
    var my = String(settings.flight || '').trim().toUpperCase().replace(/\s+/g, '');
    var st = opsViewStats();
    var cur = opsCurrentLineStats(st);
    var lineRows = cur.rows;
    var rows = lineRows.slice();
    if (opsState.onlyIssues) rows = rows.filter(function (r) { return r.status === 'delay' || r.status === 'cancel' || r.status === 'divert'; });
    if (q) rows = rows.filter(function (r) {
      return (r.flight || '').toUpperCase().indexOf(q) >= 0 || (r.airline || '').toUpperCase().indexOf(q) >= 0
        || (r.from.code + r.to.code) === q || (r.from.code + '→' + r.to.code) === q;
    });
    // 저장된 편명이 목록에 있으면 맨 위로 고정, 나머지는 예정시각 순
    rows.sort(function (a, b) {
      var am = my && String(a.flight).toUpperCase() === my ? 0 : 1;
      var bm = my && String(b.flight).toUpperCase() === my ? 0 : 1;
      if (am !== bm) return am - bm;
      return String(a.sched).localeCompare(String(b.sched));
    });
    var count = '';
    if (opsState.loading) count = '불러오는 중…';
    else if (cur.total !== lineRows.length) count = (opsState.view === 'live' ? '' : '예시 ') + rows.length + '편 표시 · 전체 ' + cur.total + '편';
    else count = (opsState.view === 'live' ? '' : '예시 ') + rows.length + '편';
    if (opsState.onlyIssues || q) count = rows.length + '편 / 전체 목록 ' + lineRows.length + '편';
    $('opsListCount').textContent = count;
    if (!rows.length) {
      var emptyMsg = opsState.onlyIssues ? '지연·결항 편이 없어요 ✈️'
        : q ? '편명·항공사를 찾지 못했어요.'
        : opsState.line === 'I' ? '국제선 항공편이 없어요 ✈️'
        : opsState.line === 'D' ? '국내선 항공편이 없어요 ✈️'
        : '표시할 항공편이 없어요.';
      box.innerHTML = '<div class="ops-empty">' + emptyMsg + '</div>';
      return;
    }
    var gateWord = opsState.dir === 'dep' ? '탑승구' : '게이트';
    var html = '';
    rows.forEach(function (r) {
      var st = OPS_STATUS_LABEL[r.status] ? r.status : 'sched';
      var stLabel = st === 'sched' ? (r.rmk || OPS_STATUS_LABEL.sched) : OPS_STATUS_LABEL[st];
      var isMine = my && String(r.flight).toUpperCase() === my;
      var sched = opsFmtTime(r.sched), est = opsFmtTime(r.est);
      var diff = opsDiffMin(r.sched, r.est);
      var times;
      if (st === 'cancel') {
        times = '예정 <b>' + sched + '</b><em>·</em><span class="t-chg">운항 취소</span>';
      } else if (r.est && est !== sched && diff != null) {
        var word = (st === 'delay' || st === 'divert') ? '변경' : '실제';
        var plus = (st === 'delay' || st === 'divert') && diff > 0 ? ' <span class="t-plus">(+' + diff + '분)</span>' : '';
        times = '예정 <b class="t-old">' + sched + '</b><em>→</em><span>' + word + '</span> <b class="t-chg">' + est + '</b>' + plus;
      } else {
        times = '예정 <b>' + sched + '</b>';
      }
      var isIntl = r.line === 'I';
      // 전체 보기는 국내·국제선이 섞여 보이므로 카드마다 작은 국내/국제 배지를 붙인다
      var lineTag = opsState.line === 'all' ? '<span class="ops-line-tag is-' + (isIntl ? 'intl' : 'dom') + '">' + (isIntl ? '국제' : '국내') + '</span>' : '';
      html += '<article class="ops-card' + (isMine ? ' is-mine' : '') + '">'
        + '<div class="ops-card-top">'
        + '<span class="ops-flight">' + opsEscape(r.flight) + '</span>'
        + lineTag
        + (isMine ? '<span class="ops-mine-tag">내 항공편</span>' : '')
        + '<span class="ops-airline">' + opsEscape(r.airline) + '</span>'
        + '<span class="ops-status st-' + st + '">' + opsEscape(stLabel) + '</span>'
        + '</div>'
        + '<div class="ops-card-mid"><span class="ops-route">' + opsEscape(r.from.code) + '<i>→</i>' + opsEscape(r.to.code) + '</span>'
        + '<span class="ops-route-names">' + opsEscape(r.from.name) + ' → ' + opsEscape(r.to.name) + '</span></div>'
        + '<div class="ops-card-bot"><span class="ops-times">' + times + '</span>'
        + '<span class="ops-gate">' + gateWord + ' <b>' + (r.gate ? opsEscape(r.gate) : '–') + '</b></span></div>'
        + '</article>';
    });
    box.innerHTML = html;
  }
  function renderOps() {
    renderOpsChips();
    var mode = $('opsMode');
    mode.className = 'ops-mode';
    if (opsState.loading) { mode.textContent = '불러오는 중…'; }
    else if (opsState.view === 'live') { mode.classList.add('live'); mode.textContent = '실시간'; }
    else if (opsState.sysCode === '30') { mode.classList.add('err'); mode.textContent = '인증키 반영 대기(30) · 예시'; }
    else if (opsState.sysCode || opsState.errMsg) { mode.classList.add('err'); mode.textContent = '연결 오류' + (opsState.sysCode ? '(' + opsState.sysCode + ')' : '') + ' · 예시'; }
    else { mode.textContent = '미리보기 예시'; }
    $('opsRefresh').classList.toggle('is-busy', !!opsState.loading);

    // v21: 요약 숫자·라벨은 선택한 구분(전체/국내선/국제선)의 값으로 바뀐다
    var st = opsViewStats();
    var cur = opsCurrentLineStats(st);
    $('opsSumTotal').textContent = cur.total;
    $('opsSumDelay').textContent = cur.delay;
    $('opsSumCancel').textContent = cur.cancel;
    $('opsSumTime').textContent = opsState.loading ? '…' : (opsState.view === 'live' ? opsFmtClock(opsState.ts) : String(opsState.ts));
    $('opsSumTotalLabel').textContent = opsState.line === 'D' ? '국내선' : opsState.line === 'I' ? '국제선' : '전체';

    $('opsDirDep').setAttribute('aria-pressed', opsState.dir === 'dep' ? 'true' : 'false');
    $('opsDirArr').setAttribute('aria-pressed', opsState.dir === 'arr' ? 'true' : 'false');
    $('opsOnlyIssues').setAttribute('aria-pressed', opsState.onlyIssues ? 'true' : 'false');
    $('opsLineAll').setAttribute('aria-pressed', opsState.line === 'all' ? 'true' : 'false');
    $('opsLineDom').setAttribute('aria-pressed', opsState.line === 'D' ? 'true' : 'false');
    $('opsLineIntl').setAttribute('aria-pressed', opsState.line === 'I' ? 'true' : 'false');

    var split = $('opsLineSplit');
    if (split) {
      if (opsState.line === 'all') {
        split.style.display = '';
        split.textContent = opsState.loading ? '국내·국제 편수를 세는 중…' : '국내 ' + st.dom + '편 · 국제 ' + st.intl + '편';
      } else {
        split.style.display = 'none';
        split.textContent = '';
      }
    }

    var lineWord = opsState.line === 'D' ? '국내선' : opsState.line === 'I' ? '국제선' : '';
    var ap = OPS_BY_CODE[opsState.airport] || OPS_KAC[0];
    $('opsListTitle').textContent = ap.full + ' · ' + (opsState.dir === 'dep' ? '출발' : '도착') + (lineWord ? ' · ' + lineWord : '') + (opsState.onlyIssues ? ' · 지연·결항만' : '');
    var link = $('opsOfficial');
    link.href = ap.site;
    link.textContent = '공식 한국공항공사 ' + ap.short + '공항 안내 ↗';

    var key = opsLoadKey();
    $('opsKeyState').textContent = key ? ('키 저장됨 · ' + opsMaskKey(key)) : '저장된 키 없음 · 미리보기 예시로 보는 중';
    $('opsKeyClear').style.display = key ? '' : 'none';

    var note = $('opsNote');
    if (opsState.loading) note.textContent = '한국공항공사 실시간 운항정보를 불러오는 중이에요…';
    else if (opsState.view === 'live') note.textContent = '한국공항공사 실시간 항공기 운항정보 · ' + (lineWord ? lineWord + ' ' + cur.total + '편' : '국내·국제 ' + opsState.rows.length + '편') + ' (기준 ' + opsFmtClock(opsState.ts) + ') · 공항·방향을 바꾸면 새로 불러와요';
    else if (opsState.sysCode === '30') note.textContent = '방금 발급받은 인증키는 공공데이터포털에 반영되기까지 시간이 걸려요(코드 30). 지금은 ' + (opsState.airport === 'CJU' ? '오늘 14:28 제주공항 수치로 만든 ' : '') + '미리보기 예시를 보여드려요.';
    else if (opsState.sysCode || opsState.errMsg) note.textContent = '실시간 정보를 불러오지 못했어요' + (opsState.errMsg ? ' (' + opsState.errMsg + ')' : '') + '. 지금은 미리보기 예시예요.';
    else if (opsState.airport === 'CJU') note.textContent = '미리보기 예시예요 — 오늘 14:28 제주공항 실제 수치(' + (opsState.dir === 'dep' ? '출발 283편·지연 81·결항 1' : '도착 261편·지연 20·결항 2') + ')를 바탕으로 만든 화면용 데이터이고, API 키를 연결하면 실제 운항정보가 표시돼요.';
    else note.textContent = '미리보기 예시예요 — 이 공항은 화면 확인용 짧은 예시이고, API 키를 연결하면 실제 운항정보가 표시돼요.';
    renderOpsList();
  }
  function updateOpsBanner() {
    if (!$('opsBanner')) return;
    var ap = OPS_BY_CODE[opsState.airport] || OPS_KAC[0];
    var html = '<span class="ob-code">' + ap.code + '</span>';
    if (opsState.delay > 0 || opsState.cancel > 0) {
      if (opsState.delay > 0) html += '<span class="ob-sep">·</span>지연 <span class="ob-delay">' + opsState.delay + '</span>';
      if (opsState.cancel > 0) html += '<span class="ob-sep">·</span>결항 <span class="ob-cancel">' + opsState.cancel + '</span>';
    } else {
      html += '<span class="ob-sep">·</span>지연·결항 없음';
    }
    $('opsBannerStats').innerHTML = html;
    var tag = $('opsBannerTag');
    if (opsState.view === 'live') { tag.textContent = '실시간'; tag.classList.add('live'); }
    else { tag.textContent = '미리보기'; tag.classList.remove('live'); }
  }
  function openOpsSheet() {
    var auto = opsAutoAirport();
    var changed = auto !== opsState.airport;
    opsState.airport = auto;
    opsState.dir = 'dep';
    opsState.line = 'all';
    opsState.onlyIssues = false;
    opsState.query = '';
    $('opsSearch').value = '';
    $('opsSearch').placeholder = settings.flight ? ('편명 검색 (예: ' + settings.flight + ')') : '편명 검색 (예: 7C106)';
    $('opsSheet').classList.add('show');
    $('opsBackdrop').classList.add('show');
    $('opsSheet').scrollTop = 0;
    if (changed || opsState.view === 'preview') opsRefresh(false);
    else renderOps();
  }
  function closeOpsSheet() {
    $('opsSheet').classList.remove('show');
    $('opsBackdrop').classList.remove('show');
    var s = $('opsSearch'); if (s) s.blur();
  }
  // 1회 탭 자동 키 입력 — #opskey=<URL 인코딩된 인증키> 로 앱을 열면 이 기기의 localStorage에만 저장하고
  //   주소창에서 해시를 즉시 지운 뒤(history.replaceState) 토스트 안내와 함께 /info 실시간 조회를 실행한다.
  //   키 값은 소스·저장소·로그 어디에도 남기지 않는다.
  function opsConsumeKeyHash() {
    var h = String(window.location.hash || '');
    var m = h.match(/(?:^#|[?&])opskey=([^&]*)/);
    if (!m) return false;
    var key = '';
    try { key = decodeURIComponent(m[1]).trim(); } catch (e) { key = String(m[1] || '').trim(); }
    try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* 주소창 정리 실패해도 저장은 계속 */ }
    if (!key) return false;
    opsSaveKey(key);
    return true;
  }
  function opsHandleKeyHash() {
    if (!opsConsumeKeyHash()) return false;
    showToast('API 키가 이 기기에 저장됐어요');
    renderOps();
    opsRefresh(false);
    return true;
  }
  function opsInit() {
    var box = $('opsChips');
    if (box) {
      OPS_KAC.forEach(function (a) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'ops-chip';
        b.setAttribute('data-code', a.code);
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<span>' + opsEscape(a.short) + '</span><b>' + a.code + '</b>';
        b.addEventListener('click', function () { opsSetAirport(a.code); });
        box.appendChild(b);
      });
    }
    opsState.airport = opsAutoAirport();
    opsState.dir = 'dep';
    opsUsePreview(opsState.airport, 'dep');
    updateOpsBanner();
    renderOps();
    if (opsHandleKeyHash()) return;
    if (opsLoadKey()) opsRefresh(false);
  }

  /* ------------------------------------------------------------------ *
   *  이벤트 연결
   * ------------------------------------------------------------------ */
  $('card').addEventListener('click', function () { if (capture) exitCapture(); else openSheet(); });
  $('opsBanner').addEventListener('click', openOpsSheet);
  $('opsClose').addEventListener('click', closeOpsSheet);
  $('opsBackdrop').addEventListener('click', closeOpsSheet);
  $('opsRefresh').addEventListener('click', function () { opsRefresh(true); });
  $('opsDirDep').addEventListener('click', function () { opsSetDir('dep'); });
  $('opsDirArr').addEventListener('click', function () { opsSetDir('arr'); });
  $('opsLineAll').addEventListener('click', function () { opsSetLine('all'); });
  $('opsLineDom').addEventListener('click', function () { opsSetLine('D'); });
  $('opsLineIntl').addEventListener('click', function () { opsSetLine('I'); });
  $('opsOnlyIssues').addEventListener('click', function () {
    opsState.onlyIssues = !opsState.onlyIssues;
    $('opsOnlyIssues').setAttribute('aria-pressed', opsState.onlyIssues ? 'true' : 'false');
    renderOps(); // 목록 헤더(제목·편수)도 함께 갱신
  });
  $('opsSearch').addEventListener('input', function () { opsState.query = this.value || ''; renderOpsList(); });
  $('opsKeySave').addEventListener('click', function () {
    var v = String($('opsKeyInput').value || '').trim();
    if (!v) { showToast('인증키를 붙여넣어 주세요'); $('opsKeyInput').focus(); return; }
    opsSaveKey(v);
    $('opsKeyInput').value = '';
    opsRefresh(true);
  });
  $('opsKeyClear').addEventListener('click', function () {
    opsClearKey();
    opsRefresh(false);
    showToast('저장된 인증키를 지웠어요 · 미리보기 예시로 보여드려요');
  });
  $('btnCollapse').addEventListener('click', function (e) {
    e.stopPropagation();
    if (capture) return;
    setCollapsed(!collapsed);
  });
  $('compactRow').addEventListener('click', function (e) {
    if (capture || !collapsed) return;
    e.stopPropagation();
    setCollapsed(false);
  });
  $('btnSim').addEventListener('click', function () { setSim(!sim.on); });
  $('btnCapture').addEventListener('click', enterCapture);
  $('btnFollow').addEventListener('click', function () {
    var pos = activePos();
    follow = true; userPanned = false; syncFollowBtn();
    if (pos) {
      if (view.scale < 360 * 24) view.scale = 360 * FOLLOW_K;
      centerOn(pos.lat, pos.lon);
      showToast('현재 위치 자동 따라가기 ON');
    } else {
      showToast('GPS 위치를 기다리는 중이에요');
    }
  });
  $('btnOrient').addEventListener('click', toggleOrient);
  $('btnSettings').addEventListener('click', openSheet);
  $('btnBoarding').addEventListener('click', function () { if (!bpBusy) $('bpFile').click(); });
  $('bpFile').addEventListener('change', function () {
    var f = this.files && this.files[0];
    this.value = '';
    if (f) bpHandleFile(f);
  });
  $('sheetClose').addEventListener('click', closeSheet);
  $('backdrop').addEventListener('click', closeSheet);
  $('themeDark').addEventListener('click', function () { setTheme('dark'); });
  $('themeLight').addEventListener('click', function () { setTheme('light'); });
  $('btnSave').addEventListener('click', function () {
    // '+ 새 노선' 또는 '노선 지우기' 초안 처리:
    //  - 한쪽만 고른 불완전 초안 → 저장 막고 안내
    //  - 두 칸 모두 빈 초안 → 노선 없이 내 위치(GPS)만 보는 모드로 저장 허용
    var nf = settings.from, nt = settings.to;
    if (draft) {
      var emptyDraft = !draft.from && !draft.to;
      if (!emptyDraft && (!draft.from || !draft.to)) {
        showToast('출발·도착 공항을 모두 선택해 주세요');
        return;
      }
      nf = emptyDraft ? '' : draft.from;
      nt = emptyDraft ? '' : draft.to;
    }
    var routeChanged = !!draft && (nf !== settings.from || nt !== settings.to);
    if (draft) { settings.from = nf; settings.to = nt; draft = null; }
    // 입력칸 값을 설정에 반영해 저장하고, 노선이 있으면 자주 가는 노선에 자동 등록
    settings.flight = String($('inFlight').value || '').trim().toUpperCase().replace(/\s+/g, '');
    settings.memo = String($('inMemo').value || '');
    saveSettings();
    if (routeChanged) onRouteChange();
    updateHeader();
    if (!noRoute()) addFavorite(settings.flight, settings.from, settings.to);
    var b = $('btnSave'); b.textContent = '저장됨 ✓';
    if (routeChanged && noRoute()) showToast('노선 없이 내 위치(GPS)만 보기');
    setTimeout(function () { b.textContent = '저장'; closeSheet(); }, 380);
  });
  $('inFlight').addEventListener('input', function () {
    settings.flight = this.value.toUpperCase().replace(/\s+/g, '');
    if (this.value !== settings.flight) this.value = settings.flight;
    saveSettings(); updateHeader();
  });
  $('inMemo').addEventListener('input', function () {
    settings.memo = this.value; saveSettings(); updateHeader();
  });
  $('pickFrom').addEventListener('click', function () { pickerFlow = 'single'; newRouteFrom = null; openPicker('from'); });
  $('pickTo').addEventListener('click', function () { pickerFlow = 'single'; newRouteFrom = null; openPicker('to'); });
  $('btnSwap').addEventListener('click', function () {
    if (draft) { var d = draft.from; draft.from = draft.to; draft.to = d; renderRouteSlots(); return; }
    if (noRoute()) return;
    var a = settings.from; settings.from = settings.to; settings.to = a;
    renderSettings(); onRouteChange();
  });
  $('pickerClose').addEventListener('click', closePicker);
  $('pickerSearch').addEventListener('input', renderPicker);

  window.addEventListener('resize', function () { resize(); if (!follow) fitRoute(); });

  /* ------------------------------------------------------------------ *
   *  메인 루프
   * ------------------------------------------------------------------ */
  var lastT = 0;
  function loop(now) {
    var dt = lastT ? Math.min(0.1, (now - lastT) / 1000) : 0.016;
    lastT = now;

    if (sim.on && route.totalKm > 0) {
      sim.t += dt * (sim.speedKph / route.totalKm) / 3600;
      if (sim.t >= 0.992) sim.t = 0.05;
    }
    if (follow) {
      var pos = activePos();
      if (pos) {
        var tx = mercX(pos.lon), ty = mercY(pos.lat);
        var a = dt > 0 ? Math.min(1, dt * 3.2) : 1;
        view.cx += (tx - view.cx) * a;
        view.cy += (ty - view.cy) * a;
      }
    }
    updateOrientation(dt);
    render(now);
    updateTelemetry(now);
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------ *
   *  초기화
   * ------------------------------------------------------------------ */
  resize();
  buildRoute();
  updateHeader();
  applyCollapse();
  applyTheme();
  updateCompassUI();
  syncFollowBtn();
  setNeedle(mapRotDeg);
  fitRoute();
  updateBadge();
  opsInit();
  // 앱이 이미 열려 있을 때 #opskey= 링크로 들어와도 같은 방식으로 저장·해시 제거
  window.addEventListener('hashchange', opsHandleKeyHash);
  startGps();
  requestAnimationFrame(loop);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* file:// 등은 무시 */ });
    });
  }

  // 검증용 핸들
  window.flightApp = {
    toggleSim: function (on) { setSim(on == null ? !sim.on : on); },
    setView: function (lat, lon, k) {
      follow = false; userPanned = true; syncFollowBtn();
      if (lat != null && lon != null) centerOn(lat, lon);
      if (k) view.scale = 360 * k;
    },
    setZoom: function (k) { view.scale = clamp(360 * k, minScale(), MAX_SCALE); }, 
    toggleCollapse: function (v) { setCollapsed(v == null ? !collapsed : v); },
    setOrient: function (v, silent) { setOrient(v, silent); },
    toggleOrient: function () { toggleOrient(); },
    setFollow: function (v) { setFollow(v); if (follow) { var p = activePos(); if (p) centerOn(p.lat, p.lon); } },
    // 검증용 GPS 주입 (실제 onGpsPos와 같은 경로). null을 넣으면 실제 GPS로 복귀
    feedGps: function (fix) {
      if (!fix) {
        gps.mock = false; gps.lat = null; gps.lon = null; gps.prev = null; gps.moved = false;
        gps.status = 'waiting'; gps.speedKph = null; gps.altM = null; gps.hdg = null;
        phaseInit = false; phasePending = null; phase = 'air'; userPanned = false;
        updateBadge(); syncFollowBtn(); lastUi = 0;
        return;
      }
      gps.mock = true;
      var altM = (fix.altM != null) ? fix.altM : (fix.altFt != null ? fix.altFt * 0.3048 : null);
      onGpsPos({
        coords: {
          latitude: fix.lat, longitude: fix.lon,
          speed: (fix.speedKph != null && isFinite(fix.speedKph)) ? fix.speedKph / 3.6 : null,
          heading: (fix.hdg != null) ? fix.hdg : null,
          altitude: altM,
          accuracy: fix.acc != null ? fix.acc : 5
        },
        timestamp: Date.now()
      }, true);
    },
    enterCapture: enterCapture,
    exitCapture: exitCapture,
    openSettings: openSheet,
    parseBCBP: parseBCBP,
    parseOcrText: parseOcrText,
    applyBoarding: function (data) { bpApplyResult(data); },
    setTheme: function (v) { setTheme(v); },
    theme: function () { return theme; },
    favorites: function () { return favorites.map(favLabel); },
    ops: function () {
      var st = opsViewStats(), cur = opsCurrentLineStats(st);
      return { view: opsState.view, airport: opsState.airport, dir: opsState.dir, line: opsState.line, loading: opsState.loading,
        total: opsState.total, delay: opsState.delay, cancel: opsState.cancel, shown: opsState.rows.length,
        dom: st.dom, intl: st.intl, lineTotal: cur.total, lineDelay: cur.delay, lineCancel: cur.cancel, lineShown: cur.rows.length,
        sysCode: opsState.sysCode, errMsg: opsState.errMsg,
        ts: opsState.ts instanceof Date ? opsState.ts.toISOString() : opsState.ts };
    },
    pickerState: function () {
      return { open: $('picker').classList.contains('show'), flow: pickerFlow, for: pickerFor, newFrom: newRouteFrom,
        title: $('pickerTitle').textContent, sub: ($('pickerSub') || {}).textContent || '',
        draft: draft ? { from: draft.from, to: draft.to } : null };
    },
    state: function () {
      return {
        settings: settings, favorites: favorites.map(favLabel), favCount: favorites.length,
        theme: theme, themeLight: document.body.classList.contains('theme-light'),
        themeColorMeta: (document.querySelector('meta[name="theme-color"]') || {}).content || '',
        themeButtons: { dark: $('themeDark').getAttribute('aria-pressed'), light: $('themeLight').getAttribute('aria-pressed') },
        toastText: $('toast').textContent, toastShown: $('toast').classList.contains('show'), simOn: sim.on, simT: sim.t, capture: capture, follow: follow, collapsed: collapsed,
        routeLineVisible: routeLineVisible,
        gpsOnly: noRoute(), cardGpsOnly: $('card').classList.contains('gps-only'),
        flightNoText: $('flightNo').textContent, routeCodeText: $('routeCode').textContent, inFlightValue: $('inFlight').value,
        inMemoValue: $('inMemo').value, fromNameText: $('fromName').textContent, toNameText: $('toName').textContent,
        bpBtn: !!$('btnBoarding'), bpBusy: bpBusy, draft: draft ? { from: draft.from, to: draft.to } : null,
        compactFlightText: $('compactFlight').textContent, compactRouteText: $('compactRoute').textContent,
        stats2Display: getComputedStyle(document.querySelector('.stats-2')).display,
        progressDisplay: getComputedStyle(document.querySelector('.progress-row')).display,
        selectedPins: (fromAp() && toAp()) ? 2 : 0,
        clearBtn: !!$('btnClearRoute'), newRouteBtn: !!$('btnNewRoute'),
        sheetOpen: $('sheet').classList.contains('show'), pickerOpen: $('picker').classList.contains('show'),
        fromIataText: $('fromIata').textContent, toIataText: $('toIata').textContent,
        followBtnOn: $('btnFollow').classList.contains('follow-on'), followPressed: $('btnFollow').getAttribute('aria-pressed'),
        followTitle: $('btnFollow').title, userPanned: userPanned,
        orient: orient, orientTrack: $('btnOrient').classList.contains('track-on'), orientPressed: $('btnOrient').getAttribute('aria-pressed'),
        orientTitle: $('btnOrient').title, needle: ($('btnOrient').querySelector('.needle') || { getAttribute: function () { return ''; } }).getAttribute('transform'),
        mapRotDeg: mapRotDeg, mapRot: mapRot, trackHdg: trackHdg,
        hintShown: $('hint').classList.contains('show'), hintText: $('hint').textContent,
        compactText: $('compactStat').textContent, compactFlight: $('compactFlight').textContent, compactRoute: $('compactRoute').textContent,
        cardHeight: Math.round($('card').getBoundingClientRect().height),
        view: { cx: view.cx, cy: view.cy, scale: view.scale },
        gpsStatus: gps.status,
        phase: phase, marker: (sim.on || phase !== 'ground') ? 'plane' : 'dot',
        modeBadge: $('modeText').textContent,
        gpsSpeedKph: gps.speedKph, gpsAltFt: (gps.altM != null ? gps.altM / 0.3048 : null),
        remainingText: $('valRemain').textContent, etaText: $('valEta').textContent,
        speedText: $('valSpeed').textContent, altText: $('valAlt').textContent,
        altMText: $('valAltM').textContent, hdgText: $('valHdg').textContent, pctText: $('valPct').textContent,
        routeKm: route.totalKm, landPolygons: landPaths.length,
        roadChains: roadChainCount, roadTiles: { mv: roadTiles.mv.length, ur: roadTiles.ur.length, nt: roadTiles.nt.length, je: roadTiles.je.length },
        greenPolygons: greenPolys.length, places: PLACES.length, towns: TOWNS.length, zoomK: view.scale / 360,
        pos: (function () { var p = activePos(); return p ? { lat: p.lat, lon: p.lon, hdg: p.hdg, speedKph: p.speedKph, src: p.src } : null; })(),
        posScreen: (function () { var p = activePos(); if (!p) return null; var s = toScreen(p.lat, p.lon); return [s[0], s[1]]; })()
      };
    }
  };
})();
