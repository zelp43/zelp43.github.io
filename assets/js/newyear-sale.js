/* TEMPORARY: New Year sale, Selecta Tool Pro $29.99.
   CLEAN UP on the next edit after Jan 2, 2027:
   1. Delete this file.
   2. Delete the "newyear-sale.js" script tag in index.html and selectatool.html.
   Nothing else was changed. The normal price and link stay in selectatool.html. */
(function () {
  var START = Date.parse('2026-12-31T03:20:00-05:00'); // Eastern, moved early at the owner's request
  var END = Date.parse('2027-01-02T02:00:00-05:00');
  var PRICE = '$29.99';
  var SALE_LINK = 'https://juggernautmusic.gumroad.com/l/selectatoolpro/NYD2027'; // $70 off list, scheduled in Gumroad for the same window

  // Local test only: ?salepreview=45 runs the sale for 45 seconds.
  var local = /^(localhost|127\.0\.0\.1|\[::1\]|)$/.test(location.hostname);
  var m = local && /[?&]salepreview=(\d+)/.exec(location.search);
  if (m) { START = 0; END = Date.now() + m[1] * 1000; }
  else if (!SALE_LINK) return;
  if (Date.now() >= END) return;

  var price = document.querySelector('.tierp[data-p="pro"] .tierp__p');
  var buy = document.querySelector('.tierp[data-p="pro"] a.btn');
  var normalPrice, normalLink, bar, clock, timer;

  function two(n) { return (n < 10 ? '0' : '') + n; }

  function on() {
    if (price) {
      normalPrice = price.innerHTML;
      price.firstChild.nodeValue = PRICE;
    }
    if (buy && SALE_LINK) { normalLink = buy.href; buy.href = SALE_LINK; }

    bar = document.createElement('aside');
    bar.setAttribute('aria-label', 'New Year sale');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:200;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 18px;padding:12px 16px calc(12px + env(safe-area-inset-bottom));background:#0b0b0b;color:#fff;border-top:2px solid #ffc83d;font:400 15px/1.35 "Helvetica Neue",Helvetica,Arial,sans-serif;text-align:center';
    // Same fonts as the site.
    var cond = "font-family:'Druk Cond','Druk Cond Fallback',Impact,sans-serif;font-weight:900;text-transform:uppercase";
    var wide = "font-family:'Druk Wide','Druk Wide Fallback','Arial Black',sans-serif;font-weight:700";
    var nudge = "font-family:'VC Nudge','Druk Cond','Druk Cond Fallback',Impact,sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:.04em";
    bar.innerHTML = '<strong style="color:#ffc83d;font-size:28px;line-height:1;' + cond + '">Happy New Year!</strong>' +
      '<span>Selecta Tool Pro is ' + PRICE + '</span>' +
      '<span>Ends in <b style="font-variant-numeric:tabular-nums;' + wide + '"></b></span>' +
      '<a style="background:#ffc83d;color:#000;padding:7px 16px;border-radius:999px;text-decoration:none;font-size:18px;' + nudge + '">Get Pro</a>';
    clock = bar.querySelector('b');
    var link = bar.querySelector('a');
    if (SALE_LINK) { link.href = SALE_LINK; link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    else link.href = 'selectatool.html' + (m ? '?salepreview=' + m[1] : '') + '#plans';
    document.body.appendChild(bar);
    var css = document.createElement('style'); // keep the open menu clear
    css.textContent = 'html.menu-open aside[aria-label="New Year sale"]{display:none!important}';
    bar.appendChild(css);
    if (price) document.body.style.paddingBottom = bar.offsetHeight + 'px';
    else { // home page: at the top, just under the header
      var head = document.querySelector('.hd');
      bar.style.bottom = 'auto';
      bar.style.top = (head ? head.offsetHeight : 0) + 'px';
      bar.style.borderTop = '0';
      bar.style.borderBottom = '2px solid #ffc83d';
      bar.style.paddingBottom = '12px';
    }
  }

  function off() {
    clearInterval(timer);
    if (!bar) return;
    bar.remove();
    bar = null;
    document.body.style.paddingBottom = '';
    if (price) price.innerHTML = normalPrice;
    if (buy && normalLink) buy.href = normalLink;
  }

  function tick() {
    var now = Date.now();
    if (now >= END) return off();
    if (now < START) return;
    if (!bar) on();
    var s = Math.ceil((END - now) / 1000);
    clock.textContent = two(Math.floor(s / 3600)) + ':' + two(Math.floor(s / 60) % 60) + ':' + two(s % 60);
  }

  timer = setInterval(tick, 250);
  tick();
})();
