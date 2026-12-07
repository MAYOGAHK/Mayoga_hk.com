/* MAYOGA 網站追蹤（Google Analytics 4 + Meta Pixel）
   填入下面兩個 ID 即生效；留空就乜都唔載入，網站照常運作。
   自動紀錄：按「預約／試堂」掣、按 WhatsApp、登記開班通知。 */
(function () {
  var GA4_ID = 'G-1LQFCP0XS9';        // 例如 'G-AB12CD34EF'（GA4 > 管理 > 資料串流）
  var META_PIXEL_ID = '1773296774163541'; // 例如 '123456789012345'（Meta 事件管理工具）

  if (GA4_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', GA4_ID);
  }

  if (META_PIXEL_ID) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }

  function ga(name, params) { if (window.gtag && GA4_ID) gtag('event', name, params); }
  function px(name, params) { if (window.fbq && META_PIXEL_ID) fbq('track', name, params); }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = a.getAttribute('data-track') || (a.closest('section, header, footer, .mobile-bar') || {}).className || '';
    var page = location.pathname;
    var interest = a.getAttribute('data-interest');

    if (interest) {
      ga('interest_register', { course: interest, page: page });
      px('Lead', { content_name: '登記開班通知：' + interest });
    } else if (href.indexOf('book.mayogahk.com') > -1) {
      var trial = href.indexOf('trial') > -1;
      ga(trial ? 'trial_click' : 'booking_click', { link_location: where, page: page });
      px(trial ? 'Lead' : 'Schedule', { content_name: trial ? '新會員試堂' : '課堂預約' });
    } else if (href.indexOf('wa.me/') > -1) {
      ga('whatsapp_click', { link_location: where, page: page });
      px('Contact', { content_name: 'WhatsApp' });
    }
  }, true);
})();
