/* Service Worker for زیندەزانی 12 نوێ — 100% Same-Origin Offline Cache */
'use strict';

const CACHE_NAME = 'bio12-new-v2.0-offline';
const PRECACHE_ASSETS = [
  "./",
  "./README_KURDISH.md",
  "./app.js",
  "./assets/fonts/fonts.css",
  "./assets/fonts/noto-sans-arabic-1.woff2",
  "./assets/fonts/noto-sans-arabic-2.woff2",
  "./assets/fonts/noto-sans-arabic-3.woff2",
  "./assets/fonts/noto-sans-arabic-4.woff2",
  "./assets/fonts/noto-sans-arabic-5.woff2",
  "./data/ch1_data.js",
  "./data/ch2_data.js",
  "./data/ch3_data.js",
  "./data/ch4_data.js",
  "./data/ch5_data.js",
  "./data/ch6_data.js",
  "./data/ch7_data.js",
  "./data/ch8_data.js",
  "./data/exam_analytics.js",
  "./data/guided_lessons.js",
  "./data/mock_exam_2026_2027.js",
  "./data/mock_exams_suite.js",
  "./data/wizari_bank_ch1_4.js",
  "./data/wizari_bank_ch5_8.js",
  "./icons/apple-touch-icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./index.html",
  "./ios-pwa-helper.js",
  "./manifest.webmanifest",
  "./styles.css",
  "./visuals/diagrams_ch1_ch2.js",
  "./visuals/diagrams_ch3_ch4.js",
  "./visuals/diagrams_ch5_ch6.js",
  "./visuals/diagrams_ch7_ch8.js",
  "./visuals/diagrams_extra_ch1_4.js",
  "./visuals/diagrams_extra_ch5_8.js",
  "./visuals/infographics.js",
  "./visuals/motion_studio.js",
  "./visuals/motion_studio_part2.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Strictly ignore cross-origin URLs (zero external network usage)
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Offline', { status: 503 });
      });
    })
  );
});
