/*! zoom-guard.js 20261208 — 手机端禁双指缩放兜底（iOS 自 10 起忽略 user-scalable=no）。
 * 豁免 fancybox 灯箱与输入框双击；touchmove 必须 passive:false。 */
!function () {
  'use strict';
  try {
    if (window.__xbZoomGuard) return;
    window.__xbZoomGuard = 1;
    var d = document, P = { passive: false };
    function blk(e, m) {
      if (!e || e.cancelable === false) return;
      var t = e.target;
      if (t && t.closest && t.closest('[class*="fancybox"]')) return;
      var c = d.body && d.body.className;
      if (c && String(c).indexOf('fancybox') > -1) return;
      if (m && !(e.touches && e.touches.length > 1)) return;
      try { e.preventDefault(); } catch (x) {}
    }
    function it(n, m) {
      d.addEventListener(n, function (e) { blk(e, m); }, P);
    }
    it('gesturestart', 0); it('gesturechange', 0); it('gestureend', 0);
    it('touchstart', 1); it('touchmove', 1);
    d.addEventListener('dblclick', function (e) {
      var t = e.target;
      if (/INPUT|TEXTAREA|SELECT/i.test(t && t.nodeName || '')) return;
      if (t && t.closest && t.closest('[contenteditable]')) return;
      blk(e, 0);
    }, P);
  } catch (x) {}
}();
