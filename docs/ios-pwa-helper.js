/* Offline Service Worker & iPhone/iPad Safari Install Helper — 100% Same-Origin Offline */
(function () {
  'use strict';

  var DISMISS_KEY = 'bio12_ios_pwa_banner_dismissed_v2';
  var isLocalOrHttps = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';

  // 1. Register Offline Service Worker so iPhone & iPad work 100% offline after first open
  if ('serviceWorker' in navigator && isLocalOrHttps) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && !navigator.serviceWorker.controller) {
              showOfflineReadyToast();
            }
          });
        });
      }).catch(function () {});
    });
  }

  function showOfflineReadyToast() {
    if (document.getElementById('bio12OfflineToast')) return;
    var el = document.createElement('div');
    el.id = 'bio12OfflineToast';
    el.setAttribute('role', 'status');
    el.style.cssText = [
      'position:fixed',
      'left:14px',
      'right:14px',
      'top:calc(var(--topbar-h, 64px) + 10px + env(safe-area-inset-top))',
      'max-width:460px',
      'margin:0 auto',
      'background:linear-gradient(135deg,#065f46,#0f766e)',
      'color:#ecfdf5',
      'border:1px solid rgba(52,211,153,0.45)',
      'border-radius:14px',
      'padding:11px 14px',
      'font-size:0.83rem',
      'font-weight:700',
      'box-shadow:0 12px 30px rgba(0,0,0,0.45)',
      'z-index:1200',
      'text-align:center'
    ].join(';');
    el.textContent = '✅ هەموو فایلەکان بۆ دۆخی ئۆفلاین پاشەکەوت کران — لە ئێستاوە بێ ئینتەرنێتیش کار دەکات!';
    document.body.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 5200);
  }

  // 2. Show Kurdish Safari "Add to Home Screen" guide ONLY on iPhone/iPad Safari when not installed yet
  function isAppleMobileBrowser() {
    var ua = navigator.userAgent || '';
    var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isStandalone = Boolean(window.navigator.standalone) || window.matchMedia('(display-mode: standalone)').matches;
    var isNativeApp = Boolean(window.IOSBridge || window.AndroidBridge);
    return isIOS && !isStandalone && !isNativeApp;
  }

  window.addEventListener('DOMContentLoaded', function () {
    if (!isAppleMobileBrowser()) return;
    try {
      if (localStorage.getItem(DISMISS_KEY) === '1') return;
    } catch (_) {}

    var banner = document.createElement('div');
    banner.id = 'iosInstallBanner';
    banner.style.cssText = [
      'position:fixed',
      'left:12px',
      'right:12px',
      'bottom:calc(72px + env(safe-area-inset-bottom))',
      'max-width:520px',
      'margin:0 auto',
      'background:rgba(15,23,42,0.97)',
      'color:#f8fafc',
      'border:1px solid rgba(16,185,129,0.5)',
      'border-radius:16px',
      'padding:12px 14px',
      'box-shadow:0 14px 36px rgba(0,0,0,0.55)',
      'z-index:1100',
      'display:flex',
      'align-items:flex-start',
      'gap:10px',
      'direction:rtl',
      'text-align:right'
    ].join(';');

    banner.innerHTML =
      '<div style="font-size:1.5rem;line-height:1.1">🍎</div>' +
      '<div style="flex:1;min-width:0">' +
        '<div style="font-weight:900;font-size:0.88rem;color:#34d399;margin-bottom:3px">دابەزاندن وەک ئەپ لەسەر ئایفۆن و ئایپاد (١٠٠٪ ئۆفلاین)</div>' +
        '<div style="font-size:0.78rem;line-height:1.55;color:#cbd5e1">لە سافاری دوگمەی <strong>Share ⬆️</strong> دابگرە پاشان <strong>«Add to Home Screen»</strong> هەڵبژێرە تا ئایکۆنەکە لەسەر شاشەکەت دابنرێت و هەمیشە بێ ئینتەرنێت کار بکات.</div>' +
      '</div>' +
      '<button type="button" id="dismissIosBanner" aria-label="داخستن" style="background:rgba(148,163,184,0.18);border:none;color:#e2e8f0;border-radius:8px;width:28px;height:28px;cursor:pointer;font-size:0.9rem;flex-shrink:0">✕</button>';

    document.body.appendChild(banner);
    var closeBtn = document.getElementById('dismissIosBanner');
    if (closeBtn) {
      closeBtn.onclick = function () {
        try { localStorage.setItem(DISMISS_KEY, '1'); } catch (_) {}
        if (banner.parentNode) banner.parentNode.removeChild(banner);
      };
    }
  });
})();
